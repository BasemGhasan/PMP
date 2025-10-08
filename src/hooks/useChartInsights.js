import { useState, useEffect, useCallback, useRef } from 'react';
import hash from 'object-hash';
import geminiApiClient from '../network/aiService/gemini';
import { getCachedInsight, setCachedInsight } from '../utils/localStorage';
import { CONSTANTS } from '../ui/design';

/**
 * Custom hook to manage AI insights for chart data
 * @param {Array} fullSprintData - The complete sprint data array
 * @param {string} selectedValue - Selected team member or team ID
 * @returns {object} Insight states and handlers
 */
export default function useChartInsights(fullSprintData, selectedValue) {
    const [complianceInsight, setComplianceInsight] = useState('');
    const [qualityInsight, setQualityInsight] = useState('');
    const [engagementInsight, setEngagementInsight] = useState('');
    const [isComplianceInsightLoading, setIsComplianceInsightLoading] = useState(false);
    const [isQualityInsightLoading, setIsQualityInsightLoading] = useState(false);
    const [isEngagementInsightLoading, setIsEngagementInsightLoading] = useState(false);
    
    // Use ref to track if insights have been loaded for current data
    const loadedDataHashRef = useRef(null);
    // Store selectedValue in ref to access in async functions without adding to dependencies
    const selectedValueRef = useRef(selectedValue);
    
    useEffect(() => {
        selectedValueRef.current = selectedValue;
    }, [selectedValue]);

    // Define fetchAndCacheInsight as a stable function
    const fetchAndCacheInsight = async (chartLabel, chartData, insightSetter, loadingSetter, forceRefresh = false) => {
        if (!chartData || chartData.length === 0) {
            insightSetter('No data available to generate insight.');
            return;
        }

        loadingSetter(true);
        insightSetter('');

        const dataHash = hash({ chartData, chartLabel });
        const cacheKey = `insight_${selectedValueRef.current}_${dataHash}`;

        try {
            if (!forceRefresh) {
                const cachedInsight = await getCachedInsight(cacheKey);
                if (cachedInsight) {
                    insightSetter(cachedInsight);
                    loadingSetter(false);
                    return;
                }
            }

            const insight = await geminiApiClient.generateInsight(chartData, chartLabel);
            insightSetter(insight);
            await setCachedInsight(cacheKey, insight);
        } catch (error) {
            console.error(`Failed to get AI insight for ${chartLabel}:`, error);
            insightSetter('Could not load insight. Please try again.');
        } finally {
            loadingSetter(false);
        }
    };

    const handleRefreshInsight = useCallback((chartLabel) => {
        let chartData;
        let insightSetter;
        let loadingSetter;

        if (chartLabel === CONSTANTS.COMPLIANCE_CHART) {
            chartData = fullSprintData;
            insightSetter = setComplianceInsight;
            loadingSetter = setIsComplianceInsightLoading;
        } else if (chartLabel === CONSTANTS.QUALITY_CHART) {
            chartData = fullSprintData;
            insightSetter = setQualityInsight;
            loadingSetter = setIsQualityInsightLoading;
        } else if (chartLabel === CONSTANTS.ENGAGEMENT_CHART) {
            chartData = fullSprintData;
            insightSetter = setEngagementInsight;
            loadingSetter = setIsEngagementInsightLoading;
        }

        if (chartData && insightSetter && loadingSetter) {
            fetchAndCacheInsight(chartLabel, chartData, insightSetter, loadingSetter, true);
        }
    }, [fullSprintData]); // Only depend on fullSprintData

    // Auto-fetch insights when data changes
    useEffect(() => {
        if (!Array.isArray(fullSprintData) || fullSprintData.length === 0) {
            // Reset when no data
            if (loadedDataHashRef.current !== null) {
                loadedDataHashRef.current = null;
                setComplianceInsight('');
                setQualityInsight('');
                setEngagementInsight('');
            }
            return;
        }

        // Create a hash of the data to detect actual changes
        const dataHash = hash(fullSprintData);
        
        // Only fetch if data has actually changed
        if (loadedDataHashRef.current !== dataHash) {
            loadedDataHashRef.current = dataHash;
            
            // Call fetch functions directly instead of using the callback
            const fetchInsights = async () => {
                await Promise.all([
                    fetchAndCacheInsight(CONSTANTS.COMPLIANCE_CHART, fullSprintData, setComplianceInsight, setIsComplianceInsightLoading),
                    fetchAndCacheInsight(CONSTANTS.QUALITY_CHART, fullSprintData, setQualityInsight, setIsQualityInsightLoading),
                    fetchAndCacheInsight(CONSTANTS.ENGAGEMENT_CHART, fullSprintData, setEngagementInsight, setIsEngagementInsightLoading)
                ]);
            };
            
            fetchInsights();
        }
    }, [fullSprintData, selectedValue]); // Remove fetchAndCacheInsight from dependencies

    return {
        complianceInsight,
        qualityInsight,
        engagementInsight,
        isComplianceInsightLoading,
        isQualityInsightLoading,
        isEngagementInsightLoading,
        handleRefreshInsight,
    };
}

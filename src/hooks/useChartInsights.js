import { useState, useEffect, useCallback, useRef } from 'react';
import hash from 'object-hash';
import geminiApiClient from '../network/aiService/gemini';
import { getCachedInsight, setCachedInsight } from '../utils/localStorage';
import { CONSTANTS } from '../ui/design';

/**
 * Custom hook to manage AI insights for chart data
 * @param {Array} fullSprintData - The complete sprint data array
 * @param {string} selectedValue - Selected team member or team ID
 * @param {Array} storyCompletionSprintData - The story completion sprint data array for bar chart
 * @param {Array} storyPointSprintData - The story point completion sprint data array for line chart
 * @returns {object} Insight states and handlers
 */
export default function useChartInsights(fullSprintData, selectedValue, storyCompletionSprintData = [], storyPointSprintData = [], deviationData = []) {
    const [complianceInsight, setComplianceInsight] = useState('');
    const [qualityInsight, setQualityInsight] = useState('');
    const [engagementInsight, setEngagementInsight] = useState('');
    const [storyCompletionInsight, setStoryCompletionInsight] = useState('');
    const [storyPointInsight, setStoryPointInsight] = useState('');
    const [deviationInsight, setDeviationInsight] = useState('');
        
    const [isComplianceInsightLoading, setIsComplianceInsightLoading] = useState(false);
    const [isQualityInsightLoading, setIsQualityInsightLoading] = useState(false);
    const [isEngagementInsightLoading, setIsEngagementInsightLoading] = useState(false);
    const [isStoryCompletionInsightLoading, setIsStoryCompletionInsightLoading] = useState(false);
    const [isStoryPointInsightLoading, setIsStoryPointInsightLoading] = useState(false);
    const [isDeviationInsightLoading, setIsDeviationInsightLoading] = useState(false);
    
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
            insightSetter(CONSTANTS.NO_INSIGHTS_DATA_AVAILABLE);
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
        const chartConfig = {
            [CONSTANTS.COMPLIANCE_CHART]: {
                insightSetter: setComplianceInsight,
                loadingSetter: setIsComplianceInsightLoading,
                data: fullSprintData
            },
            [CONSTANTS.QUALITY_CHART]: {
                insightSetter: setQualityInsight,
                loadingSetter: setIsQualityInsightLoading,
                data: fullSprintData
            },
            [CONSTANTS.ENGAGEMENT_CHART]: {
                insightSetter: setEngagementInsight,
                loadingSetter: setIsEngagementInsightLoading,
                data: fullSprintData
            },
            [CONSTANTS.STORY_COMPLETION_CHART]: {
                insightSetter: setStoryCompletionInsight,
                loadingSetter: setIsStoryCompletionInsightLoading,
                data: storyCompletionSprintData
            },
            [CONSTANTS.STORY_POINT_COMPLETION_CHART]: {
                insightSetter: setStoryPointInsight,
                loadingSetter: setIsStoryPointInsightLoading,
                data: storyPointSprintData
            },
            [CONSTANTS.DEVIATION_CHART]: {
                insightSetter: setDeviationInsight,
                loadingSetter: setIsDeviationInsightLoading,
                data: deviationData
            }
        };

        const config = chartConfig[chartLabel];
        if (config && config.data) {
            fetchAndCacheInsight(chartLabel, config.data, config.insightSetter, config.loadingSetter, true);
        }
    }, [fullSprintData, storyCompletionSprintData, storyPointSprintData, deviationData]); // Depend on all data sources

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

    // Auto-fetch story completion insights when data changes
    useEffect(() => {
        if (!Array.isArray(storyCompletionSprintData) || storyCompletionSprintData.length === 0) {
            setStoryCompletionInsight('');
            return;
        }

        // Create a hash of the data to detect actual changes
        const dataHash = hash(storyCompletionSprintData);
        
        // Use a separate cache key to avoid conflicts with other charts
        const cacheKey = `story_completion_${dataHash}`;
        
        const fetchStoryCompletionInsight = async () => {
            await fetchAndCacheInsight(
                CONSTANTS.STORY_COMPLETION_CHART, 
                storyCompletionSprintData, 
                setStoryCompletionInsight, 
                setIsStoryCompletionInsightLoading
            );
        };
        
        fetchStoryCompletionInsight();
    }, [storyCompletionSprintData, selectedValue]);

    // Auto-fetch story point insights when data changes
    useEffect(() => {
        if (!Array.isArray(storyPointSprintData) || storyPointSprintData.length === 0) {
            setStoryPointInsight('');
            return;
        }

        const fetchStoryPointInsight = async () => {
            await fetchAndCacheInsight(
                CONSTANTS.STORY_POINT_COMPLETION_CHART, 
                storyPointSprintData, 
                setStoryPointInsight, 
                setIsStoryPointInsightLoading
            );
        };
        
        fetchStoryPointInsight();
    }, [storyPointSprintData, selectedValue]);

    // Auto-fetch deviation insights when data changes
    useEffect(() => {
        if (!Array.isArray(deviationData) || deviationData.length === 0) {
            setDeviationInsight('');
            return;
        }

        const fetchDeviationInsight = async () => {
            await fetchAndCacheInsight(
                CONSTANTS.DEVIATION_CHART,
                deviationData,
                setDeviationInsight,
                setIsDeviationInsightLoading
            );
        };

        fetchDeviationInsight();
    }, [deviationData, selectedValue]);

    return {
        complianceInsight,
        qualityInsight,
        engagementInsight,
        storyCompletionInsight,
        storyPointInsight,
        deviationInsight,
        isComplianceInsightLoading,
        isQualityInsightLoading,
        isEngagementInsightLoading,
        isStoryCompletionInsightLoading,
        isStoryPointInsightLoading,
        isDeviationInsightLoading,
        handleRefreshInsight,
    };
}

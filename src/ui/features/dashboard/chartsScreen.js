import React, { useState } from "react";
import {
    View,
    ScrollView,
    StatusBar
} from 'react-native';
import { SafeAreaView } from "react-native-safe-area-context";
import CustomAppbar from "../../components/navigation/customAppbar";
import CustomDropdown from "../../components/forms/customDropdown";
import CustomButton from "../../components/forms/customButton";
import ChartsForm from "../../components/forms/chartsForm";
import geminiApiClient from '../../../network/aiService/gemini';
import hash from 'object-hash';
import { getCachedInsight, setCachedInsight } from '../../../utils/localStorage';
import { useAuth } from "../authentication/context/useAuth";
import useChartData from "../../../hooks/useChartData";
import {
    colors,
    screenStyles,
    commonPatterns,
    CONSTANTS,
    commonStyles,
} from '../../design';

export default function ChartsScreen({
    formik,
    memberOptions = [],
    activeButton,
    setActiveButton,
}) {
    const { user } = useAuth();
    const [complianceInsight, setComplianceInsight] = useState('');
    const [qualityInsight, setQualityInsight] = useState('');
    const [engagementInsight, setEngagementInsight] = useState('');
    const [isComplianceInsightLoading, setIsComplianceInsightLoading] = useState(false);
    const [isQualityInsightLoading, setIsQualityInsightLoading] = useState(false);
    const [isEngagementInsightLoading, setIsEngagementInsightLoading] = useState(false);
    const isAdmin = user?.role === CONSTANTS.ROLE_ADMIN;
    const isTeamMember = user?.role === CONSTANTS.ROLE_TEAM_MEMBER;
    const selectedValue = formik.values[CONSTANTS.FIELD_TEAM_MEMBER];

    // Use custom hook for chart data processing
    const {
        complianceData,
        qualityData,
        engagementData,
        fullSprintData,
        sprintsWithMissingLogs,
    } = useChartData(selectedValue, activeButton, isTeamMember, user?.id);

    const fetchAndCacheInsight = async (chartLabel, chartData, insightSetter, loadingSetter, forceRefresh = false) => {
        if (!chartData || chartData.length === 0) {
            insightSetter('No data available to generate insight.');
            return;
        }

        loadingSetter(true);
        insightSetter('');

        const dataHash = hash({ chartData, chartLabel });
        const cacheKey = `insight_${selectedValue}_${dataHash}`;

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

    const handleRefreshInsight = (chartLabel) => {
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
    };

    // Auto-fetch insights when data changes
    React.useEffect(() => {
        if (fullSprintData.length > 0) {
            fetchAndCacheInsight(CONSTANTS.COMPLIANCE_CHART, fullSprintData, setComplianceInsight, setIsComplianceInsightLoading);
            fetchAndCacheInsight(CONSTANTS.QUALITY_CHART, fullSprintData, setQualityInsight, setIsQualityInsightLoading);
            fetchAndCacheInsight(CONSTANTS.ENGAGEMENT_CHART, fullSprintData, setEngagementInsight, setIsEngagementInsightLoading);
        }
    }, [fullSprintData]);

    return (
        <View style={commonPatterns.screenContainer}>
            <StatusBar barStyle="light-content" />
            <SafeAreaView style={screenStyles.safeAreaTop} edges={['top']} />
            <CustomAppbar
                notificationIcon={CONSTANTS.ICON_NOTIFICATIONS_OUTLINE}
                profileIcon={CONSTANTS.ICON_PERSON_CIRCLE}
                profileImageUrl={user?.profilePicture ? `data:image/jpeg;base64,${user.profilePicture}` : null}
            />
            {!isAdmin ? null : (
                <View style={[commonStyles.flexRowSpaceBetween, screenStyles.ChartsTopNaviContainer]}>
                    <CustomButton
                        style={screenStyles.chartsTopNavi}
                        title={CONSTANTS.MEMBER_TITLE}
                        backgroundColor={activeButton === CONSTANTS.BUTTON_STATE_MEMBER ? colors.primary : colors.white}
                        textColor={activeButton === CONSTANTS.BUTTON_STATE_MEMBER ? colors.lightText : colors.darkText}
                        onPress={() => setActiveButton(CONSTANTS.BUTTON_STATE_MEMBER)}
                    />
                    <CustomButton
                        style={screenStyles.chartsTopNavi}
                        title={CONSTANTS.TEAM_TITLE}
                        backgroundColor={activeButton === CONSTANTS.BUTTON_STATE_TEAM ? colors.primary : colors.white}
                        textColor={activeButton === CONSTANTS.BUTTON_STATE_TEAM ? colors.lightText : colors.darkText}
                        onPress={() => setActiveButton(CONSTANTS.BUTTON_STATE_TEAM)}
                    />
                </View>
            )}
            <ScrollView
                style={commonStyles.flex1}
                contentContainerStyle={screenStyles.editProfileScrollContainer}
                showsVerticalScrollIndicator={true}
                keyboardShouldPersistTaps="handled"
            >
                {isTeamMember ? null : (
                    <CustomDropdown
                        label={activeButton === CONSTANTS.BUTTON_STATE_TEAM ? CONSTANTS.TEAM_DROPDOWN_TITLE : CONSTANTS.MEMBER_DROPDOWN_TITLE}
                        value={formik.values[CONSTANTS.FIELD_TEAM_MEMBER]}
                        onSelect={value => formik.setFieldValue(CONSTANTS.FIELD_TEAM_MEMBER, value)}
                        options={activeButton === CONSTANTS.BUTTON_STATE_TEAM ? CONSTANTS.TEAM_OPTIONS : memberOptions}
                        placeholder={activeButton === CONSTANTS.BUTTON_STATE_TEAM ? CONSTANTS.TEAM_DROPDOWN_PLACEHOLDER : CONSTANTS.TEAM_MEMBER_PLACEHOLDER}
                        style={screenStyles.logsDropdowns}
                        error={formik.errors[CONSTANTS.FIELD_TEAM_MEMBER]}
                        touched={formik.touched[CONSTANTS.FIELD_TEAM_MEMBER]}
                    />
                )}
                <ChartsForm
                    label={CONSTANTS.COMPLIANCE_CHART}
                    data={complianceData}
                    activeButton={activeButton}
                    sprintsWithMissingLogs={sprintsWithMissingLogs}
                    aiInsight={complianceInsight}
                    isInsightLoading={isComplianceInsightLoading}
                    onRefreshInsight={() => handleRefreshInsight(CONSTANTS.COMPLIANCE_CHART)}
                />
                <ChartsForm
                    label={CONSTANTS.QUALITY_CHART}
                    data={qualityData}
                    activeButton={activeButton}
                    sprintsWithMissingLogs={sprintsWithMissingLogs}
                    aiInsight={qualityInsight}
                    isInsightLoading={isQualityInsightLoading}
                    onRefreshInsight={() => handleRefreshInsight(CONSTANTS.QUALITY_CHART)}
                />
                <ChartsForm
                    label={CONSTANTS.ENGAGEMENT_CHART}
                    data={engagementData}
                    activeButton={activeButton}
                    sprintsWithMissingLogs={sprintsWithMissingLogs}
                    aiInsight={engagementInsight}
                    isInsightLoading={isEngagementInsightLoading}
                    onRefreshInsight={() => handleRefreshInsight(CONSTANTS.ENGAGEMENT_CHART)}
                />
            </ScrollView>
        </View>
    );
}
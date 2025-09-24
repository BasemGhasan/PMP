import React, { useState, useEffect, useCallback } from "react";
import {
    View,
    ScrollView,
    StatusBar
} from 'react-native';
import { SafeAreaView } from "react-native-safe-area-context";
import CustomAppbar from "../../components/ui/customAppbar";
import CustomDropdown from "../../components/ui/customDropdown";
import CustomButton from "../../components/ui/customButton";
import ChartsForm from "../../components/forms/chartsForm";
import { getLogsByUser, getLogsByUsers } from "../../services/logsService";
import { getUsersInTeam } from "../../services/usersService";
import geminiApiClient from '../../api/gemini';
import hash from 'object-hash';
import { getCachedInsight, setCachedInsight } from '../../utils/cache';
import { useAuth } from "../../contexts/useAuth";
import {
    colors,
    screenStyles,
    commonPatterns,
    STRINGS,
    commonStyles,
    sprintsPerQuarter,
} from '../../design/tokens';

const initialChartData = {
    labels: [],
    datasets: [{ data: [] }],
};

export default function ChartsScreen({
    formik,
    memberOptions = [],
    activeButton,
    setActiveButton,
}) {
    const { user } = useAuth();
    const [complianceData, setComplianceData] = useState(initialChartData);
    const [qualityData, setQualityData] = useState(initialChartData);
    const [engagementData, setEngagementData] = useState(initialChartData);
    const [fullSprintData, setFullSprintData] = useState([]);
    const [sprintsWithMissingLogs, setSprintsWithMissingLogs] = useState([]);
    const [complianceInsight, setComplianceInsight] = useState('');
    const [qualityInsight, setQualityInsight] = useState('');
    const [engagementInsight, setEngagementInsight] = useState('');
    const [isComplianceInsightLoading, setIsComplianceInsightLoading] = useState(false);
    const [isQualityInsightLoading, setIsQualityInsightLoading] = useState(false);
    const [isEngagementInsightLoading, setIsEngagementInsightLoading] = useState(false);
    const isAdmin = user?.role === 'admin';
    const isTeamMember = user?.role === 'team member';
    const selectedValue = formik.values[STRINGS.FIELD_TEAM_MEMBER];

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

        if (chartLabel === STRINGS.COMPLIANCE_CHART) {
            chartData = fullSprintData;
            insightSetter = setComplianceInsight;
            loadingSetter = setIsComplianceInsightLoading;
        } else if (chartLabel === STRINGS.QUALITY_CHART) {
            chartData = fullSprintData;
            insightSetter = setQualityInsight;
            loadingSetter = setIsQualityInsightLoading;
        } else if (chartLabel === STRINGS.ENGAGEMENT_CHART) {
            chartData = fullSprintData;
            insightSetter = setEngagementInsight;
            loadingSetter = setIsEngagementInsightLoading;
        }

        if (chartData && insightSetter && loadingSetter) {
            fetchAndCacheInsight(chartLabel, chartData, insightSetter, loadingSetter, true);
        }
    };

    useEffect(() => {
        const userIdToFetch = isTeamMember ? user?.id : selectedValue;

        const fetchLogs = async () => {
            if (userIdToFetch) {
                let logs = [];
                let teamMembersCount = 0;

                if (activeButton === STRINGS.BUTTON_STATE_TEAM && !isTeamMember) {
                    const members = await getUsersInTeam(userIdToFetch);
                    teamMembersCount = members.length;
                    if (teamMembersCount > 0) {
                        const userIds = members.map(m => m.id);
                        logs = await getLogsByUsers(userIds);
                    }
                } else {
                    logs = await getLogsByUser(userIdToFetch);
                    setSprintsWithMissingLogs([]);
                }

                const sprints = {};

                logs.forEach(log => {
                    const sprintName = log.sprint;
                    if (!sprints[sprintName]) {
                        sprints[sprintName] = {
                            compliance_score: 0,
                            quality_score: 0,
                            engagement_score: 0,
                            count: 0,
                            submittedBy: new Set(),
                        };
                    }
                    sprints[sprintName].compliance_score += log.complianceScore || 0;
                    sprints[sprintName].quality_score += log.qualityScore || 0;
                    sprints[sprintName].engagement_score += log.engagementScore || 0;
                    sprints[sprintName].count++;
                    sprints[sprintName].submittedBy.add(log.teamMember);
                });

                const latestSprints = Object.keys(sprints)
                    .sort((a, b) => {
                        const sprintA = a.replace('Sprint ', '');
                        const sprintB = b.replace('Sprint ', '');
                        return sprintA.localeCompare(sprintB, undefined, { numeric: true, sensitivity: 'base' });
                    })
                    .slice(-sprintsPerQuarter);

                let sprintsWithMissingLogs = [];
                const formattedSprintData = latestSprints.map(sprintName => {
                    const sprint = sprints[sprintName];
                    const sprintIdentifier = sprintName.replace('Sprint ', '');

                    if (activeButton === STRINGS.BUTTON_STATE_TEAM) {
                        const submittedCount = sprint.submittedBy.size;
                        if (submittedCount < teamMembersCount) {
                            sprintsWithMissingLogs.push(sprintIdentifier);
                        }
                        return {
                            sprint_number: `${sprintIdentifier} (${submittedCount}/${teamMembersCount})`,
                            sprintIdentifier,
                            submittedCount,
                            teamMembersCount,
                            compliance_score: sprint.compliance_score,
                            quality_score: sprint.quality_score,
                            engagement_score: sprint.engagement_score,
                        };
                    } else {
                        return {
                            sprint_number: sprintIdentifier,
                            compliance_score: sprint.count > 0 ? sprint.compliance_score / sprint.count : 0,
                            quality_score: sprint.count > 0 ? sprint.quality_score / sprint.count : 0,
                            engagement_score: sprint.count > 0 ? sprint.engagement_score / sprint.count : 0,
                        };
                    }
                });

                setSprintsWithMissingLogs(sprintsWithMissingLogs);
                setFullSprintData(formattedSprintData);

                const chartLabels = formattedSprintData.map(s => s.sprint_number);

                setComplianceData({
                    labels: chartLabels,
                    datasets: [{ data: formattedSprintData.map(s => s.compliance_score) }],
                });

                setQualityData({
                    labels: chartLabels,
                    datasets: [{ data: formattedSprintData.map(s => s.quality_score) }],
                });

                setEngagementData({
                    labels: chartLabels,
                    datasets: [{ data: formattedSprintData.map(s => s.engagement_score) }],
                });

                // Restore automatic insight fetching
                fetchAndCacheInsight(STRINGS.COMPLIANCE_CHART, formattedSprintData, setComplianceInsight, setIsComplianceInsightLoading);
                fetchAndCacheInsight(STRINGS.QUALITY_CHART, formattedSprintData, setQualityInsight, setIsQualityInsightLoading);
                fetchAndCacheInsight(STRINGS.ENGAGEMENT_CHART, formattedSprintData, setEngagementInsight, setIsEngagementInsightLoading);

            } else {
                setComplianceData(initialChartData);
                setQualityData(initialChartData);
                setEngagementData(initialChartData);
                setFullSprintData([]);
            }
        };

        fetchLogs();
    }, [selectedValue, user, isTeamMember, activeButton]);

    return (
        <View style={commonPatterns.screenContainer}>
            <StatusBar barStyle="light-content" />
            <SafeAreaView style={screenStyles.safeAreaTop} edges={['top']} />
            <CustomAppbar
                notificationIcon={STRINGS.ICON_NOTIFICATIONS_OUTLINE}
                profileIcon={STRINGS.ICON_PERSON_CIRCLE}
                profileImageUrl={user?.profilePicture ? `data:image/jpeg;base64,${user.profilePicture}` : null}
            />
            {!isAdmin ? null : (
                <View style={[commonStyles.flexRowSpaceBetween, screenStyles.ChartsTopNaviContainer]}>
                    <CustomButton
                        style={screenStyles.chartsTopNavi}
                        title={STRINGS.MEMBER_TITLE}
                        backgroundColor={activeButton === STRINGS.BUTTON_STATE_MEMBER ? colors.primary : colors.white}
                        textColor={activeButton === STRINGS.BUTTON_STATE_MEMBER ? colors.lightText : colors.darkText}
                        onPress={() => setActiveButton(STRINGS.BUTTON_STATE_MEMBER)}
                    />
                    <CustomButton
                        style={screenStyles.chartsTopNavi}
                        title={STRINGS.TEAM_TITLE}
                        backgroundColor={activeButton === STRINGS.BUTTON_STATE_TEAM ? colors.primary : colors.white}
                        textColor={activeButton === STRINGS.BUTTON_STATE_TEAM ? colors.lightText : colors.darkText}
                        onPress={() => setActiveButton(STRINGS.BUTTON_STATE_TEAM)}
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
                        label={activeButton === STRINGS.BUTTON_STATE_TEAM ? STRINGS.TEAM_DROPDOWN_TITLE : STRINGS.MEMBER_DROPDOWN_TITLE}
                        value={formik.values[STRINGS.FIELD_TEAM_MEMBER]}
                        onSelect={value => formik.setFieldValue(STRINGS.FIELD_TEAM_MEMBER, value)}
                        options={activeButton === STRINGS.BUTTON_STATE_TEAM ? STRINGS.TEAM_OPTIONS : memberOptions}
                        placeholder={activeButton === STRINGS.BUTTON_STATE_TEAM ? STRINGS.TEAM_DROPDOWN_PLACEHOLDER : STRINGS.TEAM_MEMBER_PLACEHOLDER}
                        style={screenStyles.logsDropdowns}
                        error={formik.errors[STRINGS.FIELD_TEAM_MEMBER]}
                        touched={formik.touched[STRINGS.FIELD_TEAM_MEMBER]}
                    />
                )}
                <ChartsForm
                    label={STRINGS.COMPLIANCE_CHART}
                    data={complianceData}
                    activeButton={activeButton}
                    sprintsWithMissingLogs={sprintsWithMissingLogs}
                    aiInsight={complianceInsight}
                    isInsightLoading={isComplianceInsightLoading}
                    onRefreshInsight={() => handleRefreshInsight(STRINGS.COMPLIANCE_CHART)}
                />
                <ChartsForm
                    label={STRINGS.QUALITY_CHART}
                    data={qualityData}
                    activeButton={activeButton}
                    sprintsWithMissingLogs={sprintsWithMissingLogs}
                    aiInsight={qualityInsight}
                    isInsightLoading={isQualityInsightLoading}
                    onRefreshInsight={() => handleRefreshInsight(STRINGS.QUALITY_CHART)}
                />
                <ChartsForm
                    label={STRINGS.ENGAGEMENT_CHART}
                    data={engagementData}
                    activeButton={activeButton}
                    sprintsWithMissingLogs={sprintsWithMissingLogs}
                    aiInsight={engagementInsight}
                    isInsightLoading={isEngagementInsightLoading}
                    onRefreshInsight={() => handleRefreshInsight(STRINGS.ENGAGEMENT_CHART)}
                />
            </ScrollView>
        </View>
    );
}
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
import { useSelector } from 'react-redux';
import { selectUser } from '../../../store/slices/authSlice';
import useChartData from "../../../hooks/useChartData";
import useChartInsights from "../../../hooks/useChartInsights";
import useSprintReportData from "../../../hooks/useSprintReportData";
import useStoryPointData from "../../../hooks/useStoryPointData";
import useDeviationData from "../../../hooks/useDeviationData";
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
    const user = useSelector(selectUser);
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

    // Use custom hook for sprint report data (bar chart)
    const { storyCompletionData, sprintsWithMissingData, fullSprintData: storyCompletionSprintData, incompleteStoryIds } = useSprintReportData(selectedValue, activeButton, isTeamMember, user?.id);

    // Use custom hook for story point data (line chart)
    const { storyPointData, sprintsWithMissingData: sprintsWithMissingStoryPointData, fullSprintData: storyPointSprintData } = useStoryPointData(selectedValue, activeButton, isTeamMember, user?.id);

    const { data: deviationData, labels: deviationLabels, fullSprintData: deviationSprintData } = useDeviationData(selectedValue, activeButton, isTeamMember, user?.id);

    // Use custom hook for AI insights
    const {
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
    } = useChartInsights(fullSprintData, selectedValue, storyCompletionSprintData, storyPointSprintData, deviationSprintData);

    return (
        <View style={commonPatterns.screenContainer}>
            <StatusBar barStyle="light-content" />
            <SafeAreaView style={screenStyles.safeAreaTop} edges={['top']} />
            <CustomAppbar
                notificationIcon={CONSTANTS.ICON_NOTIFICATIONS_OUTLINE}
                profileIcon={CONSTANTS.ICON_PERSON_CIRCLE}
                profileImageUrl={user?.profilePicture ? `data:image/jpeg;base64,${user?.profilePicture}` : null}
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
                <ChartsForm
                    label={CONSTANTS.STORY_COMPLETION_CHART}
                    data={storyCompletionData}
                    activeButton={activeButton}
                    sprintsWithMissingLogs={sprintsWithMissingData}
                    aiInsight={storyCompletionInsight}
                    isInsightLoading={isStoryCompletionInsightLoading}
                    onRefreshInsight={() => handleRefreshInsight(CONSTANTS.STORY_COMPLETION_CHART)}
                    chartType="bar"
                    incompleteStoryIds={incompleteStoryIds}
                />
                <ChartsForm
                    label={CONSTANTS.STORY_POINT_COMPLETION_CHART}
                    data={storyPointData}
                    activeButton={activeButton}
                    sprintsWithMissingLogs={sprintsWithMissingStoryPointData}
                    aiInsight={storyPointInsight}
                    isInsightLoading={isStoryPointInsightLoading}
                    onRefreshInsight={() => handleRefreshInsight(CONSTANTS.STORY_POINT_COMPLETION_CHART)}
                />
                <ChartsForm
                    label={CONSTANTS.DEVIATION_CHART}
                    data={{ data: deviationData, labels: deviationLabels }}
                    activeButton={activeButton}
                    chartType="deviation"
                    aiInsight={deviationInsight}
                    isInsightLoading={isDeviationInsightLoading}
                    onRefreshInsight={() => handleRefreshInsight(CONSTANTS.DEVIATION_CHART)}
                />
            </ScrollView>
        </View>
    );
}
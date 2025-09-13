import React, { useState, useEffect } from "react";
import {
    View,
    ScrollView,
    StatusBar
} from 'react-native';
import { SafeAreaView } from "react-native-safe-area-context";
import CustomAppbar from '../../components/CustomAppbar';
import CustomDropdown from '../../components/CustomDropdown';
import CustomButton from '../../components/CustomButton';
import ChartsForm from "../../components/ChartsForm";
import { getLogsByUser } from "../../firebase/logs";
import {
    colors,
    screenStyles,
    commonPatterns,
    STRINGS,
    commonStyles,
} from '../../importing-tokens';

const initialChartData = {
    labels: [],
    datasets: [{ data: [] }],
};

export default function ChartsScreen({
    formik,
    memberOptions = [],
    activeButton,
    setActiveButton,
    user,
}) {
    const [complianceData, setComplianceData] = useState(initialChartData);
    const [qualityData, setQualityData] = useState(initialChartData);
    const [engagementData, setEngagementData] = useState(initialChartData);
    const [fullSprintData, setFullSprintData] = useState([]);
    const isAdmin = user?.role === 'admin';
    const isTeamMember = user?.role === 'team member';
    const selectedUser = formik.values[STRINGS.FIELD_TEAM_MEMBER];

    useEffect(() => {
        const fetchLogs = async () => {
            if (selectedUser) {
                const logs = await getLogsByUser(selectedUser);
                const sprints = {};

                logs.forEach(log => {
                    const sprintName = log.sprint;
                    if (!sprints[sprintName]) {
                        sprints[sprintName] = {
                            compliance_score: 0,
                            quality_score: 0,
                            engagement_score: 0,
                            count: 0,
                        };
                    }
                    sprints[sprintName].compliance_score += log.complianceScore || 0;
                    sprints[sprintName].quality_score += log.qualityScore || 0;
                    sprints[sprintName].engagement_score += log.engagementScore || 0;
                    sprints[sprintName].count++;
                });

                const latestSprints = Object.keys(sprints)
                    .sort((a, b) => {
                        const sprintA = a.replace('Sprint ', '');
                        const sprintB = b.replace('Sprint ', '');
                        return sprintA.localeCompare(sprintB, undefined, { numeric: true, sensitivity: 'base' });
                    })
                    .slice(-6);

                const formattedSprintData = latestSprints.map(sprintName => {
                    const sprint = sprints[sprintName];
                    const sprintIdentifier = sprintName.replace('Sprint ', '');
                    return {
                        sprint_number: sprintIdentifier, // Use the full string identifier
                        compliance_score: sprint.count > 0 ? sprint.compliance_score / sprint.count : 0,
                        quality_score: sprint.count > 0 ? sprint.quality_score / sprint.count : 0,
                        engagement_score: sprint.count > 0 ? sprint.engagement_score / sprint.count : 0,
                    };
                });

                setFullSprintData(formattedSprintData);

                setComplianceData({
                    labels: latestSprints,
                    datasets: [{ data: formattedSprintData.map(s => s.compliance_score) }],
                });

                setQualityData({
                    labels: latestSprints,
                    datasets: [{ data: formattedSprintData.map(s => s.quality_score) }],
                });

                setEngagementData({
                    labels: latestSprints,
                    datasets: [{ data: formattedSprintData.map(s => s.engagement_score) }],
                });

            } else {
                setComplianceData(initialChartData);
                setQualityData(initialChartData);
                setEngagementData(initialChartData);
                setFullSprintData([]);
            }
        };

        fetchLogs();
    }, [selectedUser]);

    return (
        <View style={commonPatterns.screenContainer}>
            <StatusBar barStyle="light-content" />
            <SafeAreaView style={screenStyles.safeAreaTop} edges={['top']}/>
            <CustomAppbar
                notificationIcon={STRINGS.ICON_NOTIFICATIONS_OUTLINE}
                profileIcon={STRINGS.ICON_PERSON_CIRCLE}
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
                    fullSprintData={fullSprintData}
                />
                <ChartsForm
                    label={STRINGS.QUALITY_CHART}
                    data={qualityData}
                    fullSprintData={fullSprintData}
                />
                <ChartsForm
                    label={STRINGS.ENGAGEMENT_CHART}
                    data={engagementData}
                    fullSprintData={fullSprintData}
                />
            </ScrollView>
        </View>
    );
}
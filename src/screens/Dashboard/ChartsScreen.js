import React, { useState, useEffect } from "react";
import {
    View,
    ScrollView,
    StatusBar,
    SafeAreaView
} from 'react-native';
import CustomAppbar from '../../components/CustomAppbar';
import CustomDropdown from '../../components/CustomDropdown';
import CustomButton from '../../components/CustomButton';
import ChartsForm from "../../components/ChartsForm";
import { getLogsByUser } from "../../firebase/logs";
import { calculateScoreAndPercentage } from "../../functions/logCalculations";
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
                        sprints[sprintName] = [];
                    }
                    sprints[sprintName].push(log);
                });

                const sortedSprints = Object.keys(sprints).sort((a, b) => {
                    const sprintA = parseInt(a.split(' ')[1]);
                    const sprintB = parseInt(b.split(' ')[1]);
                    return sprintB - sprintA;
                });

                const latestSprints = sortedSprints.slice(0, 6).reverse();

                const getScoresForCategory = (categoryScoreField) => {
                    return latestSprints.map(sprint => {
                        const sprintLogs = sprints[sprint];
                        return sprintLogs.reduce((total, log) => total + (log[categoryScoreField] || 0), 0);
                    });
                };

                const complianceScores = getScoresForCategory('complianceScore');
                const qualityScores = getScoresForCategory('qualityScore');
                const engagementScores = getScoresForCategory('engagementScore');

                setComplianceData({
                    labels: latestSprints,
                    datasets: [{ data: complianceScores, }],
                });

                setQualityData({
                    labels: latestSprints,
                    datasets: [{ data: qualityScores, }],
                });

                setEngagementData({
                    labels: latestSprints,
                    datasets: [{ data: engagementScores, }],
                });

            } else {
                setComplianceData(initialChartData);
                setQualityData(initialChartData);
                setEngagementData(initialChartData);
            }
        };

        fetchLogs();
    }, [selectedUser]);

    return (
        <View style={commonPatterns.screenContainer}>
            <StatusBar barStyle="light-content" />
            <SafeAreaView style={screenStyles.safeAreaTop} />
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
                />
                <ChartsForm
                    label={STRINGS.QUALITY_CHART}
                    data={qualityData}
                />
                <ChartsForm
                    label={STRINGS.ENGAGEMENT_CHART}
                    data={engagementData}
                />
            </ScrollView>
        </View>
    );
}
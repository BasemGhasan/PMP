import React, { useEffect, useState, useCallback } from "react";
import {
    View,
    KeyboardAvoidingView,
    Platform,
    StatusBar,
    SafeAreaView
} from 'react-native';
import CustomButton from '../../components/CustomButton';
import LogForm from '../../components/LogForm';
import CustomOverlay from '../../components/CustomOverlay';
import {
    colors,
    screenStyles,
    commonPatterns,
    STRINGS,
    commonStyles,
} from '../../importing-tokens';
import useAuthForm from "../../Hooks/useAuthForm";
import * as Yup from "yup";
import { useAuth } from "../../Hooks/useAuth";
import { getUsersByRole, getUsersInTeam } from "../../firebase/users";
import { createLog, getLogsInSprint } from "../../firebase/logs";
import { calculateScoreAndPercentage } from "../../functions/logCalculations";

export default function SubmitLogsScreen() {
    const { user } = useAuth();
    const [isOverlayVisible, setOverlayVisible] = useState(false);
    const [memberOptions, setMemberOptions] = useState([]);

    const sprint = STRINGS.SPRINT_NUM.split(' ')[1];
    const formattedDate = new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }).replace(',', '');

    const fetchUsersAndLogs = useCallback(async () => {
        if (user) {
            try {
                let users = [];
                if (user.role === 'admin') {
                    users = await getUsersByRole('team member');
                } else if (user.role === 'manager') {
                    const teamMembers = await getUsersInTeam(user.team);
                    users = teamMembers.filter(member => member.id !== user.id);
                }

                const logs = await getLogsInSprint(sprint);
                const submittedUserIds = logs.map(log => log[STRINGS.FIELD_TEAM_MEMBER]);
                const availableUsers = users.filter(u => !submittedUserIds.includes(u.id));

                const options = availableUsers.map(u => ({ label: u.fullName, value: u.id }));
                setMemberOptions(options);
            } catch (error) {
                console.error("Failed to fetch users:", error);
            }
        }
    }, [user, sprint]);

    useEffect(() => {
        fetchUsersAndLogs();
    }, [fetchUsersAndLogs]);

    const validationSchema = Yup.object().shape({
        [STRINGS.FIELD_TEAM_MEMBER]: Yup.string().required(STRINGS.FIELD_REQUIRED_MESSAGE),
        [STRINGS.FIELD_COMPLIANCE_PR_CREATION]: Yup.string().required(STRINGS.FIELD_REQUIRED_MESSAGE),
        [STRINGS.FIELD_COMPLIANCE_PR_NOTIFICATION]: Yup.string().required(STRINGS.FIELD_REQUIRED_MESSAGE),
        [STRINGS.FIELD_COMPLIANCE_TICKET_CREATION]: Yup.string().required(STRINGS.FIELD_REQUIRED_MESSAGE),
        [STRINGS.FIELD_COMPLIANCE_TICKET_DAY_END_UPDATE]: Yup.string().required(STRINGS.FIELD_REQUIRED_MESSAGE),
        [STRINGS.FIELD_QUALITY_UNIT_TEST]: Yup.string().required(STRINGS.FIELD_REQUIRED_MESSAGE),
        [STRINGS.FIELD_QUALITY_FREE_FORM_CODE_SMELLS]: Yup.string().required(STRINGS.FIELD_REQUIRED_MESSAGE),
        [STRINGS.FIELD_ENGAGEMENT_PARTICIPATION]: Yup.string().required(STRINGS.FIELD_REQUIRED_MESSAGE),
        [STRINGS.FIELD_ENGAGEMENT_COLLABORATION]: Yup.string().required(STRINGS.FIELD_REQUIRED_MESSAGE),
        [STRINGS.FIELD_METRICS_STORY_COMPLETION]: Yup.number().typeError(STRINGS.METRICS_INPUT_TYPE_ERROR_MESSAGE).required(STRINGS.FIELD_REQUIRED_MESSAGE),
        [STRINGS.FIELD_METRICS_STORY_POINT_COMPLETION]: Yup.number().typeError(STRINGS.METRICS_INPUT_TYPE_ERROR_MESSAGE).required(STRINGS.FIELD_REQUIRED_MESSAGE),
        [STRINGS.FIELD_METRICS_DEV_PRACTICE_COMPLETION]: Yup.number().typeError(STRINGS.METRICS_INPUT_TYPE_ERROR_MESSAGE).required(STRINGS.FIELD_REQUIRED_MESSAGE),
    });

    const formik = useAuthForm({
        initialValues: {
            [STRINGS.FIELD_TEAM_MEMBER]: '',
            [STRINGS.FIELD_COMPLIANCE_PR_CREATION]: '',
            [STRINGS.FIELD_NOTES_PR_CREATION]: '',
            [STRINGS.FIELD_COMPLIANCE_PR_NOTIFICATION]: '',
            [STRINGS.FIELD_NOTES_PR_NOTIFICATION]: '',
            [STRINGS.FIELD_COMPLIANCE_TICKET_CREATION]: '',
            [STRINGS.FIELD_NOTES_TICKET_CREATION]: '',
            [STRINGS.FIELD_COMPLIANCE_TICKET_DAY_END_UPDATE]: '',
            [STRINGS.FIELD_NOTES_TICKET_DAY_END_UPDATE]: '',
            [STRINGS.FIELD_QUALITY_UNIT_TEST]: '',
            [STRINGS.FIELD_NOTES_UNIT_TEST]: '',
            [STRINGS.FIELD_QUALITY_FREE_FORM_CODE_SMELLS]: '',
            [STRINGS.FIELD_NOTES_FREE_FORM_CODE_SMELLS]: '',
            [STRINGS.FIELD_ENGAGEMENT_PARTICIPATION]: '',
            [STRINGS.FIELD_NOTES_PARTICIPATION]: '',
            [STRINGS.FIELD_ENGAGEMENT_COLLABORATION]: '',
            [STRINGS.FIELD_NOTES_COLLABORATION]: '',
            [STRINGS.FIELD_METRICS_STORY_COMPLETION]: '',
            [STRINGS.FIELD_METRICS_STORY_POINT_COMPLETION]: '',
            [STRINGS.FIELD_METRICS_DEV_PRACTICE_COMPLETION]: '',
        },
        validationSchema: validationSchema,
        onSubmit: async (values, { resetForm }) => {
            try {
                // Calculate scores and percentages
                const section1Values = [
                    values[STRINGS.FIELD_COMPLIANCE_PR_CREATION],
                    values[STRINGS.FIELD_COMPLIANCE_PR_NOTIFICATION],
                    values[STRINGS.FIELD_COMPLIANCE_TICKET_CREATION],
                    values[STRINGS.FIELD_COMPLIANCE_TICKET_DAY_END_UPDATE],
                ];
                const { score: section1Score, percentage: section1Percentage } = calculateScoreAndPercentage(
                    section1Values,
                    STRINGS.PROCESS_COMPLIANCE_OPTIONS,
                    5
                );

                const section2Values = [
                    values[STRINGS.FIELD_QUALITY_UNIT_TEST],
                    values[STRINGS.FIELD_QUALITY_FREE_FORM_CODE_SMELLS],
                ];
                const { score: section2Score, percentage: section2Percentage } = calculateScoreAndPercentage(
                    section2Values,
                    STRINGS.CODE_QUALITY_OPTIONS,
                    5
                );

                const section3Values = [
                    values[STRINGS.FIELD_ENGAGEMENT_PARTICIPATION],
                    values[STRINGS.FIELD_ENGAGEMENT_COLLABORATION],
                ];
                const { score: section3Score, percentage: section3Percentage } = calculateScoreAndPercentage(
                    section3Values,
                    STRINGS.ENGAGEMENT_OPTIONS,
                    5
                );

                const logData = {
                    ...values,
                    sprint: sprint,
                    submittedBy: user.id,
                    createdAt: new Date(),
                    complianceScore: section1Score,
                    compliancePercentage: section1Percentage,
                    qualityScore: section2Score,
                    qualityPercentage: section2Percentage,
                    engagementScore: section3Score,
                    engagementPercentage: section3Percentage,
                };

                await createLog(logData);
                setOverlayVisible(true);
                resetForm();
                await fetchUsersAndLogs();
            } catch (error) {
                console.error("Error submitting log:", error);
            }
        },
    });

    return (
        <View style={commonPatterns.screenContainer}>
            <StatusBar
                barStyle="light-content"
            />
            <SafeAreaView style={screenStyles.safeAreaTop} />
            <KeyboardAvoidingView
                style={screenStyles.keyboardAvoidingView}
                behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
            >
                <LogForm
                    showSprintInfo={true}
                    isEditMode={false}
                    formik={formik}
                    memberOptions={memberOptions}
                    sprintDate={formattedDate}
                />
                <View
                    style={screenStyles.CreateUserBtnContainer}
                >
                    <CustomButton
                        title={STRINGS.SUBMIT_LOG_LABEL}
                        textStyle={commonStyles.labelStyle}
                        style={screenStyles.CreateUserBtns}
                        backgroundColor={colors.primary}
                        onPress={formik.handleSubmit}
                        loading={formik.isSubmitting}
                    />
                </View>
                <CustomOverlay
                    visible={isOverlayVisible}
                    onClose={() => setOverlayVisible(false)}
                    headerTitle={STRINGS.SUCCESS_LOG_SUBMIT_TITLE}
                    headerTitleStyle={screenStyles.successHeaderText}
                    button1Title={STRINGS.CONTINUE_LABEL}
                    button1OnPress={() => setOverlayVisible(false)}
                >
                </CustomOverlay>
            </KeyboardAvoidingView>
        </View>
    );
}
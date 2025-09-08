import React, { useState, useEffect } from "react";
import {
    View,
    KeyboardAvoidingView,
    Platform,
    StatusBar,
    SafeAreaView,
    ActivityIndicator,
    Text
} from 'react-native';
import { useRoute } from '@react-navigation/native';
import { CustomButton, CustomAppbar, LogForm, CustomOverlay } from '../../components';
import {
    colors,
    screenStyles,
    commonPatterns,
    STRINGS,
    commonStyles,
} from '../../importing-tokens';
import useAuthForm from "../../Hooks/useAuthForm";
import * as Yup from "yup";
import { calculateScoreAndPercentage } from "../../functions/logCalculations";
import { getLogsInSprint, deleteLog } from '../../firebase/logs';
import { getUser, getUsersInTeam } from '../../firebase/users';
import { useAuth } from '../../Hooks/useAuth';

export default function EditLogsScreen({ navigation }) {
    const route = useRoute();
    const { user } = useAuth();
    const { sprintNumber } = route.params;
    const isTeamMember = user?.role === 'team member';
    const [isOverlayVisible, setOverlayVisible] = useState(false);
    const [logs, setLogs] = useState([]);
    const [teamMemberOptions, setTeamMemberOptions] = useState([]);
    const [loading, setLoading] = useState(true);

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
        onSubmit: (values) => {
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
                complianceScore: section1Score,
                compliancePercentage: section1Percentage,
                qualityScore: section2Score,
                qualityPercentage: section2Percentage,
                engagementScore: section3Score,
                engagementPercentage: section3Percentage,
            };

            console.log("Updated log data:", logData);
            setOverlayVisible(true);
        },
    });

    useEffect(() => {
        const fetchData = async () => {
            setLoading(true);
            try {
                let sprintLogs = await getLogsInSprint(sprintNumber);

                if (user && user.role === 'manager') {
                    const teamMembers = await getUsersInTeam(user.team);
                    const teamMemberIds = teamMembers.map(member => member.id);
                    sprintLogs = sprintLogs.filter(log => teamMemberIds.includes(log.teamMember));
                }
                
                setLogs(sprintLogs);

                if (isTeamMember) {
                    const userLog = sprintLogs.find(log => log.teamMember === user.id);
                    if (userLog) {
                        formik.setValues(userLog);
                    }
                    setTeamMemberOptions([{ label: user.fullName, value: user.id }]);
                } else {
                    const userIds = [...new Set(sprintLogs.map(log => log.teamMember))];
                    const usersPromises = userIds.map(userId => getUser(userId));
                    const users = await Promise.all(usersPromises);

                    const options = users.filter(user => user).map(user => ({
                        label: user.fullName,
                        value: user.id,
                    }));
                    setTeamMemberOptions(options);
                }
            } catch (error) {
                console.error("Error fetching data for EditLogsScreen:", error);
            } finally {
                setLoading(false);
            }
        };

        if (user) {
            fetchData();
        }
    }, [sprintNumber, user]);

    useEffect(() => {
        if (!isTeamMember) {
            const selectedLog = logs.find(log => log.teamMember === formik.values[STRINGS.FIELD_TEAM_MEMBER]);
            if (selectedLog) {
                formik.setValues(selectedLog);
            }
        }
    }, [formik.values[STRINGS.FIELD_TEAM_MEMBER], isTeamMember, logs]);

    if (loading) {
        return (
            <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center', backgroundColor: colors.background }}>
                <ActivityIndicator size="large" color={colors.primary} />
                <Text style={commonStyles.labelStyle}>{STRINGS.LOADING_SPRINT_DETAILS}</Text>
            </View>
        );
    }

    return (
        <View style={commonPatterns.screenContainer}>
            <StatusBar barStyle="light-content" />
            <SafeAreaView style={screenStyles.safeAreaTop} />
            <KeyboardAvoidingView
                style={screenStyles.keyboardAvoidingView}
                behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
            >
                <View style={commonStyles.flexRowSpaceBetween}>
                    <CustomAppbar
                        title={isTeamMember ? `Sprint Review - Sprint #${sprintNumber}` : `${STRINGS.EDIT_LOG} - Sprint #${sprintNumber}`}
                        backIcon={STRINGS.ICON_CHEVRON_BACK}
                        onBackPress={() => navigation.goBack()}
                    />
                </View>
                <LogForm
                    showSprintInfo={false}
                    isEditMode={true}
                    formik={formik}
                    memberOptions={teamMemberOptions}
                    onDelete={async () => {
                        const selectedLog = logs.find(log => log.teamMember === formik.values[STRINGS.FIELD_TEAM_MEMBER]);
                        if (selectedLog) {
                            await deleteLog(selectedLog.id);
                            navigation.goBack();
                        }
                    }}
                    readOnly={isTeamMember}
                    hideUserDropdown={isTeamMember}
                />
                {!isTeamMember && (
                    <View style={screenStyles.CreateUserBtnContainer}>
                        <CustomButton
                            title={STRINGS.SAVE_CHANGES}
                            textStyle={commonStyles.labelStyle}
                            style={screenStyles.CreateUserBtns}
                            backgroundColor={colors.primary}
                            onPress={formik.handleSubmit}
                        />
                        <CustomButton
                            title={STRINGS.OVERLAY_CANCEL_BUTTON}
                            textStyle={commonStyles.labelStyle}
                            style={screenStyles.CreateUserBtns}
                            backgroundColor={colors.white}
                            textColor={colors.darkText}
                            onPress={() => navigation.goBack()}
                        />
                    </View>
                )}
                <CustomOverlay
                    visible={isOverlayVisible}
                    onClose={() => setOverlayVisible(false)}
                    headerTitle={STRINGS.SUCCESS_LOG_UPDATE_TITLE}
                    headerTitleStyle={screenStyles.successHeaderText}
                    button1Title={STRINGS.CONTINUE_LABEL}
                    button1OnPress={() => setOverlayVisible(false)}
                />
            </KeyboardAvoidingView>
        </View>
    );
}

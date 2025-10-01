import React, { useState, useEffect } from "react";
import {
    View,
    KeyboardAvoidingView,
    Platform,
    StatusBar,
    ActivityIndicator,
    Text
} from 'react-native';
import { SafeAreaView } from "react-native-safe-area-context";
import { useRoute } from '@react-navigation/native';
import { CustomButton, CustomAppbar, LogForm, CustomOverlay } from '../../components';
import {
    colors,
    screenStyles,
    commonPatterns,
    CONSTANTS,
    commonStyles,
} from '../../design';
import useAuthForm from "../../../hooks/useAuthForm";
import * as Yup from "yup";
import { calculateScoreAndPercentage } from "../../../utils/logCalculations";
import { getUser, getUsersInTeam } from '../../../network/usersService';
import { useAuth } from '../authentication/context/useAuth';
import { useLogs } from "./context/useLogs";

export default function EditLogsScreen({ navigation }) {
    const route = useRoute();
    const { user } = useAuth();
    const { sprintNumber } = route.params;
    const { logs: allLogs, loading, updateLog, deleteLog } = useLogs();
    const isTeamMember = user?.role === CONSTANTS.ROLE_TEAM_MEMBER;
    const [isOverlayVisible, setOverlayVisible] = useState(false);
    const [teamMemberOptions, setTeamMemberOptions] = useState([]);

    const validationSchema = Yup.object().shape({
        [CONSTANTS.FIELD_TEAM_MEMBER]: Yup.string().required(CONSTANTS.FIELD_REQUIRED_MESSAGE),
        [CONSTANTS.FIELD_COMPLIANCE_PR_CREATION]: Yup.string().required(CONSTANTS.FIELD_REQUIRED_MESSAGE),
        [CONSTANTS.FIELD_COMPLIANCE_PR_NOTIFICATION]: Yup.string().required(CONSTANTS.FIELD_REQUIRED_MESSAGE),
        [CONSTANTS.FIELD_COMPLIANCE_TICKET_CREATION]: Yup.string().required(CONSTANTS.FIELD_REQUIRED_MESSAGE),
        [CONSTANTS.FIELD_COMPLIANCE_TICKET_DAY_END_UPDATE]: Yup.string().required(CONSTANTS.FIELD_REQUIRED_MESSAGE),
        [CONSTANTS.FIELD_QUALITY_UNIT_TEST]: Yup.string().required(CONSTANTS.FIELD_REQUIRED_MESSAGE),
        [CONSTANTS.FIELD_QUALITY_FREE_FORM_CODE_SMELLS]: Yup.string().required(CONSTANTS.FIELD_REQUIRED_MESSAGE),
        [CONSTANTS.FIELD_ENGAGEMENT_PARTICIPATION]: Yup.string().required(CONSTANTS.FIELD_REQUIRED_MESSAGE),
        [CONSTANTS.FIELD_ENGAGEMENT_COLLABORATION]: Yup.string().required(CONSTANTS.FIELD_REQUIRED_MESSAGE),
        [CONSTANTS.FIELD_METRICS_STORY_COMPLETION]: Yup.number().typeError(CONSTANTS.METRICS_INPUT_TYPE_ERROR_MESSAGE),
        [CONSTANTS.FIELD_METRICS_STORY_POINT_COMPLETION]: Yup.number().typeError(CONSTANTS.METRICS_INPUT_TYPE_ERROR_MESSAGE),
        [CONSTANTS.FIELD_METRICS_DEV_PRACTICE_COMPLETION]: Yup.number().typeError(CONSTANTS.METRICS_INPUT_TYPE_ERROR_MESSAGE),
    });

    const formik = useAuthForm({
        initialValues: {
            [CONSTANTS.FIELD_TEAM_MEMBER]: '',
            [CONSTANTS.FIELD_COMPLIANCE_PR_CREATION]: '',
            [CONSTANTS.FIELD_NOTES_PR_CREATION]: '',
            [CONSTANTS.FIELD_COMPLIANCE_PR_NOTIFICATION]: '',
            [CONSTANTS.FIELD_NOTES_PR_NOTIFICATION]: '',
            [CONSTANTS.FIELD_COMPLIANCE_TICKET_CREATION]: '',
            [CONSTANTS.FIELD_NOTES_TICKET_CREATION]: '',
            [CONSTANTS.FIELD_COMPLIANCE_TICKET_DAY_END_UPDATE]: '',
            [CONSTANTS.FIELD_NOTES_TICKET_DAY_END_UPDATE]: '',
            [CONSTANTS.FIELD_QUALITY_UNIT_TEST]: '',
            [CONSTANTS.FIELD_NOTES_UNIT_TEST]: '',
            [CONSTANTS.FIELD_QUALITY_FREE_FORM_CODE_SMELLS]: '',
            [CONSTANTS.FIELD_NOTES_FREE_FORM_CODE_SMELLS]: '',
            [CONSTANTS.FIELD_ENGAGEMENT_PARTICIPATION]: '',
            [CONSTANTS.FIELD_NOTES_PARTICIPATION]: '',
            [CONSTANTS.FIELD_ENGAGEMENT_COLLABORATION]: '',
            [CONSTANTS.FIELD_NOTES_COLLABORATION]: '',
            [CONSTANTS.FIELD_METRICS_STORY_COMPLETION]: '',
            [CONSTANTS.FIELD_METRICS_STORY_POINT_COMPLETION]: '',
            [CONSTANTS.FIELD_METRICS_DEV_PRACTICE_COMPLETION]: '',
        },
        validationSchema: validationSchema,
        onSubmit: async (values) => {
            const section1Values = [
                values[CONSTANTS.FIELD_COMPLIANCE_PR_CREATION],
                values[CONSTANTS.FIELD_COMPLIANCE_PR_NOTIFICATION],
                values[CONSTANTS.FIELD_COMPLIANCE_TICKET_CREATION],
                values[CONSTANTS.FIELD_COMPLIANCE_TICKET_DAY_END_UPDATE],
            ];
            const { score: section1Score, percentage: section1Percentage } = calculateScoreAndPercentage(
                section1Values,
                CONSTANTS.PROCESS_COMPLIANCE_OPTIONS,
                5
            );

            const section2Values = [
                values[CONSTANTS.FIELD_QUALITY_UNIT_TEST],
                values[CONSTANTS.FIELD_QUALITY_FREE_FORM_CODE_SMELLS],
            ];
            const { score: section2Score, percentage: section2Percentage } = calculateScoreAndPercentage(
                section2Values,
                CONSTANTS.CODE_QUALITY_OPTIONS,
                5
            );

            const section3Values = [
                values[CONSTANTS.FIELD_ENGAGEMENT_PARTICIPATION],
                values[CONSTANTS.FIELD_ENGAGEMENT_COLLABORATION],
            ];
            const { score: section3Score, percentage: section3Percentage } = calculateScoreAndPercentage(
                section3Values,
                CONSTANTS.ENGAGEMENT_OPTIONS,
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

            await updateLog(logData, logData.id);
            setOverlayVisible(true);
        },
    });


    useEffect(() => {
        const sprintLogs = allLogs.filter(log => log.sprint === sprintNumber);

        if (isTeamMember) {
            const userLog = sprintLogs.find(log => log.teamMember === user.id);
            if (userLog) {
                formik.setValues(userLog);
            }
            setTeamMemberOptions([{ label: user.fullName, value: user.id }]);
        } else {
            const fetchUsers = async () => {
                const userIds = [...new Set(sprintLogs.map(log => log.teamMember))];
                const usersPromises = userIds.map(userId => getUser(userId));
                const users = await Promise.all(usersPromises);
                const options = users.filter(Boolean).map(user => ({
                    label: user.fullName,
                    value: user.id,
                }));
                setTeamMemberOptions(options);
            };
            fetchUsers();
        }
    }, [allLogs, sprintNumber, isTeamMember, user]);

    useEffect(() => {
        if (!isTeamMember) {
            const sprintLogs = allLogs.filter(log => log.sprint === sprintNumber);
            const selectedLog = sprintLogs.find(log => log.teamMember === formik.values[CONSTANTS.FIELD_TEAM_MEMBER]);
            if (selectedLog) {
                formik.setValues(selectedLog);
            }
        }
    }, [formik.values[CONSTANTS.FIELD_TEAM_MEMBER], isTeamMember, allLogs, sprintNumber]);

    if (loading) {
        return (
            <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center', backgroundColor: colors.background }}>
                <ActivityIndicator size="large" color={colors.primary} />
                <Text style={commonStyles.labelStyle}>{CONSTANTS.LOADING_SPRINT_DETAILS}</Text>
            </View>
        );
    }

    return (
        <View style={commonPatterns.screenContainer}>
            <StatusBar barStyle="light-content" />
            <SafeAreaView style={screenStyles.safeAreaTop} edges={['top']}/>
            <KeyboardAvoidingView
                style={screenStyles.keyboardAvoidingView}
                behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
            >
                <View style={commonStyles.flexRowSpaceBetween}>
                    <CustomAppbar
                        title={isTeamMember ? `Sprint Review - Sprint #${sprintNumber}` : `${CONSTANTS.EDIT_LOG} - Sprint #${sprintNumber}`}
                        backIcon={CONSTANTS.ICON_CHEVRON_BACK}
                        onBackPress={() => navigation.goBack()}
                    />
                </View>
                <LogForm
                    showSprintInfo={false}
                    isEditMode={true}
                    formik={formik}
                    memberOptions={teamMemberOptions}
                    onDelete={async () => {
                        const sprintLogs = allLogs.filter(log => log.sprint === sprintNumber);
                        const selectedLog = sprintLogs.find(log => log.teamMember === formik.values[CONSTANTS.FIELD_TEAM_MEMBER]);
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
                            title={CONSTANTS.SAVE_CHANGES}
                            textStyle={commonStyles.labelStyle}
                            style={screenStyles.CreateUserBtns}
                            backgroundColor={colors.primary}
                            onPress={formik.handleSubmit}
                            loading={formik.isSubmitting}
                        />
                        <CustomButton
                            title={CONSTANTS.OVERLAY_CANCEL_BUTTON}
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
                    headerTitle={CONSTANTS.SUCCESS_LOG_UPDATE_TITLE}
                    headerTitleStyle={screenStyles.successHeaderText}
                    button1Title={CONSTANTS.CONTINUE_LABEL}
                    button1OnPress={() => setOverlayVisible(false)}
                />
            </KeyboardAvoidingView>
        </View>
    );
}

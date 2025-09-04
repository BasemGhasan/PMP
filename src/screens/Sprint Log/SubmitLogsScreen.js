import React, { useEffect, useState } from "react";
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
import { createLog, getLogForUserInSprint } from "../../firebase/logs";

export default function SubmitLogsScreen() {
    const { user } = useAuth();
    const [isOverlayVisible, setOverlayVisible] = useState(false);
    const [memberOptions, setMemberOptions] = useState([]);

    const sprint = STRINGS.SPRINT_NUM.split(' ')[1];
    const formattedDate = new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }).replace(',', '');

    useEffect(() => {
        if (user) {
            const fetchUsers = async () => {
                try {
                    let users = [];
                    if (user.role === 'admin') {
                        users = await getUsersByRole('team member');
                    } else if (user.role === 'manager') {
                        const teamMembers = await getUsersInTeam(user.team);
                        users = teamMembers.filter(member => member.id !== user.id);
                    }
                    const options = users.map(u => ({ label: u.fullName, value: u.id }));
                    setMemberOptions(options);
                } catch (error) {
                    console.error("Failed to fetch users:", error);
                }
            };
            fetchUsers();
        }
    }, [user]);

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
                await createLog({
                    ...values,
                    sprint: sprint,
                    submittedBy: user.id,
                    createdAt: new Date(),
                });
                setOverlayVisible(true);
                resetForm();
            } catch (error) {
                console.error("Error submitting log:", error);
            }
        },
    });

    useEffect(() => {
        const checkDuplicate = async () => {
            const selectedUserId = formik.values[STRINGS.FIELD_TEAM_MEMBER];
            if (selectedUserId) {
                const isDuplicate = await getLogForUserInSprint(sprint, selectedUserId);
                if (isDuplicate) {
                    formik.setFieldError(STRINGS.FIELD_TEAM_MEMBER, STRINGS.DUPLICATE_LOG_ERROR_MESSAGE);
                } else {
                    formik.setFieldError(STRINGS.FIELD_TEAM_MEMBER, undefined);
                }
            }
        };
        checkDuplicate();
    }, [formik.values[STRINGS.FIELD_TEAM_MEMBER]]);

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
                <LogForm showSprintInfo={true} isEditMode={false} formik={formik} memberOptions={memberOptions} sprintDate={formattedDate} />
                <View
                    style={screenStyles.CreateUserBtnContainer}
                >
                    <CustomButton
                        title={STRINGS.SUBMIT_LOG_LABEL}
                        textStyle={commonStyles.labelStyle}
                        style={screenStyles.CreateUserBtns}
                        backgroundColor={colors.primary}
                        onPress={formik.handleSubmit}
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
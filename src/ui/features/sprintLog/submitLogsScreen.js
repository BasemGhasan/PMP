import React, { useEffect, useState } from "react";
import {
    View,
    KeyboardAvoidingView,
    Platform,
    StatusBar
} from 'react-native';
import { SafeAreaView } from "react-native-safe-area-context";
import CustomButton from '../../components/forms/customButton';
import LogForm from '../../components/forms/logForm';
import CustomOverlay from '../../components/primitives/customOverlay';
import {
    colors,
    screenStyles,
    commonPatterns,
    CONSTANTS,
    commonStyles,
} from '../../design';
import useAuthForm from "../../../hooks/useAuthForm";
import * as Yup from "yup";
import { useAuth } from "../authentication/context/useAuth";
import useMemberOptions from "../../../hooks/useMemberOptions";
import { useLogs } from "./context/useLogs";
import { calculateScoreAndPercentage } from "../../../utils/logCalculations";

export default function SubmitLogsScreen() {
    const { user } = useAuth();
    const { addLog } = useLogs();
    const [isOverlayVisible, setOverlayVisible] = useState(false);
    const [availableMemberOptions, setAvailableMemberOptions] = useState([]);
    const [filteredSprintOptions, setFilteredSprintOptions] = useState(CONSTANTS.SPRINT_OPTIONS);
    const [submissionCount, setSubmissionCount] = useState(0); // To trigger re-fetch
    
    // 1. Get the base list of members from our new hook
    const allMemberOptions = useMemberOptions({ includeSelf: false });

    const formattedDate = new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }).replace(',', '');

    const validationSchema = Yup.object().shape({
        [CONSTANTS.FIELD_SPRINT]: Yup.string().required(CONSTANTS.FIELD_REQUIRED_MESSAGE),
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
            [CONSTANTS.FIELD_SPRINT]: '',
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
        onSubmit: async (values, { resetForm }) => {
            try {
                // Calculate scores and percentages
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
                    submittedBy: user.id,
                    submitterRole: user.role, // Add submitter role for ID generation
                    teamId: user.role === CONSTANTS.ROLE_ADMIN ? 'admin' : (user.teamId || user.team), // Handle admin teamId
                    createdAt: new Date(),
                    complianceScore: section1Score,
                    compliancePercentage: section1Percentage,
                    qualityScore: section2Score,
                    qualityPercentage: section2Percentage,
                    engagementScore: section3Score,
                    engagementPercentage: section3Percentage,
                };

                await addLog(logData);
                setOverlayVisible(true);
                resetForm();
                // Manually trigger the useEffect to re-filter the user list
                setSubmissionCount(count => count + 1); 
            } catch (error) {
                console.error(CONSTANTS.SUBMIT_LOG_ERROR, error);
            }
        },
    });

    return (
        <View style={commonPatterns.screenContainer}>
            <StatusBar
                barStyle="light-content"
            />
            <KeyboardAvoidingView
                style={screenStyles.keyboardAvoidingView}
                behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
            >
                <LogForm
                    showSprintInfo={true}
                    isEditMode={false}
                    formik={formik}
                    allMemberOptions={allMemberOptions}
                    memberOptions={availableMemberOptions}
                    setAvailableMemberOptions={setAvailableMemberOptions}
                    sprintOptions={filteredSprintOptions}
                    setFilteredSprintOptions={setFilteredSprintOptions}
                    submissionCount={submissionCount}
                    user={user}
                    sprintDate={formattedDate}
                />
                <View
                    style={screenStyles.CreateUserBtnContainer}
                >
                    <CustomButton
                        title={CONSTANTS.SUBMIT_LOG_LABEL}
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
                    headerTitle={CONSTANTS.SUCCESS_LOG_SUBMIT_TITLE}
                    headerTitleStyle={screenStyles.successHeaderText}
                    button1Title={CONSTANTS.CONTINUE_LABEL}
                    button1OnPress={() => setOverlayVisible(false)}
                >
                </CustomOverlay>
            </KeyboardAvoidingView>
        </View>
    );
}
import React, { useEffect, useState } from "react";
import {
    View,
    KeyboardAvoidingView,
    Platform,
    StatusBar
} from 'react-native';
import { SafeAreaView } from "react-native-safe-area-context";
import CustomButton from '../../components/ui/customButton';
import LogForm from '../../components/forms/logForm';
import CustomOverlay from '../../components/ui/customOverlay';
import {
    colors,
    screenStyles,
    commonPatterns,
    STRINGS,
    commonStyles,
} from '../../design/tokens';
import useAuthForm from "../../hooks/useAuthForm";
import * as Yup from "yup";
import { useAuth } from "../../contexts/useAuth";
import useMemberOptions from "../../hooks/useMemberOptions"; // Import the new hook
import { createLog, getLogsInSprint, getLogsByUser } from "../../services/logsService";
import { calculateScoreAndPercentage } from "../../services/logCalculationsService";

export default function SubmitLogsScreen() {
    const { user } = useAuth();
    const [isOverlayVisible, setOverlayVisible] = useState(false);
    const [availableMemberOptions, setAvailableMemberOptions] = useState([]);
    const [filteredSprintOptions, setFilteredSprintOptions] = useState(STRINGS.SPRINT_OPTIONS);
    const [submissionCount, setSubmissionCount] = useState(0); // To trigger re-fetch
    
    // 1. Get the base list of members from our new hook
    const allMemberOptions = useMemberOptions({ includeSelf: false });

    const formattedDate = new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }).replace(',', '');

    const validationSchema = Yup.object().shape({
        [STRINGS.FIELD_SPRINT_NUM]: Yup.string().required(STRINGS.FIELD_REQUIRED_MESSAGE),
        [STRINGS.FIELD_TEAM_MEMBER]: Yup.string().required(STRINGS.FIELD_REQUIRED_MESSAGE),
        [STRINGS.FIELD_COMPLIANCE_PR_CREATION]: Yup.string().required(STRINGS.FIELD_REQUIRED_MESSAGE),
        [STRINGS.FIELD_COMPLIANCE_PR_NOTIFICATION]: Yup.string().required(STRINGS.FIELD_REQUIRED_MESSAGE),
        [STRINGS.FIELD_COMPLIANCE_TICKET_CREATION]: Yup.string().required(STRINGS.FIELD_REQUIRED_MESSAGE),
        [STRINGS.FIELD_COMPLIANCE_TICKET_DAY_END_UPDATE]: Yup.string().required(STRINGS.FIELD_REQUIRED_MESSAGE),
        [STRINGS.FIELD_QUALITY_UNIT_TEST]: Yup.string().required(STRINGS.FIELD_REQUIRED_MESSAGE),
        [STRINGS.FIELD_QUALITY_FREE_FORM_CODE_SMELLS]: Yup.string().required(STRINGS.FIELD_REQUIRED_MESSAGE),
        [STRINGS.FIELD_ENGAGEMENT_PARTICIPATION]: Yup.string().required(STRINGS.FIELD_REQUIRED_MESSAGE),
        [STRINGS.FIELD_ENGAGEMENT_COLLABORATION]: Yup.string().required(STRINGS.FIELD_REQUIRED_MESSAGE),
        [STRINGS.FIELD_METRICS_STORY_COMPLETION]: Yup.number().typeError(STRINGS.METRICS_INPUT_TYPE_ERROR_MESSAGE),
        [STRINGS.FIELD_METRICS_STORY_POINT_COMPLETION]: Yup.number().typeError(STRINGS.METRICS_INPUT_TYPE_ERROR_MESSAGE),
        [STRINGS.FIELD_METRICS_DEV_PRACTICE_COMPLETION]: Yup.number().typeError(STRINGS.METRICS_INPUT_TYPE_ERROR_MESSAGE),
    });

    const formik = useAuthForm({
        initialValues: {
            [STRINGS.FIELD_SPRINT_NUM]: '',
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
                    sprint: values[STRINGS.FIELD_SPRINT_NUM],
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
                // Manually trigger the useEffect to re-filter the user list
                setSubmissionCount(count => count + 1); 
            } catch (error) {
                console.error(STRINGS.SUBMIT_LOG_ERROR, error);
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
import React from "react";
import {
    View,
    KeyboardAvoidingView,
    Platform,
    StatusBar,
    SafeAreaView
} from 'react-native';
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

export default function EditLogsScreen({navigation}) {
    const [isOverlayVisible, setOverlayVisible] = React.useState(false);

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
            console.log(values);
            setOverlayVisible(true);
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
                <View style={commonStyles.flexRowSpaceBetween}>
                    <CustomAppbar
                        title={STRINGS.EDIT_LOG}
                        backIcon={STRINGS.ICON_CHEVRON_BACK}
                    />
                </View>
                <LogForm showSprintInfo={false} isEditMode={true} formik={formik} />
                <View
                    style={screenStyles.CreateUserBtnContainer}
                >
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
                        onPress={()=> navigation.goBack()}
                    />
                </View>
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

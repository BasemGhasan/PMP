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
import useAuthForm from "../../forms/useAuthForm";
import * as Yup from "yup";

export default function EditLogsScreen() {
    const [isOverlayVisible, setOverlayVisible] = React.useState(false);

    const validationSchema = Yup.object().shape({
        teamMember: Yup.string().required(STRINGS.FIELD_REQUIRED_MESSAGE),
        compliance_prCreation: Yup.string().required(STRINGS.FIELD_REQUIRED_MESSAGE),
        compliance_prNotification: Yup.string().required(STRINGS.FIELD_REQUIRED_MESSAGE),
        compliance_ticketCreation: Yup.string().required(STRINGS.FIELD_REQUIRED_MESSAGE),
        compliance_ticketDayEndUpdate: Yup.string().required(STRINGS.FIELD_REQUIRED_MESSAGE),
        quality_unitTest: Yup.string().required(STRINGS.FIELD_REQUIRED_MESSAGE),
        quality_freeFormCodeSmells: Yup.string().required(STRINGS.FIELD_REQUIRED_MESSAGE),
        engagement_participation: Yup.string().required(STRINGS.FIELD_REQUIRED_MESSAGE),
        engagement_collaboration: Yup.string().required(STRINGS.FIELD_REQUIRED_MESSAGE),
        metrics_storyCompletion: Yup.number().typeError(STRINGS.METRICS_INPUT_TYPE_ERROR_MESSAGE).required(STRINGS.FIELD_REQUIRED_MESSAGE),
        metrics_storyPointCompletion: Yup.number().typeError(STRINGS.METRICS_INPUT_TYPE_ERROR_MESSAGE).required(STRINGS.FIELD_REQUIRED_MESSAGE),
        metrics_devPracticeCompletion: Yup.number().typeError(STRINGS.METRICS_INPUT_TYPE_ERROR_MESSAGE).required(STRINGS.FIELD_REQUIRED_MESSAGE),
    });

    const formik = useAuthForm({
        initialValues: {
            teamMember: '',
            compliance_prCreation: '',
            notes_prCreation: '',
            compliance_prNotification: '',
            notes_prNotification: '',
            compliance_ticketCreation: '',
            notes_ticketCreation: '',
            compliance_ticketDayEndUpdate: '',
            notes_ticketDayEndUpdate: '',
            quality_unitTest: '',
            notes_unitTest: '',
            quality_freeFormCodeSmells: '',
            notes_freeFormCodeSmells: '',
            engagement_participation: '',
            notes_participation: '',
            engagement_collaboration: '',
            notes_collaboration: '',
            metrics_storyCompletion: '',
            metrics_storyPointCompletion: '',
            metrics_devPracticeCompletion: '',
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
                        backIcon="chevron-back-outline"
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
                    />
                </View>
                <CustomOverlay
                    visible={isOverlayVisible}
                    onClose={() => setOverlayVisible(false)}
                    headerTitle={STRINGS.SUCCESS_LOG_UPDATE_TITLE}
                    headerTitleStyle={{color: colors.success}}
                    button1Title={STRINGS.CONTINUE_LABEL}
                    button1OnPress={() => setOverlayVisible(false)}
                />
            </KeyboardAvoidingView>
        </View>
    );
}

import * as React from 'react';
import {
    View,
    ScrollView,
    KeyboardAvoidingView,
    Platform,
    StatusBar,
    SafeAreaView,
    Text
} from 'react-native';
// Import components, styles, theme tokens, and patterns from their respective sources
import { Header, CustomInput, CustomButton, CustomLink, CustomAppbar, CustomOverlay } from '../../components';
import useAuthForm from '../../Hooks/useAuthForm';
import * as Yup from 'yup';
import { 
    colors,
    layout,
    spacing,
    screenStyles,
    commonPatterns,
    STRINGS
} from '../../importing-tokens';
import { Ionicons } from "@expo/vector-icons";
import { auth } from '../../../firebaseConfig';
import { signOut } from 'firebase/auth';

export default function EditProfileScreen({ navigation }) {
    const [isOverlayVisible, setOverlayVisible] = React.useState(false);
    const [isLogoutOverlayVisible, setLogoutOverlayVisible] = React.useState(false);

    const editProfileValidationSchema = Yup.lazy(values => {
        const { currentPassword, newPassword, confirmPassword } = values;
        const passwordFieldsFilled =
            currentPassword?.length > 0 || newPassword?.length > 0 || confirmPassword?.length > 0;

        return Yup.object().shape({
            [STRINGS.FIELD_FULL_NAME]: Yup.string().required(STRINGS.FULL_NAME_REQUIRED_MESSAGE),
            [STRINGS.FIELD_EMAIL]: Yup.string()
                .email(STRINGS.INVALID_EMAIL_MESSAGE)
                .required(STRINGS.EMAIL_REQUIRED_MESSAGE),
            [STRINGS.FIELD_CURRENT_PASSWORD]: passwordFieldsFilled
                ? Yup.string()
                    .min(8, STRINGS.PASSWORD_MIN_LENGTH_MESSAGE)
                    .required(STRINGS.PASSWORD_REQUIRED_MESSAGE)
                : Yup.string(),
            [STRINGS.FIELD_NEW_PASSWORD]: passwordFieldsFilled
                ? Yup.string()
                    .min(8, STRINGS.PASSWORD_MIN_LENGTH_MESSAGE)
                    .required(STRINGS.PASSWORD_REQUIRED_MESSAGE)
                : Yup.string(),
            [STRINGS.FIELD_CONFIRM_PASSWORD]: passwordFieldsFilled
                ? Yup.string()
                    .oneOf([Yup.ref(STRINGS.FIELD_NEW_PASSWORD), null], STRINGS.CONFIRM_PASSWORD_MATCH_MESSAGE)
                    .required(STRINGS.CONFIRM_PASSWORD_REQUIRED_MESSAGE)
                : Yup.string(),
        });
    });

    const formik = useAuthForm({
        initialValues: {
            [STRINGS.FIELD_FULL_NAME]: '',
            [STRINGS.FIELD_EMAIL]: '',
            [STRINGS.FIELD_CURRENT_PASSWORD]: '',
            [STRINGS.FIELD_NEW_PASSWORD]: '',
            [STRINGS.FIELD_CONFIRM_PASSWORD]: '',
        },
        validationSchema: editProfileValidationSchema,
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
            <CustomAppbar
                title={STRINGS.MANAGE_PROFILE_TITLE}
                backIcon={STRINGS.ICON_CHEVRON_BACK}
            />
            <KeyboardAvoidingView
                style={screenStyles.keyboardAvoidingView}
                behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
            >
                <ScrollView
                    contentContainerStyle={screenStyles.editProfileScrollContainer}
                    showsVerticalScrollIndicator={true}
                    keyboardShouldPersistTaps="handled"
                >
                    <View style={screenStyles.pfpContainer}>
                        <Ionicons
                            name={STRINGS.ICON_PERSON_CIRCLE_OUTLINE}
                            size={layout.icon.profile}
                            color={colors.darkText}
                        />
                    </View>
                    <CustomLink
                        text={STRINGS.CHANGE_LINK}
                        textStyle={screenStyles.changeBtn}
                        style={screenStyles.changeBtnContainer}
                    />
                    <View style={commonPatterns.horizontalPadding}>
                        <CustomInput
                            label={STRINGS.FULL_NAME_LABEL}
                            onChangeText={formik.handleChange(STRINGS.FIELD_FULL_NAME)}
                            onBlur={formik.handleBlur(STRINGS.FIELD_FULL_NAME)}
                            value={formik.values[STRINGS.FIELD_FULL_NAME]}
                            touched={formik.touched[STRINGS.FIELD_FULL_NAME]}
                            error={formik.errors[STRINGS.FIELD_FULL_NAME]}
                        />
                        <CustomInput
                            label={STRINGS.EMAIL_LABEL}
                            onChangeText={formik.handleChange(STRINGS.FIELD_EMAIL)}
                            onBlur={formik.handleBlur(STRINGS.FIELD_EMAIL)}
                            value={formik.values[STRINGS.FIELD_EMAIL]}
                            touched={formik.touched[STRINGS.FIELD_EMAIL]}
                            error={formik.errors[STRINGS.FIELD_EMAIL]}
                        />
                    </View>
                    <View style={screenStyles.passwordContainer}>
                        <Header 
                        title={STRINGS.CHANGE_PASSWORD_TITLE} 
                        style={commonPatterns.transparentSection}
                        titleStyle={screenStyles.passwordTitle}
                        />
                        <View style={commonPatterns.horizontalPadding}>
                            <CustomInput
                                label={STRINGS.CURRENT_PASSWORD_LABEL}
                                labelStyle={screenStyles.darkLabel}
                                placeholder={STRINGS.CURRENT_PASSWORD_PLACEHOLDER}
                                showPasswordToggle={true}
                                style={screenStyles.editProfileInput}
                                onChangeText={formik.handleChange(STRINGS.FIELD_CURRENT_PASSWORD)}
                                onBlur={formik.handleBlur(STRINGS.FIELD_CURRENT_PASSWORD)}
                                value={formik.values[STRINGS.FIELD_CURRENT_PASSWORD]}
                                touched={formik.touched[STRINGS.FIELD_CURRENT_PASSWORD]}
                                error={formik.errors[STRINGS.FIELD_CURRENT_PASSWORD]}
                            />
                            <CustomInput
                                label={STRINGS.NEW_PASSWORD_LABEL}
                                labelStyle={screenStyles.darkLabel}
                                placeholder={STRINGS.NEW_PASSWORD_PLACEHOLDER}
                                showPasswordToggle={true}
                                style={screenStyles.editProfileInput}
                                onChangeText={formik.handleChange(STRINGS.FIELD_NEW_PASSWORD)}
                                onBlur={formik.handleBlur(STRINGS.FIELD_NEW_PASSWORD)}
                                value={formik.values[STRINGS.FIELD_NEW_PASSWORD]}
                                touched={formik.touched[STRINGS.FIELD_NEW_PASSWORD]}
                                error={formik.errors[STRINGS.FIELD_NEW_PASSWORD]}
                            />
                            <CustomInput
                                label={STRINGS.CONFIRM_PASSWORD_LABEL}
                                labelStyle={screenStyles.darkLabel}
                                placeholder={STRINGS.CONFIRM_PASSWORD_PLACEHOLDER}
                                showPasswordToggle={true}
                                style={screenStyles.editProfileInput}
                                onChangeText={formik.handleChange(STRINGS.FIELD_CONFIRM_PASSWORD)}
                                onBlur={formik.handleBlur(STRINGS.FIELD_CONFIRM_PASSWORD)}
                                value={formik.values[STRINGS.FIELD_CONFIRM_PASSWORD]}
                                touched={formik.touched[STRINGS.FIELD_CONFIRM_PASSWORD]}
                                error={formik.errors[STRINGS.FIELD_CONFIRM_PASSWORD]}
                            />
                        </View>
                        <CustomButton 
                            title={STRINGS.SAVE_BUTTON} 
                            style={screenStyles.saveBtn}
                            onPress={formik.handleSubmit}
                        />
                    </View>
                    <CustomLink 
                    text={STRINGS.LOGOUT_LINK} 
                    icon={STRINGS.ICON_LOG_OUT_OUTLINE}
                    style={commonPatterns.linkedLabelContainer}
                    textStyle={screenStyles.logoutTxt}
                    iconSize={layout.icon.lg}
                    onPress={() => setLogoutOverlayVisible(true)}
                    />
                </ScrollView>
            </KeyboardAvoidingView>

            <CustomOverlay
                visible={isOverlayVisible}
                onClose={() => setOverlayVisible(false)}
                headerTitle={STRINGS.OVERLAY_SUCCESS_TITLE}
                headerTitleStyle={screenStyles.successHeaderText}
                button1Title={STRINGS.OVERLAY_OK_BUTTON}
                button1OnPress={() => setOverlayVisible(false)}
            >
                <Text>{STRINGS.OVERLAY_SUCCESS_BODY}</Text>
            </CustomOverlay>

            <CustomOverlay
                visible={isLogoutOverlayVisible}
                onClose={() => setLogoutOverlayVisible(false)}
                headerTitle={STRINGS.OVERLAY_LOGOUT_TITLE}
                headerTitleStyle={screenStyles.darkHeaderText}
                buttonsContainerStyle={screenStyles.columnButtons}
                button1Title={STRINGS.OVERLAY_LOGOUT_BUTTON}
                button1OnPress={async () => {
                    try {
                        await signOut(auth);
                        setLogoutOverlayVisible(false);
                    } catch (error) {
                        console.error("Error signing out: ", error);
                    }
                }}
                button2Title={STRINGS.OVERLAY_CANCEL_BUTTON}
                button2OnPress={() => setLogoutOverlayVisible(false)}
                button2Style={screenStyles.whiteButton}
                button2TextStyle={screenStyles.darkButtonText}
            />
        </View>
    );
}
import * as React from 'react';
import {
    View,
    ScrollView,
    KeyboardAvoidingView,
    Platform,
    StatusBar,
    Text,
    Image,
    TouchableOpacity
} from 'react-native';
import { SafeAreaView } from "react-native-safe-area-context";
import * as ImagePicker from 'expo-image-picker';
import { manipulateAsync, SaveFormat } from 'expo-image-manipulator';
// Import components, styles, theme tokens, and patterns from their respective sources
import { Header, CustomInput, CustomButton, CustomLink, CustomAppbar, CustomOverlay } from '../../components';
import useAuthForm from '../../../hooks/useAuthForm';
import * as Yup from 'yup';
import {
    colors,
    layout,
    spacing,
    screenStyles,
    commonPatterns,
    CONSTANTS
} from '../../design';
import { Ionicons } from "@expo/vector-icons";
import { useDispatch, useSelector } from 'react-redux';
import { selectUser, logout as logoutAction, refreshUser as refreshUserAction } from '../../../store/slices/authSlice';
import { resetNavigation, safeGoBack } from '../../../utils/navigation';
import { updateUser, isEmailInUse } from '../../../network/usersService';
import { useProfilePictureManager } from '../../../hooks/useProfilePictureManager';
import { reauthenticate } from '../../../network/authService';

export default function EditProfileScreen({ navigation }) {
    const dispatch = useDispatch();
    const user = useSelector(selectUser);
    const [isSuccessOverlayVisible, setSuccessOverlayVisible] = React.useState(false);
    const [isLogoutOverlayVisible, setLogoutOverlayVisible] = React.useState(false);
    const [isDeleteOverlayVisible, setDeleteOverlayVisible] = React.useState(false);
    const [isFormLoading, setFormLoading] = React.useState(false);
    const [isLogoutLoading, setLogoutLoading] = React.useState(false);

    const { handleImagePick, handleRemovePicture, isPictureLoading } = useProfilePictureManager(user?.id);

    React.useEffect(() => {
        if (!user) {
            resetNavigation(CONSTANTS.SCREEN_LOGIN);
        }
    }, [user]);

    const refreshUser = async (userId) => {
        await dispatch(refreshUserAction(userId));
    };

    const logout = async () => {
        setLogoutLoading(true);
        try {
            await dispatch(logoutAction());
            // Navigate to login screen after logout
            resetNavigation(CONSTANTS.SCREEN_LOGIN);
        } catch (error) {
            console.error("Error signing out: ", error);
        } finally {
            setLogoutLoading(false);
        }
    };

    const onPictureUpdateSuccess = () => {
        if (user?.id) {
            refreshUser(user.id);
        }
        setDeleteOverlayVisible(false); 
        setSuccessOverlayVisible(true);
    };

    const editProfileValidationSchema = Yup.lazy(values => {
        const { currentPassword, newPassword, confirmPassword } = values;
        const passwordFieldsFilled =
            currentPassword?.length > 0 || newPassword?.length > 0 || confirmPassword?.length > 0;

        return Yup.object().shape({
            [CONSTANTS.FIELD_FULL_NAME]: Yup.string().required(CONSTANTS.FULL_NAME_REQUIRED_MESSAGE),
            [CONSTANTS.FIELD_EMAIL]: Yup.string()
                .email(CONSTANTS.INVALID_EMAIL_MESSAGE)
                .required(CONSTANTS.EMAIL_REQUIRED_MESSAGE),
            [CONSTANTS.FIELD_CURRENT_PASSWORD]: passwordFieldsFilled
                ? Yup.string()
                    .min(8, CONSTANTS.PASSWORD_MIN_LENGTH_MESSAGE)
                    .required(CONSTANTS.PASSWORD_REQUIRED_MESSAGE)
                : Yup.string(),
            [CONSTANTS.FIELD_NEW_PASSWORD]: passwordFieldsFilled
                ? Yup.string()
                    .min(8, CONSTANTS.PASSWORD_MIN_LENGTH_MESSAGE)
                    .required(CONSTANTS.PASSWORD_REQUIRED_MESSAGE)
                : Yup.string(),
            [CONSTANTS.FIELD_CONFIRM_PASSWORD]: passwordFieldsFilled
                ? Yup.string()
                    .oneOf([Yup.ref(CONSTANTS.FIELD_NEW_PASSWORD), null], CONSTANTS.CONFIRM_PASSWORD_MATCH_MESSAGE)
                    .required(CONSTANTS.CONFIRM_PASSWORD_REQUIRED_MESSAGE)
                : Yup.string(),
        });
    });

    const formik = useAuthForm({
    initialValues: {
        [CONSTANTS.FIELD_FULL_NAME]: user?.fullName || "",
        [CONSTANTS.FIELD_EMAIL]: user?.email || "",
        [CONSTANTS.FIELD_ROLE]: user?.role || "",
        [CONSTANTS.FIELD_TEAM]: user?.team || "",
        [CONSTANTS.FIELD_PASSWORD]: "",
    },
    validationSchema: editProfileValidationSchema,
    enableReinitialize: true,
    onSubmit: async (values) => {
            if (!user) return;
            
            setFormLoading(true);
            const { fullName, email, currentPassword, newPassword } = values;
            const updatedData = {
                fullName,
                email,
            };

            if (email !== user.email) {
                const emailInUse = await isEmailInUse(email, user.id);
                if (emailInUse) {
                    formik.setFieldError(CONSTANTS.FIELD_EMAIL, CONSTANTS.EMAIL_IN_USE_MESSAGE);
                    setFormLoading(false);
                    return;
                }
            }

            let isNewPassword = false;
            if (currentPassword && newPassword) {
                try {
                    const isValid = await reauthenticate(user.id, currentPassword);
                    if (isValid) {
                        updatedData.password = newPassword;
                        isNewPassword = true;
                    } else {
                        formik.setFieldError(CONSTANTS.FIELD_CURRENT_PASSWORD, CONSTANTS.INVALID_PASSWORD_MESSAGE);
                        setFormLoading(false);
                        return;
                    }
                } catch (error) {
                    console.error("Error reauthenticating: ", error);
                    setFormLoading(false);
                    return;
                }
            }

            try {
                await updateUser(user.id, updatedData, isNewPassword);
                await refreshUser(user.id);
                setSuccessOverlayVisible(true);
            } catch (error) {
                console.error("Error updating user: ", error);
            } finally {
                setFormLoading(false);
            }
        },
    });

    return (
        <View style={commonPatterns.screenContainer}>
            <StatusBar
                barStyle="light-content"
            />
            <SafeAreaView style={screenStyles.safeAreaTop} edges={['top']}/>
            <CustomAppbar
                title={CONSTANTS.MANAGE_PROFILE_TITLE}
                backIcon={CONSTANTS.ICON_CHEVRON_BACK}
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
                        {user?.profilePicture ? (
                            <TouchableOpacity onPress={() => setDeleteOverlayVisible(true)}>
                                <Image
                                    source={{ uri: `data:image/jpeg;base64,${user?.profilePicture}` }}
                                    style={{ width: layout.icon.profile, height: layout.icon.profile, borderRadius: layout.icon.profile / 2 }}
                                />
                            </TouchableOpacity>
                        ) : (
                            <Ionicons
                                name={CONSTANTS.ICON_PERSON_CIRCLE_OUTLINE}
                                size={layout.icon.profile}
                                color={colors.darkText}
                            />
                        )}
                    </View>
                    <CustomLink
                        text={CONSTANTS.CHANGE_LINK}
                        textStyle={screenStyles.changeBtn}
                        style={screenStyles.changeBtnContainer}
                        onPress={() => handleImagePick(onPictureUpdateSuccess)}
                    />
                    <View style={commonPatterns.horizontalPadding}>
                        <CustomInput
                            label={CONSTANTS.FULL_NAME_LABEL}
                            onChangeText={formik.handleChange(CONSTANTS.FIELD_FULL_NAME)}
                            onBlur={formik.handleBlur(CONSTANTS.FIELD_FULL_NAME)}
                            value={formik.values[CONSTANTS.FIELD_FULL_NAME]}
                            touched={formik.touched[CONSTANTS.FIELD_FULL_NAME]}
                            error={formik.errors[CONSTANTS.FIELD_FULL_NAME]}
                        />
                        <CustomInput
                            label={CONSTANTS.EMAIL_LABEL}
                            onChangeText={formik.handleChange(CONSTANTS.FIELD_EMAIL)}
                            onBlur={formik.handleBlur(CONSTANTS.FIELD_EMAIL)}
                            value={formik.values[CONSTANTS.FIELD_EMAIL]}
                            touched={formik.touched[CONSTANTS.FIELD_EMAIL]}
                            error={formik.errors[CONSTANTS.FIELD_EMAIL]}
                        />
                    </View>
                    <View style={screenStyles.passwordContainer}>
                        <Header
                            title={CONSTANTS.CHANGE_PASSWORD_TITLE}
                            style={commonPatterns.transparentSection}
                            titleStyle={screenStyles.passwordTitle}
                        />
                        <View style={commonPatterns.horizontalPadding}>
                            <CustomInput
                                label={CONSTANTS.CURRENT_PASSWORD_LABEL}
                                labelStyle={screenStyles.darkLabel}
                                placeholder={CONSTANTS.CURRENT_PASSWORD_PLACEHOLDER}
                                showPasswordToggle={true}
                                style={screenStyles.editProfileInput}
                                onChangeText={formik.handleChange(CONSTANTS.FIELD_CURRENT_PASSWORD)}
                                onBlur={formik.handleBlur(CONSTANTS.FIELD_CURRENT_PASSWORD)}
                                value={formik.values[CONSTANTS.FIELD_CURRENT_PASSWORD]}
                                touched={formik.touched[CONSTANTS.FIELD_CURRENT_PASSWORD]}
                                error={formik.errors[CONSTANTS.FIELD_CURRENT_PASSWORD]}
                            />
                            <CustomInput
                                label={CONSTANTS.NEW_PASSWORD_LABEL}
                                labelStyle={screenStyles.darkLabel}
                                placeholder={CONSTANTS.NEW_PASSWORD_PLACEHOLDER}
                                showPasswordToggle={true}
                                style={screenStyles.editProfileInput}
                                onChangeText={formik.handleChange(CONSTANTS.FIELD_NEW_PASSWORD)}
                                onBlur={formik.handleBlur(CONSTANTS.FIELD_NEW_PASSWORD)}
                                value={formik.values[CONSTANTS.FIELD_NEW_PASSWORD]}
                                touched={formik.touched[CONSTANTS.FIELD_NEW_PASSWORD]}
                                error={formik.errors[CONSTANTS.FIELD_NEW_PASSWORD]}
                            />
                            <CustomInput
                                label={CONSTANTS.CONFIRM_PASSWORD_LABEL}
                                labelStyle={screenStyles.darkLabel}
                                placeholder={CONSTANTS.CONFIRM_PASSWORD_PLACEHOLDER}
                                showPasswordToggle={true}
                                style={screenStyles.editProfileInput}
                                onChangeText={formik.handleChange(CONSTANTS.FIELD_CONFIRM_PASSWORD)}
                                onBlur={formik.handleBlur(CONSTANTS.FIELD_CONFIRM_PASSWORD)}
                                value={formik.values[CONSTANTS.FIELD_CONFIRM_PASSWORD]}
                                touched={formik.touched[CONSTANTS.FIELD_CONFIRM_PASSWORD]}
                                error={formik.errors[CONSTANTS.FIELD_CONFIRM_PASSWORD]}
                            />
                        </View>
                        <CustomButton
                            title={CONSTANTS.SAVE_BUTTON}
                            style={screenStyles.saveBtn}
                            onPress={formik.handleSubmit}
                            loading={isFormLoading}
                        />
                    </View>
                    <CustomLink
                        text={CONSTANTS.LOGOUT_LINK}
                        icon={CONSTANTS.ICON_LOG_OUT_OUTLINE}
                        style={commonPatterns.linkedLabelContainer}
                        textStyle={screenStyles.logoutTxt}
                        iconSize={layout.icon.lg}
                        onPress={() => setLogoutOverlayVisible(true)}
                    />
                </ScrollView>
            </KeyboardAvoidingView>

            <CustomOverlay
                visible={isSuccessOverlayVisible}
                onClose={() => setSuccessOverlayVisible(false)}
                headerTitle={CONSTANTS.OVERLAY_SUCCESS_TITLE}
                headerTitleStyle={screenStyles.successHeaderText}
                button1Title={CONSTANTS.OVERLAY_OK_BUTTON}
                button1OnPress={() => {
                    setSuccessOverlayVisible(false);
                    safeGoBack(navigation);
                }}
            >
                <Text>{CONSTANTS.OVERLAY_SUCCESS_BODY}</Text>
            </CustomOverlay>

            <CustomOverlay
                visible={isLogoutOverlayVisible}
                onClose={() => setLogoutOverlayVisible(false)}
                headerTitle={CONSTANTS.OVERLAY_LOGOUT_TITLE}
                headerTitleStyle={screenStyles.darkHeaderText}
                buttonsContainerStyle={screenStyles.columnButtons}
                button1Title={CONSTANTS.OVERLAY_LOGOUT_BUTTON}
                button1OnPress={async () => {
                    try {
                        await logout();
                        setLogoutOverlayVisible(false);
                    } catch (error) {
                        console.error("Error signing out: ", error);
                    }
                }}
                button1Loading={isLogoutLoading}
                button2Title={CONSTANTS.OVERLAY_CANCEL_BUTTON}
                button2OnPress={() => setLogoutOverlayVisible(false)}
                button2Style={screenStyles.whiteButton}
                button2TextStyle={screenStyles.darkButtonText}
            />

            <CustomOverlay
                visible={isDeleteOverlayVisible}
                onClose={() => setDeleteOverlayVisible(false)}
                headerTitle={CONSTANTS.OVERLAY_REMOVE_PICTURE_TITLE}
                headerTitleStyle={screenStyles.darkHeaderText}
                buttonsContainerStyle={screenStyles.columnButtons}
                button1Title={CONSTANTS.OVERLAY_REMOVE_BUTTON}
                button1OnPress={() => handleRemovePicture(onPictureUpdateSuccess)}
                button1Loading={isPictureLoading}
                button2Title={CONSTANTS.OVERLAY_CANCEL_BUTTON}
                button2OnPress={() => setDeleteOverlayVisible(false)}
                button2Style={screenStyles.whiteButton}
                button2TextStyle={screenStyles.darkButtonText}
            >
            </CustomOverlay>
        </View>
    );
}
import React, { useMemo, useCallback } from "react";
import {
    View,
    ScrollView,
    KeyboardAvoidingView,
    Platform,
    StatusBar,
    Image,
    TouchableOpacity,
    ActivityIndicator,
    Alert
} from 'react-native';
import { SafeAreaView } from "react-native-safe-area-context";
import { CustomInput, CustomAppbar, CustomDropdown, CustomButton, CustomOverlay, CustomLink } from '../../components';
import {
    colors,
    screenStyles,
    commonPatterns,
    CONSTANTS,
    commonStyles,
    layout
} from '../../design';
import { Ionicons } from "@expo/vector-icons";
import useAuthForm from "../../../hooks/useAuthForm";
import useUserDetails from "../../../network/aiService/useUserDetails";
import { useRoute } from "@react-navigation/native";
import { updateUser, deleteUser, isEmailInUse } from "../../../network/usersService";
import { useDispatch, useSelector } from 'react-redux';
import { selectUsers, refreshUsers as refreshUsersAction } from '../../../store/slices/usersSlice';
import { safeGoBack } from '../../../utils/navigation';
import { deleteField } from "firebase/firestore";
import { useProfilePictureManager } from "../../../hooks/useProfilePictureManager";
import { editUserValidationSchema } from '../../../validations';

export default function EditUserScreen({ navigation }) {
    const dispatch = useDispatch();
    const users = useSelector(selectUsers);
    const route = useRoute();
    const initialUser = route.params?.user;

    // Fallback if no valid user ID
    if (!initialUser?.id) {
        Alert.alert("Error", "Invalid user data. Please try again.");
        safeGoBack(navigation);
        return null;
    }

    const { user: detailedUser, loading: isScreenLoading, refreshUserDetails } = useUserDetails(initialUser.id);

    const [isSuccessOverlayVisible, setSuccessOverlayVisible] = React.useState(false);
    const [isDeleteOverlayVisible, setDeleteOverlayVisible] = React.useState(false);
    const [isDeletePictureOverlayVisible, setDeletePictureOverlayVisible] = React.useState(false);
    const [isLoading, setIsLoading] = React.useState(false);

    const { handleImagePick, handleRemovePicture, isPictureLoading } = useProfilePictureManager(detailedUser?.id);

    const refreshUsers = useCallback(async () => {
        await dispatch(refreshUsersAction());
    }, [dispatch]);

    const onPictureUpdateSuccess = useCallback(() => {
        refreshUserDetails();
        setDeletePictureOverlayVisible(false);
        setSuccessOverlayVisible(true);
    }, [refreshUserDetails]);

    // Memoized validation schema to prevent unnecessary recreations
    const validationSchema = useMemo(() => editUserValidationSchema(users, detailedUser?.id), [detailedUser?.id, users]);

    const formik = useAuthForm({
        initialValues: {
            [CONSTANTS.FIELD_FULL_NAME]: detailedUser?.fullName || "",
            [CONSTANTS.FIELD_USER_ID]: detailedUser?.userId || "",
            [CONSTANTS.FIELD_EMAIL]: detailedUser?.email || "",
            [CONSTANTS.FIELD_ROLE]: detailedUser?.role || "",
            [CONSTANTS.FIELD_TEAM]: detailedUser?.team || "",
            [CONSTANTS.FIELD_PASSWORD]: "",
        },
        validationSchema: validationSchema,
        enableReinitialize: true,
        onSubmit: async (values, { setFieldError }) => {
            if (!detailedUser) return;

            setIsLoading(true);
            try {
                const emailInUse = await isEmailInUse(values.email, detailedUser.id);
                if (emailInUse) {
                    setFieldError(CONSTANTS.FIELD_EMAIL, CONSTANTS.EMAIL_IN_USE_MESSAGE);
                    setIsLoading(false);
                    return;
                }
                const updatedData = {
                    fullName: values.fullName,
                    userId: values.userId,
                    email: values.email,
                    role: values.role,
                    team: values.team,
                    password: values.password,
                };

                if (updatedData.role === CONSTANTS.ROLE_ADMIN) {
                    updatedData.team = deleteField();
                }

                const isNewPassword = !!values.password;
                await updateUser(detailedUser.id, updatedData, isNewPassword);
                setSuccessOverlayVisible(true);
            } catch (error) {
                console.error("Error updating user: ", error);
            } finally {
                setIsLoading(false);
            }
        },
    });

    if (isScreenLoading || !detailedUser) {
        return (
            <View style={commonPatterns.screenContainer}>
                <StatusBar barStyle="light-content" />
                <SafeAreaView style={screenStyles.safeAreaTop} edges={['top']} />
                <CustomAppbar
                    title={CONSTANTS.EDIT_USER_TITLE}
                    backIcon={CONSTANTS.ICON_CHEVRON_BACK}
                />
                <View style={commonStyles.loadingContainer}>
                    <ActivityIndicator size="large" color={colors.primary} />
                </View>
            </View>
        );
    }

    return (
        <View style={commonPatterns.screenContainer}>
            <StatusBar barStyle="light-content" />
            <SafeAreaView style={screenStyles.safeAreaTop} edges={['top']} />
            <CustomAppbar
                title={CONSTANTS.EDIT_USER_TITLE}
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
                        {detailedUser?.profilePicture ? (
                            <TouchableOpacity onPress={() => setDeletePictureOverlayVisible(true)}>
                                <Image
                                    source={{ uri: `data:image/jpeg;base64,${detailedUser?.profilePicture}` }}
                                    style={commonStyles.profileImage}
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
                    <View style={screenStyles.fieldsContainer}>
                        <CustomInput
                            label={CONSTANTS.FULL_NAME_LABEL}
                            labelStyle={screenStyles.darkLabel}
                            onChangeText={formik.handleChange(CONSTANTS.FIELD_FULL_NAME)}
                            onBlur={formik.handleBlur(CONSTANTS.FIELD_FULL_NAME)}
                            value={formik.values[CONSTANTS.FIELD_FULL_NAME]}
                            error={formik.errors[CONSTANTS.FIELD_FULL_NAME]}
                            touched={formik.touched[CONSTANTS.FIELD_FULL_NAME]}
                        />
                        <CustomInput
                            label={CONSTANTS.ID_LABEL}
                            labelStyle={screenStyles.darkLabel}
                            placeholder={CONSTANTS.ID_PLACEHOLDER}
                            onChangeText={formik.handleChange(CONSTANTS.FIELD_USER_ID)}
                            onBlur={formik.handleBlur(CONSTANTS.FIELD_USER_ID)}
                            value={formik.values[CONSTANTS.FIELD_USER_ID]}
                            error={formik.errors[CONSTANTS.FIELD_USER_ID]}
                            touched={formik.touched[CONSTANTS.FIELD_USER_ID]}
                        />
                        <CustomInput
                            label={CONSTANTS.EMAIL_LABEL}
                            labelStyle={screenStyles.darkLabel}
                            onChangeText={formik.handleChange(CONSTANTS.FIELD_EMAIL)}
                            onBlur={formik.handleBlur(CONSTANTS.FIELD_EMAIL)}
                            value={formik.values[CONSTANTS.FIELD_EMAIL]}
                            error={formik.errors[CONSTANTS.FIELD_EMAIL]}
                            touched={formik.touched[CONSTANTS.FIELD_EMAIL]}
                        />
                        <CustomDropdown
                            label={CONSTANTS.ROLE_LABEL}
                            value={formik.values[CONSTANTS.FIELD_ROLE]}
                            onSelect={value => {
                                formik.setFieldValue(CONSTANTS.FIELD_ROLE, value);
                                if (value === CONSTANTS.ROLE_ADMIN) {
                                    formik.setFieldValue(CONSTANTS.FIELD_TEAM, '');
                                }
                            }}
                            options={CONSTANTS.USER_OPTIONS}
                            placeholder={CONSTANTS.ROLE_DROPDOWN_PLACEHOLDER}
                            error={formik.errors[CONSTANTS.FIELD_ROLE]}
                            touched={formik.touched[CONSTANTS.FIELD_ROLE]}
                        />
                        {formik.values[CONSTANTS.FIELD_ROLE] !== CONSTANTS.ROLE_ADMIN && (
                            <CustomDropdown
                                label={CONSTANTS.TEAM_LABEL}
                                value={formik.values[CONSTANTS.FIELD_TEAM]}
                                onSelect={value => formik.setFieldValue(CONSTANTS.FIELD_TEAM, value)}
                                options={CONSTANTS.TEAM_OPTIONS}
                                placeholder={CONSTANTS.TEAM_DROPDOWN_PLACEHOLDER}
                                error={formik.errors[CONSTANTS.FIELD_TEAM]}
                                touched={formik.touched[CONSTANTS.FIELD_TEAM]}
                            />
                        )}
                        <CustomInput
                            label={CONSTANTS.PASSWORD_LABEL}
                            placeholder={CONSTANTS.NEW_PASSWORD_PLACEHOLDER}
                            showPasswordToggle={true}
                            onChangeText={formik.handleChange(CONSTANTS.FIELD_PASSWORD)}
                            onBlur={formik.handleBlur(CONSTANTS.FIELD_PASSWORD)}
                            value={formik.values[CONSTANTS.FIELD_PASSWORD]}
                            error={formik.errors[CONSTANTS.FIELD_PASSWORD]}
                            touched={formik.touched[CONSTANTS.FIELD_PASSWORD]}
                        />
                    </View>
                    <CustomLink
                        text={CONSTANTS.DELETE_LINK}
                        icon={CONSTANTS.ICON_TRASH_OUTLINE}
                        style={screenStyles.deleteContainer}
                        textStyle={screenStyles.logoutTxt}
                        iconSize={layout.icon.lg}
                        onPress={() => setDeleteOverlayVisible(true)}
                    />
                    <CustomOverlay
                        visible={isSuccessOverlayVisible}
                        onClose={() => setSuccessOverlayVisible(false)}
                        headerTitle={CONSTANTS.SUCCESS_LOG_UPDATE_TITLE}
                        headerTitleStyle={screenStyles.successHeaderText}
                        button1Title={CONSTANTS.CONTINUE_LABEL}
                        button1OnPress={async () => {
                            await refreshUsers();
                            navigation.navigate(CONSTANTS.SCREEN_MAIN, { screen: CONSTANTS.USERS_TAB });
                            setSuccessOverlayVisible(false);
                        }}
                    />
                    <CustomOverlay
                        visible={isDeleteOverlayVisible}
                        onClose={() => setDeleteOverlayVisible(false)}
                        headerTitle={CONSTANTS.OVERLAY_DELETE_TITLE}
                        headerTitleStyle={screenStyles.darkHeaderText}
                        buttonsContainerStyle={screenStyles.columnButtons}
                        button1Title={CONSTANTS.OVERLAY_DELETE_BUTTON}
                        button1OnPress={async () => {
                            setIsLoading(true);
                            try {
                                if (detailedUser?.id) {
                                    await deleteUser(detailedUser.id);
                                    await refreshUsers();
                                    navigation.navigate(CONSTANTS.SCREEN_MAIN, { screen: CONSTANTS.USERS_TAB });
                                    setDeleteOverlayVisible(false);
                                }
                            } catch (error) {
                                console.error("Error deleting user: ", error);
                            } finally {
                                setIsLoading(false);
                            }
                        }}
                        button2Title={CONSTANTS.OVERLAY_CANCEL_BUTTON}
                        button2OnPress={() => setDeleteOverlayVisible(false)}
                        button2Style={screenStyles.whiteButton}
                        button2TextStyle={screenStyles.darkButtonText}
                    />
                    <CustomOverlay
                        visible={isDeletePictureOverlayVisible}
                        onClose={() => setDeletePictureOverlayVisible(false)}
                        headerTitle={CONSTANTS.OVERLAY_REMOVE_PICTURE_TITLE}
                        headerTitleStyle={screenStyles.darkHeaderText}
                        buttonsContainerStyle={screenStyles.columnButtons}
                        button1Title={CONSTANTS.OVERLAY_REMOVE_BUTTON}
                        button1OnPress={() => handleRemovePicture(onPictureUpdateSuccess)}
                        button1Loading={isPictureLoading}
                        button2Title={CONSTANTS.OVERLAY_CANCEL_BUTTON}
                        button2OnPress={() => setDeletePictureOverlayVisible(false)}
                        button2Style={screenStyles.whiteButton}
                        button2TextStyle={screenStyles.darkButtonText}
                    />
                </ScrollView>
                <View style={screenStyles.CreateUserBtnContainer}>
                    <CustomButton
                        title={CONSTANTS.SAVE_BUTTON}
                        textStyle={commonStyles.labelStyle}
                        style={screenStyles.CreateUserBtns}
                        backgroundColor={colors.primary}
                        onPress={formik.handleSubmit}
                        loading={isLoading}
                    />
                    <CustomButton
                        title={CONSTANTS.OVERLAY_CANCEL_BUTTON}
                        textStyle={commonStyles.labelStyle}
                        style={screenStyles.CreateUserBtns}
                        backgroundColor={colors.white}
                        textColor={colors.darkText}
                        onPress={() => {
                            safeGoBack(navigation);
                        }}
                    />
                </View>
            </KeyboardAvoidingView>
        </View>
    );
}
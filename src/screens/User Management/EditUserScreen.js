import React from "react";
import {
    View,
    ScrollView,
    KeyboardAvoidingView,
    Platform,
    StatusBar,
    Image,
    TouchableOpacity,
    ActivityIndicator
} from 'react-native';
import { SafeAreaView } from "react-native-safe-area-context";
import { CustomInput, CustomAppbar, CustomDropdown, CustomButton, CustomOverlay, CustomLink } from '../../components';
import {
    colors,
    screenStyles,
    commonPatterns,
    STRINGS,
    commonStyles,
    layout
} from '../../design/tokens';
import { Ionicons } from "@expo/vector-icons";
import useAuthForm from "../../hooks/useAuthForm";
import * as Yup from "yup";
import { useRoute } from "@react-navigation/native";
import { updateUser, deleteUser, getUser, getProfilePicture } from "../../services/usersService";
import { useUsers } from "../../contexts/useUsers";
import { deleteField } from "firebase/firestore";
import { useProfilePictureManager } from "../../hooks/useProfilePictureManager";

export default function EditUserScreen({ navigation }) {
    const { refreshUsers, users } = useUsers();
    const route = useRoute();
    const initialUser = route.params.user;

    const [detailedUser, setDetailedUser] = React.useState(initialUser);
    const [isSuccessOverlayVisible, setSuccessOverlayVisible] = React.useState(false);
    const [isDeleteOverlayVisible, setDeleteOverlayVisible] = React.useState(false);
    const [isDeletePictureOverlayVisible, setDeletePictureOverlayVisible] = React.useState(false);
    const [isLoading, setIsLoading] = React.useState(false);
    const [isScreenLoading, setScreenLoading] = React.useState(true);

    const { handleImagePick, handleRemovePicture, isPictureLoading } = useProfilePictureManager(detailedUser?.id);

    const fetchDetailedUser = async () => {
        try {
            if (initialUser?.id) {
                const fullUser = await getUser(initialUser.id);
                if (fullUser) {
                    const profilePicture = await getProfilePicture(initialUser.id);
                    setDetailedUser({ ...fullUser, profilePicture });
                }
            }
        } catch (error) {
            console.error("Failed to fetch detailed user:", error);
        } finally {
            setScreenLoading(false);
        }
    };

    React.useEffect(() => {
        fetchDetailedUser();
    }, [initialUser?.id]);

    const onPictureUpdateSuccess = () => {
        fetchDetailedUser(); // Refetch the user data to show the new picture
        setDeletePictureOverlayVisible(false);
        setSuccessOverlayVisible(true);
    };

    const validationSchema = Yup.object().shape({
        [STRINGS.FIELD_FULL_NAME]: Yup.string().required(STRINGS.FULL_NAME_REQUIRED_MESSAGE),
        [STRINGS.FIELD_EMAIL]: Yup.string().email(STRINGS.INVALID_EMAIL_MESSAGE).required(STRINGS.EMAIL_REQUIRED_MESSAGE),
        [STRINGS.FIELD_ROLE]: Yup.string().required(STRINGS.ROLE_REQUIRED_MESSAGE),
        [STRINGS.FIELD_TEAM]: Yup.string().when(STRINGS.FIELD_ROLE, {
            is: (role) => role !== 'admin',
            then: (schema) =>
                schema.required(STRINGS.TEAM_REQUIRED_MESSAGE).test(
                    'is-team-managed',
                    STRINGS.TEAM_HAS_MANAGER_MESSAGE,
                    function (value) {
                        const { role } = this.parent;
                        if (role !== 'manager') {
                            return true;
                        }
                        const teamHasManager = users.some(
                            (u) =>
                                u.id !== user.id &&
                                u.team === value &&
                                u.role === 'manager'
                        );
                        return !teamHasManager;
                    }
                ),
            otherwise: (schema) => schema.notRequired(),
        }),
        [STRINGS.FIELD_PASSWORD]: Yup.string().min(8, STRINGS.PASSWORD_MIN_LENGTH_MESSAGE),
    });

    const formik = useAuthForm({
        initialValues: {
            [STRINGS.FIELD_FULL_NAME]: detailedUser.fullName || "",
            [STRINGS.FIELD_EMAIL]: detailedUser.email || "",
            [STRINGS.FIELD_ROLE]: detailedUser.role || "",
            [STRINGS.FIELD_TEAM]: detailedUser.team || "",
            [STRINGS.FIELD_PASSWORD]: "",
        },
        validationSchema: validationSchema,
        enableReinitialize: true,
        onSubmit: async (values) => {
            setIsLoading(true);
            // We are creating a new object to avoid mutating the original values object
            const updatedData = {
                fullName: values.fullName,
                email: values.email,
                role: values.role,
                team: values.team,
                password: values.password,
            };

            // If the user is an admin, remove the team field.
            if (updatedData.role === 'admin') {
                updatedData.team = deleteField();
            }

            try {
                await updateUser(detailedUser.id, updatedData);
                setSuccessOverlayVisible(true);
            } catch (error) {
                console.error("Error updating user: ", error);
            } finally {
                setIsLoading(false);
            }
        },
    });

    if (isScreenLoading) {
        return (
            <View style={commonStyles.loadingContainer}>
                <StatusBar barStyle="dark-content"/>
                <ActivityIndicator size="large" color={colors.primary} />
            </View>
        );
    }

    return (
        <View style={commonPatterns.screenContainer}>
            <StatusBar
                barStyle="light-content"
            />
            <SafeAreaView style={screenStyles.safeAreaTop} edges={['top']} />
            <CustomAppbar
                title={STRINGS.EDIT_USER_TITLE}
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
                        {detailedUser.profilePicture ? (
                            <TouchableOpacity onPress={() => setDeletePictureOverlayVisible(true)}>
                                <Image
                                    source={{ uri: `data:image/jpeg;base64,${detailedUser.profilePicture}` }}
                                    style={{ width: layout.icon.profile, height: layout.icon.profile, borderRadius: layout.icon.profile / 2 }}
                                />
                            </TouchableOpacity>
                        ) : (
                            <Ionicons
                                name={STRINGS.ICON_PERSON_CIRCLE_OUTLINE}
                                size={layout.icon.profile}
                                color={colors.darkText}
                            />
                        )}
                    </View>
                    <CustomLink
                        text={STRINGS.CHANGE_LINK}
                        textStyle={screenStyles.changeBtn}
                        style={screenStyles.changeBtnContainer}
                        onPress={() => handleImagePick(onPictureUpdateSuccess)}
                    />
                    <View style={screenStyles.fieldsContainer}>
                        <CustomInput
                            label={STRINGS.FULL_NAME_LABEL}
                            labelStyle={screenStyles.darkLabel}
                            onChangeText={formik.handleChange(STRINGS.FIELD_FULL_NAME)}
                            onBlur={formik.handleBlur(STRINGS.FIELD_FULL_NAME)}
                            value={formik.values[STRINGS.FIELD_FULL_NAME]}
                            error={formik.errors[STRINGS.FIELD_FULL_NAME]}
                            touched={formik.touched[STRINGS.FIELD_FULL_NAME]}
                        />
                        <CustomInput
                            label={STRINGS.EMAIL_LABEL}
                            labelStyle={screenStyles.darkLabel}
                            onChangeText={formik.handleChange(STRINGS.FIELD_EMAIL)}
                            onBlur={formik.handleBlur(STRINGS.FIELD_EMAIL)}
                            value={formik.values[STRINGS.FIELD_EMAIL]}
                            error={formik.errors[STRINGS.FIELD_EMAIL]}
                            touched={formik.touched[STRINGS.FIELD_EMAIL]}
                        />
                        <CustomDropdown
                            label={STRINGS.ROLE_LABEL}
                            value={formik.values[STRINGS.FIELD_ROLE]}
                            onSelect={value => {
                                formik.setFieldValue(STRINGS.FIELD_ROLE, value);
                                if (value === 'admin') {
                                    formik.setFieldValue(STRINGS.FIELD_TEAM, '');
                                }
                            }}
                            options={STRINGS.USER_OPTIONS}
                            placeholder={STRINGS.ROLE_DROPDOWN_PLACEHOLDER}
                            error={formik.errors[STRINGS.FIELD_ROLE]}
                            touched={formik.touched[STRINGS.FIELD_ROLE]}
                        />
                        {formik.values[STRINGS.FIELD_ROLE] !== 'admin' && (
                            <CustomDropdown
                                label={STRINGS.TEAM_LABEL}
                                value={formik.values[STRINGS.FIELD_TEAM]}
                                onSelect={value => formik.setFieldValue(STRINGS.FIELD_TEAM, value)}
                                options={STRINGS.TEAM_OPTIONS}
                                placeholder={STRINGS.TEAM_DROPDOWN_PLACEHOLDER}
                                error={formik.errors[STRINGS.FIELD_TEAM]}
                                touched={formik.touched[STRINGS.FIELD_TEAM]}
                            />
                        )}
                        <CustomInput
                            label={STRINGS.PASSWORD_LABEL}
                            showPasswordToggle={true}
                            onChangeText={formik.handleChange(STRINGS.FIELD_PASSWORD)}
                            onBlur={formik.handleBlur(STRINGS.FIELD_PASSWORD)}
                            value={formik.values[STRINGS.FIELD_PASSWORD]}
                            error={formik.errors[STRINGS.FIELD_PASSWORD]}
                            touched={formik.touched[STRINGS.FIELD_PASSWORD]}
                        />
                    </View>
                    <CustomLink
                        text={STRINGS.DELETE_LINK}
                        icon={STRINGS.ICON_TRASH_OUTLINE}
                        style={screenStyles.deleteContainer}
                        textStyle={screenStyles.logoutTxt}
                        iconSize={layout.icon.lg}
                        onPress={() => setDeleteOverlayVisible(true)}
                    />
                    <CustomOverlay
                        visible={isSuccessOverlayVisible}
                        onClose={() => setSuccessOverlayVisible(false)}
                        headerTitle={STRINGS.SUCCESS_LOG_UPDATE_TITLE}
                        headerTitleStyle={screenStyles.successHeaderText}
                        button1Title={STRINGS.CONTINUE_LABEL}
                        button1OnPress={async () => {
                            await refreshUsers();
                            navigation.navigate(STRINGS.SCREEN_MAIN, { screen: STRINGS.USERS_TAB });
                            setSuccessOverlayVisible(false);
                        }}
                    >
                    </CustomOverlay>
                    <CustomOverlay
                        visible={isDeleteOverlayVisible}
                        onClose={() => setDeleteOverlayVisible(false)}
                        headerTitle={STRINGS.OVERLAY_DELETE_TITLE}
                        headerTitleStyle={screenStyles.darkHeaderText}
                        buttonsContainerStyle={screenStyles.columnButtons}
                        button1Title={STRINGS.OVERLAY_DELETE_BUTTON}
                        button1OnPress={async () => {
                            setIsLoading(true);
                            try {
                                await deleteUser(detailedUser.id);
                                await refreshUsers();
                                navigation.navigate(STRINGS.SCREEN_MAIN, { screen: STRINGS.USERS_TAB });
                                setDeleteOverlayVisible(false)
                            } catch (error) {
                                console.error("Error deleting user: ", error);
                            } finally {
                                setIsLoading(false);
                            }
                        }}
                        button2Title={STRINGS.OVERLAY_CANCEL_BUTTON}
                        button2OnPress={() => setDeleteOverlayVisible(false)}
                        button2Style={screenStyles.whiteButton}
                        button2TextStyle={screenStyles.darkButtonText}
                    />
                    <CustomOverlay
                        visible={isDeletePictureOverlayVisible}
                        onClose={() => setDeletePictureOverlayVisible(false)}
                        headerTitle={STRINGS.OVERLAY_REMOVE_PICTURE_TITLE}
                        headerTitleStyle={screenStyles.darkHeaderText}
                        buttonsContainerStyle={screenStyles.columnButtons}
                        button1Title={STRINGS.OVERLAY_REMOVE_BUTTON}
                        button1OnPress={() => handleRemovePicture(onPictureUpdateSuccess)}
                        button1Loading={isPictureLoading}
                        button2Title={STRINGS.OVERLAY_CANCEL_BUTTON}
                        button2OnPress={() => setDeletePictureOverlayVisible(false)}
                        button2Style={screenStyles.whiteButton}
                        button2TextStyle={screenStyles.darkButtonText}
                    />
                </ScrollView>
                <View
                    style={screenStyles.CreateUserBtnContainer}
                >
                    <CustomButton
                        title={STRINGS.SAVE_BUTTON}
                        textStyle={commonStyles.labelStyle}
                        style={screenStyles.CreateUserBtns}
                        backgroundColor={colors.primary}
                        onPress={formik.handleSubmit}
                        loading={isLoading}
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
            </KeyboardAvoidingView>
        </View>
    );
}
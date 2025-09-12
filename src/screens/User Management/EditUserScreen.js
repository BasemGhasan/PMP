import React from "react";
import {
    View,
    ScrollView,
    KeyboardAvoidingView,
    Platform,
} from 'react-native';
import CustomInput from '../../components/CustomInput';
import CustomAppbar from '../../components/CustomAppbar';
import CustomDropdown from '../../components/CustomDropdown';
import CustomButton from '../../components/CustomButton';
import CustomOverlay from '../../components/CustomOverlay';
import CustomLink from '../../components/CustomLink';
import SafeScreen from '../../components/SafeScreen';
import {
    colors,
    screenStyles,
    commonPatterns,
    STRINGS,
    commonStyles,
    layout
} from '../../importing-tokens';
import { Ionicons } from "@expo/vector-icons";
import useAuthForm from "../../Hooks/useAuthForm";
import * as Yup from "yup";
import { useRoute } from "@react-navigation/native";
import { updateUser, deleteUser } from "../../firebase/users";
import { useUsers } from "../../Hooks/useUsers";
import { deleteField } from "firebase/firestore";

export default function EditUserScreen({ navigation }) {
    const { refreshUsers, users } = useUsers();
    const route = useRoute();
    const { user } = route.params;

    const [isOverlayVisible, setOverlayVisible] = React.useState(false);
    const [isDeleteOverlayVisible, setDeleteOverlayVisible] = React.useState(false);
    const [isLoading, setIsLoading] = React.useState(false);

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
            [STRINGS.FIELD_FULL_NAME]: user.fullName || "",
            [STRINGS.FIELD_EMAIL]: user.email || "",
            [STRINGS.FIELD_ROLE]: user.role || "",
            [STRINGS.FIELD_TEAM]: user.team || "",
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
                await updateUser(user.id, updatedData);
                setOverlayVisible(true);
            } catch (error) {
                console.error("Error updating user: ", error);
            } finally {
                setIsLoading(false);
            }
        },
    });

    return (
        <SafeScreen>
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
                        visible={isOverlayVisible}
                        onClose={() => setOverlayVisible(false)}
                        headerTitle={STRINGS.SUCCESS_LOG_UPDATE_TITLE}
                        headerTitleStyle={screenStyles.successHeaderText}
                        button1Title={STRINGS.CONTINUE_LABEL}
                        button1OnPress={async () => {
                            await refreshUsers();
                            navigation.navigate(STRINGS.SCREEN_MAIN, { screen: STRINGS.USERS_TAB });
                            setOverlayVisible(false);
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
                                await deleteUser(user.id);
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
        </SafeScreen>
    );
}
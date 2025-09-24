import React from "react";
import {
    View,
    ScrollView,
    KeyboardAvoidingView,
    Platform,
    StatusBar
} from 'react-native';
import { SafeAreaView } from "react-native-safe-area-context";
import { CustomInput, CustomAppbar, CustomDropdown, CustomButton, CustomOverlay} from '../../components';
import {
    colors,
    screenStyles,
    commonPatterns,
    STRINGS,
    commonStyles
} from '../../design/tokens';
import useAuthForm from "../../hooks/useAuthForm";
import * as Yup from "yup";
import { createUser } from "../../services/usersService";
import { collection, getDocs, query, where } from "firebase/firestore";
import { db } from "../../../firebaseConfig";
import { useUsers } from "../../contexts/useUsers";

export default function CreateUserScreen({navigation}) {
    const { refreshUsers, users } = useUsers();
    const [isOverlayVisible, setOverlayVisible] = React.useState(false);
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
                            (user) => user.team === value && user.role === 'manager'
                        );
                        return !teamHasManager;
                    }
                ),
            otherwise: (schema) => schema.notRequired(),
        }),
        [STRINGS.FIELD_PASSWORD]: Yup.string().min(8, STRINGS.PASSWORD_MIN_LENGTH_MESSAGE).required(STRINGS.PASSWORD_REQUIRED_MESSAGE),
    });

    const formik = useAuthForm({
        initialValues: {
            [STRINGS.FIELD_FULL_NAME]: "",
            [STRINGS.FIELD_EMAIL]: "",
            [STRINGS.FIELD_ROLE]: "",
            [STRINGS.FIELD_TEAM]: "",
            [STRINGS.FIELD_PASSWORD]: "",
        },
        validationSchema: validationSchema,
        onSubmit: async (values, { resetForm, setFieldError }) => {
            setIsLoading(true);
            try {
                const usersCollection = collection(db, "users");
                const q = query(usersCollection, where("email", "==", values[STRINGS.FIELD_EMAIL]));
                const querySnapshot = await getDocs(q);

                if (!querySnapshot.empty) {
                    setFieldError(STRINGS.FIELD_EMAIL, 'That email address is already in use!');
                    return;
                }

                await createUser({
                    email: values[STRINGS.FIELD_EMAIL],
                    password: values[STRINGS.FIELD_PASSWORD],
                    fullName: values[STRINGS.FIELD_FULL_NAME],
                    role: values[STRINGS.FIELD_ROLE],
                    team: values[STRINGS.FIELD_TEAM],
                });
                setOverlayVisible(true);
            } catch (error) {
                console.error("Error creating user: ", error);
                // Optionally, show a generic error message to the user
            } finally {
                setIsLoading(false);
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
                title={STRINGS.CREATE_USER_TITLE}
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
                    <View style={screenStyles.fieldsContainer}>
                        <CustomInput
                            label={STRINGS.FULL_NAME_LABEL}
                            labelStyle={screenStyles.darkLabel}
                            placeholder={STRINGS.ENTER_FULL_NAME_PLACEHOLDER}
                            onChangeText={formik.handleChange(STRINGS.FIELD_FULL_NAME)}
                            onBlur={formik.handleBlur(STRINGS.FIELD_FULL_NAME)}
                            value={formik.values[STRINGS.FIELD_FULL_NAME]}
                            error={formik.errors[STRINGS.FIELD_FULL_NAME]}
                            touched={formik.touched[STRINGS.FIELD_FULL_NAME]}
                        />
                        <CustomInput
                            label={STRINGS.EMAIL_LABEL}
                            labelStyle={screenStyles.darkLabel}
                            placeholder={STRINGS.EMAIL_PLACEHOLDER}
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
                            placeholder={STRINGS.PASSWORD_PLACEHOLDER}
                            showPasswordToggle={true}
                            onChangeText={formik.handleChange(STRINGS.FIELD_PASSWORD)}
                            onBlur={formik.handleBlur(STRINGS.FIELD_PASSWORD)}
                            value={formik.values[STRINGS.FIELD_PASSWORD]}
                            error={formik.errors[STRINGS.FIELD_PASSWORD]}
                            touched={formik.touched[STRINGS.FIELD_PASSWORD]}
                        />
                    </View>
                    <CustomOverlay
                        visible={isOverlayVisible}
                        onClose={() => setOverlayVisible(false)}
                        headerTitle={STRINGS.SUCCESS_CREATION_TITLE}
                        button1Title={STRINGS.CONTINUE_LABEL}
                        button1OnPress={async () => {
                            await refreshUsers();
                            navigation.navigate(STRINGS.SCREEN_MAIN, { screen: STRINGS.USERS_TAB });
                            setOverlayVisible(false);
                        }}
                    >
                    </CustomOverlay>
                </ScrollView>
                <View
                    style={screenStyles.CreateUserBtnContainer}
                >
                    <CustomButton
                        title={STRINGS.CREATE_USER_TITLE}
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
                        onPress={() => {
                            navigation.goBack();
                            formik.resetForm();
                        }}
                    />
                </View>
            </KeyboardAvoidingView>
        </View>
    );
}
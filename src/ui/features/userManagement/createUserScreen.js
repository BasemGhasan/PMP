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
    CONSTANTS,
    commonStyles
} from '../../design';
import useAuthForm from "../../../hooks/useAuthForm";
import * as Yup from "yup";
import { createUser, isEmailInUse } from "../../../network/usersService";
import { useDispatch, useSelector } from 'react-redux';
import { selectUsers, refreshUsers as refreshUsersAction } from '../../../store/slices/usersSlice';
import { safeGoBack } from '../../../utils/navigation';

export default function CreateUserScreen({navigation}) {
    const dispatch = useDispatch();
    const users = useSelector(selectUsers);
    
    const refreshUsers = async () => {
        await dispatch(refreshUsersAction());
    };
    const [isOverlayVisible, setOverlayVisible] = React.useState(false);
    const [isLoading, setIsLoading] = React.useState(false);

    const validationSchema = Yup.object().shape({
        [CONSTANTS.FIELD_FULL_NAME]: Yup.string().required(CONSTANTS.FULL_NAME_REQUIRED_MESSAGE),
        [CONSTANTS.FIELD_USER_ID]: Yup.string()
            .required(CONSTANTS.ID_REQUIRED_MESSAGE)
            .length(6, CONSTANTS.ID_LENGTH_MESSAGE),
        [CONSTANTS.FIELD_EMAIL]: Yup.string().email(CONSTANTS.INVALID_EMAIL_MESSAGE).required(CONSTANTS.EMAIL_REQUIRED_MESSAGE),
        [CONSTANTS.FIELD_ROLE]: Yup.string().required(CONSTANTS.ROLE_REQUIRED_MESSAGE),
        [CONSTANTS.FIELD_TEAM]: Yup.string().when(CONSTANTS.FIELD_ROLE, {
            is: (role) => role !== CONSTANTS.ROLE_ADMIN,
            then: (schema) =>
                schema.required(CONSTANTS.TEAM_REQUIRED_MESSAGE).test(
                    'is-team-managed',
                    CONSTANTS.TEAM_HAS_MANAGER_MESSAGE,
                    function (value) {
                        const { role } = this.parent;
                        if (role !== CONSTANTS.ROLE_MANAGER) {
                            return true;
                        }
                        const teamHasManager = users.some(
                            (user) => user.team === value && user.role === CONSTANTS.ROLE_MANAGER
                        );
                        return !teamHasManager;
                    }
                ),
            otherwise: (schema) => schema.notRequired(),
        }),
        [CONSTANTS.FIELD_PASSWORD]: Yup.string().min(8, CONSTANTS.PASSWORD_MIN_LENGTH_MESSAGE).required(CONSTANTS.PASSWORD_REQUIRED_MESSAGE),
    });

    const formik = useAuthForm({
        initialValues: {
            [CONSTANTS.FIELD_FULL_NAME]: "",
            [CONSTANTS.FIELD_USER_ID]: "",
            [CONSTANTS.FIELD_EMAIL]: "",
            [CONSTANTS.FIELD_ROLE]: "",
            [CONSTANTS.FIELD_TEAM]: "",
            [CONSTANTS.FIELD_PASSWORD]: "",
        },
        validationSchema: validationSchema,
        onSubmit: async (values, { setFieldError }) => {
            setIsLoading(true);
            try {
                const emailInUse = await isEmailInUse(values[CONSTANTS.FIELD_EMAIL]);
                if (emailInUse) {
                    setFieldError(CONSTANTS.FIELD_EMAIL, 'That email address is already in use!');
                    return;
                }

                await createUser({
                    email: values[CONSTANTS.FIELD_EMAIL],
                    password: values[CONSTANTS.FIELD_PASSWORD],
                    fullName: values[CONSTANTS.FIELD_FULL_NAME],
                    userId: values[CONSTANTS.FIELD_USER_ID],
                    role: values[CONSTANTS.FIELD_ROLE],
                    team: values[CONSTANTS.FIELD_TEAM],
                });
                setOverlayVisible(true);
            } catch (error) {
                console.error("Error creating user: ", error);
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
                title={CONSTANTS.CREATE_USER_TITLE}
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
                    <View style={screenStyles.fieldsContainer}>
                        <CustomInput
                            label={CONSTANTS.FULL_NAME_LABEL}
                            labelStyle={screenStyles.darkLabel}
                            placeholder={CONSTANTS.ENTER_FULL_NAME_PLACEHOLDER}
                            onChangeText={formik.handleChange(CONSTANTS.FIELD_FULL_NAME)}
                            onBlur={formik.handleBlur(CONSTANTS.FIELD_FULL_NAME)}
                            value={formik.values[CONSTANTS.FIELD_FULL_NAME]}
                            error={formik.errors[CONSTANTS.FIELD_FULL_NAME]}
                            touched={formik.touched[CONSTANTS.FIELD_FULL_NAME]}
                        />
                        <CustomInput
                            label={CONSTANTS.JIRA_ID_LABEL}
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
                            placeholder={CONSTANTS.EMAIL_PLACEHOLDER}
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
                            placeholder={CONSTANTS.PASSWORD_PLACEHOLDER}
                            showPasswordToggle={true}
                            onChangeText={formik.handleChange(CONSTANTS.FIELD_PASSWORD)}
                            onBlur={formik.handleBlur(CONSTANTS.FIELD_PASSWORD)}
                            value={formik.values[CONSTANTS.FIELD_PASSWORD]}
                            error={formik.errors[CONSTANTS.FIELD_PASSWORD]}
                            touched={formik.touched[CONSTANTS.FIELD_PASSWORD]}
                        />
                    </View>
                    <CustomOverlay
                        visible={isOverlayVisible}
                        onClose={() => setOverlayVisible(false)}
                        headerTitle={CONSTANTS.SUCCESS_CREATION_TITLE}
                        button1Title={CONSTANTS.CONTINUE_LABEL}
                        button1OnPress={async () => {
                            await refreshUsers();
                            navigation.navigate(CONSTANTS.SCREEN_MAIN, { screen: CONSTANTS.USERS_TAB });
                            setOverlayVisible(false);
                        }}
                    >
                    </CustomOverlay>
                </ScrollView>
                <View
                    style={screenStyles.CreateUserBtnContainer}
                >
                    <CustomButton
                        title={CONSTANTS.CREATE_USER_TITLE}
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
                            formik.resetForm();
                        }}
                    />
                </View>
            </KeyboardAvoidingView>
        </View>
    );
}
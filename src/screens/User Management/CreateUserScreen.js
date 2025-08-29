import React from "react";
import {
    View,
    ScrollView,
    KeyboardAvoidingView,
    Platform,
    StatusBar,
    SafeAreaView
} from 'react-native';
import { CustomInput, CustomAppbar, CustomDropdown, CustomButton, CustomOverlay} from '../../components';
import {
    colors,
    screenStyles,
    commonPatterns,
    STRINGS,
    commonStyles
} from '../../importing-tokens';
import useAuthForm from "../../forms/useAuthForm";
import * as Yup from "yup";

export default function CreateUserScreen({navigation}) {
    const [isOverlayVisible, setOverlayVisible] = React.useState(false);

    const userOptions = [
        { label: "Admin", value: "admin" },
        { label: "Manager", value: "manager" },
        { label: "Team Member", value: "team member" },
    ];

    const teamOptions = [
        { label: "TeamA", value: "teamA" },
        { label: "TeamB", value: "teamB" },
        { label: "TeamC", value: "teamC" },
    ];

    const validationSchema = Yup.object().shape({
        fullName: Yup.string().required(STRINGS.FULL_NAME_REQUIRED_MESSAGE),
        email: Yup.string().email(STRINGS.INVALID_EMAIL_MESSAGE).required(STRINGS.EMAIL_REQUIRED_MESSAGE),
        role: Yup.string().required(STRINGS.ROLE_REQUIRED_MESSAGE),
        team: Yup.string().required(STRINGS.TEAM_REQUIRED_MESSAGE),
        password: Yup.string().min(8, STRINGS.PASSWORD_MIN_LENGTH_MESSAGE).required(STRINGS.PASSWORD_REQUIRED_MESSAGE),
    });

    const formik = useAuthForm({
        initialValues: {
            fullName: "",
            email: "",
            role: "",
            team: "",
            password: "",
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
            <CustomAppbar
                title={STRINGS.CREATE_USER_TITLE}
                backIcon="chevron-back-outline"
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
                            labelStyle={{ color: colors.darkText }}
                            placeholder={STRINGS.ENTER_FULL_NAME_PLACEHOLDER}
                            onChangeText={formik.handleChange('fullName')}
                            onBlur={formik.handleBlur('fullName')}
                            value={formik.values.fullName}
                            error={formik.errors.fullName}
                            touched={formik.touched.fullName}
                        />
                        <CustomInput
                            label={STRINGS.EMAIL_LABEL}
                            labelStyle={{ color: colors.darkText }}
                            placeholder={STRINGS.EMAIL_PLACEHOLDER}
                            onChangeText={formik.handleChange('email')}
                            onBlur={formik.handleBlur('email')}
                            value={formik.values.email}
                            error={formik.errors.email}
                            touched={formik.touched.email}
                        />
                        <CustomDropdown
                            label={STRINGS.ROLE_LABEL}
                            value={formik.values.role}
                            onSelect={value => formik.setFieldValue('role', value)}
                            options={userOptions}
                            placeholder={STRINGS.ROLE_DROPDOWN_PLACEHOLDER}
                            error={formik.errors.role}
                            touched={formik.touched.role}
                        />
                        <CustomDropdown
                            label={STRINGS.TEAM_LABEL}
                            value={formik.values.team}
                            onSelect={value => formik.setFieldValue('team', value)}
                            options={teamOptions}
                            placeholder={STRINGS.TEAM_DROPDOWN_PLACEHOLDER}
                            error={formik.errors.team}
                            touched={formik.touched.team}
                        />
                        <CustomInput
                            label={STRINGS.PASSWORD_LABEL}
                            placeholder={STRINGS.PASSWORD_PLACEHOLDER}
                            showPasswordToggle={true}
                            onChangeText={formik.handleChange('password')}
                            onBlur={formik.handleBlur('password')}
                            value={formik.values.password}
                            error={formik.errors.password}
                            touched={formik.touched.password}
                        />
                    </View>
                    <CustomOverlay
                        visible={isOverlayVisible}
                        onClose={() => setOverlayVisible(false)}
                        headerTitle={STRINGS.SUCCESS_CREATION_TITLE}
                        button1Title={STRINGS.CONTINUE_LABEL}
                        button1OnPress={() => setOverlayVisible(false)}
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
                    />
                    <CustomButton
                        title={STRINGS.OVERLAY_CANCEL_BUTTON}
                        textStyle={commonStyles.labelStyle}
                        style={screenStyles.CreateUserBtns}
                        backgroundColor={colors.white}
                        textColor={colors.darkText}
                    />
                </View>
            </KeyboardAvoidingView>
        </View>
    );
}
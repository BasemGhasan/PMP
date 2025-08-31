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
        [STRINGS.FIELD_FULL_NAME]: Yup.string().required(STRINGS.FULL_NAME_REQUIRED_MESSAGE),
        [STRINGS.FIELD_EMAIL]: Yup.string().email(STRINGS.INVALID_EMAIL_MESSAGE).required(STRINGS.EMAIL_REQUIRED_MESSAGE),
        [STRINGS.FIELD_ROLE]: Yup.string().required(STRINGS.ROLE_REQUIRED_MESSAGE),
        [STRINGS.FIELD_TEAM]: Yup.string().required(STRINGS.TEAM_REQUIRED_MESSAGE),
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
                            onSelect={value => formik.setFieldValue(STRINGS.FIELD_ROLE, value)}
                            options={userOptions}
                            placeholder={STRINGS.ROLE_DROPDOWN_PLACEHOLDER}
                            error={formik.errors[STRINGS.FIELD_ROLE]}
                            touched={formik.touched[STRINGS.FIELD_ROLE]}
                        />
                        <CustomDropdown
                            label={STRINGS.TEAM_LABEL}
                            value={formik.values[STRINGS.FIELD_TEAM]}
                            onSelect={value => formik.setFieldValue(STRINGS.FIELD_TEAM, value)}
                            options={teamOptions}
                            placeholder={STRINGS.TEAM_DROPDOWN_PLACEHOLDER}
                            error={formik.errors[STRINGS.FIELD_TEAM]}
                            touched={formik.touched[STRINGS.FIELD_TEAM]}
                        />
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
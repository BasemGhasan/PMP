import React, { useState } from 'react';
import {
    View,
    Image,
    ScrollView,
    KeyboardAvoidingView,
    Platform,
    Text,
} from 'react-native';

import { Header, CustomInput, CustomButton, CustomLink, SafeScreen } from '../../components';
import { screenStyles, commonPatterns, CONSTANTS, commonStyles } from '../../design';
import { logoPlaceholder } from '../../design/assets';
import useAuthForm from '../../../hooks/useAuthForm';
import { useDispatch } from 'react-redux';
import { login } from '../../../store/slices/authSlice';
import { resetNavigation } from '../../../utils/navigation';
import * as Yup from 'yup';

export default function LoginScreen({ navigation }) {
    const dispatch = useDispatch();
    const [error, setError] = useState(null);
    const [isLoading, setIsLoading] = useState(false);
    const loginValidationSchema = Yup.object().shape({
        [CONSTANTS.FIELD_EMAIL]: Yup.string()
            .email(CONSTANTS.INVALID_EMAIL_MESSAGE)
            .required(CONSTANTS.EMAIL_REQUIRED_MESSAGE),
        [CONSTANTS.FIELD_PASSWORD]: Yup.string()
            .min(8, CONSTANTS.PASSWORD_MIN_LENGTH_MESSAGE)
            .required(CONSTANTS.PASSWORD_REQUIRED_MESSAGE),
    });

    const formik = useAuthForm({
        initialValues: { [CONSTANTS.FIELD_EMAIL]: '', [CONSTANTS.FIELD_PASSWORD]: '' },
        validationSchema: loginValidationSchema,
        onSubmit: async (values) => {
            setError(null);
            setIsLoading(true);
            try {
                const result = await dispatch(login({
                    email: values[CONSTANTS.FIELD_EMAIL].toLowerCase(),
                    password: values[CONSTANTS.FIELD_PASSWORD]
                })).unwrap();
                // Navigate to main screen after successful login
                resetNavigation(CONSTANTS.SCREEN_MAIN);
            } catch (error) {
                setError(error);
            } finally {
                setIsLoading(false);
            }
        },
    });

    return (
        <SafeScreen>
            <KeyboardAvoidingView
                style={commonStyles.flex1}
                behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
            >
                <ScrollView
                    contentContainerStyle={screenStyles.scrollContainer}
                    showsVerticalScrollIndicator={false}
                    keyboardShouldPersistTaps="handled"
                >
                    <View style={screenStyles.loginHeaderContainer}>
                        <View style={commonPatterns.logoContainer}>
                            <Image
                                source={logoPlaceholder}
                                style={commonPatterns.logoStyle}
                            />
                        </View>
                    </View>
                    <View style={screenStyles.loginTitleContainer}>
                        <Header
                            style={[screenStyles.loginHeaderBackground]}
                            titleStyle={[screenStyles.loginTitle, screenStyles.textShadow]}
                            title={CONSTANTS.LOGIN_TITLE} />
                    </View>
                    <View style={screenStyles.loginFormContainer}>
                        <CustomInput
                            label={CONSTANTS.EMAIL_LABEL}
                            placeholder={CONSTANTS.EMAIL_PLACEHOLDER}
                            onChangeText={formik.handleChange(CONSTANTS.FIELD_EMAIL)}
                            onBlur={formik.handleBlur(CONSTANTS.FIELD_EMAIL)}
                            value={formik.values[CONSTANTS.FIELD_EMAIL]}
                            touched={formik.touched[CONSTANTS.FIELD_EMAIL]}
                            error={formik.errors[CONSTANTS.FIELD_EMAIL]}
                        />
                        <CustomInput
                            label={CONSTANTS.PASSWORD_LABEL}
                            placeholder={CONSTANTS.PASSWORD_PLACEHOLDER}
                            showPasswordToggle={true}
                            onChangeText={formik.handleChange(CONSTANTS.FIELD_PASSWORD)}
                            onBlur={formik.handleBlur(CONSTANTS.FIELD_PASSWORD)}
                            value={formik.values[CONSTANTS.FIELD_PASSWORD]}
                            touched={formik.touched[CONSTANTS.FIELD_PASSWORD]}
                            error={formik.errors[CONSTANTS.FIELD_PASSWORD]}
                        />

                        <View style={screenStyles.forgotPasswordContainer}>
                            <CustomLink
                                text={CONSTANTS.FORGOT_PASSWORD_LINK}
                                style={commonPatterns.alignEnd}
                                onPress={() => navigation.navigate(CONSTANTS.SCREEN_FORGOT_PASSWORD)}
                            />
                        </View>
                    </View>
                    <View style={screenStyles.loginButtonContainer}>
                        <CustomButton
                            title={CONSTANTS.LOGIN_BUTTON}
                            style={commonPatterns.standardButton}
                            onPress={formik.handleSubmit}
                            loading={isLoading}
                        />
                        {error && <Text style={commonStyles.errorText}>{error}</Text>}
                    </View>
                </ScrollView>
            </KeyboardAvoidingView>
        </SafeScreen>
    );
}

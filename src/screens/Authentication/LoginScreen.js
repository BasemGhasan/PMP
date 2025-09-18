import React, { useState } from 'react';
import {
    View,
    Image,
    ScrollView,
    KeyboardAvoidingView,
    Platform,
    Text,
} from 'react-native';

import Header from '../../components/Header';
import CustomInput from '../../components/CustomInput';
import CustomButton from '../../components/CustomButton';
import CustomLink from '../../components/CustomLink';
import SafeScreen from '../../components/SafeScreen';
import { screenStyles, commonPatterns, STRINGS, commonStyles } from '../../importing-tokens';
import { logoPlaceholder } from '../../importing-tokens/assets';
import useAuthForm from '../../Hooks/useAuthForm';
import { useAuth } from '../../Hooks/useAuth';
import * as Yup from 'yup';

export default function LoginScreen({ navigation }) {
    const [error, setError] = useState(null);
    const [isLoading, setIsLoading] = useState(false);
    const { login } = useAuth();
    const loginValidationSchema = Yup.object().shape({
        [STRINGS.FIELD_EMAIL]: Yup.string()
            .email(STRINGS.INVALID_EMAIL_MESSAGE)
            .required(STRINGS.EMAIL_REQUIRED_MESSAGE),
        [STRINGS.FIELD_PASSWORD]: Yup.string()
            .min(8, STRINGS.PASSWORD_MIN_LENGTH_MESSAGE)
            .required(STRINGS.PASSWORD_REQUIRED_MESSAGE),
    });

    const formik = useAuthForm({
        initialValues: { [STRINGS.FIELD_EMAIL]: '', [STRINGS.FIELD_PASSWORD]: '' },
        validationSchema: loginValidationSchema,
        onSubmit: async (values) => {
            setError(null);
            setIsLoading(true);
            try {
                await login(values[STRINGS.FIELD_EMAIL], values[STRINGS.FIELD_PASSWORD]);
            } catch (error) {
                setError(error.message);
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
                            title={STRINGS.LOGIN_TITLE} />
                    </View>
                    <View style={screenStyles.loginFormContainer}>
                        <CustomInput
                            label={STRINGS.EMAIL_LABEL}
                            placeholder={STRINGS.EMAIL_PLACEHOLDER}
                            onChangeText={formik.handleChange(STRINGS.FIELD_EMAIL)}
                            onBlur={formik.handleBlur(STRINGS.FIELD_EMAIL)}
                            value={formik.values[STRINGS.FIELD_EMAIL]}
                            touched={formik.touched[STRINGS.FIELD_EMAIL]}
                            error={formik.errors[STRINGS.FIELD_EMAIL]}
                        />
                        <CustomInput
                            label={STRINGS.PASSWORD_LABEL}
                            placeholder={STRINGS.PASSWORD_PLACEHOLDER}
                            showPasswordToggle={true}
                            onChangeText={formik.handleChange(STRINGS.FIELD_PASSWORD)}
                            onBlur={formik.handleBlur(STRINGS.FIELD_PASSWORD)}
                            value={formik.values[STRINGS.FIELD_PASSWORD]}
                            touched={formik.touched[STRINGS.FIELD_PASSWORD]}
                            error={formik.errors[STRINGS.FIELD_PASSWORD]}
                        />

                        <View style={screenStyles.forgotPasswordContainer}>
                            <CustomLink
                                text={STRINGS.FORGOT_PASSWORD_LINK}
                                style={commonPatterns.alignEnd}
                                onPress={() => navigation.navigate(STRINGS.SCREEN_FORGOT_PASSWORD)}
                            />
                        </View>
                    </View>
                    <View style={screenStyles.loginButtonContainer}>
                        <CustomButton
                            title={STRINGS.LOGIN_BUTTON}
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

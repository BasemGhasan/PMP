import * as React from 'react';
import * as Yup from 'yup';
import {
    View,
    Image,
    ScrollView,
    KeyboardAvoidingView,
    Platform,
    StatusBar,
    Text,
    Alert,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import axios from 'axios';
import { MAILJET_API_KEY, MAILJET_API_SECRET } from '@env';

import { CustomInput, CustomButton, CustomAppbar, CustomOverlay } from '../../components';
import { screenStyles, commonPatterns, STRINGS } from '../../design/tokens';
import { forgotPasswordImage } from '../../design/tokens/assets';
import useAuthForm from '../../hooks/useAuthForm';
import { getUserByEmail, setUserPasswordResetCode, updateUser } from '../../services/usersService';

export default function ForgotPasswordScreen({ navigation }) {
    const [step, setStep] = React.useState(1); // 1: Enter email, 2: Enter code and new password
    const [isLoading, setIsLoading] = React.useState(false);
    const [user, setUser] = React.useState(null);

    const emailValidationSchema = Yup.object().shape({
        [STRINGS.FIELD_EMAIL]: Yup.string()
            .email(STRINGS.INVALID_EMAIL_MESSAGE)
            .required(STRINGS.EMAIL_REQUIRED_MESSAGE),
    });

    const resetValidationSchema = Yup.object().shape({
        [STRINGS.FIELD_CODE]: Yup.string()
            .required(STRINGS.CODE_REQUIRED_MESSAGE)
            .length(6, STRINGS.CODE_LENGTH_MESSAGE),
        [STRINGS.FIELD_NEW_PASSWORD]: Yup.string()
            .min(8, STRINGS.PASSWORD_MIN_LENGTH_MESSAGE)
            .required(STRINGS.PASSWORD_REQUIRED_MESSAGE),
        [STRINGS.FIELD_CONFIRM_PASSWORD]: Yup.string()
            .oneOf([Yup.ref(STRINGS.FIELD_NEW_PASSWORD), null], STRINGS.CONFIRM_PASSWORD_MATCH_MESSAGE)
            .required(STRINGS.CONFIRM_PASSWORD_REQUIRED_MESSAGE),
    });

    const formik = useAuthForm({
        initialValues: {
            [STRINGS.FIELD_EMAIL]: '',
            [STRINGS.FIELD_CODE]: '',
            [STRINGS.FIELD_NEW_PASSWORD]: '',
            [STRINGS.FIELD_CONFIRM_PASSWORD]: '',
        },
        validationSchema: step === 1 ? emailValidationSchema : resetValidationSchema,
        onSubmit: (values) => {
            if (step === 1) {
                handleSendCode(values);
            } else {
                handleResetPassword(values);
            }
        },
    });

    const handleSendCode = async ({ email }) => {
        setIsLoading(true);
        try {
            const foundUser = await getUserByEmail(email);
            if (!foundUser) {
                Alert.alert(STRINGS.ERROR_SENDING_CODE_TITLE, STRINGS.ERROR_NO_USER_FOUND_MESSAGE);
                setIsLoading(false);
                return;
            }
            setUser(foundUser);

            const code = Math.floor(100000 + Math.random() * 900000).toString();
            await setUserPasswordResetCode(foundUser.id, code);

            const mailjetData = {
                Messages: [
                    {
                        From: {
                            Email: STRINGS.CODE_SENDER_EMAIL,
                            Name: STRINGS.APP_NAME
                        },
                        To: [
                            {
                                Email: foundUser.email,
                                Name: foundUser.fullName
                            }
                        ],
                        Subject: STRINGS.EMAIL_RESET_SUBJECT,
                        TextPart: STRINGS.EMAIL_RESET_TEXT_BODY.replace('%s', foundUser.fullName).replace('%s', code),
                        HTMLPart: STRINGS.EMAIL_RESET_HTML_BODY.replace('%s', foundUser.fullName).replace('%s', code)
                    }
                ]
            };

            await axios.post('https://api.mailjet.com/v3.1/send', mailjetData, {
                headers: {
                    'Content-Type': 'application/json',
                },
                auth: {
                    username: MAILJET_API_KEY,
                    password: MAILJET_API_SECRET,
                },
            });

            Alert.alert(STRINGS.SUCCESS_CODE_SENT_TITLE, STRINGS.SUCCESS_CODE_SENT_MESSAGE);
            setStep(2);

        } catch (error) {
            console.error("Error sending code:", error.response ? error.response.data : error.message);
            Alert.alert(STRINGS.ERROR_SENDING_CODE_TITLE, STRINGS.ERROR_SENDING_CODE_MESSAGE);
        } finally {
            setIsLoading(false);
        }
    };

    const handleResetPassword = async ({ code, newPassword }) => {
        setIsLoading(true);
        try {
            const freshUser = await getUserByEmail(user.email);
            const { passwordReset } = freshUser;

            if (!passwordReset || passwordReset.code !== code) {
                formik.setFieldError(STRINGS.FIELD_CODE, STRINGS.INVALID_CODE_MESSAGE);
                setIsLoading(false);
                return;
            }

            if (new Date().getTime() > passwordReset.expires) {
                formik.setFieldError(STRINGS.FIELD_CODE, STRINGS.EXPIRED_CODE_MESSAGE);
                setIsLoading(false);
                return;
            }

            await updateUser(freshUser.id, { password: newPassword, passwordReset: null }, true);

            Alert.alert(STRINGS.SUCCESS_PASSWORD_RESET_TITLE, STRINGS.SUCCESS_PASSWORD_RESET_MESSAGE, [
                { text: STRINGS.OVERLAY_OK_BUTTON, onPress: () => navigation.goBack() }
            ]);

        } catch (error) {
            console.error("Error resetting password:", error);
            Alert.alert(STRINGS.ERROR_RESETTING_PASSWORD_TITLE, STRINGS.ERROR_RESETTING_PASSWORD_MESSAGE);
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <View style={commonPatterns.screenContainer}>
            <StatusBar
                barStyle="light-content"
            />
            <SafeAreaView style={screenStyles.safeAreaTop} edges={['top']} />
            <CustomAppbar
                title={STRINGS.FORGOT_PASSWORD_TITLE}
                backIcon={STRINGS.ICON_CHEVRON_BACK}
            />
            <KeyboardAvoidingView
                style={screenStyles.keyboardAvoidingView}
                behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
            >
                <ScrollView
                    contentContainerStyle={screenStyles.scrollContainer}
                    showsVerticalScrollIndicator={false}
                    keyboardShouldPersistTaps="handled"
                >
                    {step === 1 ? (
                        <View>
                            <Image
                                source={forgotPasswordImage}
                                style={screenStyles.forgotPasswordImage}
                            />
                            <View style={screenStyles.forgotPasswordInputContainer}>
                                <CustomInput
                                    label={STRINGS.EMAIL_LABEL}
                                    placeholder={STRINGS.FORGOT_PASSWORD_EMAIL_PLACEHOLDER}
                                    onChangeText={formik.handleChange(STRINGS.FIELD_EMAIL)}
                                    onBlur={formik.handleBlur(STRINGS.FIELD_EMAIL)}
                                    value={formik.values[STRINGS.FIELD_EMAIL]}
                                    touched={formik.touched[STRINGS.FIELD_EMAIL]}
                                    error={formik.errors[STRINGS.FIELD_EMAIL]}
                                    keyboardType="email-address"
                                />
                            </View>
                            <View style={screenStyles.forgotPasswordButtonContainer}>
                                <CustomButton
                                    title={STRINGS.SEND_CODE_BUTTON}
                                    style={screenStyles.forgotPasswordButton}
                                    onPress={formik.handleSubmit}
                                    loading={isLoading}
                                />
                            </View>
                        </View>
                    ) : (
                        <View style={screenStyles.forgotPasswordInputContainer}>
                            <Text style={ screenStyles.resetCodeTitle }>{STRINGS.CODE_SENT_PROMPT.replace('%s', formik.values[STRINGS.FIELD_EMAIL])}</Text>
                            <CustomInput
                                label={STRINGS.VERIFICATION_CODE_LABEL}
                                placeholder={STRINGS.VERIFICATION_CODE_PLACEHOLDER}
                                onChangeText={formik.handleChange(STRINGS.FIELD_CODE)}
                                onBlur={formik.handleBlur(STRINGS.FIELD_CODE)}
                                value={formik.values[STRINGS.FIELD_CODE]}
                                touched={formik.touched[STRINGS.FIELD_CODE]}
                                error={formik.errors[STRINGS.FIELD_CODE]}
                                keyboardType="number-pad"
                                maxLength={6}
                            />
                            <CustomInput
                                label={STRINGS.NEW_PASSWORD_LABEL}
                                placeholder={STRINGS.NEW_PASSWORD_PLACEHOLDER}
                                showPasswordToggle={true}
                                onChangeText={formik.handleChange(STRINGS.FIELD_NEW_PASSWORD)}
                                onBlur={formik.handleBlur(STRINGS.FIELD_NEW_PASSWORD)}
                                value={formik.values[STRINGS.FIELD_NEW_PASSWORD]}
                                touched={formik.touched[STRINGS.FIELD_NEW_PASSWORD]}
                                error={formik.errors[STRINGS.FIELD_NEW_PASSWORD]}
                            />
                            <CustomInput
                                label={STRINGS.CONFIRM_PASSWORD_LABEL}
                                placeholder={STRINGS.CONFIRM_PASSWORD_PLACEHOLDER}
                                showPasswordToggle={true}
                                onChangeText={formik.handleChange(STRINGS.FIELD_CONFIRM_PASSWORD)}
                                onBlur={formik.handleBlur(STRINGS.FIELD_CONFIRM_PASSWORD)}
                                value={formik.values[STRINGS.FIELD_CONFIRM_PASSWORD]}
                                touched={formik.touched[STRINGS.FIELD_CONFIRM_PASSWORD]}
                                error={formik.errors[STRINGS.FIELD_CONFIRM_PASSWORD]}
                            />
                            <CustomButton
                                title={STRINGS.RESET_PASSWORD_BUTTON}
                                style={screenStyles.forgotPasswordButton}
                                onPress={formik.handleSubmit}
                                loading={isLoading}
                            />
                        </View>
                    )}
                </ScrollView>
            </KeyboardAvoidingView>
        </View>
    );
}
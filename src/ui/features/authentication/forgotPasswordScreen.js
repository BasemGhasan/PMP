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
import { screenStyles, commonPatterns, CONSTANTS } from '../../design';
import { forgotPasswordImage } from '../../design/assets';
import useAuthForm from '../../../hooks/useAuthForm';
import { getUserByEmail, setUserPasswordResetCode, updateUser } from '../../../network/usersService';

export default function ForgotPasswordScreen({ navigation }) {
    const [step, setStep] = React.useState(1); // 1: Enter email, 2: Enter code and new password
    const [isLoading, setIsLoading] = React.useState(false);
    const [user, setUser] = React.useState(null);

    const emailValidationSchema = Yup.object().shape({
        [CONSTANTS.FIELD_EMAIL]: Yup.string()
            .email(CONSTANTS.INVALID_EMAIL_MESSAGE)
            .required(CONSTANTS.EMAIL_REQUIRED_MESSAGE),
    });

    const resetValidationSchema = Yup.object().shape({
        [CONSTANTS.FIELD_CODE]: Yup.string()
            .required(CONSTANTS.CODE_REQUIRED_MESSAGE)
            .length(6, CONSTANTS.CODE_LENGTH_MESSAGE),
        [CONSTANTS.FIELD_NEW_PASSWORD]: Yup.string()
            .min(8, CONSTANTS.PASSWORD_MIN_LENGTH_MESSAGE)
            .required(CONSTANTS.PASSWORD_REQUIRED_MESSAGE),
        [CONSTANTS.FIELD_CONFIRM_PASSWORD]: Yup.string()
            .oneOf([Yup.ref(CONSTANTS.FIELD_NEW_PASSWORD), null], CONSTANTS.CONFIRM_PASSWORD_MATCH_MESSAGE)
            .required(CONSTANTS.CONFIRM_PASSWORD_REQUIRED_MESSAGE),
    });

    const formik = useAuthForm({
        initialValues: {
            [CONSTANTS.FIELD_EMAIL]: '',
            [CONSTANTS.FIELD_CODE]: '',
            [CONSTANTS.FIELD_NEW_PASSWORD]: '',
            [CONSTANTS.FIELD_CONFIRM_PASSWORD]: '',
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
            const foundUser = await getUserByEmail(email.toLowerCase());
            if (!foundUser) {
                Alert.alert(CONSTANTS.ERROR_SENDING_CODE_TITLE, CONSTANTS.ERROR_NO_USER_FOUND_MESSAGE);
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
                            Email: CONSTANTS.CODE_SENDER_EMAIL,
                            Name: CONSTANTS.APP_NAME
                        },
                        To: [
                            {
                                Email: foundUser.email,
                                Name: foundUser.fullName
                            }
                        ],
                        Subject: CONSTANTS.EMAIL_RESET_SUBJECT,
                        TextPart: CONSTANTS.EMAIL_RESET_TEXT_BODY.replace('%s', foundUser.fullName).replace('%s', code),
                        HTMLPart: CONSTANTS.EMAIL_RESET_HTML_BODY.replace('%s', foundUser.fullName).replace('%s', code)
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

            Alert.alert(CONSTANTS.SUCCESS_CODE_SENT_TITLE, CONSTANTS.SUCCESS_CODE_SENT_MESSAGE);
            setStep(2);

        } catch (error) {
            console.error("Error sending code:", error.response ? error.response.data : error.message);
            Alert.alert(CONSTANTS.ERROR_SENDING_CODE_TITLE, CONSTANTS.ERROR_SENDING_CODE_MESSAGE);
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
                formik.setFieldError(CONSTANTS.FIELD_CODE, CONSTANTS.INVALID_CODE_MESSAGE);
                setIsLoading(false);
                return;
            }

            if (new Date().getTime() > passwordReset.expires) {
                formik.setFieldError(CONSTANTS.FIELD_CODE, CONSTANTS.EXPIRED_CODE_MESSAGE);
                setIsLoading(false);
                return;
            }

            await updateUser(freshUser.id, { password: newPassword, passwordReset: null }, true);

            Alert.alert(CONSTANTS.SUCCESS_PASSWORD_RESET_TITLE, CONSTANTS.SUCCESS_PASSWORD_RESET_MESSAGE, [
                { text: CONSTANTS.OVERLAY_OK_BUTTON, onPress: () => {
                    if (navigation.canGoBack()) {
                        navigation.goBack();
                    } else {
                        navigation.navigate(CONSTANTS.SCREEN_LOGIN);
                    }
                }}
            ]);

        } catch (error) {
            console.error("Error resetting password:", error);
            Alert.alert(CONSTANTS.ERROR_RESETTING_PASSWORD_TITLE, CONSTANTS.ERROR_RESETTING_PASSWORD_MESSAGE);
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
                title={CONSTANTS.FORGOT_PASSWORD_TITLE}
                backIcon={CONSTANTS.ICON_CHEVRON_BACK}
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
                                    label={CONSTANTS.EMAIL_LABEL}
                                    placeholder={CONSTANTS.FORGOT_PASSWORD_EMAIL_PLACEHOLDER}
                                    onChangeText={formik.handleChange(CONSTANTS.FIELD_EMAIL)}
                                    onBlur={formik.handleBlur(CONSTANTS.FIELD_EMAIL)}
                                    value={formik.values[CONSTANTS.FIELD_EMAIL]}
                                    touched={formik.touched[CONSTANTS.FIELD_EMAIL]}
                                    error={formik.errors[CONSTANTS.FIELD_EMAIL]}
                                    keyboardType="email-address"
                                />
                            </View>
                            <View style={screenStyles.forgotPasswordButtonContainer}>
                                <CustomButton
                                    title={CONSTANTS.SEND_CODE_BUTTON}
                                    style={screenStyles.forgotPasswordButton}
                                    onPress={formik.handleSubmit}
                                    loading={isLoading}
                                />
                            </View>
                        </View>
                    ) : (
                        <View style={screenStyles.forgotPasswordInputContainer}>
                            <Text style={ screenStyles.resetCodeTitle }>{CONSTANTS.CODE_SENT_PROMPT.replace('%s', formik.values[CONSTANTS.FIELD_EMAIL])}</Text>
                            <CustomInput
                                label={CONSTANTS.VERIFICATION_CODE_LABEL}
                                placeholder={CONSTANTS.VERIFICATION_CODE_PLACEHOLDER}
                                onChangeText={formik.handleChange(CONSTANTS.FIELD_CODE)}
                                onBlur={formik.handleBlur(CONSTANTS.FIELD_CODE)}
                                value={formik.values[CONSTANTS.FIELD_CODE]}
                                touched={formik.touched[CONSTANTS.FIELD_CODE]}
                                error={formik.errors[CONSTANTS.FIELD_CODE]}
                                keyboardType="number-pad"
                                maxLength={6}
                            />
                            <CustomInput
                                label={CONSTANTS.NEW_PASSWORD_LABEL}
                                placeholder={CONSTANTS.NEW_PASSWORD_PLACEHOLDER}
                                showPasswordToggle={true}
                                onChangeText={formik.handleChange(CONSTANTS.FIELD_NEW_PASSWORD)}
                                onBlur={formik.handleBlur(CONSTANTS.FIELD_NEW_PASSWORD)}
                                value={formik.values[CONSTANTS.FIELD_NEW_PASSWORD]}
                                touched={formik.touched[CONSTANTS.FIELD_NEW_PASSWORD]}
                                error={formik.errors[CONSTANTS.FIELD_NEW_PASSWORD]}
                            />
                            <CustomInput
                                label={CONSTANTS.CONFIRM_PASSWORD_LABEL}
                                placeholder={CONSTANTS.CONFIRM_PASSWORD_PLACEHOLDER}
                                showPasswordToggle={true}
                                onChangeText={formik.handleChange(CONSTANTS.FIELD_CONFIRM_PASSWORD)}
                                onBlur={formik.handleBlur(CONSTANTS.FIELD_CONFIRM_PASSWORD)}
                                value={formik.values[CONSTANTS.FIELD_CONFIRM_PASSWORD]}
                                touched={formik.touched[CONSTANTS.FIELD_CONFIRM_PASSWORD]}
                                error={formik.errors[CONSTANTS.FIELD_CONFIRM_PASSWORD]}
                            />
                            <CustomButton
                                title={CONSTANTS.RESET_PASSWORD_BUTTON}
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
import * as React from 'react';
import * as Yup from 'yup';
import { 
    View,
    Image, 
    ScrollView, 
    KeyboardAvoidingView, 
    Platform,
    SafeAreaView,
    StatusBar,
    Text,
} from 'react-native';

import { CustomInput, CustomButton, CustomAppbar,CustomOverlay } from '../../components';
import { screenStyles, commonPatterns, STRINGS, colors } from '../../importing-tokens';
import { forgotPasswordImage } from '../../importing-tokens/assets';
import useAuthForm from '../../forms/useAuthForm';

export default function ForgotPasswordScreen() {
    const [isOverlayVisible, setOverlayVisible] = React.useState(false);
    const formik = useAuthForm({
        initialValues: { email: '' },
        validationSchema: Yup.object().shape({ 
            email: Yup.string()
                .email(STRINGS.INVALID_EMAIL_MESSAGE)
                .required(STRINGS.EMAIL_REQUIRED_MESSAGE),
        }),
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
                title={STRINGS.FORGOT_PASSWORD_TITLE}
                backIcon="chevron-back-outline"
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
                    <View style={screenStyles.forgotPasswordContent}>
                        <Image
                            source={forgotPasswordImage}
                            style={screenStyles.forgotPasswordImage}
                        />
                        <View style={screenStyles.forgotPasswordInputContainer}>
                            <CustomInput 
                            label={STRINGS.EMAIL_LABEL} 
                            placeholder={STRINGS.FORGOT_PASSWORD_EMAIL_PLACEHOLDER}
                            onChangeText={formik.handleChange('email')}
                            onBlur={formik.handleBlur('email')}
                            value={formik.values.email}
                            touched={formik.touched.email}
                            error={formik.errors.email}
                            />
                        </View>
                        <View style={screenStyles.forgotPasswordButtonContainer}>
                            <CustomButton 
                            title={STRINGS.SEND_LINK_BUTTON} 
                            style={screenStyles.forgotPasswordButton}
                            onPress={formik.handleSubmit}
                            />
                        </View>
                    </View>
                    <CustomOverlay
                        visible={isOverlayVisible}
                        onClose={() => setOverlayVisible(false)}
                        headerTitle={STRINGS.OVERLAY_SUCCESS_TITLE}
                        headerTitleStyle={{ color: colors.success }}
                        button1Title={STRINGS.OVERLAY_OK_BUTTON}
                        button1OnPress={() => setOverlayVisible(false)}
                    >
                        <Text>{STRINGS.OVERLAY_SUCCESS_BODY}</Text>
                    </CustomOverlay>
                </ScrollView>
            </KeyboardAvoidingView>
        </View>
    );
}
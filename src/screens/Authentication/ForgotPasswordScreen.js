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
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { CustomInput, CustomButton, CustomAppbar,CustomOverlay } from '../../components';
import { screenStyles, commonPatterns, STRINGS, colors } from '../../importing-tokens';
import { forgotPasswordImage } from '../../importing-tokens/assets';
import useAuthForm from '../../Hooks/useAuthForm';

export default function ForgotPasswordScreen() {
    const [isOverlayVisible, setOverlayVisible] = React.useState(false);
    const formik = useAuthForm({
        initialValues: { [STRINGS.FIELD_EMAIL]: '' },
        validationSchema: Yup.object().shape({ 
            [STRINGS.FIELD_EMAIL]: Yup.string()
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
            <SafeAreaView style={screenStyles.safeAreaTop} edges={['top']}/>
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
                    <View style={screenStyles.forgotPasswordContent}>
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
                        headerTitle={STRINGS.EMAIL_SENT_TITLE}
                        button1Title={STRINGS.OVERLAY_OK_BUTTON}
                        button1OnPress={() => setOverlayVisible(false)}
                    >
                        <Text>{STRINGS.VERIFIED_EMAIL}</Text>
                    </CustomOverlay>
                </ScrollView>
            </KeyboardAvoidingView>
        </View>
    );
}
import * as React from 'react';
import { 
    View,
    Image, 
    ScrollView, 
    KeyboardAvoidingView, 
    Platform,
    SafeAreaView,
    StatusBar
} from 'react-native';
// Import components, styles, patterns, and assets from importing-tokens
import { 
    CustomInput,
    CustomButton,
    CustomAppbar,
    screenStyles,
    commonPatterns,
    forgotPasswordImage,
    STRINGS
} from '../../importing-tokens/screen-tokens';

export default function ForgotPasswordScreen() {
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
                            <CustomInput label={STRINGS.EMAIL_LABEL} placeholder={STRINGS.FORGOT_PASSWORD_EMAIL_PLACEHOLDER}/>
                        </View>
                        <View style={screenStyles.forgotPasswordButtonContainer}>
                            <CustomButton title={STRINGS.SEND_LINK_BUTTON} style={screenStyles.forgotPasswordButton}/>
                        </View>
                    </View>
                </ScrollView>
            </KeyboardAvoidingView>
        </View>
    );
}
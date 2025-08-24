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
    forgotPasswordImage
} from '../../importing-tokens';

export default function ForgotPasswordScreen() {
    return (
        <View style={commonPatterns.screenContainer}>
            <StatusBar 
                barStyle="light-content" 
            />
            <SafeAreaView style={screenStyles.safeAreaTop} />
            <CustomAppbar
                title="Verify Your Email"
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
                            <CustomInput label='Email Address' placeholder='Enter Your Current Email Address'/>
                        </View>
                        <View style={screenStyles.forgotPasswordButtonContainer}>
                            <CustomButton title='Send Link' style={screenStyles.forgotPasswordButton}/>
                        </View>
                    </View>
                </ScrollView>
            </KeyboardAvoidingView>
        </View>
    );
}
import * as React from 'react';
import { 
    View, 
    Image, 
    ScrollView, 
    KeyboardAvoidingView, 
    Platform 
} from 'react-native';
// Import components, styles, patterns, and assets from importing-tokens
import { 
    Header,
    CustomInput,
    CustomButton,
    CustomLink,
    screenStyles,
    commonPatterns,
    logoPlaceholder,
    STRINGS
} from '../../importing-tokens/screen-tokens';

export default function LoginScreen() {
    return (
        <KeyboardAvoidingView 
            style={commonPatterns.screenContainer} 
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
                        <Header 
                            style={screenStyles.loginHeaderBackground} 
                            titleStyle={[screenStyles.loginHeaderTitle, screenStyles.textShadow]}
                            title={STRINGS.APP_NAME}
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
                    <CustomInput label={STRINGS.EMAIL_LABEL} placeholder={STRINGS.EMAIL_PLACEHOLDER}/>
                    <CustomInput 
                        label={STRINGS.PASSWORD_LABEL} 
                        placeholder={STRINGS.PASSWORD_PLACEHOLDER} 
                        showPasswordToggle={true}
                    />
                    
                    <View style={screenStyles.forgotPasswordContainer}>
                        <CustomLink 
                            text={STRINGS.FORGOT_PASSWORD_LINK} 
                            style={{ alignSelf: 'flex-end' }}
                        />
                    </View>
                </View>
                <View style={screenStyles.loginButtonContainer}>
                    <CustomButton title={STRINGS.LOGIN_BUTTON} style={commonPatterns.standardButton}/>
                </View>
            </ScrollView>
        </KeyboardAvoidingView>
    );
}

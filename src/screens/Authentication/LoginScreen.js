import * as React from 'react';
import { 
    View, 
    Text, 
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
    logoPlaceholder
} from '../../importing-tokens';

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
                            title='Smart PMP'
                        />
                    </View>
                </View>
                <View style={screenStyles.loginTitleContainer}>
                    <Header 
                    style={[screenStyles.loginHeaderBackground]} 
                    titleStyle={[screenStyles.loginTitle, screenStyles.textShadow]} 
                    title='Login' />
                </View>
                <View style={screenStyles.loginFormContainer}>
                    <CustomInput label='Email Address' placeholder='Enter Your Email Address'/>
                    <CustomInput 
                        label='Password' 
                        placeholder='Enter Your Password' 
                        showPasswordToggle={true}
                    />
                    
                    <View style={screenStyles.forgotPasswordContainer}>
                        <CustomLink 
                            text="Forgot Password?" 
                            style={{ alignSelf: 'flex-end' }}
                        />
                    </View>
                </View>
                <View style={screenStyles.loginButtonContainer}>
                    <CustomButton title='Login' style={commonPatterns.standardButton}/>
                </View>
            </ScrollView>
        </KeyboardAvoidingView>
    );
}

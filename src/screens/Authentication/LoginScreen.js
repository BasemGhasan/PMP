import * as React from 'react';
import { 
    View, 
    Text, 
    Image, 
    ScrollView, 
    KeyboardAvoidingView, 
    Platform 
} from 'react-native';
import Header from '../../components/Header';
import CustomInput from '../../components/CustomInput';
import CustomButton from '../../components/CustomButton';
import CustomLink from '../../components/CustomLink';
import { commonStyles, screenStyles } from '../../styles/index.js';
import { commonPatterns } from '../../styles/screenStyles.js';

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
                            source={require('../../../assets/logoPlaceholder.png')}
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
                    style={[screenStyles.loginHeaderBackground, screenStyles.loginTitlePadding]} 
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

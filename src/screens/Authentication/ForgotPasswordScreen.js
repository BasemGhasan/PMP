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
import CustomInput from '../../components/CustomInput';
import CustomButton from '../../components/CustomButton';
import CustomAppbar from '../../components/CustomAppbar';
import { screenStyles } from '../../styles/index.js';
import { commonPatterns } from '../../styles/screenStyles.js';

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
                            source={require('../../../assets/ForgotPassword-img.png')}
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
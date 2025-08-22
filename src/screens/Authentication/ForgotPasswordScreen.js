import * as React from 'react';
import { 
    View,
    StyleSheet, 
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
import { colors } from '../../theme';

export default function ForgotPasswordScreen() {
    return (
        <View style={styles.container}>
            <StatusBar 
                barStyle="light-content" 
            />
            <SafeAreaView style={styles.safeAreaTop} />
            <CustomAppbar
                title="Verify Your Email"
                backIcon="chevron-back-outline"
            />
            <KeyboardAvoidingView 
                style={styles.keyboardView} 
                behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
            >
                <ScrollView 
                    contentContainerStyle={styles.scrollContainer}
                    showsVerticalScrollIndicator={false}
                    keyboardShouldPersistTaps="handled"
                >
                    <View style={styles.content}>
                        <Image
                            source={require('../../../assets/ForgotPassword-img.png')}
                            style={styles.imgStyling}
                        />
                        <View style={styles.inputContainer}>
                            <CustomInput label='Email Address' placeholder='Enter Your Current Email Address'/>
                        </View>
                        <View style={styles.btnContainer}>
                            <CustomButton title='Send Link' style={styles.resetBtn}/>
                        </View>
                    </View>
                </ScrollView>
            </KeyboardAvoidingView>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: colors.background,
    },
    safeAreaTop: {
        backgroundColor: colors.primary,
    },
    keyboardView: {
        flex: 1,
    },
    scrollContainer: {
        flexGrow: 1,
    },
    content: {
        flex: 1,
        backgroundColor: colors.background, 
    },
    imgStyling: {
        alignSelf:'center',
        width: '100%',
        height: 300,
        resizeMode: 'contain',
        marginTop: 40,
    },
    inputContainer: {
        marginTop: '5%',
        paddingHorizontal: 20,
    },
    resetBtn: {
        marginTop: '15%',
        width: '80%',
        padding: '5%',
        borderRadius: '10%',
        shadowRadius: 5
    },
    btnContainer: {
        alignItems: 'center',
    }
});
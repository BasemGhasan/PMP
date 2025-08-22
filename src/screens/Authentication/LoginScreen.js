import * as React from 'react';
import { 
    View, 
    Text, 
    StyleSheet, 
    Image, 
    ScrollView, 
    KeyboardAvoidingView, 
    Platform 
} from 'react-native';
import Header from '../../components/Header';
import CustomInput from '../../components/CustomInput';
import CustomButton from '../../components/CustomButton';
import CustomLink from '../../components/CustomLink';
import { colors } from '../../theme';

export default function LoginScreen() {
    return (
        <KeyboardAvoidingView 
            style={styles.container} 
            behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        >
            <ScrollView 
                contentContainerStyle={styles.scrollContainer}
                showsVerticalScrollIndicator={false}
                keyboardShouldPersistTaps="handled"
            >
                <View style={styles.headerContainer}>
                    <View style={styles.logoHeaderContainer}>
                        <Image 
                            source={require('../../../assets/logoPlaceholder.png')}
                            style={styles.logo}
                        />
                        <Header 
                            style={styles.headerBackground} 
                            titleStyle={[styles.headerTitle, styles.textShadow]}
                            title='Smart PMP'
                        />
                    </View>
                </View>
                <View style={styles.loginHeaderContainer}>
                    <Header style={styles.loginHeaderBackground} titleStyle={[styles.loginTitle, styles.textShadow]} title='Login' />
                </View>
                <View style={styles.ccontainer}>
                    <CustomInput label='Email Address' placeholder='Enter Your Email Address'/>
                    <CustomInput 
                        label='Password' 
                        placeholder='Enter Your Password' 
                        showPasswordToggle={true}
                    />
                    
                    <View style={styles.forgotPasswordContainer}>
                        <CustomLink 
                            text="Forgot Password?" 
                            style={{ alignSelf: 'flex-end' }}
                        />
                    </View>
                </View>
                <View style={styles.buttonContainer}>
                    <CustomButton title='Login' style={styles.loginButton}/>
                </View>
            </ScrollView>
        </KeyboardAvoidingView>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: colors.background,
    },
    scrollContainer: {
        flexGrow: 1,
    },
    ccontainer: {
        marginTop: '40%',
        paddingHorizontal: 20,
    },
    headerContainer: {
        paddingTop: 70, 
    },
    logoHeaderContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        paddingHorizontal: 20,
    },
    logo: {
        width: 80,
        height: 80,
        marginLeft: 35
    },
    headerBackground: {
        backgroundColor: 'transparent',
        borderBottomWidth: 0,
        alignItems: 'flex-start',
        flex: 1,
        paddingLeft: 0
    },
    textShadow: {
        textShadowColor: 'rgba(0, 0, 0, 0.2)', 
        textShadowOffset: {width: 0, height: 2}, 
        textShadowRadius: 10,
    },
    headerTitle: {
        fontSize: 40,
        fontWeight: 'bold',
    },
    loginTitle: {
        fontSize: 32,
        fontWeight: 'bold',
        color: colors.darkText
    },
    loginHeaderContainer: {
        paddingTop: 40,
        paddingHorizontal: 20,
    },
    loginHeaderBackground: {
        backgroundColor: 'transparent',
        borderBottomWidth: 0,
    },
    forgotPasswordContainer: {
        alignItems: 'flex-end',
        marginBottom: '8%',
        marginRight: '5%'
    },
    forgotPasswordText: {
        fontSize: 14,
        color: colors.info,
    },
    buttonContainer: {
        alignItems: 'center',
    },
    loginButton:{
        width: '80%',
        padding: '5%',
        borderRadius: '10%',
        shadowRadius: 5
    },
});

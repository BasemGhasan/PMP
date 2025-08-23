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
import { colors, spacing, layout, typography, shadows, borders } from '../../theme';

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
        marginTop: spacing.xxxxl_pct,
        paddingHorizontal: spacing.xxl,
    },
    headerContainer: {
        paddingTop: spacing.header, 
    },
    logoHeaderContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        paddingHorizontal: spacing.xxl,
    },
    logo: {
        width: layout.icon.xxxl,
        height: layout.icon.xxxl,
        marginLeft: spacing.xxxl
    },
    headerBackground: {
        backgroundColor: 'transparent',
        borderBottomWidth: borders.width.none,
        alignItems: 'flex-start',
        flex: 1,
        paddingLeft: spacing.none,
    },
    textShadow: {
        textShadowColor: 'rgba(0, 0, 0, 0.2)', 
        textShadowOffset: shadows.offset.sm, 
        textShadowRadius: shadows.radius.md,
    },
    headerTitle: {
        fontSize: typography.fontSize.xxxl,
        fontWeight: 'bold',
    },
    loginTitle: {
        fontSize: typography.fontSize.xxl,
        fontWeight: 'bold',
        color: colors.darkText
    },
    loginHeaderContainer: {
        paddingTop: spacing.xxxxl,
        paddingHorizontal: spacing.xxl,
    },
    loginHeaderBackground: {
        backgroundColor: 'transparent',
        borderBottomWidth: borders.width.none,
    },
    forgotPasswordContainer: {
        alignItems: 'flex-end',
        marginBottom: spacing.xxl_pct,
        marginRight: spacing.lg_pct
    },
    forgotPasswordText: {
        fontSize: typography.fontSize.sm,
        color: colors.info,
    },
    buttonContainer: {
        alignItems: 'center',
    },
    loginButton:{
        width: layout.width.form,
        padding: spacing.lg_pct,
        borderRadius: layout.borderRadius.xxl,
        shadowRadius: shadows.radius.sm
    },
});

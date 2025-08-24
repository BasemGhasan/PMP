import { StyleSheet } from 'react-native';
import { colors, spacing, layout, typography, shadows, borders } from '../theme/index.js';

export const screenStyles = StyleSheet.create({
    // LOGIN SCREEN SPECIFIC - Using EXACT original values with tokens
    loginContainer: {
        flex: 1,
        backgroundColor: colors.background,
    },

    scrollContainer: {
        flexGrow: 1,
    },

    loginFormContainer: {
        marginTop: spacing.mega_pct, // '40%' from original styles.ccontainer
        paddingHorizontal: spacing.xl, // 20 from original
    },

    loginHeaderContainer: {
        paddingTop: spacing.header, // 70 from original styles.headerContainer
    },

    loginLogoHeaderContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        paddingHorizontal: spacing.xl, // 20 from original
    },

    loginLogo: {
        width: layout.icon.xxxl, // 80 from original
        height: layout.icon.xxxl, // 80 from original
        marginLeft: spacing.xxxl, // 35 from original
    },

    loginHeaderBackground: {
        backgroundColor: 'transparent',
        borderBottomWidth: borders.width.none, // 0 from original
        alignItems: 'flex-start',
        flex: 1,
        paddingLeft: spacing.none, // 0 from original
    },

    loginTitlePadding: {
        paddingLeft: spacing.xl, // 20 - additional padding for login title
    },

    textShadow: {
        textShadowColor: colors.shadow.medium,
        textShadowOffset: shadows.offset.sm,
        textShadowRadius: shadows.radius.lg,
    },

    loginHeaderTitle: {
        fontSize: typography.size.xxxl, // 40 from original
        fontWeight: typography.weight.bold,
    },

    loginTitle: {
        fontSize: typography.size.xxl,
        fontWeight: typography.weight.bold,
        color: colors.textPrimary,
        alignSelf: 'center',
    },

    loginTitleContainer: {
        paddingTop: spacing.xxxl, // 40 from original
        paddingHorizontal: spacing.xl, // 20 from original
    },

    forgotPasswordContainer: {
        alignItems: 'flex-end',
        marginBottom: spacing.md_pct, // '8%' from original
        marginRight: spacing.sm_pct, // '5%' from original
    },

    loginButtonContainer: {
        alignItems: 'center',
        marginTop: spacing.xxl_pct, // '5%' from original
    },

    loginButton: {
        width: layout.width.form, // '80%' from original
        borderRadius: layout.borderRadius.xxl, // '10%' from original
        shadowRadius: shadows.radius.md, // 5 from original
        paddingVertical: spacing.lg_pct, // Test with absolute value instead of percentage
        paddingHorizontal: spacing.lg_pct,
    },

    // FORGOT PASSWORD SCREEN SPECIFIC - Using EXACT original values with tokens
    forgotPasswordContainer: {
        flex: 1,
        backgroundColor: colors.background,
    },

    forgotPasswordContent: {
        flex: 1,
        backgroundColor: colors.background,
    },

    forgotPasswordImage: {
        alignSelf: 'center',
        width: layout.width.full, // '100%' from original
        height: layout.height.image,
        resizeMode: 'contain',
        marginTop: spacing.xxxl, // 40 from original
    },

    forgotPasswordInputContainer: {
        marginTop: spacing.sm_pct, // '5%' from original
        paddingHorizontal: spacing.xl, // 20 from original
    },

    forgotPasswordButton: {
        marginTop: spacing.xl_pct, // '15%' from original
        width: layout.width.form, // '80%' from original
        paddingVertical: spacing.lg_pct, // Test with absolute value instead of percentage
        paddingHorizontal: spacing.lg_pct,
        borderRadius: layout.borderRadius.xxl, // '10%' from original
        shadowRadius: shadows.radius.md, // 5 from original
    },

    forgotPasswordButtonContainer: {
        alignItems: 'center',
    },

    // ONBOARDING SCREEN SPECIFIC - Using EXACT original values with tokens
    onboardingContainer: {
        flex: 1,
        backgroundColor: colors.background,
    },

    onboardingHeaderContainer: {
        paddingTop: spacing.header, // 70 from original
    },

    onboardingLogoHeaderContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        paddingHorizontal: spacing.xl, // 20 from original
    },

    onboardingLogo: {
        width: layout.icon.xxxl, // 80 from original
        height: layout.icon.xxxl, // 80 from original
        marginLeft: spacing.xxxl, // 35 from original
    },

    onboardingHeaderBackground: {
        backgroundColor: 'transparent',
        borderBottomWidth: borders.width.none, // 0 from original
        alignItems: 'flex-start',
        flex: 1,
        padding: spacing.none, // 0 from original
    },

    onboardingHeaderTitle: {
        fontSize: typography.size.xxxl, // 40 from original
        fontWeight: typography.weight.bold,
    },

    onboardingImage: {
        alignSelf: 'center',
        width: layout.width.xl, // '95%' from original
        height: layout.height.onboarding, // '35%' from original
        resizeMode: 'contain',
        marginTop: spacing.md_pct, // '8%' from original
    },

    welcomingTitle: {
        textAlign: 'center',
        padding: spacing.md_pct, // '4%' from original
        paddingBottom: spacing.none, // 0 from original
    },

    onboardingSubHeader: {
        alignSelf: 'center',
        marginTop: spacing.lg_pct, // '7%' from original
    },

    onboardingButtonContainer: {
        alignItems: 'center',
    },

    onboardingStartButton: {
        marginBottom: spacing.xxxl_pct, // '25%' from original
        width: layout.width.form, // '80%' from original
        paddingVertical: spacing.lg_pct, // Test with absolute value instead of percentage
        paddingHorizontal: spacing.lg_pct,
        borderRadius: layout.borderRadius.xxl, // '10%' from original
        shadowRadius: shadows.radius.md, // 5 from original
    },

    // EDIT PROFILE SCREEN SPECIFIC - Using EXACT original values with tokens
    editProfileContainer: {
        flex: 1,
        backgroundColor: colors.background,
    },

    editProfileScrollContainer: {
        flexGrow: 1,
        paddingBottom: spacing.xl, // 20 from original scrollContainer
    },

    pfpContainer: {
        alignItems: 'center',
        marginTop: spacing.sm_pct, // '3%' from original pfpContianer
    },

    changeBtn: {
        color: colors.textPrimary, // colors.darkText from original
    },

    changeBtnContainer: {
        alignSelf: 'center',
        paddingTop: spacing.none, // 0 from original
        marginBottom: spacing.sm_pct, // '3%' from original
    },

    editProfileInputContainer: {
        paddingHorizontal: spacing.xl, // 20 from original inputContainer
    },

    editProfilePasswordInputContainer: {
        paddingHorizontal: spacing.xl, // 20 from original - separate for password section
    },

    editProfileInput: {
        marginBottom: spacing.xs_pct, // '2%' from original - proper spacing between inputs
    },

    passwordContainer: {
        marginTop: spacing.sm_pct, // '5%' from original
        alignSelf: 'center',
        backgroundColor: colors.secondary,
        width: layout.width.xl, // '95%' from original
        height: 'auto',
        borderRadius: layout.borderRadius.lg_pct, // '5%' from original - FIXED!
    },

    passwordBackground: {
        backgroundColor: 'transparent',
        borderBottomWidth: borders.width.none, // 0 from original
        alignItems: 'flex-start',
    },

    passwordTitle: {
        color: colors.lightText, // colors.lightText from original - FIXED!
    },

    saveBtn: {
        backgroundColor: colors.primary,
        width: layout.width.form, // '80%' from original
        paddingVertical: spacing.lg_pct, // Test with absolute value instead of percentage
        paddingHorizontal: spacing.lg_pct, // Test with absolute value instead of percentage
        borderRadius: layout.borderRadius.xxl, // '10%' from original
        shadowRadius: shadows.radius.md, // 5 from original
        alignSelf: 'center',
        marginBottom: spacing.sm_pct, // '5%' from original
        marginTop: spacing.sm_pct, // '5%' from original
    },

    logoutContainer: {
        justifyContent: 'center',
        width: layout.width.full, // '100%' from original
        marginTop: spacing.xl, // 20 from original
    },

    logoutTxt: {
        color: colors.gray[600],
        fontWeight: typography.weight.bold,
        fontSize: typography.size.lg, // 18 from original
    },

    // KEYBOARD AVOIDING VIEWS
    keyboardAvoidingView: {
        flex: 1,
    },

    // SAFE AREA STYLES
    safeAreaTop: {
        backgroundColor: colors.primary,
    },
});

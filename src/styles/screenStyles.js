import { StyleSheet } from 'react-native';
import { colors, spacing, layout, typography, shadows, borders } from '../theme/index.js';

// COMMON REUSABLE PATTERNS
const commonPatterns = {
    buttonPadding: {
        paddingVertical: spacing.lg_pct,
        paddingHorizontal: spacing.lg_pct,
    },

    standardButton: {
        width: layout.width.form,
        borderRadius: layout.borderRadius.xxl,
        shadowRadius: shadows.radius.md,
        paddingVertical: spacing.lg_pct,
        paddingHorizontal: spacing.lg_pct,
    },

    horizontalPadding: {
        paddingHorizontal: spacing.xl,
    },

    logoContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        paddingHorizontal: spacing.xl,
    },

    logoStyle: {
        width: layout.icon.xxxl,
        height: layout.icon.xxxl,
        marginLeft: spacing.xxxl,
    },

    screenContainer: {
        flex: 1,
        backgroundColor: colors.background,
    },
};

export { commonPatterns };
export const screenStyles = StyleSheet.create({

    // LOGIN SCREEN SPECIFIC

    scrollContainer: {
        flexGrow: 1,
    },

    loginFormContainer: {
        marginTop: spacing.mega_pct,
        ...commonPatterns.horizontalPadding,
    },

    loginHeaderContainer: {
        paddingTop: spacing.header,
    },

    loginHeaderBackground: {
        backgroundColor: 'transparent',
        borderBottomWidth: borders.width.none,
        alignItems: 'flex-start',
        flex: 1,
        paddingLeft: spacing.none,
    },

    loginTitlePadding: {
        paddingLeft: spacing.xl,
    },

    textShadow: {
        textShadowColor: colors.shadow.medium,
        textShadowOffset: shadows.offset.sm,
        textShadowRadius: shadows.radius.lg,
    },

    loginHeaderTitle: {
        fontSize: typography.size.xxxl,
        fontWeight: typography.weight.bold,
    },

    loginTitle: {
        fontSize: typography.size.xxl,
        fontWeight: typography.weight.bold,
        color: colors.textPrimary,
        alignSelf: 'center',
    },

    loginTitleContainer: {
        paddingTop: spacing.xxxl,
        ...commonPatterns.horizontalPadding,
    },

    forgotPasswordContainer: {
        alignItems: 'flex-end',
        marginBottom: spacing.md_pct,
        marginRight: spacing.sm_pct,
    },

    loginButtonContainer: {
        alignItems: 'center',
        marginTop: spacing.xxl_pct,
    },

    // FORGOT PASSWORD SCREEN SPECIFIC

    forgotPasswordImage: {
        alignSelf: 'center',
        width: layout.width.full,
        height: layout.height.image,
        resizeMode: 'contain',
        marginTop: spacing.xxxl,
    },

    forgotPasswordInputContainer: {
        marginTop: spacing.sm_pct,
        ...commonPatterns.horizontalPadding,
    },

    forgotPasswordButton: {
        marginTop: spacing.xl_pct,
        ...commonPatterns.standardButton,
    },

    forgotPasswordButtonContainer: {
        alignItems: 'center',
    },

    // ONBOARDING SCREEN SPECIFIC

    onboardingHeaderContainer: {
        paddingTop: spacing.header,
    },

    onboardingHeaderBackground: {
        backgroundColor: 'transparent',
        borderBottomWidth: borders.width.none,
        alignItems: 'flex-start',
        flex: 1,
        padding: spacing.none,
    },

    onboardingHeaderTitle: {
        fontSize: typography.size.xxxl,
        fontWeight: typography.weight.bold,
    },

    onboardingImage: {
        alignSelf: 'center',
        width: layout.width.xl,
        height: layout.height.onboarding,
        resizeMode: 'contain',
        marginTop: spacing.md_pct,
    },

    welcomingTitle: {
        textAlign: 'center',
        padding: spacing.md_pct,
        paddingBottom: spacing.none,
    },

    onboardingSubHeader: {
        alignSelf: 'center',
        marginTop: spacing.lg_pct,
    },

    onboardingButtonContainer: {
        alignItems: 'center',
    },

    onboardingStartButton: {
        marginBottom: spacing.xxxl_pct,
        ...commonPatterns.standardButton,
    },

    // EDIT PROFILE SCREEN SPECIFIC

    editProfileScrollContainer: {
        flexGrow: 1,
        paddingBottom: spacing.xl,
    },

    pfpContainer: {
        alignItems: 'center',
        marginTop: spacing.sm_pct,
    },

    changeBtn: {
        color: colors.textPrimary,
    },

    changeBtnContainer: {
        alignSelf: 'center',
        paddingTop: spacing.none,
        marginBottom: spacing.sm_pct,
    },

    editProfileInput: {
        marginBottom: spacing.xs_pct,
    },

    passwordContainer: {
        marginTop: spacing.sm_pct,
        alignSelf: 'center',
        backgroundColor: colors.secondary,
        width: layout.width.xl,
        height: 'auto',
        borderRadius: layout.borderRadius.lg_pct,
    },

    passwordBackground: {
        backgroundColor: 'transparent',
        borderBottomWidth: borders.width.none,
        alignItems: 'flex-start',
    },

    passwordTitle: {
        color: colors.lightText,
    },

    saveBtn: {
        backgroundColor: colors.primary,
        alignSelf: 'center',
        marginBottom: spacing.sm_pct,
        marginTop: spacing.sm_pct,
        ...commonPatterns.standardButton,
    },

    logoutContainer: {
        justifyContent: 'center',
        width: layout.width.full,
        marginTop: spacing.xl,
    },

    logoutTxt: {
        color: colors.gray[600],
        fontWeight: typography.weight.bold,
        fontSize: typography.size.lg,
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

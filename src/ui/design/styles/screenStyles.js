import { StyleSheet } from 'react-native';
import { backgroundColors, colors } from '../theme/colors';
import { 
    spacing, 
    layout, 
    typography, 
    shadows, 
    borders 
} from '../theme/sizing';

// COMMON REUSABLE PATTERNS
const commonPatterns = {
    buttonPadding: {
        paddingVertical: spacing.lg_pct,
        paddingHorizontal: spacing.lg_pct,
    },

    standardButton: {
        width: layout.width.form,
        borderRadius: layout.borderRadius.round,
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
        paddingHorizontal: spacing.logo_pct,
    },

    logoStyle: {
        width: layout.width.lg,
        height: layout.height.avatar,
        marginLeft: spacing.logo,
    },

    screenContainer: {
        flex: 1,
        backgroundColor: colors.background,
    },

    // NEW PATTERNS FROM commonStyles consolidation
    centeredContainer: {
        flex: 1,
        alignItems: 'center',
        justifyContent: 'center',
    },

    formContainer: {
        paddingHorizontal: spacing.xxl,
    },

    rowCenter: {
        flexDirection: 'row',
        alignItems: 'center',
    },

    centeredButtonContainer: {
        alignItems: 'center',
    },

    transparentSection: {
        backgroundColor: colors.transparent,
        borderBottomWidth: borders.width.none,
        alignItems: 'flex-start',
        padding: spacing.none,
    },

    logoHeader: {
        flexDirection: 'row',
        alignItems: 'center',
        paddingHorizontal: spacing.xxl,
        paddingTop: spacing.header,
    },
    linkedLabelContainer:{
        flexDirection: 'row',
        justifyContent: 'center',
        alignItems: 'center',
        width: layout.width.full,
        marginVertical: spacing.xxxl,
    },

    alignEnd: {
        alignSelf: 'flex-end',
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
        ...commonPatterns.transparentSection,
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
        ...commonPatterns.centeredButtonContainer,
        marginTop: spacing.xxl_pct,
        flex: 1,
        justifyContent: 'flex-end',
        width: '100%',
        marginBottom: spacing.mega_pct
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
        marginTop: spacing.xxxl_pct,
        alignSelf: 'center',
        ...commonPatterns.standardButton,
    },

    forgotPasswordButtonContainer: {
        ...commonPatterns.centeredButtonContainer,
    },

    // ONBOARDING SCREEN SPECIFIC

    onboardingHeaderContainer: {
        paddingTop: spacing.header,
    },

    onboardingHeaderBackground: {
        ...commonPatterns.transparentSection,
        flex: 1,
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
        ...commonPatterns.centeredButtonContainer,
    },

    onboardingStartButton: {
        marginBottom: spacing.xxxl_pct,
        ...commonPatterns.standardButton,
    },

    // EDIT PROFILE SCREEN SPECIFIC

    editProfileScrollContainer: {
        flexGrow: 1,
    },

    pfpContainer: {
        ...commonPatterns.centeredButtonContainer,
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
        padding: spacing.lg_pct,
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

    deleteContainer: {
        ...commonPatterns.linkedLabelContainer,
        alignSelf: 'center',
        padding: spacing.md,
        width: layout.width.form,
        borderTopWidth: borders.width.base,
        borderColor: colors.gray[400],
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

    // CREATE USER SCREEN SPECIFIC
    fieldsContainer: {
        marginTop: spacing.lg_pct,
        ...commonPatterns.horizontalPadding,
    },
    CreateUserBtnContainer: {
        flexDirection: 'column',
        alignItems: 'center',
        marginTop: 'auto',
        padding: spacing.xxl, 
        gap: spacing.md,
        backgroundColor: colors.secondary,       
    },
    CreateUserBtns: {
        borderRadius: layout.borderRadius.lg,
        width: '100%',
        paddingVertical: spacing.sm,
        alignItems: 'center',
    },
    SearchBar: {
        height: layout.height.search,
    },

    // USERS SCREEN SPECIFIC
    UsersTitleContainer: {
        ...commonPatterns.transparentSection,
        marginTop: spacing.sm,
        marginLeft: spacing.lg_pct,
    },
    
    // LOGS SCREEN SPECIFIC
    logsTopNavi: {
        borderRadius: layout.borderRadius.none,
        width: layout.width.half,
        borderWidth: borders.width.base,
        borderColor: colors.gray[700],
    },
    logsSprintInfo:{
        margin: spacing.xl,
    },
    logsDropdowns: {
        width: layout.width.form,
        alignSelf: 'center',
    },
    commentFields: {
        paddingVertical: spacing.lg_pct,
    },
    logsPercentage: {
        width: layout.width.miniCard,
        height: layout.icon.profile,
    },
    insightCard: {
        width: layout.width.full,
        minHeight: layout.icon.profile, // Use minHeight to allow the card to grow
        justifyContent: 'center', // Center content vertically when it's small
    },
    LogsHistoryContainer: {
        height: layout.height.list,
    },
    LogsList: {
        backgroundColor: colors.background,
        borderRadius: borders.radius.none,
        marginVertical: spacing.none,
        shadowRadius: shadows.radius.lg,
        borderWidth: borders.width.base,
        borderColor: colors.gray[400],
    },

    // CHARTS SCREEN SPECIFIC
    ChartsTopNaviContainer: {
        padding: spacing.lg,
        backgroundColor: colors.secondary,
    },
    chartsTopNavi: {
        width: layout.width.chartsNavi,
        paddingVertical: spacing.lg,
        shadowColor: colors.black,
        shadowOffset: shadows.offset.md,
        shadowOpacity: shadows.opacity.medium,
        shadowRadius: shadows.radius.md,
    },
    placeholdingChartContainer: {
        minWidth: layout.width.xl,
        height: layout.height.chart,
        backgroundColor: colors.white,
        borderRadius: borders.radius.md,
        shadowColor: colors.black,
        shadowOffset: shadows.offset.md,
        shadowOpacity: shadows.opacity.light,
        shadowRadius: shadows.radius.sm,
        marginVertical: spacing.lg,
        alignItems: 'center',
        justifyContent: 'center',
        alignSelf: 'center',
    },
    chartContainer: {
        marginHorizontal: spacing.lg_pct,
        marginBottom: spacing.xxl_pct,
    },
    ChartHeader: {
        marginTop: spacing.lg,
        ...commonPatterns.transparentSection,
    },

    darkLabel: {
        color: colors.darkText,
    },

    successHeaderText: {
        color: colors.success,
    },

    darkHeaderText: {
        color: colors.darkText,
    },

    columnButtons: {
        flexDirection: 'column',
    },

    whiteButton: {
        backgroundColor: colors.white,
    },

    darkButtonText: {
        color: colors.darkText,
    },

    resetCodeTitle: {
        textAlign: 'center',
        margin: spacing.xxl,
        paddingBottom: spacing.none,
    },
});

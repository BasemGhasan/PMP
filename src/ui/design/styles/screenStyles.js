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
    linkedLabelContainer: {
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
        padding: spacing.xl,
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
    logsSprintInfo: {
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

    // CSV UPLOAD SCREEN SPECIFIC
    csvUploadScrollContent: {
        paddingBottom: 40,
    },
    csvUploadContentContainer: {
        flex: 1,
        alignItems: 'center',
        paddingHorizontal: 20,
        paddingVertical: 30,
    },
    csvUploadIconContainer: {
        alignItems: 'center',
        justifyContent: 'center',
        marginBottom: 30,
        marginRight: 10,
    },
    csvUploadUploadImage: {
        width: 250,
        height: 250,
    },
    csvUploadUploadButtonContainer: {
        width: '70%',
        maxWidth: 280,
        marginBottom: 30,
        marginLeft: 40,
    },
    csvUploadUploadButton: {
        borderRadius: 16,
        paddingVertical: 14,
        paddingHorizontal: 24,
        alignItems: 'center',
        justifyContent: 'center',
    },
    csvUploadButtonText: {
        fontSize: 18,
        fontWeight: '700',
        color: '#FFFFFF',
    },
    csvUploadSupportText: {
        fontSize: 15,
        color: colors.gray?.[500] || '#9CA3AF',
        textAlign: 'center',
        marginBottom: 20,
    },
    csvUploadDeleteLink: {
        color: colors.danger || 'red',
        textAlign: 'center',
        marginTop: 5,
    },
    csvUploadProcessingContainer: {
        alignItems: 'center',
        marginTop: 25,
    },
    csvUploadProcessingText: {
        fontSize: 16,
        color: colors.secondary || '#4A6FA5',
        marginTop: 10,
        fontWeight: '500',
    },
    csvUploadDescriptionContainer: {
        width: '100%',
        marginTop: 30,
        paddingHorizontal: 10,
    },
    csvUploadDescriptionTitle: {
        fontSize: 20,
        fontWeight: '600',
        color: colors.textPrimary || '#1F2937',
        marginBottom: 10,
        textAlign: 'center',
    },
    csvUploadDescriptionText: {
        fontSize: 15,
        color: colors.gray?.[700] || '#4B5563',
        textAlign: 'center',
        marginBottom: 20,
    },
    csvUploadRequiredFieldsContainer: {
        backgroundColor: colors.info ? colors.info + '10' : '#E0E7FF',
        borderRadius: 12,
        padding: 16,
        borderWidth: 1,
        borderColor: colors.info ? colors.info + '30' : '#C7D2FE',
    },
    csvUploadRequiredFieldsTitle: {
        fontSize: 16,
        fontWeight: '600',
        color: colors.info || '#4F46E5',
        marginBottom: 10,
    },
    csvUploadRequiredField: {
        fontSize: 14,
        color: colors.gray?.[700] || '#4B5563',
        marginBottom: 4,
    },
    csvUploadWarningContainer: {
        backgroundColor: colors.warning ? colors.warning + '15' : '#FEF3C7',
        borderRadius: 12,
        padding: 20,
        marginTop: 20,
        borderWidth: 1,
        borderColor: colors.warning ? colors.warning + '30' : '#FCD34D',
        width: '100%',
    },
    csvUploadWarningSection: {
        marginBottom: 15,
    },
    csvUploadWarningTitle: {
        fontSize: 15,
        fontWeight: '600',
        color: colors.warning || '#F59E0B',
        marginBottom: 8,
    },
    csvUploadWarningText: {
        fontSize: 14,
        color: colors.gray?.[700] || '#4B5563',
        lineHeight: 20,
    },
    csvUploadOverlayBodyText: {
        fontSize: 16,
        color: colors.gray?.[700] || '#4B5563',
        textAlign: 'center',
        lineHeight: 22,
        marginBottom: 15,
    },
    csvUploadFileInfoContainer: {
        marginTop: 12,
        marginBottom: 20,
        marginHorizontal: 10,
        justifyContent: 'center',
        alignItems: 'center',
    },
    csvUploadFileName: {
        fontSize: 14,
        color: colors.textSecondary || '#6B7280',
        fontWeight: '600',
        marginBottom: 8,
    },
    csvDeleteContainer: {
       flexDirection: 'row', 
       alignItems: 'center', 
       marginTop: 18, 
       marginLeft: 30
    },
    csvDeleteStyle: {
        flexDirection: 'row', 
        alignItems: 'center', 
        marginRight: 45,
    },
    csvDeleteButtonsContainer:{
        flexDirection: 'column'
    },
    refreshIconContainer: {
        padding: spacing.xs,
        justifyContent: 'center',
        alignItems: 'center',
    },
});

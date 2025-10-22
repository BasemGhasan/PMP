import { StyleSheet, Platform } from 'react-native';
import { colors } from '../theme/colors';
import { 
    spacing, 
    layout, 
    typography, 
    shadows, 
    borders 
} from '../theme/sizing';

// Component-specific styles that need unique variations
export const componentStyles = StyleSheet.create({
    // CUSTOM BUTTON SPECIFIC
    buttonContentContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
    },

    buttonLoading: {
        opacity: 0.7,
    },

    iconMargin: {
        marginRight: 6,
    },

    tabBarButtonContainer: {
        flex: 1,
        marginHorizontal: 6,
    },

    tabBarButton: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        borderRadius: 6,
    },

    errorColor: {
        color: colors.error,
    },

    optionalText: {
        fontStyle: 'italic',
    },

    centered: {
        justifyContent: 'center',
    },

    tabBarStyle: {
        backgroundColor: colors.secondary,
        borderTopWidth: 0,
        shadowColor: colors.black,
        shadowOpacity: shadows.opacity.medium,
        shadowRadius: shadows.radius.sm,
        elevation: 5,
    },
    
    buttonText: {
        color: colors.white,
        fontSize: typography.fontSize.lg,
        fontWeight: 'bold',
    },

    // CUSTOM INPUT SPECIFIC
    passwordToggle: {
        position: 'absolute',
        right: spacing.md,
        top: '50%',
        transform: [{ translateY: -12 }],
    },

    inputWithIcon: {
        paddingRight: spacing.xxl,
    },

    // CUSTOM APPBAR SPECIFIC
    appbarContainer: {
        backgroundColor: colors.primary,
        height: layout.height.appbar,
        flexDirection: 'row',
        alignItems: 'center',
        paddingHorizontal: spacing.lg,
        paddingTop: spacing.statusBar,
        paddingBottom: spacing.sm,
    },

    appbarBackButton: {
        marginRight: spacing.md,
        padding: spacing.xs,
    },

    leftSection: {
        flexDirection: 'row',
        alignItems: 'center',
        flex: 1,
    },

    rightSection: {
        flexDirection: 'row',
        alignItems: 'center',
    },

    appbarTitle: {
        fontSize: typography.fontSize.lg,
        fontWeight: 'bold',
        color: colors.white,
        marginLeft: spacing.xxs,
    },

    appbarProfileImage: {
        width: layout.icon.xxl,
        height: layout.icon.xxl,
        borderRadius: layout.icon.xxl / 2,
    },

    // CUSTOM CARD SPECIFIC
    cardTitle: {
        fontSize: typography.fontSize.lg,
        fontWeight: "600",
        color: colors.darkText,
        marginBottom: spacing.sm,
    },

    cardDescription: {
        fontSize: typography.fontSize.base,
        color: colors.gray[600],
        lineHeight: typography.lineHeight.relaxed,
    },

    cardRole: {
        fontSize: typography.size.sm,
        color: colors.gray[500],
        marginLeft: spacing.sm,
        textTransform: 'capitalize',
    },

    textContainer: {
        flex: 1,
    },

    // CUSTOM LINK SPECIFIC
    linkText: {
        color: colors.info,
        fontSize: typography.fontSize.base,
        textDecorationLine: "underline",
    },

    // CUSTOM DROPDOWN SPECIFIC  
    dropdownContainer: {
        flexDirection: "column",
        marginVertical: spacing.sm,
        paddingHorizontal: spacing.md,
    },

    dropdown: {
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "space-between",
        paddingHorizontal: spacing.md,
        paddingVertical: spacing.lg,
        borderWidth: borders.width.base,
        borderColor: colors.gray[300],
        borderRadius: borders.radius.sm,
        backgroundColor: colors.white,
    },

    dropdownText: {
        fontSize: typography.fontSize.lg,
        color: colors.darkText,
    },

    dropdownTextContainer: {
        flex: 1,
        marginRight: spacing.md,
    },

    placeholderText: {
        color: colors.gray[400],
    },

    dropdownOption: {
        padding: spacing.xl,
        borderBottomWidth: borders.width.base,
        borderBottomColor: colors.gray[100],
    },

    dropdownModalOverlay: {
        flex: 1,
    },

    dropdownList: {
        position: 'absolute',
        backgroundColor: colors.white,
        borderRadius: borders.radius.sm,
        borderWidth: borders.width.base,
        borderColor: colors.gray[300],
        maxHeight: 200,
        ...Platform.select({
            ios: {
                shadowColor: colors.black,
                shadowOffset: shadows.offset.md,
                shadowOpacity: shadows.opacity.light,
                shadowRadius: shadows.radius.sm,
            },
            android: {
                elevation: 5,
            },
        }),
    },

    // HEADER SPECIFIC
    headerContainer: {
        backgroundColor: colors.gray[50],
        padding: spacing.xxl,
        alignItems: 'center',
        borderBottomWidth: borders.width.base,
        borderBottomColor: colors.gray[100],
    },

    headerTitle: {
        fontSize: typography.fontSize.xl,
        fontWeight: 'bold',
        color: colors.textPrimary,
    },

    subtitle: {
        fontSize: typography.fontSize.base,
        color: colors.gray[500],
        marginTop: spacing.xs,
    },

    // OVERLAY STYLES - use centralized color tokens for reusability
    overlayBackground: {
        flex: 1,
        backgroundColor: colors.overlay.background,
        justifyContent: 'center',
        alignItems: 'center',
        padding: spacing.lg,
    },

    overlayContent: {
        backgroundColor: colors.overlay.surface,
        borderRadius: borders.radius.lg,
        padding: spacing.xl,
        width: '90%',
        maxWidth: 400,
        position: 'relative',
        borderRadius: layout.borderRadius.lg_pct,
        ...shadows.medium,
    },

    overlayCloseIcon: {
        position: 'absolute',
        top: spacing.md,
        right: spacing.md,
        zIndex: 1,
        padding: spacing.xs,
        borderRadius: borders.radius.full,
        backgroundColor: colors.overlay.closeIconBg,
    },

    overlayHeaderContainer: {
        marginBottom: spacing.lg,
        paddingTop: spacing.md,
    },

    overlayHeader: {
        backgroundColor: colors.transparent,
        borderBottomWidth: borders.width.none,
    },

    overlayHeaderTitle: {
        color: colors.textPrimary,
        fontSize: typography.fontSize.lg,
        fontWeight: typography.weight.bold,
        textAlign: 'center',
    },

    overlayChildrenContainer: {
        marginBottom: spacing.lg,
        alignItems: 'center',
    },

    overlayButtonsContainer: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        gap: spacing.md,
        alignItems: 'center',
    },

    overlayButton: {
        backgroundColor: colors.primary,
        borderRadius: borders.radius.md,
        paddingVertical: spacing.md,
        paddingHorizontal: spacing.lg,
        ...shadows.small,
    },

    overlayButtonText: {
        color: colors.white,
        fontSize: typography.fontSize.base,
        fontWeight: typography.weight.medium,
        textAlign: 'center',
    },

    warningText: {
        color: colors.gray[500],
        fontStyle: 'italic',
        marginTop: 10,
    },
});

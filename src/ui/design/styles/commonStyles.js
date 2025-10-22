import { StyleSheet } from 'react-native';
import { colors } from '../theme/colors';
import { 
    spacing, 
    layout, 
    typography, 
    shadows, 
    borders 
} from '../theme/sizing';

// Shared style patterns used across multiple components and screens
export const commonStyles = StyleSheet.create({
    safeScreen: {
        flex: 1,
        backgroundColor: colors.background,
    },
    // BUTTON PATTERNS
    formButton: {
        width: layout.width.form,
        padding: spacing.lg_pct,
        borderRadius: layout.borderRadius.lg,
        shadowRadius: shadows.radius.sm,
        alignItems: 'center',
        justifyContent: 'center',
    },

    // INPUT PATTERNS
    inputContainer: {
        marginVertical: spacing.sm,
    },

    labelStyle: {
        fontSize: typography.fontSize.lg,
        marginBottom: spacing.xs,
        marginTop: spacing.xs,
        fontWeight: "500",
    },

    inputField: {
        flex: 1,
        borderWidth: borders.width.base,
        borderColor: colors.gray[300],
        borderRadius: borders.radius.sm,
        backgroundColor: colors.white,
        paddingHorizontal: spacing.md,
        paddingVertical: spacing.lg,
        fontSize: typography.fontSize.base,
    },

    // CARD PATTERNS
    card: {
        backgroundColor: colors.white,
        borderRadius: borders.radius.md,
        padding: spacing.lg,
        marginVertical: spacing.sm,
        shadowColor: colors.black,
        shadowOffset: shadows.offset.md,
        shadowOpacity: shadows.opacity.light,
        shadowRadius: shadows.radius.sm,
    },

    // TEXT PATTERNS
    title: {
        fontSize: typography.fontSize.xl,
        fontWeight: 'bold',
        color: colors.darkText,
    },

    subtitle: {
        fontSize: typography.fontSize.base,
        color: colors.gray[500],
        marginTop: spacing.xs,
    },

    textShadow: {
        textShadowColor: colors.shadow.medium,
        textShadowOffset: shadows.offset.sm,
        textShadowRadius: shadows.radius.md,
    },

    // IMAGE PATTERNS
    logo: {
        width: layout.icon.xxxl,
        height: layout.icon.xxxl,
        marginLeft: spacing.xxxl
    },

    centeredImage: {
        alignSelf: 'center',
        resizeMode: 'contain',
    },

    profileImage: {
        width: layout.icon.profile,
        height: layout.icon.profile,
        borderRadius: layout.icon.profile / 2,
    },

    loadingContainer: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: colors.background,
    },

    emptyStateText: {
        marginTop: spacing.md,
        color: colors.textSecondary,
    },

    // MODAL PATTERNS
    modalOverlay: {
        flex: 1,
        backgroundColor: "rgba(0, 0, 0, 0.5)",
        justifyContent: "center",
        alignItems: "center",
    },

    modalContent: {
        backgroundColor: colors.white,
        borderRadius: borders.radius.md,
        margin: spacing.xxl,
        maxHeight: layout.height.image,
        minWidth: layout.minWidth.dropdown,
    },
    flexRow: {
        flexDirection: "row",
        alignItems: "center",
    },
    flexRowSpaceBetween: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    },
    logSectionHeader: {
        fontWeight: 'bold',
        textDecorationLine: 'underline'
    },

    errorText: {
        color: colors.error,
        fontSize: typography.fontSize.sm,
        marginTop: spacing.xs,
    },

    flex1: {
        flex: 1,
    },
    loadingContainer: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: colors.background,
    },
});

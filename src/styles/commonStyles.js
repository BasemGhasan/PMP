import { StyleSheet } from 'react-native';
import { colors, spacing, layout, typography, shadows, borders } from '../theme/index.js';

// Shared style patterns used across multiple components and screens
export const commonStyles = StyleSheet.create({
    // LAYOUT PATTERNS
    centeredContainer: {
        flex: 1,
        alignItems: 'center',
        justifyContent: 'center'
    },

    screenContainer: {
        flex: 1,
        backgroundColor: colors.background,
    },

    formContainer: {
        paddingHorizontal: spacing.xxl,
    },

    flexRowCenter: {
        flexDirection: 'row',
        alignItems: 'center',
    },

    buttonContainer: {
        alignItems: 'center',
    },

    // HEADER PATTERNS
    transparentHeader: {
        backgroundColor: 'transparent',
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

    // BUTTON PATTERNS
    primaryButton: {
        backgroundColor: colors.primary,
        paddingVertical: spacing.lg,
        paddingHorizontal: spacing.xl,
        borderRadius: borders.radius.md,
        alignItems: 'center',
        justifyContent: 'center',
        shadowColor: colors.black,
        shadowOffset: shadows.offset.md,
        shadowOpacity: shadows.opacity.light,
        shadowRadius: shadows.radius.sm,
    },

    formButton: {
        width: layout.width.form,
        padding: spacing.lg_pct,
        borderRadius: layout.borderRadius.xxl,
        shadowRadius: shadows.radius.sm
    },

    // INPUT PATTERNS
    inputContainer: {
        marginVertical: spacing.sm,
    },

    labelStyle: {
        fontSize: typography.fontSize.lg,
        marginBottom: spacing.xs,
        fontWeight: "500",
        color: colors.darkText,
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
});

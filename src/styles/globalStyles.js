import { StyleSheet } from 'react-native';
import { colors, spacing, layout, typography, shadows, borders } from '../theme';

// Global reusable style patterns that combine theme tokens into common UI patterns
export const globalStyles = StyleSheet.create({
    // Common layout patterns
    screenContainer: {
        flex: 1,
        backgroundColor: colors.background,
    },

    centeredContent: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
    },

    keyboardAvoidingContainer: {
        flex: 1,
    },

    scrollViewContent: {
        flexGrow: 1,
        paddingBottom: spacing.xxl,
    },

    scrollViewCentered: {
        flexGrow: 1,
        justifyContent: 'center',
        paddingHorizontal: spacing.xxl,
    },

    // Common form patterns
    formContainer: {
        paddingHorizontal: spacing.xxl,
    },

    formSection: {
        marginTop: spacing.lg_pct,
        alignSelf: 'center',
        backgroundColor: colors.secondary,
        width: layout.width.xl,
        height: 'auto',
        borderRadius: borders.radius.lg_pct,
    },

    // Common button patterns
    primaryButtonStyle: {
        backgroundColor: colors.primary,
        width: layout.width.lg,
        padding: spacing.lg_pct,
        borderRadius: layout.borderRadius.xxl,
        shadowRadius: shadows.radius.md,
        alignSelf: 'center',
        marginVertical: spacing.lg_pct,
    },

    // Profile/image patterns
    profileSection: {
        alignItems: 'center',
        marginTop: spacing.sm_pct,
    },

    logoSection: {
        width: layout.width.xl,
        height: layout.height.lg,
        justifyContent: 'center',
        alignItems: 'center',
        alignSelf: 'center',
        marginTop: spacing.mega_pct,
    },

    // Common shadow pattern
    standardShadow: {
        shadowColor: colors.gray[400],
        shadowOffset: shadows.offset.md,
        shadowOpacity: shadows.opacity.medium,
        shadowRadius: shadows.radius.md,
        elevation: 4,
    },

    // Transparent background pattern (used in multiple screens)
    transparentSection: {
        backgroundColor: 'transparent',
        borderBottomWidth: borders.width.none,
        alignItems: 'flex-start',
    },

    // Full width container pattern
    fullWidthContainer: {
        justifyContent: 'center',
        width: layout.width.full,
        marginTop: spacing.xxl,
    },
});

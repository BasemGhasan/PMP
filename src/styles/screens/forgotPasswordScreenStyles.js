import { StyleSheet } from 'react-native';
import { colors, spacing, layout, shadows } from '../../theme/index.js';

export const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: colors.background,
    },
    safeAreaTop: {
        backgroundColor: colors.primary,
    },
    keyboardView: {
        flex: 1,
    },
    scrollContainer: {
        flexGrow: 1,
    },
    content: {
        flex: 1,
        backgroundColor: colors.background, 
    },
    imgStyling: {
        alignSelf:'center',
        width: layout.width.full,
        height: layout.height.image,
        resizeMode: 'contain',
        marginTop: spacing.large,
    },
    inputContainer: {
        marginTop: spacing.lg_pct,
        paddingHorizontal: spacing.xxl,
    },
    resetBtn: {
        marginTop: spacing.xxxl_pct,
        width: layout.width.form,
        padding: spacing.lg_pct,
        borderRadius: layout.borderRadius.xxl,
        shadowRadius: shadows.radius.md
    },
    btnContainer: {
        alignItems: 'center',
    }
});

import { StyleSheet } from 'react-native';
import { colors, spacing, layout, typography, shadows, borders } from '../../theme/index.js';

export const styles = StyleSheet.create({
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
        textShadowColor: colors.shadow.medium, 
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

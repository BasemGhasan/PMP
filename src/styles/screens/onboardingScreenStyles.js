import { StyleSheet } from 'react-native';
import { colors, spacing, layout, typography, shadows } from '../../theme/index.js';

export const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: colors.background,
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
        borderBottomWidth: spacing.none,
        alignItems: 'flex-start',
        flex: 1,
        padding: spacing.none,
    },
    textShadow: {
        textShadowColor: colors.shadow.medium, 
        textShadowOffset: shadows.offset.sm, 
        textShadowRadius: shadows.radius.lg,
    },
    headerTitle: {
        fontSize: typography.fontSize.xxxl,
        fontWeight: 'bold',
    },
    onboardingImage: {
        alignSelf:'center',
        width: layout.width.xl,
        height: layout.height.lg,
        resizeMode: 'contain',
        marginTop: spacing.xxl_pct,
    },
    wellcomingTitle: {
        textAlign: 'center',
        padding: spacing.md_pct,
        paddingBottom: spacing.none,
    },
    subHeader: {
        alignSelf: 'center',
        marginTop: spacing.xl_pct
    },
    btnContainer: {
        alignItems: 'center'
    },
    startBtn: {
        marginBottom: spacing.xxxl_pct,
        width: layout.width.form,
        padding: spacing.lg_pct,
        borderRadius: layout.borderRadius.xxl,
        shadowRadius: shadows.radius.md
    }
});

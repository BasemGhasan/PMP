import * as React from 'react';
import { View, Text, StyleSheet, Image} from 'react-native';
import Header from '../../components/Header';
import CustomButton from '../../components/CustomButton';
import { colors, spacing, layout, typography, shadows } from '../../theme';

export default function OnboardingScreen() {
    return (
        <View style={styles.container}>
            <View style={styles.headerContainer}>
                <View style={styles.logoHeaderContainer}>
                    <Image 
                        source={require('../../../assets/logoPlaceholder.png')}
                        style={styles.logo}
                    />
                    <Header 
                        style={styles.headerBackground} 
                        titleStyle={[styles.headerTitle, styles.textShadow]}
                        title='Smart PMP'
                    />
                </View>
            </View>
            <Image 
                source={require('../../../assets/Onboarding-img.png')}
                style={styles.onboardingImage}
            />
            <Header 
                style={styles.headerBackground}
                title='Welcome aboard! Let’s make your journey simple, fast, and enjoyable.'
                titleStyle={styles.wellcomingTitle}
                subtitle='Click on the button below to get started!'
                subtitleStyle={styles.subHeader}
            />
            <View style={styles.btnContainer}>
                <CustomButton style={styles.startBtn} title='GET STARTED'/>
            </View>
        </View>
    );
}

const styles = StyleSheet.create({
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
        textShadowColor: 'rgba(0, 0, 0, 0.2)', 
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

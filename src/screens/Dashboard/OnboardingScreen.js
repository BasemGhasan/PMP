import * as React from 'react';
import { View, Text, StyleSheet, Image} from 'react-native';
import Header from '../../components/Header';
import CustomButton from '../../components/CustomButton';
import { colors } from '../../theme';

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
        paddingTop: 70, 
    },
    logoHeaderContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        paddingHorizontal: 20,
    },
    logo: {
        width: 80,
        height: 80,
        marginLeft: 35
    },
    headerBackground: {
        backgroundColor: 'transparent',
        borderBottomWidth: 0,
        alignItems: 'flex-start',
        flex: 1,
        padding: 0
    },
    textShadow: {
        textShadowColor: 'rgba(0, 0, 0, 0.2)', 
        textShadowOffset: {width: 0, height: 2}, 
        textShadowRadius: 10,
    },
    headerTitle: {
        fontSize: 40,
        fontWeight: 'bold',
    },
    onboardingImage: {
        alignSelf:'center',
        width: '95%',
        height: '35%',
        resizeMode: 'contain',
        marginTop: '8%',
    },
    wellcomingTitle: {
        textAlign: 'center',
        padding: '4%',
        paddingBottom: 0
    },
    subHeader: {
        alignSelf: 'center',
        marginTop: '7%'
    },
    btnContainer: {
        alignItems: 'center'
    },
    startBtn: {
        marginBottom: '25%',
        width: '80%',
        padding: '5%',
        borderRadius: '10%',
        shadowRadius: 5
    }
});

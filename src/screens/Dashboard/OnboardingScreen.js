import * as React from 'react';
import { View, Text, StyleSheet, Image} from 'react-native';
import Header from '../../components/Header';

export default function OnboardingScreen() {
    return (
        <View style={styles.container}>
            <View style={styles.headerContainer}>
                <View style={styles.logoHeaderContainer}>
                    <Image 
                        source={require('../../assets/logoPlaceholder.png')}
                        style={styles.logo}
                    />
                    <Header 
                        style={styles.headerBackground} 
                        titleStyle={styles.headerTitle}
                        title='Smart PMP'
                    />
                </View>
            </View>
            <Image 
                source={require('../../assets/Onboarding-img.png')}
                style={styles.onboardingImage}
            />
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor:  '#DCE6F2',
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
        paddingLeft: 0
    },
    headerTitle: {
        fontSize: 40,
        fontWeight: 'bold',
        textShadowColor: 'rgba(0, 0, 0, 0.4)', 
        textShadowOffset: {width: 0, height: 3}, 
        textShadowRadius: 6,
    },
    onboardingImage: {
        width: '100%',
        height: 300,
        resizeMode: 'contain',
        marginTop: 20,
    },
});

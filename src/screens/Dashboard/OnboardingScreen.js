import React from 'react';
import {
    View,
    Text,
    Image,
    StatusBar,
    SafeAreaView,
} from 'react-native';
import CustomButton from '../../components/CustomButton';
import { colors, spacing, layout, typography } from '../../theme/index.js';
import { commonStyles, screenStyles, commonPatterns } from '../../styles/index.js';
import Header from '../../components/Header.js';

export default function OnboardingScreen({ navigation }) {
    return (
        <View style={commonPatterns.screenContainer}>

            <View style={commonPatterns.screenContainer}>
                <View style={screenStyles.onboardingHeaderContainer}>
                    <View style={commonPatterns.logoContainer}>
                        <Image
                            source={require('../../../assets/logoPlaceholder.png')}
                            style={commonPatterns.logoStyle}
                        />
                        <Header
                            style={screenStyles.onboardingHeaderBackground}
                            titleStyle={[screenStyles.onboardingHeaderTitle, screenStyles.textShadow]}
                            title='Smart PMP'
                        />
                    </View>
                </View>

                <Image
                    source={require('../../../assets/Onboarding-img.png')}
                    style={screenStyles.onboardingImage}
                />

                <Header
                    style={screenStyles.onboardingHeaderBackground}
                    title="Welcome aboard! Let's make your journey simple, fast, and enjoyable."
                    titleStyle={screenStyles.welcomingTitle}
                    subtitle="Click on the button below to get started!"
                    subtitleStyle={screenStyles.onboardingSubHeader}
                />

                <View style={screenStyles.onboardingButtonContainer}>
                    <CustomButton
                        style={screenStyles.onboardingStartButton}
                        title='GET STARTED'
                    />
                </View>
            </View>
        </View>
    );
}
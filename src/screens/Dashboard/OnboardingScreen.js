import React from 'react';
import {
    View,
    Image,
} from 'react-native';

import CustomButton from '../../components/CustomButton';
import Header from '../../components/Header';
import SafeScreen from '../../components/SafeScreen';
import { screenStyles, commonPatterns, STRINGS } from '../../importing-tokens';
import { logoPlaceholder, onboardingImage } from '../../importing-tokens/assets';

export default function OnboardingScreen({ navigation }) {
    return (
        <SafeScreen>
            <View style={screenStyles.onboardingHeaderContainer}>
                <View style={commonPatterns.logoContainer}>
                    <Image
                        source={logoPlaceholder}
                        style={commonPatterns.logoStyle}
                    />
                </View>
            </View>

            <Image
                source={onboardingImage}
                style={screenStyles.onboardingImage}
            />

            <Header
                style={screenStyles.onboardingHeaderBackground}
                title={STRINGS.ONBOARDING_TITLE}
                titleStyle={screenStyles.welcomingTitle}
                subtitle={STRINGS.ONBOARDING_SUBTITLE}
                subtitleStyle={screenStyles.onboardingSubHeader}
            />

            <View style={screenStyles.onboardingButtonContainer}>
                <CustomButton
                    style={screenStyles.onboardingStartButton}
                    title={STRINGS.GET_STARTED_BUTTON}
                    onPress={() => navigation.navigate(STRINGS.SCREEN_LOGIN)}
                />
            </View>
        </SafeScreen>
    );
}
import React from 'react';
import {
    View,
    Text,
    Image,
    StatusBar,
    SafeAreaView,
} from 'react-native';

import { CustomButton, Header } from '../../components';
import { screenStyles, commonPatterns, STRINGS } from '../../importing-tokens';
import { logoPlaceholder, onboardingImage } from '../../importing-tokens/assets';

export default function OnboardingScreen({ navigation }) {
    return (
        <View style={commonPatterns.screenContainer}>

            <View style={commonPatterns.screenContainer}>
                <View style={screenStyles.onboardingHeaderContainer}>
                    <View style={commonPatterns.logoContainer}>
                        <Image
                            source={logoPlaceholder}
                            style={commonPatterns.logoStyle}
                        />
                        <Header
                            style={screenStyles.onboardingHeaderBackground}
                            titleStyle={[screenStyles.onboardingHeaderTitle, screenStyles.textShadow]}
                            title={STRINGS.APP_NAME}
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
                    />
                </View>
            </View>
        </View>
    );
}
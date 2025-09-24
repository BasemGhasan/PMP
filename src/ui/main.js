import React from 'react';
import {
    View,
    Text,
    Image,
    StatusBar,
} from 'react-native';

import { CustomButton, Header } from './components';
import { screenStyles, commonPatterns, CONSTANTS } from './design/tokens';
import { logoPlaceholder, onboardingImage } from '../../design/tokens/assets';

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
                    </View>
                </View>

                <Image
                    source={onboardingImage}
                    style={screenStyles.onboardingImage}
                />

                <Header
                    style={screenStyles.onboardingHeaderBackground}
                    title={CONSTANTS.ONBOARDING_TITLE}
                    titleStyle={screenStyles.welcomingTitle}
                    subtitle={CONSTANTS.ONBOARDING_SUBTITLE}
                    subtitleStyle={screenStyles.onboardingSubHeader}
                />

                <View style={screenStyles.onboardingButtonContainer}>
                    <CustomButton
                        style={screenStyles.onboardingStartButton}
                        title={CONSTANTS.GET_STARTED_BUTTON}
                        onPress={()=> navigation.navigate(CONSTANTS.SCREEN_LOGIN)}
                    />
                </View>
            </View>
        </View>
    );
}
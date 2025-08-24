import React from 'react';
import {
    View,
    Text,
    Image,
    StatusBar,
    SafeAreaView,
} from 'react-native';
// Import components, styles, theme tokens, and assets from importing-tokens
import { 
    CustomButton,
    Header,
    colors,
    spacing,
    layout,
    typography,
    commonStyles,
    screenStyles,
    commonPatterns,
    logoPlaceholder,
    onboardingImage
} from '../../importing-tokens';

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
                            title='Smart PMP'
                        />
                    </View>
                </View>

                <Image
                    source={onboardingImage}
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
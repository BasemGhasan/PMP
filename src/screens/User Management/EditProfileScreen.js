import * as React from 'react';
import {
    View,
    ScrollView,
    KeyboardAvoidingView,
    Platform,
    StatusBar,
    SafeAreaView,
    Text
} from 'react-native';
// Import components, styles, theme tokens, and patterns from their respective sources
import { Header, CustomInput, CustomButton, CustomLink, CustomAppbar, CustomOverlay } from '../../components';
import { 
    colors,
    layout,
    spacing,
    screenStyles,
    commonPatterns,
    STRINGS
} from '../../importing-tokens';
import { Ionicons } from "@expo/vector-icons";

export default function EditProfileScreen({ navigation }) {
    const [isOverlayVisible, setOverlayVisible] = React.useState(false);
    const [isLogoutOverlayVisible, setLogoutOverlayVisible] = React.useState(false);

    return (
        <View style={commonPatterns.screenContainer}>
            <StatusBar
                barStyle="light-content"
            />
            <SafeAreaView style={screenStyles.safeAreaTop} />
            <CustomAppbar
                title={STRINGS.MANAGE_PROFILE_TITLE}
                backIcon="chevron-back-outline"
            />
            <KeyboardAvoidingView
                style={screenStyles.keyboardAvoidingView}
                behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
            >
                <ScrollView
                    contentContainerStyle={screenStyles.editProfileScrollContainer}
                    showsVerticalScrollIndicator={true}
                    keyboardShouldPersistTaps="handled"
                >
                    <View style={screenStyles.pfpContainer}>
                        <Ionicons
                            name={'person-circle-outline'}
                            size={layout.icon.profile}
                            color={'black'}
                        />
                    </View>
                    <CustomLink
                        text={STRINGS.CHANGE_LINK}
                        textStyle={screenStyles.changeBtn}
                        style={screenStyles.changeBtnContainer}
                    />
                    <View style={commonPatterns.horizontalPadding}>
                        <CustomInput
                            label={STRINGS.FULL_NAME_LABEL}
                        />
                        <CustomInput
                            label={STRINGS.EMAIL_LABEL}
                        />
                    </View>
                    <View style={screenStyles.passwordContainer}>
                        <Header 
                        title={STRINGS.CHANGE_PASSWORD_TITLE} 
                        style={commonPatterns.transparentSection}
                        titleStyle={screenStyles.passwordTitle}
                        />
                        <View style={commonPatterns.horizontalPadding}>
                            <CustomInput
                                label={STRINGS.CURRENT_PASSWORD_LABEL}
                                labelStyle={{color: colors.lightText}}
                                placeholder={STRINGS.CURRENT_PASSWORD_PLACEHOLDER}
                                showPasswordToggle={true}
                                style={screenStyles.editProfileInput}
                            />
                            <CustomInput
                                label={STRINGS.NEW_PASSWORD_LABEL}
                                labelStyle={{color: colors.lightText}}
                                placeholder={STRINGS.NEW_PASSWORD_PLACEHOLDER}
                                showPasswordToggle={true}
                                style={screenStyles.editProfileInput}
                            />
                            <CustomInput
                                label={STRINGS.CONFIRM_PASSWORD_LABEL}
                                labelStyle={{color: colors.lightText}}
                                placeholder={STRINGS.CONFIRM_PASSWORD_PLACEHOLDER}
                                showPasswordToggle={true}
                                style={screenStyles.editProfileInput}
                            />
                        </View>
                        <CustomButton 
                            title={STRINGS.SAVE_BUTTON} 
                            style={screenStyles.saveBtn}
                            onPress={() => setOverlayVisible(true)}
                        />
                    </View>
                    <CustomLink 
                    text={STRINGS.LOGOUT_LINK} 
                    icon='log-out-outline' 
                    style={commonPatterns.linkedLabelContainer}
                    textStyle={screenStyles.logoutTxt}
                    iconSize={layout.icon.lg}
                    onPress={() => setLogoutOverlayVisible(true)}
                    />
                </ScrollView>
            </KeyboardAvoidingView>

            <CustomOverlay
                visible={isOverlayVisible}
                onClose={() => setOverlayVisible(false)}
                headerTitle={STRINGS.OVERLAY_SUCCESS_TITLE}
                headerTitleStyle={{ color: colors.success }}
                button1Title={STRINGS.OVERLAY_OK_BUTTON}
                button1OnPress={() => setOverlayVisible(false)}
            >
                <Text>{STRINGS.OVERLAY_SUCCESS_BODY}</Text>
            </CustomOverlay>

            <CustomOverlay
                visible={isLogoutOverlayVisible}
                onClose={() => setLogoutOverlayVisible(false)}
                headerTitle={STRINGS.OVERLAY_LOGOUT_TITLE}
                headerTitleStyle={{ color: colors.darkText }}
                buttonsContainerStyle={{ flexDirection: 'column' }}
                button1Title={STRINGS.OVERLAY_LOGOUT_BUTTON}
                button1OnPress={() => {
                    navigation.navigate(STRINGS.SCREEN_LOGIN);
                    setLogoutOverlayVisible(false);
                }}
                button2Title={STRINGS.OVERLAY_CANCEL_BUTTON}
                button2OnPress={() => setLogoutOverlayVisible(false)}
                button2Style={{ backgroundColor: colors.white}}
                button2TextStyle={{ color: colors.darkText }}
            />
        </View>
    );
}
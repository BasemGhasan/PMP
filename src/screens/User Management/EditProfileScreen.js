import * as React from 'react';
import {
    View,
    ScrollView,
    KeyboardAvoidingView,
    Platform,
    StatusBar,
    SafeAreaView
} from 'react-native';
// Import components, styles, theme tokens, and patterns from importing-tokens
import { 
    Header,
    CustomInput,
    CustomButton,
    CustomLink,
    CustomAppbar,
    colors,
    layout,
    spacing,
    screenStyles,
    commonPatterns,
    STRINGS
} from '../../importing-tokens/screen-tokens';
import { Ionicons } from "@expo/vector-icons";

export default function EditProfileScreen() {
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
                        style={screenStyles.passwordBackground}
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
                        <CustomButton title={STRINGS.SAVE_BUTTON} style={screenStyles.saveBtn}/>
                    </View>
                    <CustomLink 
                    text={STRINGS.LOGOUT_LINK} 
                    icon='log-out-outline' 
                    style={screenStyles.logoutContainer}
                    textStyle={screenStyles.logoutTxt}
                    iconSize={layout.icon.lg}
                    />
                </ScrollView>
            </KeyboardAvoidingView>
        </View>
    );
}
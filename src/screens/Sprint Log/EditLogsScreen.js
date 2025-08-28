import React, { useState } from "react";
import {
    View,
    KeyboardAvoidingView,
    Platform,
    StatusBar,
    SafeAreaView
} from 'react-native';
import { CustomButton, CustomAppbar, LogForm, CustomOverlay } from '../../components';
import {
    colors,
    screenStyles,
    commonPatterns,
    STRINGS,
    commonStyles,
} from '../../importing-tokens';

export default function EditLogsScreen() {
    const [isOverlayVisible, setOverlayVisible] = React.useState(false);

    // This is the main render function for the EditLogsScreen component
    return (
        <View style={commonPatterns.screenContainer}>
            <StatusBar
                barStyle="light-content"
            />
            <SafeAreaView style={screenStyles.safeAreaTop} />
            <KeyboardAvoidingView
                style={screenStyles.keyboardAvoidingView}
                behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
            >
                <View style={commonStyles.flexRowSpaceBetween}>
                    <CustomAppbar
                        title={STRINGS.EDIT_LOG}
                        backIcon="chevron-back-outline"
                    />
                </View>
                <LogForm showSprintInfo={false} isEditMode={true} />
                <View
                    style={screenStyles.CreateUserBtnContainer}
                >
                    <CustomButton
                        title={STRINGS.SAVE_CHANGES}
                        textStyle={commonStyles.labelStyle}
                        style={screenStyles.CreateUserBtns}
                        backgroundColor={colors.primary}
                        onPress={() => setOverlayVisible(true)}
                    />
                    <CustomButton
                        title={STRINGS.OVERLAY_CANCEL_BUTTON}
                        textStyle={commonStyles.labelStyle}
                        style={screenStyles.CreateUserBtns}
                        backgroundColor={colors.white}
                        textColor={colors.darkText}
                    />
                </View>
                <CustomOverlay
                    visible={isOverlayVisible}
                    onClose={() => setOverlayVisible(false)}
                    headerTitle={STRINGS.SUCCESS_LOG_UPDATE_TITLE}
                    headerTitleStyle={{color: colors.success}}
                    button1Title={STRINGS.CONTINUE_LABEL}
                    button1OnPress={() => setOverlayVisible(false)}
                />
            </KeyboardAvoidingView>
        </View>
    );
}

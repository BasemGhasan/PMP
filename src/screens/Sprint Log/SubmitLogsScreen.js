import React, { useState } from "react";
import {
    View,
    KeyboardAvoidingView,
    Platform,
    StatusBar,
    SafeAreaView
} from 'react-native';
import CustomButton from '../../components/CustomButton';
import LogForm from '../../components/LogForm';
import CustomOverlay from '../../components/CustomOverlay';
import {
    colors,
    screenStyles,
    commonPatterns,
    STRINGS,
    commonStyles,
} from '../../importing-tokens';

export default function SubmitLogsScreen() {
    const [isOverlayVisible, setOverlayVisible] = React.useState(false);
    
    // This is the main render function for the SubmitLogsScreen component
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
                <LogForm showSprintInfo={true} isEditMode={false} />
                <View
                    style={screenStyles.CreateUserBtnContainer}
                >
                    <CustomButton
                        title={STRINGS.SUBMIT_LOG_LABEL}
                        textStyle={commonStyles.labelStyle}
                        style={screenStyles.CreateUserBtns}
                        backgroundColor={colors.primary}
                        onPress={() => setOverlayVisible(true)}
                    />
                </View>
                <CustomOverlay
                        visible={isOverlayVisible}
                        onClose={() => setOverlayVisible(false)}
                        headerTitle={STRINGS.SUCCESS_LOG_SUBMIT_TITLE}
                        headerTitleStyle={{color: colors.success}}
                        button1Title={STRINGS.CONTINUE_LABEL}
                        button1OnPress={() => setOverlayVisible(false)}
                >
                </CustomOverlay>
            </KeyboardAvoidingView>
        </View>
    );
}
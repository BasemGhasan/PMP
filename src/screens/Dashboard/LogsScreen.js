import React, { useState } from "react";
import {
    View,
    KeyboardAvoidingView,
    Platform,
    StatusBar,
    SafeAreaView
} from 'react-native';
import { CustomButton, CustomOverlay, LogForm } from '../../components';
import {
    colors,
    screenStyles,
    commonPatterns,
    STRINGS,
    commonStyles,
    textColors,
} from '../../importing-tokens';

export default function LogsScreen() {
    const [activeButton, setActiveButton] = useState('send');
    const [isOverlayVisible, setOverlayVisible] = React.useState(false);

    // This is the main render function for the LogsScreen component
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
                    <CustomButton
                        style={screenStyles.logsTopNavi}
                        title={STRINGS.SEND_LOG}
                        backgroundColor={activeButton === 'send' ? colors.primary : colors.secondary}
                        onPress={() => setActiveButton('send')}
                    />
                    <CustomButton
                        style={screenStyles.logsTopNavi}
                        title={STRINGS.HISTORY}
                        backgroundColor={activeButton === 'history' ? colors.primary : colors.secondary}
                        onPress={() => setActiveButton('history')}
                    />
                </View>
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
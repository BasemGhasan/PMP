import React, { useState } from "react";
import {
    View,
    KeyboardAvoidingView,
    Platform,
    StatusBar,
    SafeAreaView
} from 'react-native';
import CustomButton from '../../components/CustomButton';
import CustomOverlay from '../../components/CustomOverlay';
import LogForm from '../../components/LogForm';
import {
    colors,
    screenStyles,
    commonPatterns,
    STRINGS,
    commonStyles,
    textColors,
} from '../../importing-tokens';
import SubmitLogsScreen from "../Sprint Log/SubmitLogsScreen";
import LogsHistoryScreen from "../Sprint Log/LogsHistoryScreen";

export default function LogsScreen() {
    const [activeButton, setActiveButton] = useState('send');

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
                {activeButton === 'send' && <SubmitLogsScreen />}
                {activeButton === 'history' && <LogsHistoryScreen />}
            </KeyboardAvoidingView>
        </View>
    );
}
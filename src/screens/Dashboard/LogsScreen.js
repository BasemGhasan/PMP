import React, { useState } from "react";
import {
    View,
    KeyboardAvoidingView,
    Platform,
    StatusBar
} from 'react-native';
import { SafeAreaView } from "react-native-safe-area-context";
import CustomButton from '../../components/ui/customButton';
import {
    colors,
    screenStyles,
    commonPatterns,
    STRINGS,
    commonStyles,
} from '../../design/tokens';
import SubmitLogsScreen from "../sprint log/submitLogsScreen";
import LogsHistoryScreen from "../sprint log/logsHistoryScreen";
import { useAuth } from "../../contexts/useAuth";

export default function LogsScreen() {
    const { user } = useAuth();
    const isTeamMember = user?.role === 'team member';
    const [activeButton, setActiveButton] = useState(isTeamMember ? 'history' : 'send');

    // This is the main render function for the LogsScreen component
    return (
        <View style={commonPatterns.screenContainer}>
            <StatusBar
                barStyle="light-content"
            />
            <SafeAreaView style={screenStyles.safeAreaTop} edges={['top']}/>
            <KeyboardAvoidingView
                style={screenStyles.keyboardAvoidingView}
                behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
            >
                {isTeamMember ? (
                    <LogsHistoryScreen />
                ) : (
                    <>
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
                    </>
                )}
            </KeyboardAvoidingView>
        </View>
    );
}
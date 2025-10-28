import React, { useState } from "react";
import {
    View,
    KeyboardAvoidingView,
    Platform,
    StatusBar
} from 'react-native';
import { SafeAreaView } from "react-native-safe-area-context";
import CustomButton from '../../components/forms/customButton';
import {
    colors,
    screenStyles,
    
    commonPatterns,
    CONSTANTS,
    commonStyles,
} from '../../design';
import SubmitLogsScreen from "../sprintLog/submitLogsScreen";
import LogsHistoryScreen from "../sprintLog/logsHistoryScreen";
import { useSelector } from 'react-redux';
import { selectUser } from '../../../store/slices/authSlice';

export default function LogsScreen() {
    const user = useSelector(selectUser);
    const isTeamMember = user?.role === CONSTANTS.ROLE_TEAM_MEMBER;
    const [activeButton, setActiveButton] = useState(isTeamMember ? CONSTANTS.BUTTON_STATE_HISTORY : CONSTANTS.BUTTON_STATE_SEND);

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
                                title={CONSTANTS.SEND_LOG}
                                backgroundColor={activeButton === CONSTANTS.BUTTON_STATE_SEND ? colors.primary : colors.secondary}
                                onPress={() => setActiveButton(CONSTANTS.BUTTON_STATE_SEND)}
                            />
                            <CustomButton
                                style={screenStyles.logsTopNavi}
                                title={CONSTANTS.HISTORY}
                                backgroundColor={activeButton === CONSTANTS.BUTTON_STATE_HISTORY ? colors.primary : colors.secondary}
                                onPress={() => setActiveButton(CONSTANTS.BUTTON_STATE_HISTORY)}
                            />
                        </View>
                        {activeButton === CONSTANTS.BUTTON_STATE_SEND && <SubmitLogsScreen />}
                        {activeButton === CONSTANTS.BUTTON_STATE_HISTORY && <LogsHistoryScreen />}
                    </>
                )}
            </KeyboardAvoidingView>
        </View>
    );
}
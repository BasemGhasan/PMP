import React, { useState } from "react";
import {
    View,
    ScrollView
} from 'react-native';

import { useNavigation } from '@react-navigation/native';
import CustomButton from '../../components/CustomButton';
import LogForm from '../../components/LogForm';
import CustomCard from '../../components/CustomCard';
import {
    colors,
    screenStyles,
    STRINGS,
    commonStyles,
    commonPatterns,
} from '../../importing-tokens';

export default function LogsHistoryScreen() {
    const navigation = useNavigation();

    // This is the main render function for the LogsHistoryScreen component
    return (
        <View style={commonPatterns.screenContainer}>
            <ScrollView
                contentContainerStyle={screenStyles.editProfileScrollContainer}
                showsVerticalScrollIndicator={true}
                keyboardShouldPersistTaps="handled"
            >
                <View style={screenStyles.LogsHistoryContainer}>
                    <CustomCard
                        style={screenStyles.LogsList}
                        title={STRINGS.SPRINT_NUM24}
                        subtitle={STRINGS.SPRINT24_TIME}
                        icon="chevron-forward"
                        onPress={()=> navigation.navigate(STRINGS.SCREEN_EDIT_LOG)}
                    />
                    <CustomCard
                        style={screenStyles.LogsList}
                        title={STRINGS.SPRINT_NUM23}
                        subtitle={STRINGS.SPRINT23_TIME}
                        icon="chevron-forward"
                        onPress={()=> navigation.navigate(STRINGS.SCREEN_EDIT_LOG)}
                    />
                    <CustomCard
                        style={screenStyles.LogsList}
                        title={STRINGS.SPRINT_NUM22}
                        subtitle={STRINGS.SPRINT22_TIME}
                        icon="chevron-forward"
                        onPress={()=> navigation.navigate(STRINGS.SCREEN_EDIT_LOG)}
                    />
                    <CustomCard
                        style={screenStyles.LogsList}
                        title={STRINGS.SPRINT_NUM21}
                        subtitle={STRINGS.SPRINT21_TIME}
                        icon="chevron-forward"
                        onPress={()=> navigation.navigate(STRINGS.SCREEN_EDIT_LOG)}
                    />
                </View>
            </ScrollView>
        </View>
    );
}

import * as React from 'react';
import { View, Text } from 'react-native';
import { 
    commonStyles,
    commonPatterns,
    STRINGS
} from '../../importing-tokens/screen-tokens';

export default function LogsScreen() {
    return (
        <View style={commonPatterns.centeredContainer}>
            <Text style={commonStyles.title}>{STRINGS.LOGS_SCREEN_TITLE}</Text>
        </View>
    );
}
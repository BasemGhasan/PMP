import React from 'react';
import { View, Text } from 'react-native';
import { 
    commonStyles,
    commonPatterns
} from '../../importing-tokens';

export default function LogsScreen() {
    return (
        <View style={commonPatterns.centeredContainer}>
            <Text style={commonStyles.title}>Logs Screen</Text>
        </View>
    );
}
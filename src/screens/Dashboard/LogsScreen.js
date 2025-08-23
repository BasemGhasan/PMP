import * as React from 'react';
import { View, Text } from 'react-native';
import { typography } from '../../theme';

export default function LogsScreen() {
    return (
        <View style={{ flex: 1, alignItems: 'center', justifyContent: 'center' }}>
            <Text
                style={{ fontSize: typography.fontSize.xl, fontWeight: 'bold' }}>Logs Screen</Text>
        </View>
    );
}
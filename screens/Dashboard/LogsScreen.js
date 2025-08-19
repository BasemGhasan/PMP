import * as React from 'react';
import { View, Text } from 'react-native';

export default function LogsScreen() {
    return (
        <View style={{ flex: 1, alignItems: 'center', justifyContent: 'center' }}>
            <Text
                style={{ fontSize: 26, fontWeight: 'bold' }}>Logs Screen</Text>
        </View>
    );
}
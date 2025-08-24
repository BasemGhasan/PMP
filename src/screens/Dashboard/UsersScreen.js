import * as React from 'react';
import { View, Text } from 'react-native';
import { commonStyles } from '../../styles/index.js';
import { commonPatterns } from '../../styles/screenStyles.js';

export default function UsersScreen() {
    return (
        <View style={commonPatterns.centeredContainer}>
            <Text style={commonStyles.title}>Users Screen</Text>
        </View>
    );
}
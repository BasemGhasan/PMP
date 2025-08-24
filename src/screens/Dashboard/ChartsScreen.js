import React from 'react';
import { View, Text } from 'react-native';
import { commonStyles } from '../../styles/index.js';
import { commonPatterns } from '../../styles/screenStyles.js';

export default function ChartsScreen() {
    return (
        <View style={commonPatterns.centeredContainer}>
            <Text style={commonStyles.title}>Charts Screen</Text>
        </View>
    );
}
import * as React from 'react';
import { View, Text } from 'react-native';
import { commonStyles } from '../../styles/index.js';

export default function UsersScreen() {
    return (
        <View style={commonStyles.centeredContainer}>
            <Text style={commonStyles.title}>Users Screen</Text>
        </View>
    );
}
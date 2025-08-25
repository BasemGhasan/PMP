import * as React from 'react';
import { View, Text } from 'react-native';
import { 
    commonStyles,
    commonPatterns,
    STRINGS
} from '../../importing-tokens/screen-tokens';

export default function ChartsScreen() {
    return (
        <View style={commonPatterns.centeredContainer}>
            <Text style={commonStyles.title}>{STRINGS.CHARTS_SCREEN_TITLE}</Text>
        </View>
    );
}
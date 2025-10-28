import React from 'react';
import { View, ActivityIndicator } from 'react-native';
import { commonStyles } from '../../design/styles/commonStyles';
import { colors } from '../../design/theme/colors';

export default function LoadingScreen() {
    return (
        <View style={commonStyles.loadingContainer}>
            <ActivityIndicator size="large" color={colors.primary} />
        </View>
    );
}

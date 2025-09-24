import React from 'react';
import { SafeAreaView } from 'react-native-safe-area-context';
import { StyleSheet } from 'react-native';
import { commonStyles } from '../../design';
import { StatusBar } from 'react-native';

const SafeScreen = ({ children, style }) => {
    return (
        <SafeAreaView style={[commonStyles.safeScreen, style]}>
            <StatusBar barStyle="light-content" />
            {children}
        </SafeAreaView>
    );
};

export default SafeScreen;

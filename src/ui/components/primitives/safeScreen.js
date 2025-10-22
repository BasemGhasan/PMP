import React from 'react';
import { SafeAreaView } from 'react-native-safe-area-context';
import { StatusBar } from 'react-native';
import { commonStyles } from '../../design';

const SafeScreen = ({ children, style }) => {
    return (
        <SafeAreaView style={[commonStyles.safeScreen, style]}>
            <StatusBar barStyle="light-content" />
            {children}
        </SafeAreaView>
    );
};

export default SafeScreen;

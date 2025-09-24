import React from 'react';
import { SafeAreaView } from 'react-native-safe-area-context';
import { commonStyles } from '../../../design/styles/commonStyles';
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

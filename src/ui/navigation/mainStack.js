import React from 'react';
import { createStackNavigator } from '@react-navigation/stack';
import { CONSTANTS } from '../../utils/constants';
import BottomNavi from '../components/navigation/bottomNavi';
import EditProfileScreen from '../features/userManagement/editProfileScreen';
import CreateUserScreen from '../features/userManagement/createUserScreen';
import EditUserScreen from '../features/userManagement/editUserScreen';
import EditLogsScreen from '../features/sprintLog/editLogsScreen';
import CsvUploadScreen from '../features/csvUpload/csvUploadScreen';

const Stack = createStackNavigator();

const mainScreens = [
    { name: CONSTANTS.SCREEN_MAIN, component: BottomNavi },
    { name: CONSTANTS.SCREEN_EDIT_PROFILE, component: EditProfileScreen },
    { name: CONSTANTS.SCREEN_CREATE_USER, component: CreateUserScreen },
    { name: CONSTANTS.SCREEN_EDIT_USER, component: EditUserScreen },
    { name: CONSTANTS.SCREEN_EDIT_LOG, component: EditLogsScreen },
    { name: CONSTANTS.SCREEN_CSV_UPLOAD, component: CsvUploadScreen },
];

/**
 * MainStack - Navigation stack for authenticated users
 * Contains: Main app (with bottom tabs) and all modal/detail screens
 */
export default function MainStack() {
    return (
        <Stack.Navigator 
            initialRouteName={CONSTANTS.SCREEN_MAIN}
            screenOptions={{ headerShown: false }}
        >
            {mainScreens.map(({ name, component }) => (
                <Stack.Screen 
                    key={name} 
                    name={name} 
                    component={component} 
                />
            ))}
        </Stack.Navigator>
    );
}

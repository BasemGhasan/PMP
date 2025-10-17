import React from 'react';
import { createStackNavigator } from '@react-navigation/stack';
import { CONSTANTS } from '../../utils/constants';
import OnboardingScreen from '../main';
import LoginScreen from '../features/authentication/loginScreen';
import ForgotPasswordScreen from '../features/authentication/forgotPasswordScreen';

const Stack = createStackNavigator();

const authScreens = [
    { name: CONSTANTS.SCREEN_ONBOARDING, component: OnboardingScreen },
    { name: CONSTANTS.SCREEN_LOGIN, component: LoginScreen },
    { name: CONSTANTS.SCREEN_FORGOT_PASSWORD, component: ForgotPasswordScreen },
];

/**
 * AuthStack - Navigation stack for unauthenticated users
 * Contains: Onboarding, Login, and Forgot Password screens
 */
export default function AuthStack() {
    return (
        <Stack.Navigator 
            initialRouteName={CONSTANTS.SCREEN_ONBOARDING}
            screenOptions={{ headerShown: false }}
        >
            {authScreens.map(({ name, component }) => (
                <Stack.Screen 
                    key={name} 
                    name={name} 
                    component={component} 
                />
            ))}
        </Stack.Navigator>
    );
}

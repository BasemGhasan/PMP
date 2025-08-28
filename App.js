import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';

import LoginScreen from './src/screens/Authentication/LoginScreen';
import ForgotPasswordScreen from './src/screens/Authentication/ForgotPasswordScreen';
import OnboardingScreen from './src/screens/Dashboard/OnboardingScreen';
import BottomNavi from './src/components/BottomNavi';
import EditProfileScreen from './src/screens/User Management/EditProfileScreen';
import CreateUserScreen from './src/screens/User Management/CreateUserScreen';
import EditUserScreen from './src/screens/User Management/EditUserScreen';
import EditLogsScreen from './src/screens/Sprint Log/EditLogsScreen';

const Stack = createStackNavigator();

export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator 
        initialRouteName="Onboarding"
        screenOptions={{
          headerShown: false
        }}
      >
        <Stack.Screen name="Login" component={LoginScreen} />
        <Stack.Screen name="ForgotPassword" component={ForgotPasswordScreen} />
        <Stack.Screen name="Onboarding" component={OnboardingScreen} />
        <Stack.Screen name="Main" component={BottomNavi} />
        <Stack.Screen name="EditProfile" component={EditProfileScreen} />
        <Stack.Screen name="CreateUser" component={CreateUserScreen} />
        <Stack.Screen name="EditUser" component={EditUserScreen} />
        <Stack.Screen name="EditLog" component={EditLogsScreen} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}

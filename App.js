import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';
import { View, ActivityIndicator } from 'react-native';

import { STRINGS } from './src/text/strings';
import { commonStyles } from './src/styles/commonStyles';
import { colors } from './src/theme/colors';
import { useAuth, AuthProvider } from './src/Hooks/useAuth';
import { UsersProvider } from './src/Hooks/useUsers';
import { navigationRef } from './src/services/NavigationService';

import LoginScreen from './src/screens/Authentication/LoginScreen';
import ForgotPasswordScreen from './src/screens/Authentication/ForgotPasswordScreen';
import OnboardingScreen from './src/screens/Dashboard/OnboardingScreen';
import BottomNavi from './src/components/BottomNavi';
import EditProfileScreen from './src/screens/User Management/EditProfileScreen';
import CreateUserScreen from './src/screens/User Management/CreateUserScreen';
import EditUserScreen from './src/screens/User Management/EditUserScreen';
import EditLogsScreen from './src/screens/Sprint Log/EditLogsScreen';

const Stack = createStackNavigator();

function AuthStack() {
  return (
    <Stack.Navigator 
      initialRouteName={STRINGS.SCREEN_ONBOARDING}
      screenOptions={{ headerShown: false }}
    >
      <Stack.Screen name={STRINGS.SCREEN_ONBOARDING} component={OnboardingScreen} />
      <Stack.Screen name={STRINGS.SCREEN_LOGIN} component={LoginScreen} />
      <Stack.Screen name={STRINGS.SCREEN_FORGOT_PASSWORD} component={ForgotPasswordScreen} />
    </Stack.Navigator>
  );
}

function MainStack() {
  return (
    <Stack.Navigator 
      initialRouteName={STRINGS.SCREEN_MAIN}
      screenOptions={{ headerShown: false }}
    >
        <Stack.Screen name={STRINGS.SCREEN_MAIN} component={BottomNavi} />
        <Stack.Screen name={STRINGS.SCREEN_EDIT_PROFILE} component={EditProfileScreen} />
        <Stack.Screen name={STRINGS.SCREEN_CREATE_USER} component={CreateUserScreen} />
        <Stack.Screen name={STRINGS.SCREEN_EDIT_USER} component={EditUserScreen} />
        <Stack.Screen name={STRINGS.SCREEN_EDIT_LOG} component={EditLogsScreen} />
    </Stack.Navigator>
  );
}

function RootNavigator() {
  const { user, loading } = useAuth();

  if (loading) {
    return (
      <View style={commonStyles.loadingContainer}>
        <ActivityIndicator size="large" color={colors.primary} />
      </View>
    );
  }

  return (
    <NavigationContainer ref={navigationRef}>
      {user ? <MainStack /> : <AuthStack />}
    </NavigationContainer>
  );
}

import { SafeAreaProvider } from 'react-native-safe-area-context';

export default function App() {
  return (
    <SafeAreaProvider>
      <AuthProvider>
        <UsersProvider>
          <RootNavigator />
        </UsersProvider>
      </AuthProvider>
    </SafeAreaProvider>
  );
}
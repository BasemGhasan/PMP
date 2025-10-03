import { NavigationContainer, createNavigationContainerRef } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';
import { ActivityIndicator, View } from 'react-native';

import { AuthProvider, useAuth } from './src/ui/features/authentication/context/useAuth';
import { UsersProvider } from './src/ui/features/userManagement/context/useUsers';
import { LogsProvider } from './src/ui/features/sprintLog/context/useLogs';
import { commonStyles } from './src/ui/design/styles/commonStyles';
import { colors } from './src/ui/design/theme/colors';
import { CONSTANTS } from './src/utils/constants';

// Navigation logic
export const navigationRef = createNavigationContainerRef();

// Clears the navigation history and resets the root
export function resetNavigation(name, params) {
  if (navigationRef.isReady()) {
    navigationRef.reset({
      index: 0,
      routes: [{ name, params }],
    });
  }
}

import ForgotPasswordScreen from './src/ui/features/authentication/forgotPasswordScreen';
import LoginScreen from './src/ui/features/authentication/loginScreen';
import OnboardingScreen from './src/ui/main';
import EditLogsScreen from './src/ui/features/sprintLog/editLogsScreen';
import CreateUserScreen from './src/ui/features/userManagement/createUserScreen';
import EditProfileScreen from './src/ui/features/userManagement/editProfileScreen';
import EditUserScreen from './src/ui/features/userManagement/editUserScreen';
import BottomNavi from './src/ui/components/navigation/bottomNavi';
import PerformanceTestScreen from './src/ui/features/performanceTest/performanceTestScreen';

const Stack = createStackNavigator();

function AuthStack() {
  return (
    <Stack.Navigator 
      initialRouteName={CONSTANTS.SCREEN_ONBOARDING}
      screenOptions={{ headerShown: false }}
    >
      <Stack.Screen name={CONSTANTS.SCREEN_ONBOARDING} component={OnboardingScreen} />
      <Stack.Screen name={CONSTANTS.SCREEN_LOGIN} component={LoginScreen} />
      <Stack.Screen name={CONSTANTS.SCREEN_FORGOT_PASSWORD} component={ForgotPasswordScreen} />
    </Stack.Navigator>
  );
}

function MainStack() {
  return (
    <Stack.Navigator 
      initialRouteName={CONSTANTS.SCREEN_MAIN}
      screenOptions={{ headerShown: false }}
    >
        <Stack.Screen name={CONSTANTS.SCREEN_MAIN} component={BottomNavi} />
        <Stack.Screen name={CONSTANTS.SCREEN_EDIT_PROFILE} component={EditProfileScreen} />
        <Stack.Screen name={CONSTANTS.SCREEN_CREATE_USER} component={CreateUserScreen} />
        <Stack.Screen name={CONSTANTS.SCREEN_EDIT_USER} component={EditUserScreen} />
        <Stack.Screen name={CONSTANTS.SCREEN_EDIT_LOG} component={EditLogsScreen} />
        <Stack.Screen name="PerformanceTest" component={PerformanceTestScreen} />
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
      <AuthProvider resetNavigation={resetNavigation}>
        <UsersProvider>
          <LogsProvider>
            <RootNavigator />
          </LogsProvider>
        </UsersProvider>
      </AuthProvider>
    </SafeAreaProvider>
  );
}
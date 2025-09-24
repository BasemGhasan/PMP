import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';
import { ActivityIndicator, View } from 'react-native';

import { AuthProvider, useAuth } from './src/contexts/useAuth';
import { UsersProvider } from './src/contexts/useUsers';
import { commonStyles } from './src/ui/design/styles/commonStyles';
import { colors } from './src/ui/design/theme/colors';
import { CONSTANTS } from './src/utils/constants';
import { navigationRef } from './src/utils/navigationService';

import ForgotPasswordScreen from './src/screens/authentication/forgotPasswordScreen';
import LoginScreen from './src/screens/authentication/loginScreen';
import OnboardingScreen from './src/screens/dashboard/onBoardingScreen';
import EditLogsScreen from './src/screens/sprint log/editLogsScreen';
import CreateUserScreen from './src/screens/user management/createUserScreen';
import EditProfileScreen from './src/screens/user management/editProfileScreen';
import EditUserScreen from './src/screens/user management/editUserScreen';
import BottomNavi from './src/ui/components/navigation/bottomNavi';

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
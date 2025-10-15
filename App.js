import { useEffect } from 'react';
import { ActivityIndicator, View } from 'react-native';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';
import { Provider, useSelector, useDispatch } from 'react-redux';

import store from './src/store/store';
import { initializeAuth, selectUser, selectAuthLoading, loadProfilePicture } from './src/store/slices/authSlice';
import { fetchUsers, clearUsers } from './src/store/slices/usersSlice';
import { fetchLogs, clearLogs } from './src/store/slices/logsSlice';
import { navigationRef } from './src/utils/navigation';
import { commonStyles } from './src/ui/design/styles/commonStyles';
import { colors } from './src/ui/design/theme/colors';
import { CONSTANTS } from './src/utils/constants';

import OnboardingScreen from './src/ui/main';
import LoginScreen from './src/ui/features/authentication/loginScreen';
import ForgotPasswordScreen from './src/ui/features/authentication/forgotPasswordScreen';
import BottomNavi from './src/ui/components/navigation/bottomNavi';
import EditProfileScreen from './src/ui/features/userManagement/editProfileScreen';
import CreateUserScreen from './src/ui/features/userManagement/createUserScreen';
import EditUserScreen from './src/ui/features/userManagement/editUserScreen';
import EditLogsScreen from './src/ui/features/sprintLog/editLogsScreen';

const Stack = createStackNavigator();

function LoadingScreen() {
  return (
    <View style={commonStyles.loadingContainer}>
      <ActivityIndicator size="large" color={colors.primary} />
    </View>
  );
}

function AppNavigator() {
  return (
    <Stack.Navigator initialRouteName="Loading" screenOptions={{ headerShown: false }}>
      <Stack.Screen name="Loading" component={LoadingScreen} />
      <Stack.Screen name={CONSTANTS.SCREEN_ONBOARDING} component={OnboardingScreen} />
      <Stack.Screen name={CONSTANTS.SCREEN_LOGIN} component={LoginScreen} />
      <Stack.Screen name={CONSTANTS.SCREEN_FORGOT_PASSWORD} component={ForgotPasswordScreen} />
      <Stack.Screen name={CONSTANTS.SCREEN_MAIN} component={BottomNavi} />
      <Stack.Screen name={CONSTANTS.SCREEN_EDIT_PROFILE} component={EditProfileScreen} />
      <Stack.Screen name={CONSTANTS.SCREEN_CREATE_USER} component={CreateUserScreen} />
      <Stack.Screen name={CONSTANTS.SCREEN_EDIT_USER} component={EditUserScreen} />
      <Stack.Screen name={CONSTANTS.SCREEN_EDIT_LOG} component={EditLogsScreen} />
    </Stack.Navigator>
  );
}

function RootNavigator() {
  const dispatch = useDispatch();
  const user = useSelector(selectUser);
  const loading = useSelector(selectAuthLoading);

  useEffect(() => {
    dispatch(initializeAuth());
  }, [dispatch]);

  // Fetch users and logs when user is authenticated
  useEffect(() => {
    if (user) {
      // Load profile picture lazily (non-blocking)
      if (user.id && !user.profilePicture) {
        dispatch(loadProfilePicture(user.id));
      }
      
      // Fetch users and logs with caching
      dispatch(fetchUsers());
      dispatch(fetchLogs({ user, forceRefresh: false }));
    } else {
      // Clear data when user logs out
      dispatch(clearUsers());
      dispatch(clearLogs());
    }
  }, [user, dispatch]);

  useEffect(() => {
    if (navigationRef.isReady()) {
      const currentRoute = navigationRef.getCurrentRoute();
      if (loading) {
        if (!currentRoute || !['Onboarding', 'Login', 'ForgotPassword'].includes(currentRoute.name)) {
          navigationRef.navigate('Loading');
        }
      } else if (user) {
        navigationRef.reset({
          index: 0,
          routes: [{ name: CONSTANTS.SCREEN_MAIN }],
        });
      } else {
        if (!currentRoute || !['Onboarding', 'Login', 'ForgotPassword'].includes(currentRoute.name)) {
          navigationRef.reset({
            index: 0,
            routes: [{ name: CONSTANTS.SCREEN_ONBOARDING }],
          });
        }
      }
    }
  }, [loading, user]);

  return (
    <NavigationContainer ref={navigationRef}>
      <AppNavigator />
    </NavigationContainer>
  );
}

export default function App() {
  return (
    <Provider store={store}>
      <SafeAreaProvider>
        <RootNavigator />
      </SafeAreaProvider>
    </Provider>
  );
}
import { useEffect } from 'react';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { NavigationContainer } from '@react-navigation/native';
import { Provider, useSelector, useDispatch } from 'react-redux';

import store from './src/store/store';
import { initializeAuth, selectUser, selectAuthLoading, selectAuthInitializing, loadProfilePicture } from './src/store/slices/authSlice';
import { fetchUsers, clearUsers } from './src/store/slices/usersSlice';
import { fetchLogs, clearLogs } from './src/store/slices/logsSlice';
import { navigationRef } from './src/utils/navigation';
import LoadingScreen from './src/ui/components/primitives/loadingScreen';
import AuthStack from './src/ui/navigation/authStack';
import MainStack from './src/ui/navigation/mainStack';

function RootNavigator() {
  const dispatch = useDispatch();
  const user = useSelector(selectUser);
  const loading = useSelector(selectAuthInitializing);

  // Initialize authentication on app mount
  useEffect(() => {
    dispatch(initializeAuth());
  }, []);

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

  // Show loading screen during auth initialization
  if (loading) {
    return <LoadingScreen />;
  }

  // Render appropriate stack based on authentication state
  return (
    <NavigationContainer ref={navigationRef}>
      {user ? <MainStack /> : <AuthStack />}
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
import { createNavigationContainerRef } from '@react-navigation/native';
import { CONSTANTS } from './constants';

// Navigation reference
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

// Safely go back or navigate to a fallback screen if can't go back
export function safeGoBack(navigation, fallbackScreen = CONSTANTS.SCREEN_MAIN) {
    if (navigation.canGoBack()) {
        navigation.goBack();
    } else {
        navigation.navigate(fallbackScreen);
    }
}

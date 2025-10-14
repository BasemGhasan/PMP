import { createNavigationContainerRef } from '@react-navigation/native';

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

// NAVIGATION TOKENS - For navigation components only (screens + STRINGS)
// Navigation components like BottomNavi import from here

// EXPORT STRINGS for navigation
export { STRINGS } from '../text/strings';

// EXPORT SCREENS for navigation (no circular dependency since screens don't import from here)
export { default as UsersScreen } from '../screens/Dashboard/UsersScreen';
export { default as ChartsScreen } from '../screens/Dashboard/ChartsScreen';
export { default as LogsScreen } from '../screens/Dashboard/LogsScreen';
export { default as LoginScreen } from '../screens/Authentication/LoginScreen';
export { default as OnboardingScreen } from '../screens/Dashboard/OnboardingScreen';
export { default as ForgotPasswordScreen } from '../screens/Authentication/ForgotPasswordScreen';
export { default as EditProfileScreen } from '../screens/User Management/EditProfileScreen';

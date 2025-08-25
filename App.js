import { StatusBar } from "expo-status-bar";
import { StyleSheet, View, Alert } from "react-native";
import { useState } from "react";
// Import screens from navigation-tokens (maintaining importing-tokens architecture)
import { 
    LoginScreen,
    OnboardingScreen,
    ForgotPasswordScreen,
    EditProfileScreen
} from "./src/importing-tokens/navigation-tokens";
import BottomNavi from "./src/components/BottomNavi";

export default function App() {
  return(<EditProfileScreen/>)

  return(<ForgotPasswordScreen/>)

  return(<OnboardingScreen/>)

  return(<LoginScreen/>)

  return(<BottomNavi/>);

}

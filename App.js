import { StatusBar } from "expo-status-bar";
import { StyleSheet, View, Alert } from "react-native";
import { useState } from "react";
// Import custom components and screens from importing-tokens
import { 
    Header,
    CustomButton,
    CustomInput,
    CustomDropdown,
    BottomNavi,
    LoginScreen,
    OnboardingScreen,
    ForgotPasswordScreen,
    EditProfileScreen
} from "./src/importing-tokens";

export default function App() {
  return(<EditProfileScreen/>)

  return(<ForgotPasswordScreen/>)

  return(<OnboardingScreen/>)

  return(<LoginScreen/>)

  return(<BottomNavi/>);

}

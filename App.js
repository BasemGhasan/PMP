import { StatusBar } from "expo-status-bar";
import { StyleSheet, View, Alert } from "react-native";
import { useState } from "react";
// Import custom components
import Header from "./src/components/Header";
import CustomButton from "./src/components/CustomButton";
import CustomInput from "./src/components/CustomInput";
import CustomDropdown from "./src/components/CustomDropdown";
import BottomNavi from "./src/components/BottomNavi";
import LoginScreen from "./src/screens/Authentication/LoginScreen";
import OnboardingScreen from "./src/screens/Dashboard/OnboardingScreen";
import ForgotPasswordScreen from "./src/screens/Authentication/ForgotPasswordScreen";
import EditProfileScreen from "./src/screens/User Management/EditProfileScreen";

export default function App() {
  return(<EditProfileScreen/>)

  return(<ForgotPasswordScreen/>)

  return(<OnboardingScreen/>)

  return(<LoginScreen/>)

  return(<BottomNavi/>);

}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff",
  },
  content: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    padding: 20,
  },
});

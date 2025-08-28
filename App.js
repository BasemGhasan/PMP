import { StatusBar } from "expo-status-bar";
import { StyleSheet, View, Alert } from "react-native";
import { useState } from "react";

import LoginScreen from './src/screens/Authentication/LoginScreen';
import OnboardingScreen from './src/screens/Dashboard/OnboardingScreen';
import ForgotPasswordScreen from './src/screens/Authentication/ForgotPasswordScreen';
import EditProfileScreen from './src/screens/User Management/EditProfileScreen';
import BottomNavi from "./src/components/BottomNavi";
import CreateUserScreen from "./src/screens/User Management/CreateUserScreen";
import EditUserScreen from "./src/screens/User Management/EditUserScreen";
import EditLogsScreen from "./src/screens/Sprint Log/EditLogsScreen";

export default function App() {

  //  return(<EditUserScreen/>)
  //  return(<CreateUserScreen/>)
  //  return(<EditProfileScreen/>)
  //  return(<ForgotPasswordScreen/>)
  //  return(<OnboardingScreen/>)
    return(<LoginScreen/>)
  //  return (<EditLogsScreen/>)
  return(<BottomNavi/>);
}

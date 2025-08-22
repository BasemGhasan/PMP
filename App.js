import { StatusBar } from "expo-status-bar";
import { StyleSheet, View, Alert } from "react-native";
import { useState } from "react";
// Import custom components
import Header from "./components/Header";
import CustomButton from "./components/CustomButton";
import CustomInput from "./components/CustomInput";
import CustomDropdown from "./components/CustomDropdown";
import BottomNavi from "./components/BottomNavi";
import LoginScreen from "./screens/Authentication/LoginScreen";
import OnboardingScreen from "./screens/Dashboard/OnboardingScreen";
import ForgotPasswordScreen from "./screens/Authentication/ForgotPasswordScreen";
import EditProfileScreen from "./screens/User Management/EditProfileScreen";

export default function App() {
  return(<EditProfileScreen/>)

  return(<ForgotPasswordScreen/>)

  return(<OnboardingScreen/>)

  return(<LoginScreen/>)

  return(<BottomNavi/>);

  {/* Testing the Custom Components */}

  // State for dropdown
  const [selectedUser, setSelectedUser] = useState("");

  // Options for dropdown
  const userOptions = [
    { label: "Admin", value: "admin" },
    { label: "Manager", value: "manager" },
    { label: "User", value: "user" },
    {label: "Admin", value: "admin" },
    { label: "Manager", value: "manager" },
    { label: "User", value: "user" },
    { label: "Admin", value: "admin" },
    { label: "Manager", value: "manager" },
    { label: "User", value: "user" },
  ];

  // Functions to handle button presses
  const handleLoginPress = () => {
    Alert.alert("Login", "Login button pressed!");
  };

  const handleSignupPress = () => {
    Alert.alert("Sign Up", "Sign up button pressed!");
  };

  const handleSettingsPress = () => {
    Alert.alert("Settings", "Settings button pressed!");
  };

  return (
    <View style={styles.container}>
      <Header title="Welcome to PMP" subtitle="Project Management Platform" />

      <View style={styles.content}>
        <CustomButton title="Login" onPress={handleLoginPress} />

        <CustomButton
          title="Sign Up"
          onPress={handleSignupPress}
          backgroundColor="#007bff"
        />

        <CustomButton
          title="Settings"
          onPress={handleSettingsPress}
          backgroundColor="#6c757d"
        />

        <CustomInput
          label="password"
          placeholder="Enter your password"
          secureTextEntry
        ></CustomInput>

        <CustomDropdown
          label="User Type"
          value={selectedUser}
          onSelect={setSelectedUser}
          options={userOptions}
          placeholder="Choose User"
        />
      </View>
    </View>
  );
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

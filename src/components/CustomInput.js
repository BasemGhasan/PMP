import React, { useState } from "react";
import { TextInput, Text, View, StyleSheet, TouchableOpacity } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { colors } from "../theme";

const CustomInput = ({
  label,
  value,
  style,
  labelStyle,
  onChangeText,
  placeholder,
  secureTextEntry,
  showPasswordToggle = false,
  eyeIconSize = 24,
  eyeIconColor = colors.primary,
}) => {
  const [isPasswordVisible, setIsPasswordVisible] = useState(false);

  const togglePasswordVisibility = () => {
    setIsPasswordVisible(!isPasswordVisible);
  };

  return (
    <View style={styles.container}>
      <Text style={[styles.defLabelStyle, labelStyle]}>{label}</Text>
      <View style={[styles.inputContainer, style]}>
        <TextInput
          style={[styles.inputStyle, showPasswordToggle && styles.inputWithIcon]}
          autoCorrect={false}
          value={value}
          onChangeText={onChangeText}
          placeholder={placeholder}
          secureTextEntry={showPasswordToggle ? !isPasswordVisible : secureTextEntry}
        />
        {showPasswordToggle && (
          <TouchableOpacity 
            style={styles.eyeButton}
            onPress={togglePasswordVisibility}
          >
            <Ionicons 
              name={isPasswordVisible ? "eye-off" : "eye"} 
              size={eyeIconSize} 
              color={eyeIconColor} 
            />
          </TouchableOpacity>
        )}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: "column",
    marginVertical: 8,
    paddingHorizontal: 10,
  },
  defLabelStyle: {
    fontSize: 18,
    marginBottom: 5,
    fontWeight: "500",
  },
  inputContainer: {
    position: 'relative',
    flexDirection: 'row',
    alignItems: 'center',
  },
  inputStyle: {
    color: colors.darkText,
    paddingHorizontal: 10,
    paddingVertical: 12,
    fontSize: 18,
    lineHeight: 23,
    borderWidth: 1,
    borderColor: colors.gray[300],
    borderRadius: 6,
    backgroundColor: colors.white,
    flex: 1,
    shadowColor: colors.black,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
  },
  inputWithIcon: {
    paddingRight: 50,
  },
  eyeButton: {
    position: 'absolute',
    right: 12,
    padding: 8,
  },
});

export default CustomInput;

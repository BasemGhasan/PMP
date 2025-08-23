import React, { useState } from "react";
import { TextInput, Text, View, StyleSheet, TouchableOpacity } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { colors, spacing, typography, borders, shadows, layout } from "../theme";

const CustomInput = ({
  label,
  value,
  style,
  labelStyle,
  onChangeText,
  placeholder,
  secureTextEntry,
  showPasswordToggle = false,
  eyeIconSize = layout.icon.md,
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
    marginVertical: spacing.sm,
    paddingHorizontal: spacing.md,
  },
  defLabelStyle: {
    fontSize: typography.fontSize.lg,
    marginBottom: spacing.xs,
    fontWeight: "500",
  },
  inputContainer: {
    position: 'relative',
    flexDirection: 'row',
    alignItems: 'center',
  },
  inputStyle: {
    color: colors.darkText,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.lg,
    fontSize: typography.fontSize.lg,
    lineHeight: typography.lineHeight.base,
    borderWidth: borders.width.base,
    borderColor: colors.gray[300],
    borderRadius: borders.radius.sm,
    backgroundColor: colors.white,
    flex: 1,
    shadowColor: colors.black,
    shadowOffset: shadows.offset.md,
    shadowOpacity: shadows.opacity.light,
    shadowRadius: shadows.radius.sm,
  },
  inputWithIcon: {
    paddingRight: spacing.xxxxl,
  },
  eyeButton: {
    position: 'absolute',
    right: spacing.lg,
    padding: spacing.sm,
  },
});

export default CustomInput;

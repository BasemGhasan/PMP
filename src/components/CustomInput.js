import React, { useState } from "react";
import { TextInput, Text, View, TouchableOpacity } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { 
    colors, 
    layout, 
    commonStyles, 
    componentStyles 
} from '../importing-tokens/component-tokens';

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
    <View style={commonStyles.inputContainer}>
      <Text style={[commonStyles.labelStyle, labelStyle]}>{label}</Text>
      <View style={[commonStyles.flexRowCenter, style]}>
        <TextInput
          style={[commonStyles.inputField, showPasswordToggle && componentStyles.inputWithIcon]}
          autoCorrect={false}
          value={value}
          onChangeText={onChangeText}
          placeholder={placeholder}
          secureTextEntry={showPasswordToggle ? !isPasswordVisible : secureTextEntry}
        />
        {showPasswordToggle && (
          <TouchableOpacity 
            style={componentStyles.passwordToggle}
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

export default CustomInput;

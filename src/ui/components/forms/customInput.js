import React, { useState } from "react";
import { TextInput, Text, View, TouchableOpacity } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { 
    colors, 
    layout, 
    commonStyles, 
    componentStyles,
    CONSTANTS
} from '../../../design/tokens';

import { Text as RNText } from 'react-native';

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
  touched,
  error,
  isRequired,
  isOptional,
  disabled = false,
  ...props
}) => {
  const [isPasswordVisible, setIsPasswordVisible] = useState(false);

  const togglePasswordVisibility = () => {
    setIsPasswordVisible(!isPasswordVisible);
  };

  return (
    <View style={commonStyles.inputContainer}>
      {label ? (
        <Text style={[commonStyles.labelStyle, labelStyle]}>
          {label}
          {isRequired && <RNText style={componentStyles.errorColor}> *</RNText>}
          {isOptional && <RNText style={componentStyles.optionalText}> (optional)</RNText>}
        </Text>
      ) : null}
      <View style={[commonStyles.flexRowCenter, style]}>
        <TextInput
          style={[
            commonStyles.inputField,
            showPasswordToggle && componentStyles.inputWithIcon,
            disabled && componentStyles.disabledInput,
          ]}
          autoCorrect={false}
          value={value}
          onChangeText={onChangeText}
          placeholder={placeholder}
          secureTextEntry={showPasswordToggle ? !isPasswordVisible : secureTextEntry}
          editable={!disabled}
          {...props}
        />
        {showPasswordToggle && (
          <TouchableOpacity
            style={componentStyles.passwordToggle}
            onPress={togglePasswordVisibility}
          >
            <Ionicons
              name={isPasswordVisible ? CONSTANTS.ICON_EYE_OFF : CONSTANTS.ICON_EYE}
              size={eyeIconSize}
              color={eyeIconColor}
            />
          </TouchableOpacity>
        )}
      </View>
      {touched && error && <Text style={commonStyles.errorText}>{error}</Text>}
    </View>
  );
};

export default CustomInput;

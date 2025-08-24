import React from "react";
import { TouchableOpacity, Text, View } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { layout } from '../theme/index.js';
import { commonStyles, componentStyles } from '../styles/index.js';

const CustomLink = ({
  text,
  onPress,
  style,
  textStyle,
  icon,
  iconSize = layout.icon.xs,
}) => {
  return (
    <TouchableOpacity
      style={[commonStyles.flexRowCenter, style]}
      onPress={onPress}
      activeOpacity={0.7}
    >
      {icon && (
        <Ionicons
          name={icon}
          size={iconSize}
          color={textStyle?.color || componentStyles.linkText.color}
        />
      )}
      <Text style={[componentStyles.linkText, textStyle]}>{text}</Text>
    </TouchableOpacity>
  );
};

export default CustomLink;

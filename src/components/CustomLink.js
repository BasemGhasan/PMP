import React from "react";
import { TouchableOpacity, Text, View } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { 
    layout, 
    commonStyles, 
    componentStyles 
} from '../importing-tokens/component-tokens';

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

import React from "react";
import { TouchableOpacity, Text, View } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { 
    layout, 
    commonStyles, 
    componentStyles,
    opacity
} from '../../../design/tokens';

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
      activeOpacity={opacity.active}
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

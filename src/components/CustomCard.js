import React from "react";
import { TouchableOpacity, Text, View } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { layout } from "../theme/index.js";
import { commonStyles, componentStyles } from '../styles/index.js';

// This is a reusable card component
const CustomCard = ({
  title,
  subtitle,
  onPress,
  style,
  titleStyle,
  subtitleStyle,
  icon,
  iconSize = layout.icon.sm,
  iconColor,
}) => {
  return (
    <TouchableOpacity
      style={[commonStyles.card, style]}
      onPress={onPress}
      activeOpacity={0.7}
    >
      <View style={commonStyles.flexRowCenter}>
        <View style={componentStyles.textContainer}>
          <Text style={[componentStyles.cardTitle, titleStyle]}>{title}</Text>
          {subtitle && (
            <Text style={[componentStyles.cardDescription, subtitleStyle]}>{subtitle}</Text>
          )}
        </View>
        {icon && (
          <Ionicons
            name={icon}
            size={iconSize}
            color={iconColor || titleStyle?.color || styles.title.color}
            style={styles.icon}
          />
        )}
      </View>
    </TouchableOpacity>
  );
};

export default CustomCard;

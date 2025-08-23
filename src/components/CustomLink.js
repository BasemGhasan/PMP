import React from "react";
import { TouchableOpacity, Text, StyleSheet, View } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { colors, spacing, typography, layout } from '../theme';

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
      style={[styles.container, style]}
      onPress={onPress}
      activeOpacity={0.7}
    >
      {icon && (
        <Ionicons
          name={icon}
          size={iconSize}
          color={textStyle?.color || styles.linkText.color}
          style={styles.icon}
        />
      )}
      <Text style={[styles.linkText, textStyle]}>{text}</Text>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    alignItems: "center",
    alignSelf: "flex-start",
    paddingVertical: spacing.xs,
  },
  linkText: {
    color: colors.info,
    fontSize: typography.fontSize.base,
    textDecorationLine: "underline",
  },
  icon: {
    marginLeft: spacing.xs,
  },
});

export default CustomLink;

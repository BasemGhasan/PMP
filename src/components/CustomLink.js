import React from "react";
import { TouchableOpacity, Text, StyleSheet, View } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { colors } from '../theme';

const CustomLink = ({
  text,
  onPress,
  style,
  textStyle,
  icon,
  iconSize = 16,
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
    paddingVertical: 5,
  },
  linkText: {
    color: colors.info,
    fontSize: 16,
    textDecorationLine: "underline",
  },
  icon: {
    marginLeft: 5,
  },
});

export default CustomLink;

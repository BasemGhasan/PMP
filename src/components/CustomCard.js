import React from "react";
import { TouchableOpacity, Text, StyleSheet, View } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { colors, spacing, typography, borders, shadows, layout } from "../theme";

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
      style={[styles.card, style]}
      onPress={onPress}
      activeOpacity={0.7}
    >
      <View style={styles.content}>
        <View style={styles.textContainer}>
          <Text style={[styles.title, titleStyle]}>{title}</Text>
          {subtitle && (
            <Text style={[styles.subtitle, subtitleStyle]}>{subtitle}</Text>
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

const styles = StyleSheet.create({
  card: {
    backgroundColor: colors.white,
    padding: spacing.lg_pct,
    borderRadius: borders.radius.md,
    borderWidth: borders.width.base,
    borderColor: colors.gray[300],
    shadowColor: colors.black,
    shadowOffset: shadows.offset.sm,
    shadowOpacity: shadows.opacity.light,
    shadowRadius: shadows.radius.sm,
  },
  content: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  textContainer: {
    flex: 1,
    marginRight: spacing.md,
  },
  title: {
    fontSize: typography.fontSize.base,
    fontWeight: "bold",
    color: colors.darkText,
  },
  subtitle: {
    fontSize: typography.fontSize.sm,
    color: colors.gray[500],
    marginTop: spacing.xxs,
  },
  icon: {
    marginLeft: spacing.md,
  },
});

export default CustomCard;

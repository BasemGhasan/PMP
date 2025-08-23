import React from 'react';
import { TouchableOpacity, Text, StyleSheet } from 'react-native';
import { colors, spacing, layout, typography, borders, shadows } from '../theme';

// This is a reusable button component
const CustomButton = ({ title, onPress, backgroundColor = colors.secondary, textColor = colors.lightText, style }) => {
  return (
    <TouchableOpacity 
      style={[styles.button, { backgroundColor: backgroundColor }, style]} 
      onPress={onPress}
    >
      <Text style={[styles.buttonText, { color: textColor }]}>
        {title}
      </Text>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  button: {
    padding: spacing.xl,
    borderRadius: borders.radius.md,
    alignItems: 'center',
    marginVertical: spacing.xs,
    minWidth: layout.minWidth.button,
    shadowColor: colors.black,
    shadowOffset: shadows.offset.md,
    shadowOpacity: shadows.opacity.light,
    shadowRadius: shadows.radius.sm,
  },
  buttonText: {
    fontSize: typography.fontSize.base,
    fontWeight: 'bold',
  },
});

export default CustomButton;

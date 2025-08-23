import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { colors, spacing, typography, borders } from '../theme';

// This is a reusable header component
const Header = ({ title, subtitle, style, titleStyle, subtitleStyle }) => {
  return (
    <View style={[styles.container, style]}>
      <Text style={[styles.title, titleStyle]}>{title}</Text>
      {subtitle && <Text style={[styles.subtitle, subtitleStyle]}>{subtitle}</Text>}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: colors.gray[50],
    padding: spacing.xxl,
    alignItems: 'center',
    borderBottomWidth: borders.width.base,
    borderBottomColor: colors.gray[100],
  },
  title: {
    fontSize: typography.fontSize.xl,
    fontWeight: 'bold',
    color: colors.gray[700],
  },
  subtitle: {
    fontSize: typography.fontSize.base,
    color: colors.gray[500],
    marginTop: spacing.xs,
  },
});

export default Header;

import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { colors } from '../theme';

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
    padding: 20,
    alignItems: 'center',
    borderBottomWidth: 1,
    borderBottomColor: colors.gray[100],
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: colors.gray[700],
  },
  subtitle: {
    fontSize: 16,
    color: colors.gray[500],
    marginTop: 5,
  },
});

export default Header;

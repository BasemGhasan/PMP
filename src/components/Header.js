import React from 'react';
import { View, Text } from 'react-native';
import { componentStyles } from '../importing-tokens/component-tokens';

// This is a reusable header component
const Header = ({ title, subtitle, style, titleStyle, subtitleStyle }) => {
  return (
    <View style={[componentStyles.headerContainer, style]}>
      <Text style={[componentStyles.headerTitle, titleStyle]}>{title}</Text>
      {subtitle && <Text style={[componentStyles.subtitle, subtitleStyle]}>{subtitle}</Text>}
    </View>
  );
};

export default Header;

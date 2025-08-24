import React from 'react';
import { TouchableOpacity, Text } from 'react-native';
import { colors } from '../theme/index.js';
import { commonStyles, componentStyles } from '../styles/index.js';

// This is a reusable button component
const CustomButton = ({ title, onPress, backgroundColor = colors.secondary, textColor = colors.lightText, style }) => {
  return (
    <TouchableOpacity 
      style={[commonStyles.primaryButton, { backgroundColor: backgroundColor }, style]} 
      onPress={onPress}
    >
      <Text style={[componentStyles.buttonText, { color: textColor }]}>
        {title}
      </Text>
    </TouchableOpacity>
  );
};

export default CustomButton;

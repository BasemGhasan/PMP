import React from 'react';
import { TouchableOpacity, Text } from 'react-native';
import { 
    colors, 
    commonStyles, 
    componentStyles 
} from '../importing-tokens/component-tokens';

// This is a reusable button component
const CustomButton = ({ title, onPress, backgroundColor = colors.secondary, textColor = colors.lightText, style }) => {
  return (
    <TouchableOpacity 
      style={[commonStyles.formButton, { backgroundColor: backgroundColor }, style]} 
      onPress={onPress}
    >
      <Text style={[componentStyles.buttonText, { color: textColor }]}>
        {title}
      </Text>
    </TouchableOpacity>
  );
};

export default CustomButton;

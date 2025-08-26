import React from 'react';
import { TouchableOpacity, Text } from 'react-native';
import { 
    colors, 
    commonStyles, 
    componentStyles 
} from '../importing-tokens';

// This is a reusable button component
const CustomButton = ({ title, onPress, backgroundColor = colors.secondary, textColor, textStyle, style }) => {
  const containerStyle = [commonStyles.formButton, { backgroundColor: backgroundColor }].concat(style);
  const combinedTextStyle = [componentStyles.buttonText, textColor ? { color: textColor } : {}].concat(textStyle);

  return (
    <TouchableOpacity 
      style={containerStyle} 
      onPress={onPress}
    >
      <Text style={combinedTextStyle}>
        {title}
      </Text>
    </TouchableOpacity>
  );
};

export default CustomButton;

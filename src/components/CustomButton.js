import React from 'react';
import { TouchableOpacity, Text, View } from 'react-native';
import { 
  colors, 
  commonStyles, 
  componentStyles 
} from '../importing-tokens';

// Reusable button with optional icon
const CustomButton = ({ 
  title, 
  onPress, 
  backgroundColor = colors.secondary, 
  textColor, 
  textStyle, 
  style,
  icon 
}) => {
  const containerStyle = [
    commonStyles.formButton, 
    { backgroundColor: backgroundColor }
  ].concat(style);

  const combinedTextStyle = [
    componentStyles.buttonText, 
    textColor ? { color: textColor } : {}
  ].concat(textStyle);

  return (
    <TouchableOpacity 
      style={containerStyle} 
      onPress={onPress}
    >
      <View style={componentStyles.buttonContentContainer}>
        {icon ? <View style={componentStyles.iconMargin}>{icon}</View> : null}
        <Text style={combinedTextStyle}>
          {title}
        </Text>
      </View>
    </TouchableOpacity>
  );
};

export default CustomButton;

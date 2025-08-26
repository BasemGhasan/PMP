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
  icon // 👈 new optional prop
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
      <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'center' }}>
        {icon ? <View style={{ marginRight: 6 }}>{icon}</View> : null}
        <Text style={combinedTextStyle}>
          {title}
        </Text>
      </View>
    </TouchableOpacity>
  );
};

export default CustomButton;

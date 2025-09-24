import React from 'react';
import { TouchableOpacity, Text, View, ActivityIndicator } from 'react-native';
import { 
  colors, 
  commonStyles, 
  componentStyles 
} from '../../../design/tokens';

// Reusable button with optional icon
const CustomButton = ({ 
  title, 
  onPress, 
  backgroundColor = colors.secondary, 
  textColor, 
  textStyle, 
  style,
  icon,
  loading = false,
}) => {
  const containerStyle = [
    commonStyles.formButton, 
    { backgroundColor: backgroundColor },
    loading && componentStyles.buttonLoading,
  ].concat(style);

  const combinedTextStyle = [
    componentStyles.buttonText, 
    textColor ? { color: textColor } : {}
  ].concat(textStyle);

  return (
    <TouchableOpacity 
      style={containerStyle} 
      onPress={onPress}
      disabled={loading}
    >
      <View style={componentStyles.buttonContentContainer}>
        {loading ? (
          <ActivityIndicator color={textColor || colors.white} />
        ) : (
          <>
            {icon ? <View style={componentStyles.iconMargin}>{icon}</View> : null}
            <Text style={combinedTextStyle}>
              {title}
            </Text>
          </>
        )}
      </View>
    </TouchableOpacity>
  );
};

export default CustomButton;

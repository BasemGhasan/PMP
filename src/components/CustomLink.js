import React from 'react';
import { TouchableOpacity, Text, StyleSheet, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

const CustomLink = ({ 
  text, 
  onPress, 
  style, 
  textStyle,
  icon,
  iconSize = 16
}) => {
  return (
    <TouchableOpacity 
      style={[styles.container, style]} 
      onPress={onPress}
      activeOpacity={0.7}
    >
      <Text style={[styles.linkText, textStyle]}>
        {text}
      </Text>
      {icon && (
        <Ionicons 
          name={icon}
          size={iconSize} 
          color={textStyle?.color || styles.linkText.color}
          style={styles.icon}
        />
      )}
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    alignSelf: 'flex-start',
    paddingVertical: 5,
  },
  linkText: {
    color: '#007AFF',
    fontSize: 16,
    textDecorationLine: 'underline',
  },
  icon: {
    marginLeft: 5,
  },
});

export default CustomLink;

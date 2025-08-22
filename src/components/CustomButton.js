import React from 'react';
import { TouchableOpacity, Text, StyleSheet } from 'react-native';

// This is a reusable button component
const CustomButton = ({ title, onPress, backgroundColor = '#2C5E99', textColor = 'white', style }) => {
  return (
    <TouchableOpacity 
      style={[styles.button, { backgroundColor: backgroundColor }, style]} 
      onPress={onPress}
    >
      <Text style={[styles.buttonText, { color: textColor }]}>
        {title}
      </Text>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  button: {
    padding: 15,
    borderRadius: 8,
    alignItems: 'center',
    marginVertical: 5,
    minWidth: 120,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
  },
  buttonText: {
    fontSize: 16,
    fontWeight: 'bold',
  },
});

export default CustomButton;

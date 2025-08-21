import React from "react";
import { TextInput, Text, View, StyleSheet } from "react-native";

const CustomInput = ({
  label,
  value,
  onChangeText,
  placeholder,
  secureTextEntry,
}) => {
  return (
    <View style={styles.container}>
      <Text style={styles.labelStyle}>{label}</Text>
      <TextInput
        style={styles.inputStyle}
        autoCorrect={false}
        value={value}
        onChangeText={onChangeText}
        placeholder={placeholder}
        secureTextEntry={secureTextEntry}
      ></TextInput>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: "column",
    marginVertical: 8,
    paddingHorizontal: 10,
  },
  labelStyle: {
    fontSize: 18,
    marginBottom: 5,
    fontWeight: "500",
  },
  inputStyle: {
    color: "#000",
    paddingHorizontal: 10,
    paddingVertical: 12,
    fontSize: 18,
    lineHeight: 23,
    borderWidth: 1,
    borderColor: "#D4D4D4",
    borderRadius: 6,
    backgroundColor: "#fff",
    width: "100%",
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
  },
});

export default CustomInput;

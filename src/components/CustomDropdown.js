import React, { useState } from "react";
import Ionicons from 'react-native-vector-icons/Ionicons';
import {
    Text,
    View,
    StyleSheet,
    TouchableOpacity,
    Modal,
    FlatList,
} from "react-native";
import { colors } from '../theme';

const CustomDropdown = ({
    label,
    value,
    onSelect,
    options = [],
    placeholder,
}) => {
    const [isVisible, setIsVisible] = useState(false);

    const handleSelect = (selectedValue) => {
        onSelect && onSelect(selectedValue);
        setIsVisible(false);
    };

    const selectedOption = options.find((option) => option.value === value);
    const displayText = selectedOption ? selectedOption.label : placeholder;

    return (
        <View style={styles.container}>
        <Text style={styles.labelStyle}>{label}</Text>

        <TouchableOpacity
            style={styles.dropdownStyle}
            onPress={() => setIsVisible(true)}
        >
            <Text
            style={[
                styles.dropdownText,
                !selectedOption && styles.placeholderText,
            ]}
            >
            {displayText}
            </Text>
            <Ionicons name="chevron-down-outline"/>
        </TouchableOpacity>

        <Modal visible={isVisible} transparent animationType="fade">
            <TouchableOpacity
            style={styles.overlay}
            onPress={() => setIsVisible(false)}
            >
            <View style={styles.modal}>
                <FlatList
                data={options}
                keyExtractor={(item, index) => index.toString()}
                renderItem={({ item }) => (
                    <TouchableOpacity
                    style={styles.option}
                    onPress={() => handleSelect(item.value)}
                    >
                    <Text style={styles.optionText}>{item.label}</Text>
                    </TouchableOpacity>
                )}
                />
            </View>
            </TouchableOpacity>
        </Modal>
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
    dropdownStyle: {
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "space-between",
        paddingHorizontal: 10,
        paddingVertical: 12,
        borderWidth: 1,
        borderColor: colors.gray[300],
        borderRadius: 6,
        backgroundColor: colors.white,
    },
    dropdownText: {
        fontSize: 18,
        color: colors.darkText,
    },
    placeholderText: {
        color: colors.gray[400],
    },
    overlay: {
        flex: 1,
        backgroundColor: "rgba(0, 0, 0, 0.5)",
        justifyContent: "center",
        alignItems: "center",
    },
    modal: {
        backgroundColor: colors.white,
        borderRadius: 8,
        margin: 20,
        maxHeight: 300,
        minWidth: 250,
    },
    option: {
        padding: 15,
        borderBottomWidth: 1,
        borderBottomColor: colors.gray[100],
    },
    optionText: {
        fontSize: 16,
        color: colors.darkText,
    },
    });

    export default CustomDropdown;

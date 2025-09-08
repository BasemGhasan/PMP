import React, { useState, useRef } from "react";
import Ionicons from 'react-native-vector-icons/Ionicons';
import {
    Text,
    View,
    TouchableOpacity,
    Modal,
    FlatList,
    Pressable,
    Platform,
} from "react-native";
import { 
    commonStyles, 
    componentStyles,
    STRINGS
} from '../importing-tokens';

import { Text as RNText } from 'react-native';

const CustomDropdown = ({
    label,
    value,
    onSelect,
    options = [],
    placeholder,
    style,
    touched,
    error,
    isRequired,
    disabled = false,
}) => {
    const [isVisible, setIsVisible] = useState(false);
    const dropdownRef = useRef(null);
    const [dropdownPosition, setDropdownPosition] = useState({ top: 0, left: 0, width: 0 });

    const handleSelect = (selectedValue) => {
        onSelect && onSelect(selectedValue);
        setIsVisible(false);
    };

    const toggleDropdown = () => {
        if (dropdownRef.current) {
            dropdownRef.current.measure((fx, fy, width, height, px, py) => {
                setDropdownPosition({ top: py + height, left: px, width: width });
            });
        }
        setIsVisible(!isVisible);
    };

    const selectedOption = options.find((option) => option.value === value);
    const displayText = selectedOption ? selectedOption.label : placeholder;

    return (
        <View style={[componentStyles.dropdownContainer, style]}>
            <Text style={commonStyles.labelStyle}>
                {label}
                {isRequired && <RNText style={componentStyles.errorColor}> *</RNText>}
            </Text>

            <TouchableOpacity
                ref={dropdownRef}
                style={[
                    componentStyles.dropdown,
                    disabled && componentStyles.disabledInput,
                ]}
                onPress={toggleDropdown}
                disabled={disabled}
            >
                <View style={componentStyles.dropdownTextContainer}>
                    <Text
                        style={[
                            componentStyles.dropdownText,
                            !selectedOption && componentStyles.placeholderText,
                        ]}
                    >
                        {displayText}
                    </Text>
                </View>
                <Ionicons name={isVisible ? STRINGS.ICON_CHEVRON_UP_OUTLINE : STRINGS.ICON_CHEVRON_DOWN_OUTLINE}/>
            </TouchableOpacity>

            {touched && error && <Text style={commonStyles.errorText}>{error}</Text>}

            <Modal visible={isVisible} transparent animationType="none">
                <Pressable
                    style={componentStyles.dropdownModalOverlay}
                    onPress={() => setIsVisible(false)}
                >
                    <View style={[componentStyles.dropdownList, { top: dropdownPosition.top, left: dropdownPosition.left, width: dropdownPosition.width }]}>
                        <FlatList
                            data={options}
                            keyExtractor={(item, index) => index.toString()}
                            renderItem={({ item }) => (
                                <TouchableOpacity
                                    style={componentStyles.dropdownOption}
                                    onPress={() => handleSelect(item.value)}
                                >
                                    <Text style={componentStyles.dropdownText}>{item.label}</Text>
                                </TouchableOpacity>
                            )}
                        />
                    </View>
                </Pressable>
            </Modal>
        </View>
    );
};

export default CustomDropdown;

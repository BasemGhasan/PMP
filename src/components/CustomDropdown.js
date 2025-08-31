import React, { useState } from "react";
import Ionicons from 'react-native-vector-icons/Ionicons';
import {
    Text,
    View,
    TouchableOpacity,
    Modal,
    FlatList,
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
}) => {
    const [isVisible, setIsVisible] = useState(false);

    const handleSelect = (selectedValue) => {
        onSelect && onSelect(selectedValue);
        setIsVisible(false);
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
                style={componentStyles.dropdown}
                onPress={() => setIsVisible(true)}
            >
                <Text
                    style={[
                        componentStyles.dropdownText,
                        !selectedOption && componentStyles.placeholderText,
                    ]}
                >
                    {displayText}
                </Text>
                <Ionicons name={STRINGS.ICON_CHEVRON_DOWN_OUTLINE}/>
            </TouchableOpacity>

            {touched && error && <Text style={commonStyles.errorText}>{error}</Text>}

            <Modal visible={isVisible} transparent animationType="fade">
                <TouchableOpacity
                    style={commonStyles.modalOverlay}
                    onPress={() => setIsVisible(false)}
                >
                    <View style={commonStyles.modalContent}>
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
                </TouchableOpacity>
            </Modal>
        </View>
    );
};

export default CustomDropdown;

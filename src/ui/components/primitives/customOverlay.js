import React from 'react';
import { View, Modal, TouchableOpacity, Text } from 'react-native';
import Ionicons from 'react-native-vector-icons/Ionicons';
import Header from '../navigation/header';
import CustomButton from '../forms/customButton';
import { 
    colors,
    componentStyles,
    commonStyles,
    CONSTANTS,
    opacity,
    layout
} from '../../design';

export default function CustomOverlay({ 
    visible = false,
    onClose,
    headerTitle,
    headerStyle,
    headerTitleStyle,
    button1Title,
    button1Style,
    button1TextStyle,
    button1OnPress,
    button1Loading,
    button2Title,
    button2Style,
    button2TextStyle,
    button2OnPress,
    buttonsContainerStyle,
    overlayStyle,
    contentStyle,
    showCloseIcon = true,
    closeIconStyle,
    children
}) {
    // Dynamically adjust button container style for single-button centering
    const isSingleButton = (button1Title && !button2Title) || (!button1Title && button2Title);
    const dynamicButtonsContainerStyle = isSingleButton ? componentStyles.centered : {};

    return (
        <Modal
            transparent={true}
            visible={visible}
            animationType="fade"
            onRequestClose={onClose}
        >
            <View style={[commonStyles.modalOverlay, overlayStyle]}>
                <View style={[componentStyles.overlayContent, contentStyle]}>
                    {/* Close Icon */}
                    {showCloseIcon && (
                        <TouchableOpacity 
                            style={[componentStyles.overlayCloseIcon, closeIconStyle]}
                            onPress={onClose}
                            activeOpacity={opacity.active}
                        >
                            <Ionicons 
                                name={CONSTANTS.ICON_CLOSE}
                                size={layout.icon.md} 
                                color={colors.textPrimary} 
                            />
                        </TouchableOpacity>
                    )}

                    {/* Optional Header */}
                    {headerTitle && (
                        <View style={componentStyles.overlayHeaderContainer}>
                            <Header 
                                title={headerTitle}
                                style={[componentStyles.overlayHeader, headerStyle]}
                                titleStyle={[componentStyles.overlayHeaderTitle, headerTitleStyle]}
                            />
                        </View>
                    )}

                    {/* Custom Content */}
                    {children && (
                        <View style={componentStyles.overlayChildrenContainer}>
                            {children}
                        </View>
                    )}

                    {/* Optional Buttons */}
                    {(button1Title || button2Title) && (
                        <View style={[componentStyles.overlayButtonsContainer, buttonsContainerStyle, dynamicButtonsContainerStyle]}>
                            {button1Title && (
                                <CustomButton
                                    title={button1Title}
                                    onPress={button1OnPress}
                                    style={[componentStyles.overlayButton, button1Style]}
                                    textStyle={button1TextStyle}
                                    loading={button1Loading}
                                />
                            )}
                            {button2Title && (
                                <CustomButton
                                    title={button2Title}
                                    onPress={button2OnPress}
                                    style={[componentStyles.overlayButton, button2Style]}
                                    textStyle={button2TextStyle}
                                />
                            )}
                        </View>
                    )}
                </View>
            </View>
        </Modal>
    );
}

import React from 'react';
import { View, Modal, TouchableOpacity } from 'react-native';
import Ionicons from 'react-native-vector-icons/Ionicons';
import Header from './Header';
import CustomButton from './CustomButton';
import { 
    colors,
    componentStyles,
    commonStyles
} from '../importing-tokens';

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
    button2Title,
    button2Style,
    button2TextStyle,
    button2OnPress,
    overlayStyle,
    contentStyle,
    showCloseIcon = true,
    closeIconStyle,
    children
}) {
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
                            activeOpacity={0.7}
                        >
                            <Ionicons 
                                name="close" 
                                size={24} 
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
                        <View style={componentStyles.overlayButtonsContainer}>
                            {button1Title && (
                                <CustomButton
                                    title={button1Title}
                                    onPress={button1OnPress}
                                    style={[componentStyles.overlayButton, button1Style]}
                                    textStyle={[componentStyles.overlayButtonText, button1TextStyle]}
                                />
                            )}
                            {button2Title && (
                                <CustomButton
                                    title={button2Title}
                                    onPress={button2OnPress}
                                    style={[componentStyles.overlayButton, button2Style]}
                                    textStyle={[componentStyles.overlayButtonText, button2TextStyle]}
                                />
                            )}
                        </View>
                    )}
                </View>
            </View>
        </Modal>
    );
}

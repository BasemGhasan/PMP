import React from "react";
import { TouchableOpacity, Text, View } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { colors, layout } from "../theme/index.js";
import { componentStyles } from '../styles/index.js';

// This is a reusable appbar component
const CustomAppbar = ({
    title,
    backIcon,
    notificationIcon,
    profileIcon,
    style,
    titleStyle,
    backIconSize,
    notificationIconSize,
    profileIconSize,
    backIconColor,
    notificationIconColor,
    profileIconColor,
    onPressBack,
    onPressNotification,
    onPressProfile,
}) => {
    return (
    <View style={[componentStyles.appbarContainer, style]}>
        {/* Left sideof the appbar: Back icon and title */}
        <View style={componentStyles.leftSection}>
        {backIcon && (
            <TouchableOpacity 
            style={componentStyles.appbarBackButton}
            onPress={onPressBack}
            >
            <Ionicons 
                name={backIcon} 
                size={backIconSize || layout.icon.xl} 
                color={backIconColor || colors.lightText} 
            />
            </TouchableOpacity>
        )}
        {title && (
            <Text style={[componentStyles.appbarTitle, titleStyle]}>
            {title}
            </Text>
        )}
        </View>

        {/* Right side of the appbar: Notification and profile icons */}
        <View style={componentStyles.rightSection}>
        {notificationIcon && (
            <TouchableOpacity 
            style={componentStyles.appbarBackButton}
            onPress={onPressNotification}
            >
            <Ionicons 
                name={notificationIcon} 
                size={notificationIconSize || layout.icon.lg} 
                color={notificationIconColor || colors.lightText} 
            />
            </TouchableOpacity>
        )}
        {profileIcon && (
            <TouchableOpacity 
            style={componentStyles.appbarBackButton}
            onPress={onPressProfile}
            >
            <Ionicons 
                name={profileIcon} 
                size={profileIconSize || layout.icon.xxl} 
                color={profileIconColor || colors.lightText} 
            />
            </TouchableOpacity>
        )}
        </View>
    </View>
    );
};

export default CustomAppbar;
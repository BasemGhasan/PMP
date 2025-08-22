import React from "react";
import { TouchableOpacity, Text, StyleSheet, View } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { colors } from "../theme";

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
    <View style={[styles.appbar, style]}>
        {/* Left sideof the appbar: Back icon and title */}
        <View style={styles.leftSection}>
        {backIcon && (
            <TouchableOpacity 
            style={styles.iconButton}
            onPress={onPressBack}
            >
            <Ionicons 
                name={backIcon} 
                size={backIconSize || 30} 
                color={backIconColor || colors.lightText} 
            />
            </TouchableOpacity>
        )}
        {title && (
            <Text style={[styles.title, titleStyle]}>
            {title}
            </Text>
        )}
        </View>

        {/* Right side of the appbar: Notification and profile icons */}
        <View style={styles.rightSection}>
        {notificationIcon && (
            <TouchableOpacity 
            style={styles.iconButton}
            onPress={onPressNotification}
            >
            <Ionicons 
                name={notificationIcon} 
                size={notificationIconSize || 28} 
                color={notificationIconColor || colors.lightText} 
            />
            </TouchableOpacity>
        )}
        {profileIcon && (
            <TouchableOpacity 
            style={styles.iconButton}
            onPress={onPressProfile}
            >
            <Ionicons 
                name={profileIcon} 
                size={profileIconSize || 40} 
                color={profileIconColor || colors.lightText} 
            />
            </TouchableOpacity>
        )}
        </View>
    </View>
    );
};

const styles = StyleSheet.create({
    appbar: {
        backgroundColor: colors.primary,
        width: '100%',
        height: '8%',
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        paddingHorizontal: '2%',
    },
    leftSection: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    rightSection: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    iconButton: {
        padding: 8,
    },
    title: {
        color: colors.lightText,
        fontSize: 18,
        fontWeight: 'bold',
        marginLeft: 8,
    },
});

export default CustomAppbar;
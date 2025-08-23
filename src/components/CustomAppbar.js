import React from "react";
import { TouchableOpacity, Text, StyleSheet, View } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { colors, spacing, layout, typography } from "../theme";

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
                size={backIconSize || layout.icon.xl} 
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
                size={notificationIconSize || layout.icon.lg} 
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
                size={profileIconSize || layout.icon.xxl} 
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
        width: layout.width.full,
        height: layout.height.header,
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        paddingHorizontal: spacing.xs_pct,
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
        padding: spacing.sm,
    },
    title: {
        color: colors.lightText,
        fontSize: typography.fontSize.lg,
        fontWeight: 'bold',
        marginLeft: spacing.sm,
    },
});

export default CustomAppbar;
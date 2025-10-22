import React from "react";
import { TouchableOpacity, Text, View, Image } from "react-native";
import { Ionicons } from "@expo/vector-icons";

import { useNavigation } from '@react-navigation/native';
import {
    colors,
    layout,
    componentStyles,
    CONSTANTS
} from '../../design';
import { safeGoBack } from '../../../utils/navigation';

const CustomAppbar = ({
    title,
    backIcon,
    notificationIcon,
    profileIcon,
    profileImageUrl,
    style,
    titleStyle,
    backIconSize,
    notificationIconSize,
    profileIconSize,
    backIconColor,
    notificationIconColor,
    profileIconColor,
    onPressNotification,
}) => {
    const navigation = useNavigation();

    return (
        <View style={[componentStyles.appbarContainer, style]}>
            {/* Left sideof the appbar: Back icon and title */}
            <View style={componentStyles.leftSection}>
                {backIcon && (
                    <TouchableOpacity
                        style={componentStyles.appbarBackButton}
                        onPress={() => {
                            safeGoBack(navigation);
                        }}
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
                <TouchableOpacity
                    style={componentStyles.appbarBackButton}
                    onPress={() => navigation.navigate(CONSTANTS.SCREEN_EDIT_PROFILE)}
                >
                    {profileImageUrl ? (
                        <Image
                            source={{ uri: profileImageUrl }}
                            style={[
                                componentStyles.appbarProfileImage,
                                profileIconSize && { width: profileIconSize, height: profileIconSize, borderRadius: profileIconSize / 2 }
                            ]}
                        />
                    ) : (
                        profileIcon && (
                            <Ionicons
                                name={profileIcon}
                                size={profileIconSize || layout.icon.xxl}
                                color={profileIconColor || colors.lightText}
                            />
                        )
                    )}
                </TouchableOpacity>
            </View>
        </View>
    );
};

export default CustomAppbar;
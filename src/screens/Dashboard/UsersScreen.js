import React, { useState } from "react";
import {
    View,
    ScrollView,
    KeyboardAvoidingView,
    Platform,
    StatusBar,
    SafeAreaView
} from 'react-native';
import { CustomInput, CustomAppbar, CustomDropdown, CustomButton, CustomOverlay, CustomLink, Header } from '../../components';
import {
    colors,
    screenStyles,
    commonPatterns,
    STRINGS,
    componentStyles,
    commonStyles,
    layout
} from '../../importing-tokens';
import { Ionicons } from "@expo/vector-icons";

export default function EditUserScreen() {
    return (
        <View style={commonPatterns.screenContainer}>
            <StatusBar
                barStyle="light-content"
            />
            <SafeAreaView style={screenStyles.safeAreaTop} />
            <CustomAppbar
            notificationIcon="notifications-outline"
            profileIcon="person-circle"
            />
            <KeyboardAvoidingView
                style={screenStyles.keyboardAvoidingView}
                behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
            >
                <ScrollView
                    contentContainerStyle={screenStyles.editProfileScrollContainer}
                    showsVerticalScrollIndicator={true}
                    keyboardShouldPersistTaps="handled"
                >
                    <Header
                    title={STRINGS.USERS_TITLE}
                    style={screenStyles.UsersTitleContainer}
                    />
                    <View style={commonPatterns.horizontalPadding}>
                        <View style={screenStyles.SearchContainer}>
                            <CustomInput
                                placeholder={STRINGS.SEARCH_PLACEHOLDER}
                                style={commonPatterns.horizontalPadding}
                            />
                        </View>
                        <CustomButton
                        title={STRINGS.ADD_NEW_USER_LABEL}
                        icon={<Ionicons name="add" size={20} color="white" />}
                        textStyle={commonStyles.labelStyle}
                        style={screenStyles.CreateUserBtns}
                        backgroundColor={colors.primary}
                        />

                    </View>
                </ScrollView>
            </KeyboardAvoidingView>
        </View>
    );
}
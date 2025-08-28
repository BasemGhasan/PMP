import React, { useState } from "react";
import {
    View,
    ScrollView,
    KeyboardAvoidingView,
    Platform,
    StatusBar,
    SafeAreaView
} from 'react-native';
import CustomInput from '../../components/CustomInput';
import CustomAppbar from '../../components/CustomAppbar';
import CustomDropdown from '../../components/CustomDropdown';
import CustomButton from '../../components/CustomButton';
import CustomOverlay from '../../components/CustomOverlay';
import CustomCard from '../../components/CustomCard';
import Header from '../../components/Header';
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

export default function EditUserScreen({navigation}) {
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
                <Header
                    title={STRINGS.USERS_TITLE}
                    style={screenStyles.UsersTitleContainer}
                />
                <View style={commonPatterns.horizontalPadding}>
                    <View style={commonStyles.card}>
                        <CustomInput
                            placeholder={STRINGS.SEARCH_PLACEHOLDER}
                            style={[commonPatterns.horizontalPadding, screenStyles.SearchBar]}
                        />
                    </View>
                    <CustomButton
                        title={STRINGS.ADD_NEW_USER_LABEL}
                        icon={<Ionicons name="add" size={20} color="white" />}
                        textStyle={commonStyles.labelStyle}
                        style={screenStyles.CreateUserBtns}
                        backgroundColor={colors.primary}
                        onPress={()=> navigation.navigate(STRINGS.SCREEN_CREATE_USER)}
                    />
                </View>
                <ScrollView
                    contentContainerStyle={screenStyles.editProfileScrollContainer}
                    showsVerticalScrollIndicator={true}
                    keyboardShouldPersistTaps="handled"
                >
                    <View
                        style={commonPatterns.horizontalPadding}
                    >
                        <CustomCard
                            title={STRINGS.User1Name}
                            subtitle={STRINGS.User1Email}
                            icon="chevron-forward"
                            onPress={()=> navigation.navigate(STRINGS.SCREEN_EDIT_USER)}
                        />
                        <CustomCard
                            title={STRINGS.User2Name}
                            subtitle={STRINGS.User2Email}
                            icon="chevron-forward"
                            onPress={()=> navigation.navigate(STRINGS.SCREEN_EDIT_USER)}
                        />
                        <CustomCard
                            title={STRINGS.User3Name}
                            subtitle={STRINGS.User3Email}
                            icon="chevron-forward"
                            onPress={()=> navigation.navigate(STRINGS.SCREEN_EDIT_USER)}
                        />
                        <CustomCard
                            title={STRINGS.User4Name}
                            subtitle={STRINGS.User4Email}
                            icon="chevron-forward"
                            onPress={()=> navigation.navigate(STRINGS.SCREEN_EDIT_USER)}
                        />
                    </View>
                </ScrollView>
            </KeyboardAvoidingView>
        </View>
    );
}
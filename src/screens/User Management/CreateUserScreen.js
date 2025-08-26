import React, { useState } from "react";
import {
    View,
    ScrollView,
    KeyboardAvoidingView,
    Platform,
    StatusBar,
    SafeAreaView
} from 'react-native';
import { CustomInput, CustomAppbar, CustomDropdown, CustomButton, CustomOverlay} from '../../components';
import {
    colors,
    screenStyles,
    commonPatterns,
    STRINGS,
    componentStyles,
    commonStyles
} from '../../importing-tokens';
import { Ionicons } from "@expo/vector-icons";

export default function CreateUserScreen() {
    const [isOverlayVisible, setOverlayVisible] = React.useState(false);

    // State for dropdown
    const [selectedOption, setSelectedOption] = useState("");

    // User dropdown options
    const userOptions = [
        { label: "Admin", value: "admin" },
        { label: "Manager", value: "manager" },
        { label: "Team Member", value: "team member" },
    ];

    // User dropdown options
    const teamOptions = [
        { label: "TeamA", value: "teamA" },
        { label: "TeamB", value: "teamB" },
        { label: "TeamC", value: "teamC" },
    ];

    return (
        <View style={commonPatterns.screenContainer}>
            <StatusBar
                barStyle="light-content"
            />
            <SafeAreaView style={screenStyles.safeAreaTop} />
            <CustomAppbar
                title={STRINGS.CREATE_USER_TITLE}
                backIcon="chevron-back-outline"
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
                    <View style={screenStyles.fieldsContainer}>
                        <CustomInput
                            label={STRINGS.FULL_NAME_LABEL}
                            labelStyle={{ color: colors.darkText }}
                            placeholder={STRINGS.ENTER_FULL_NAME_PLACEHOLDER}
                        />
                        <CustomInput
                            label={STRINGS.EMAIL_LABEL}
                            labelStyle={{ color: colors.darkText }}
                            placeholder={STRINGS.EMAIL_PLACEHOLDER}
                        />
                        <CustomDropdown
                            label={STRINGS.ROLE_LABEL}
                            value={selectedOption}
                            onSelect={setSelectedOption}
                            options={userOptions}
                            placeholder={STRINGS.ROLE_DROPDOWN_PLACEHOLDER}
                        />
                        <CustomDropdown
                            label={STRINGS.TEAM_LABEL}
                            value={selectedOption}
                            onSelect={setSelectedOption}
                            options={teamOptions}
                            placeholder={STRINGS.TEAM_DROPDOWN_PLACEHOLDER}
                        />
                        <CustomInput
                            label={STRINGS.PASSWORD_LABEL}
                            placeholder={STRINGS.PASSWORD_PLACEHOLDER}
                            showPasswordToggle={true}
                        />
                    </View>
                    <View
                        style={screenStyles.CreateUserBtnContainer}
                    >
                        <CustomButton
                            title={STRINGS.CREATE_USER_TITLE}
                            textStyle={commonStyles.labelStyle}
                            style={screenStyles.CreateUserBtns}
                            backgroundColor={colors.primary}
                            onPress={() => setOverlayVisible(true)}
                        />
                        <CustomButton
                            title={STRINGS.OVERLAY_CANCEL_BUTTON}
                            textStyle={commonStyles.labelStyle}
                            style={screenStyles.CreateUserBtns}
                            backgroundColor={colors.white}
                            textColor={colors.darkText}
                        />
                    </View>
                    <CustomOverlay
                        visible={isOverlayVisible}
                        onClose={() => setOverlayVisible(false)}
                        headerTitle={STRINGS.SUCCESS_CREATION_TITLE}
                        button1Title={STRINGS.CONTINUE_LABEL}
                        button1OnPress={() => setOverlayVisible(false)}
                    >
                    </CustomOverlay>
                </ScrollView>
            </KeyboardAvoidingView>
        </View>
    );
}
import React, { useState, useEffect } from "react";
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
import ChartsForm from "../../components/ChartsForm";

export default function ChartsScreen() {
    const [activeButton, setActiveButton] = useState(STRINGS.BUTTON_STATE_MEMBER);
    const [selectedOption, setSelectedOption] = useState("");

    const userOptions = [
        { label: "Admin", value: "admin" },
        { label: "Manager", value: "manager" },
        { label: "Team Member", value: "team member" },
    ];

    const teamOptions = [
        { label: "TeamA", value: "teamA" },
        { label: "TeamB", value: "teamB" },
        { label: "TeamC", value: "teamC" },
    ];

    useEffect(() => {
        setSelectedOption("");
    }, [activeButton]);

    return (
        <View style={commonPatterns.screenContainer}>
            <StatusBar barStyle="light-content" />
            <SafeAreaView style={screenStyles.safeAreaTop} />
            <CustomAppbar
                notificationIcon={STRINGS.ICON_NOTIFICATIONS_OUTLINE}
                profileIcon={STRINGS.ICON_PERSON_CIRCLE}
            />
                <View style={[commonStyles.flexRowSpaceBetween, screenStyles.ChartsTopNaviContainer]}>
                    <CustomButton
                        style={screenStyles.chartsTopNavi}
                        title={STRINGS.MEMBER_TITLE}
                        backgroundColor={activeButton === STRINGS.BUTTON_STATE_MEMBER ? colors.primary : colors.white}
                        textColor={activeButton === STRINGS.BUTTON_STATE_MEMBER ? colors.lightText : colors.darkText}
                        onPress={() => setActiveButton(STRINGS.BUTTON_STATE_MEMBER)}
                    />
                    <CustomButton
                        style={screenStyles.chartsTopNavi}
                        title={STRINGS.TEAM_TITLE}
                        backgroundColor={activeButton === STRINGS.BUTTON_STATE_TEAM ? colors.primary : colors.white}
                        textColor={activeButton === STRINGS.BUTTON_STATE_TEAM ? colors.lightText : colors.darkText}
                        onPress={() => setActiveButton(STRINGS.BUTTON_STATE_TEAM)}
                    />
                </View>
                <ScrollView
                    style={commonStyles.flex1}
                    contentContainerStyle={screenStyles.editProfileScrollContainer}
                    showsVerticalScrollIndicator={true}
                    keyboardShouldPersistTaps="handled"
                >
                    <CustomDropdown
                        label={activeButton === STRINGS.BUTTON_STATE_TEAM ? STRINGS.TEAM_DROPDOWN_TITLE : STRINGS.MEMBER_DROPDOWN_TITLE}
                        value={selectedOption}
                        onSelect={setSelectedOption}
                        options={activeButton === STRINGS.BUTTON_STATE_TEAM ? teamOptions : userOptions}
                        placeholder={activeButton === STRINGS.BUTTON_STATE_TEAM ? STRINGS.TEAM_DROPDOWN_PLACEHOLDER : STRINGS.TEAM_MEMBER_PLACEHOLDER}
                        style={screenStyles.logsDropdowns}
                    />
                    <ChartsForm
                        label={STRINGS.COMPLAINCE_CHART}
                    />
                    <ChartsForm
                        label={STRINGS.COMPLAINCE_CHART}
                    />
                    <ChartsForm
                        label={STRINGS.COMPLAINCE_CHART}
                    />
                </ScrollView>
        </View>
    );
}
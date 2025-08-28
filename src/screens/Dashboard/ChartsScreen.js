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
    const [activeButton, setActiveButton] = useState('member');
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
                notificationIcon="notifications-outline"
                profileIcon="person-circle"
            />
                <View style={[commonStyles.flexRowSpaceBetween, screenStyles.ChartsTopNaviContainer]}>
                    <CustomButton
                        style={screenStyles.chartsTopNavi}
                        title={STRINGS.MEMBER_TITLE}
                        backgroundColor={activeButton === 'member' ? colors.primary : colors.white}
                        textColor={activeButton === 'member' ? colors.lightText : colors.darkText}
                        onPress={() => setActiveButton('member')}
                    />
                    <CustomButton
                        style={screenStyles.chartsTopNavi}
                        title={STRINGS.TEAM_TITLE}
                        backgroundColor={activeButton === 'team' ? colors.primary : colors.white}
                        textColor={activeButton === 'team' ? colors.lightText : colors.darkText}
                        onPress={() => setActiveButton('team')}
                    />
                </View>
                <ScrollView
                    style={{ flex: 1 }} 
                    contentContainerStyle={screenStyles.editProfileScrollContainer}
                    showsVerticalScrollIndicator={true}
                    keyboardShouldPersistTaps="handled"
                >
                    <CustomDropdown
                        label={activeButton === 'team' ? STRINGS.TEAM_DROPDOWN_TITLE : STRINGS.MEMBER_DROPDOWN_TITLE}
                        value={selectedOption}
                        onSelect={setSelectedOption}
                        options={activeButton === 'team' ? teamOptions : userOptions}
                        placeholder={activeButton === 'team' ? STRINGS.TEAM_DROPDOWN_PLACEHOLDER : STRINGS.TEAM_MEMBER_PLACEHOLDER}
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
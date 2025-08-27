import React, { useState } from "react";
import {
    View,
    ScrollView,
    KeyboardAvoidingView,
    Platform,
    StatusBar,
    SafeAreaView
} from 'react-native';
import { CustomInput, CustomAppbar, CustomDropdown, CustomButton, CustomOverlay, CustomCard, Header } from '../../components';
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

export default function LogsScreen() {
    const [activeButton, setActiveButton] = useState('send');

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

    // This is the main render function for the LogsScreen component
    return (
        <View style={commonPatterns.screenContainer}>
            <StatusBar
                barStyle="light-content"
            />
            <SafeAreaView style={screenStyles.safeAreaTop} />
            <KeyboardAvoidingView
                style={screenStyles.keyboardAvoidingView}
                behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
            >
                <View style={commonStyles.flexRowSpaceBetween}>
                    <CustomButton
                        style={screenStyles.logsTopNavi}
                        title={STRINGS.SEND_LOG}
                        backgroundColor={activeButton === 'send' ? colors.primary : colors.secondary}
                        onPress={() => setActiveButton('send')}
                    />
                    <CustomButton
                        style={screenStyles.logsTopNavi}
                        title={STRINGS.HISTORY}
                        backgroundColor={activeButton === 'history' ? colors.primary : colors.secondary}
                        onPress={() => setActiveButton('history')}
                    />
                </View>
                <ScrollView
                    contentContainerStyle={screenStyles.editProfileScrollContainer}
                    showsVerticalScrollIndicator={true}
                    keyboardShouldPersistTaps="handled"
                >
                    {/* Sprint Info Section */}
                    <View style={[commonStyles.flexRowSpaceBetween, commonStyles.card, screenStyles.logsSprintInfo]}>
                        <Header 
                            style={commonPatterns.transparentSection}
                            title={STRINGS.CURRENT_SPRINT_LABEL}
                            titleStyle={commonStyles.labelStyle}
                            subtitle={STRINGS.SPRINT_NUM}
                        />
                        <Header
                            style={commonPatterns.transparentSection}
                            title={STRINGS.SPRINT_DATE}
                            titleStyle={commonStyles.labelStyle}
                        />
                    </View>
                    {/* Team Member Dropdown */}
                    <CustomDropdown
                        label={STRINGS.TEAM_MEMBER_TITLE}
                        value={selectedOption}
                        onSelect={setSelectedOption}
                        options={userOptions}
                        placeholder={STRINGS.TEAM_MEMBER_PLACEHOLDER}
                        style={screenStyles.logsDropdowns}
                    />
                    {/* Section 1 */}
                    <View 
                        style={commonStyles.card}
                    >
                        <Header
                            style={commonPatterns.transparentSection}
                            title={STRINGS.SECTION1}
                            titleStyle={[commonStyles.labelStyle, commonStyles.logSectionHeader]}
                        />
                        {/*1.1 Section*/}
                        <Header 
                            style={commonPatterns.transparentSection}
                            title={STRINGS.SECTION11}
                            titleStyle={commonStyles.labelStyle}
                            subtitle={STRINGS.SECTION11_DESCRIPTION}
                        />
                        <CustomDropdown
                            label={STRINGS.COMPLIANCE_DROPDOWN_TITLE11}
                            value={selectedOption}
                            onSelect={setSelectedOption}
                            options={userOptions}
                            placeholder={STRINGS.COMPLIANCE_DROPDOWN_PLACEHOLDER1}
                            style={screenStyles.logsDropdowns}
                        />
                        <CustomInput
                            label={STRINGS.COMMENTS_TITLE}
                            placeholder={STRINGS.COMMENTS_PLACEHOLDER}
                            style={screenStyles.paddingVertical}
                        />
                        {/*1.2 Section*/}
                        <Header 
                            style={commonPatterns.transparentSection}
                            title={STRINGS.SECTION12}
                            titleStyle={commonStyles.labelStyle}
                            subtitle={STRINGS.SECTION12_DESCRIPTION}
                        />
                        <CustomDropdown
                            label={STRINGS.COMPLIANCE_DROPDOWN_TITLE12}
                            value={selectedOption}
                            onSelect={setSelectedOption}
                            options={userOptions}
                            placeholder={STRINGS.COMPLIANCE_DROPDOWN_PLACEHOLDER1}
                            style={screenStyles.logsDropdowns}
                        />
                        <CustomInput
                            label={STRINGS.COMMENTS_TITLE}
                            placeholder={STRINGS.COMMENTS_PLACEHOLDER}
                            style={screenStyles.paddingVertical}
                        />
                        {/*1.4 Section*/}
                        <Header 
                            style={commonPatterns.transparentSection}
                            title={STRINGS.SECTION13}
                            titleStyle={commonStyles.labelStyle}
                            subtitle={STRINGS.SECTION13_DESCRIPTION}
                        />
                        <CustomDropdown
                            label={STRINGS.COMPLIANCE_DROPDOWN_TITLE13}
                            value={selectedOption}
                            onSelect={setSelectedOption}
                            options={userOptions}
                            placeholder={STRINGS.COMPLIANCE_DROPDOWN_PLACEHOLDER1}
                            style={screenStyles.logsDropdowns}
                        />
                        <CustomInput
                            label={STRINGS.COMMENTS_TITLE}
                            placeholder={STRINGS.COMMENTS_PLACEHOLDER}
                            style={screenStyles.paddingVertical}
                        />
                        {/*1.4 Section*/}
                        <Header 
                            style={commonPatterns.transparentSection}
                            title={STRINGS.SECTION14}
                            titleStyle={commonStyles.labelStyle}
                            subtitle={STRINGS.SECTION14_DESCRIPTION}
                        />
                        <CustomDropdown
                            label={STRINGS.COMPLIANCE_DROPDOWN_TITLE14}
                            value={selectedOption}
                            onSelect={setSelectedOption}
                            options={userOptions}
                            placeholder={STRINGS.COMPLIANCE_DROPDOWN_PLACEHOLDER1}
                            style={screenStyles.logsDropdowns}
                        />
                        <CustomInput
                            label={STRINGS.COMMENTS_TITLE}
                            placeholder={STRINGS.COMMENTS_PLACEHOLDER}
                            style={screenStyles.paddingVertical}
                        />
                        {/* Score and Percentage Section */}
                        <View style={commonStyles.flexRowSpaceBetween}>
                            <View style={[commonStyles.card, screenStyles.logsPercentage]}>
                                <Header 
                                    style={commonPatterns.transparentSection}
                                    title={STRINGS.SCORE1}
                                    titleStyle={commonStyles.subtitle}
                                />
                            </View>
                            <View style={[commonStyles.card, screenStyles.logsPercentage]}>
                                <Header 
                                    style={commonPatterns.transparentSection}
                                    title={STRINGS.PERCENTAGE1}
                                    titleStyle={commonStyles.subtitle}
                                />
                            </View>
                        </View>
                    </View>
                    {/* Section 2 */}
                    <View 
                        style={commonStyles.card}
                    >
                        <Header
                            style={commonPatterns.transparentSection}
                            title={STRINGS.SECTION2}
                            titleStyle={[commonStyles.labelStyle, commonStyles.logSectionHeader]}
                        />
                        {/*2.1 Section*/}
                        <Header 
                            style={commonPatterns.transparentSection}
                            title={STRINGS.SECTION21}
                            titleStyle={commonStyles.labelStyle}
                            subtitle={STRINGS.SECTION21_DESCRIPTION}
                        />
                        <CustomDropdown
                            label={STRINGS.COMPLIANCE_DROPDOWN_TITLE21}
                            value={selectedOption}
                            onSelect={setSelectedOption}
                            options={userOptions}
                            placeholder={STRINGS.COMPLIANCE_DROPDOWN_PLACEHOLDER2}
                            style={screenStyles.logsDropdowns}
                        />
                        <CustomInput
                            label={STRINGS.COMMENTS_TITLE}
                            placeholder={STRINGS.COMMENTS_PLACEHOLDER}
                            style={screenStyles.paddingVertical}
                        />
                        {/* 2.2 Section */}
                        <Header 
                            style={commonPatterns.transparentSection}
                            title={STRINGS.SECTION22}
                            titleStyle={commonStyles.labelStyle}
                            subtitle={STRINGS.SECTION22_DESCRIPTION}
                        />
                        <CustomDropdown
                            label={STRINGS.COMPLIANCE_DROPDOWN_TITLE22}
                            value={selectedOption}
                            onSelect={setSelectedOption}
                            options={userOptions}
                            placeholder={STRINGS.COMPLIANCE_DROPDOWN_PLACEHOLDER2}
                            style={screenStyles.logsDropdowns}
                        />
                        <CustomInput
                           label={STRINGS.COMMENTS_TITLE}
                           placeholder={STRINGS.COMMENTS_PLACEHOLDER}
                           style={screenStyles.paddingVertical}
                        />
                        <View style={commonStyles.flexRowSpaceBetween}>
                            <View style={[commonStyles.card, screenStyles.logsPercentage]}>
                                <Header 
                                style={commonPatterns.transparentSection}
                                title={STRINGS.SCORE2}
                                titleStyle={commonStyles.subtitle}
                                />
                            </View>
                            <View style={[commonStyles.card, screenStyles.logsPercentage]}>
                                <Header 
                                style={commonPatterns.transparentSection}
                                title={STRINGS.PERCENTAGE2}
                                titleStyle={commonStyles.subtitle}
                                />
                            </View>
                        </View>
                    </View>
                    {/*Section 3*/}
                    <View 
                        style={commonStyles.card}
                    >
                        <Header
                            style={commonPatterns.transparentSection}
                            title={STRINGS.SECTION3}
                            titleStyle={[commonStyles.labelStyle, commonStyles.logSectionHeader]}
                        />
                        {/*3.1 Section*/}
                        <Header 
                            style={commonPatterns.transparentSection}
                            title={STRINGS.SECTION31}
                            titleStyle={commonStyles.labelStyle}
                            subtitle={STRINGS.SECTION31_DESCRIPTION}
                        />
                        <CustomDropdown
                            label={STRINGS.COMPLIANCE_DROPDOWN_TITLE31}
                            value={selectedOption}
                            onSelect={setSelectedOption}
                            options={userOptions}
                            placeholder={STRINGS.COMPLIANCE_DROPDOWN_PLACEHOLDER3}
                            style={screenStyles.logsDropdowns}
                        />
                        <CustomInput
                            label={STRINGS.COMMENTS_TITLE}
                            placeholder={STRINGS.COMMENTS_PLACEHOLDER}
                            style={screenStyles.paddingVertical}
                        />
                        {/* 3.2 Section */}
                        <Header 
                            style={commonPatterns.transparentSection}
                            title={STRINGS.SECTION32}
                            titleStyle={commonStyles.labelStyle}
                            subtitle={STRINGS.SECTION32_DESCRIPTION}
                        />
                        <CustomDropdown
                            label={STRINGS.COMPLIANCE_DROPDOWN_TITLE32}
                            value={selectedOption}
                            onSelect={setSelectedOption}
                            options={userOptions}
                            placeholder={STRINGS.COMPLIANCE_DROPDOWN_PLACEHOLDER3_2}
                            style={screenStyles.logsDropdowns}
                        />
                        <CustomInput
                           label={STRINGS.COMMENTS_TITLE}
                           placeholder={STRINGS.COMMENTS_PLACEHOLDER}
                           style={screenStyles.paddingVertical}
                        />
                        <View style={commonStyles.flexRowSpaceBetween}>
                            <View style={[commonStyles.card, screenStyles.logsPercentage]}>
                                <Header 
                                style={commonPatterns.transparentSection}
                                title={STRINGS.SCORE3}
                                titleStyle={commonStyles.subtitle}
                                />
                            </View>
                            <View style={[commonStyles.card, screenStyles.logsPercentage]}>
                                <Header 
                                style={commonPatterns.transparentSection}
                                title={STRINGS.PERCENTAGE3}
                                titleStyle={commonStyles.subtitle}
                                />
                            </View>
                        </View>
                    </View>
                    {/*Section 4*/}
                    <View 
                        style={commonStyles.card}
                    >
                        <Header
                            style={commonPatterns.transparentSection}
                            title={STRINGS.SECTION4}
                            titleStyle={[commonStyles.labelStyle, commonStyles.logSectionHeader]}
                        />
                        <CustomInput
                           label={STRINGS.METRICS_INPUT_TITLE41}
                           placeholder={STRINGS.METRICS_INPUT_PLACEHOLDER41}
                           style={screenStyles.paddingVertical}
                        />
                        <CustomInput
                           label={STRINGS.METRICS_INPUT_TITLE42}
                           placeholder={STRINGS.METRICS_INPUT_PLACEHOLDER42}
                           style={screenStyles.paddingVertical}
                        />
                        <CustomInput
                           label={STRINGS.METRICS_INPUT_TITLE43}
                           placeholder={STRINGS.METRICS_INPUT_PLACEHOLDER43}
                           style={screenStyles.paddingVertical}
                        />
                    </View>
                </ScrollView>
                <View
                    style={screenStyles.CreateUserBtnContainer}
                >
                    <CustomButton
                        title={STRINGS.SUBMIT_LOG_LABEL}
                        textStyle={commonStyles.labelStyle}
                        style={screenStyles.CreateUserBtns}
                        backgroundColor={colors.primary}
                    />
                </View>
            </KeyboardAvoidingView>
        </View>
    );
}
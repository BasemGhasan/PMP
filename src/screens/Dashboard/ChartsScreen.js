import React from "react";
import {
    View,
    ScrollView,
    StatusBar,
    SafeAreaView
} from 'react-native';
import CustomAppbar from '../../components/CustomAppbar';
import CustomDropdown from '../../components/CustomDropdown';
import CustomButton from '../../components/CustomButton';
import ChartsForm from "../../components/ChartsForm";
import {
    colors,
    screenStyles,
    commonPatterns,
    STRINGS,
    commonStyles,
} from '../../importing-tokens';

export default function ChartsScreen({
    formik,
    memberOptions = [],
    activeButton,
    setActiveButton,
    user,
}) {
    const isAdmin = user?.role === 'admin';
    const isTeamMember = user?.role === 'team member';

    return (
        <View style={commonPatterns.screenContainer}>
            <StatusBar barStyle="light-content" />
            <SafeAreaView style={screenStyles.safeAreaTop} />
            <CustomAppbar
                notificationIcon={STRINGS.ICON_NOTIFICATIONS_OUTLINE}
                profileIcon={STRINGS.ICON_PERSON_CIRCLE}
            />
            {!isAdmin ? null : (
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
            )}
            <ScrollView
                style={commonStyles.flex1}
                contentContainerStyle={screenStyles.editProfileScrollContainer}
                showsVerticalScrollIndicator={true}
                keyboardShouldPersistTaps="handled"
            >
                {isTeamMember ? null : (
                    <CustomDropdown
                        label={activeButton === STRINGS.BUTTON_STATE_TEAM ? STRINGS.TEAM_DROPDOWN_TITLE : STRINGS.MEMBER_DROPDOWN_TITLE}
                        value={formik.values[STRINGS.FIELD_TEAM_MEMBER]}
                        onSelect={value => formik.setFieldValue(STRINGS.FIELD_TEAM_MEMBER, value)}
                        options={activeButton === STRINGS.BUTTON_STATE_TEAM ? STRINGS.TEAM_OPTIONS : memberOptions}
                        placeholder={activeButton === STRINGS.BUTTON_STATE_TEAM ? STRINGS.TEAM_DROPDOWN_PLACEHOLDER : STRINGS.TEAM_MEMBER_PLACEHOLDER}
                        style={screenStyles.logsDropdowns}
                        error={formik.errors[STRINGS.FIELD_TEAM_MEMBER]}
                        touched={formik.touched[STRINGS.FIELD_TEAM_MEMBER]}
                    />
                )}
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
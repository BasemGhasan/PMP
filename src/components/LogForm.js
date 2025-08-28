import React from 'react';
import { ScrollView, View } from 'react-native';
import CustomInput from './CustomInput';
import CustomDropdown from './CustomDropdown';
import Header from './Header';
import CustomLink from './CustomLink';
import CustomOverlay from './CustomOverlay';
import {
    screenStyles,
    commonPatterns,
    STRINGS,
    componentStyles,
    commonStyles,
    layout,
    colors
} from '../importing-tokens';

const LogForm = ({ initialValues = {}, showSprintInfo = false, isEditMode = false }) => {
    // State for dropdown
    const [selectedOption, setSelectedOption] = React.useState(initialValues.selectedOption || "");
    const [isDeleteOverlayVisible, setDeleteOverlayVisible] = React.useState(false);

    // User dropdown options
    const userOptions = [
        { label: "Admin", value: "admin" },
        { label: "Manager", value: "manager" },
        { label: "Team Member", value: "team member" },
    ];

    return (
        <ScrollView
            contentContainerStyle={screenStyles.editProfileScrollContainer}
            showsVerticalScrollIndicator={true}
            keyboardShouldPersistTaps="handled"
        >
            {/* Sprint Info Section */}
            {showSprintInfo && (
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
            )}
            {/* Team Member Dropdown */}
            <CustomDropdown
                label={isEditMode ? STRINGS.EDIT_TEAM_MEMBER_TITLE : STRINGS.TEAM_MEMBER_TITLE}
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
                    placeholder={isEditMode ? '' : STRINGS.COMPLIANCE_DROPDOWN_PLACEHOLDER1}
                    style={screenStyles.logsDropdowns}
                />
                <CustomInput
                    label={STRINGS.COMMENTS_TITLE}
                    placeholder={isEditMode ? '' : STRINGS.COMMENTS_PLACEHOLDER}
                    style={screenStyles.paddingVertical}
                    value={initialValues.comment11 || ''}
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
                    placeholder={isEditMode ? '' : STRINGS.COMPLIANCE_DROPDOWN_PLACEHOLDER1}
                    style={screenStyles.logsDropdowns}
                />
                <CustomInput
                    label={STRINGS.COMMENTS_TITLE}
                    placeholder={isEditMode ? '' : STRINGS.COMMENTS_PLACEHOLDER}
                    style={screenStyles.paddingVertical}
                    value={initialValues.comment12 || ''}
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
                    placeholder={isEditMode ? '' : STRINGS.COMPLIANCE_DROPDOWN_PLACEHOLDER1}
                    style={screenStyles.logsDropdowns}
                />
                <CustomInput
                    label={STRINGS.COMMENTS_TITLE}
                    placeholder={isEditMode ? '' : STRINGS.COMMENTS_PLACEHOLDER}
                    style={screenStyles.paddingVertical}
                    value={initialValues.comment13 || ''}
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
                    placeholder={isEditMode ? '' : STRINGS.COMPLIANCE_DROPDOWN_PLACEHOLDER1}
                    style={screenStyles.logsDropdowns}
                />
                <CustomInput
                    label={STRINGS.COMMENTS_TITLE}
                    placeholder={isEditMode ? '' : STRINGS.COMMENTS_PLACEHOLDER}
                    style={screenStyles.paddingVertical}
                    value={initialValues.comment14 || ''}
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
                    placeholder={isEditMode ? '' : STRINGS.COMPLIANCE_DROPDOWN_PLACEHOLDER2}
                    style={screenStyles.logsDropdowns}
                />
                <CustomInput
                    label={STRINGS.COMMENTS_TITLE}
                    placeholder={isEditMode ? '' : STRINGS.COMMENTS_PLACEHOLDER}
                    style={screenStyles.paddingVertical}
                    value={initialValues.comment21 || ''}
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
                    placeholder={isEditMode ? '' : STRINGS.COMPLIANCE_DROPDOWN_PLACEHOLDER2}
                    style={screenStyles.logsDropdowns}
                />
                <CustomInput
                   label={STRINGS.COMMENTS_TITLE}
                   placeholder={isEditMode ? '' : STRINGS.COMMENTS_PLACEHOLDER}
                   style={screenStyles.paddingVertical}
                   value={initialValues.comment22 || ''}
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
                    placeholder={isEditMode ? '' : STRINGS.COMPLIANCE_DROPDOWN_PLACEHOLDER3}
                    style={screenStyles.logsDropdowns}
                />
                <CustomInput
                    label={STRINGS.COMMENTS_TITLE}
                    placeholder={isEditMode ? '' : STRINGS.COMMENTS_PLACEHOLDER}
                    style={screenStyles.paddingVertical}
                    value={initialValues.comment31 || ''}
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
                    placeholder={isEditMode ? '' : STRINGS.COMPLIANCE_DROPDOWN_PLACEHOLDER3_2}
                    style={screenStyles.logsDropdowns}
                />
                <CustomInput
                   label={STRINGS.COMMENTS_TITLE}
                   placeholder={isEditMode ? '' : STRINGS.COMMENTS_PLACEHOLDER}
                   style={screenStyles.paddingVertical}
                   value={initialValues.comment32 || ''}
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
                   placeholder={isEditMode ? '' : STRINGS.METRICS_INPUT_PLACEHOLDER41}
                   style={screenStyles.paddingVertical}
                   value={initialValues.metric41 || ''}
                />
                <CustomInput
                   label={STRINGS.METRICS_INPUT_TITLE42}
                   placeholder={isEditMode ? '' : STRINGS.METRICS_INPUT_PLACEHOLDER42}
                   style={screenStyles.paddingVertical}
                   value={initialValues.metric42 || ''}
                />
                <CustomInput
                   label={STRINGS.METRICS_INPUT_TITLE43}
                   placeholder={isEditMode ? '' : STRINGS.METRICS_INPUT_PLACEHOLDER43}
                   style={screenStyles.paddingVertical}
                   value={initialValues.metric43 || ''}
                />
            </View>
            {isEditMode && (
                <CustomLink 
                    text={STRINGS.DELETE_LINK} 
                    icon='trash-outline' 
                    style={screenStyles.deleteContainer}
                    textStyle={screenStyles.logoutTxt}
                    iconSize={layout.icon.lg}
                    onPress={() => setDeleteOverlayVisible(true)}
                />
            )}
                <CustomOverlay
                    visible={isDeleteOverlayVisible}
                    onClose={() => setDeleteOverlayVisible(false)}
                    headerTitle={STRINGS.OVERLAY_DELETE_LOG_TITLE}
                    headerTitleStyle={{ color: colors.darkText }}
                    buttonsContainerStyle={{ flexDirection: 'column' }}
                    button1Title={STRINGS.OVERLAY_DELETE_BUTTON}
                    button1OnPress={() => setDeleteOverlayVisible(false)}
                    button2Title={STRINGS.OVERLAY_CANCEL_BUTTON}
                    button2OnPress={() => setDeleteOverlayVisible(false)}
                    button2Style={{ backgroundColor: colors.white}}
                    button2TextStyle={{ color: colors.darkText }}
                />
        </ScrollView>
    );
};

export default LogForm;
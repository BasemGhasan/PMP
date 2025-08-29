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
    commonStyles,
    layout,
    colors
} from '../importing-tokens';

const LogForm = ({ showSprintInfo = false, isEditMode = false, formik }) => {
    const [isDeleteOverlayVisible, setDeleteOverlayVisible] = React.useState(false);

    const userOptions = [
        { label: "Admin", value: "admin" },
        { label: "Manager", value: "manager" },
        { label: "Team Member", value: "team member" },
    ];

    const complianceOptions = [
        { label: "Yes", value: "yes" },
        { label: "No", value: "no" },
    ]

    return (
        <ScrollView
            contentContainerStyle={screenStyles.editProfileScrollContainer}
            showsVerticalScrollIndicator={true}
            keyboardShouldPersistTaps="handled"
        >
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
            <CustomDropdown
                label={isEditMode ? STRINGS.EDIT_TEAM_MEMBER_TITLE : STRINGS.TEAM_MEMBER_TITLE}
                value={formik.values.teamMember}
                onSelect={value => formik.setFieldValue('teamMember', value)}
                options={userOptions}
                placeholder={STRINGS.TEAM_MEMBER_PLACEHOLDER}
                style={screenStyles.logsDropdowns}
                error={formik.errors.teamMember}
                touched={formik.touched.teamMember}
                isRequired
            />
            <View style={commonStyles.card}>
                <Header
                    style={commonPatterns.transparentSection}
                    title={STRINGS.SECTION1}
                    titleStyle={[commonStyles.labelStyle, commonStyles.logSectionHeader]}
                />
                <Header
                    style={commonPatterns.transparentSection}
                    title={STRINGS.SECTION11}
                    titleStyle={commonStyles.labelStyle}
                    subtitle={STRINGS.SECTION11_DESCRIPTION}
                />
                <CustomDropdown
                    label={STRINGS.COMPLIANCE_DROPDOWN_TITLE11}
                    value={formik.values.compliance_prCreation}
                    onSelect={value => formik.setFieldValue('compliance_prCreation', value)}
                    options={complianceOptions}
                    placeholder={isEditMode ? '' : STRINGS.COMPLIANCE_DROPDOWN_PLACEHOLDER1}
                    style={screenStyles.logsDropdowns}
                    error={formik.errors.compliance_prCreation}
                    touched={formik.touched.compliance_prCreation}
                    isRequired
                />
                <CustomInput
                    label={STRINGS.COMMENTS_TITLE}
                    placeholder={isEditMode ? '' : STRINGS.COMMENTS_PLACEHOLDER}
                    style={screenStyles.paddingVertical}
                    onChangeText={formik.handleChange('notes_prCreation')}
                    onBlur={formik.handleBlur('notes_prCreation')}
                    value={formik.values.notes_prCreation}
                    isOptional
                />
                <Header
                    style={commonPatterns.transparentSection}
                    title={STRINGS.SECTION12}
                    titleStyle={commonStyles.labelStyle}
                    subtitle={STRINGS.SECTION12_DESCRIPTION}
                />
                <CustomDropdown
                    label={STRINGS.COMPLIANCE_DROPDOWN_TITLE12}
                    value={formik.values.compliance_prNotification}
                    onSelect={value => formik.setFieldValue('compliance_prNotification', value)}
                    options={complianceOptions}
                    placeholder={isEditMode ? '' : STRINGS.COMPLIANCE_DROPDOWN_PLACEHOLDER1}
                    style={screenStyles.logsDropdowns}
                    error={formik.errors.compliance_prNotification}
                    touched={formik.touched.compliance_prNotification}
                    isRequired
                />
                <CustomInput
                    label={STRINGS.COMMENTS_TITLE}
                    placeholder={isEditMode ? '' : STRINGS.COMMENTS_PLACEHOLDER}
                    style={screenStyles.paddingVertical}
                    onChangeText={formik.handleChange('notes_prNotification')}
                    onBlur={formik.handleBlur('notes_prNotification')}
                    value={formik.values.notes_prNotification}
                    isOptional
                />
                <Header
                    style={commonPatterns.transparentSection}
                    title={STRINGS.SECTION13}
                    titleStyle={commonStyles.labelStyle}
                    subtitle={STRINGS.SECTION13_DESCRIPTION}
                />
                <CustomDropdown
                    label={STRINGS.COMPLIANCE_DROPDOWN_TITLE13}
                    value={formik.values.compliance_ticketCreation}
                    onSelect={value => formik.setFieldValue('compliance_ticketCreation', value)}
                    options={complianceOptions}
                    placeholder={isEditMode ? '' : STRINGS.COMPLIANCE_DROPDOWN_PLACEHOLDER1}
                    style={screenStyles.logsDropdowns}
                    error={formik.errors.compliance_ticketCreation}
                    touched={formik.touched.compliance_ticketCreation}
                    isRequired
                />
                <CustomInput
                    label={STRINGS.COMMENTS_TITLE}
                    placeholder={isEditMode ? '' : STRINGS.COMMENTS_PLACEHOLDER}
                    style={screenStyles.paddingVertical}
                    onChangeText={formik.handleChange('notes_ticketCreation')}
                    onBlur={formik.handleBlur('notes_ticketCreation')}
                    value={formik.values.notes_ticketCreation}
                    isOptional
                />
                <Header
                    style={commonPatterns.transparentSection}
                    title={STRINGS.SECTION14}
                    titleStyle={commonStyles.labelStyle}
                    subtitle={STRINGS.SECTION14_DESCRIPTION}
                />
                <CustomDropdown
                    label={STRINGS.COMPLIANCE_DROPDOWN_TITLE14}
                    value={formik.values.compliance_ticketDayEndUpdate}
                    onSelect={value => formik.setFieldValue('compliance_ticketDayEndUpdate', value)}
                    options={complianceOptions}
                    placeholder={isEditMode ? '' : STRINGS.COMPLIANCE_DROPDOWN_PLACEHOLDER1}
                    style={screenStyles.logsDropdowns}
                    error={formik.errors.compliance_ticketDayEndUpdate}
                    touched={formik.touched.compliance_ticketDayEndUpdate}
                    isRequired
                />
                <CustomInput
                    label={STRINGS.COMMENTS_TITLE}
                    placeholder={isEditMode ? '' : STRINGS.COMMENTS_PLACEHOLDER}
                    style={screenStyles.paddingVertical}
                    onChangeText={formik.handleChange('notes_ticketDayEndUpdate')}
                    onBlur={formik.handleBlur('notes_ticketDayEndUpdate')}
                    value={formik.values.notes_ticketDayEndUpdate}
                    isOptional
                />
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
            <View style={commonStyles.card}>
                <Header
                    style={commonPatterns.transparentSection}
                    title={STRINGS.SECTION2}
                    titleStyle={[commonStyles.labelStyle, commonStyles.logSectionHeader]}
                />
                <Header
                    style={commonPatterns.transparentSection}
                    title={STRINGS.SECTION21}
                    titleStyle={commonStyles.labelStyle}
                    subtitle={STRINGS.SECTION21_DESCRIPTION}
                />
                <CustomDropdown
                    label={STRINGS.COMPLIANCE_DROPDOWN_TITLE21}
                    value={formik.values.quality_unitTest}
                    onSelect={value => formik.setFieldValue('quality_unitTest', value)}
                    options={complianceOptions}
                    placeholder={isEditMode ? '' : STRINGS.COMPLIANCE_DROPDOWN_PLACEHOLDER2}
                    style={screenStyles.logsDropdowns}
                    error={formik.errors.quality_unitTest}
                    touched={formik.touched.quality_unitTest}
                    isRequired
                />
                <CustomInput
                    label={STRINGS.COMMENTS_TITLE}
                    placeholder={isEditMode ? '' : STRINGS.COMMENTS_PLACEHOLDER}
                    style={screenStyles.paddingVertical}
                    onChangeText={formik.handleChange('notes_unitTest')}
                    onBlur={formik.handleBlur('notes_unitTest')}
                    value={formik.values.notes_unitTest}
                    isOptional
                />
                <Header
                    style={commonPatterns.transparentSection}
                    title={STRINGS.SECTION22}
                    titleStyle={commonStyles.labelStyle}
                    subtitle={STRINGS.SECTION22_DESCRIPTION}
                />
                <CustomDropdown
                    label={STRINGS.COMPLIANCE_DROPDOWN_TITLE22}
                    value={formik.values.quality_freeFormCodeSmells}
                    onSelect={value => formik.setFieldValue('quality_freeFormCodeSmells', value)}
                    options={complianceOptions}
                    placeholder={isEditMode ? '' : STRINGS.COMPLIANCE_DROPDOWN_PLACEHOLDER2}
                    style={screenStyles.logsDropdowns}
                    error={formik.errors.quality_freeFormCodeSmells}
                    touched={formik.touched.quality_freeFormCodeSmells}
                    isRequired
                />
                <CustomInput
                    label={STRINGS.COMMENTS_TITLE}
                    placeholder={isEditMode ? '' : STRINGS.COMMENTS_PLACEHOLDER}
                    style={screenStyles.paddingVertical}
                    onChangeText={formik.handleChange('notes_freeFormCodeSmells')}
                    onBlur={formik.handleBlur('notes_freeFormCodeSmells')}
                    value={formik.values.notes_freeFormCodeSmells}
                    isOptional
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
            <View style={commonStyles.card}>
                <Header
                    style={commonPatterns.transparentSection}
                    title={STRINGS.SECTION3}
                    titleStyle={[commonStyles.labelStyle, commonStyles.logSectionHeader]}
                />
                <Header
                    style={commonPatterns.transparentSection}
                    title={STRINGS.SECTION31}
                    titleStyle={commonStyles.labelStyle}
                    subtitle={STRINGS.SECTION31_DESCRIPTION}
                />
                <CustomDropdown
                    label={STRINGS.COMPLIANCE_DROPDOWN_TITLE31}
                    value={formik.values.engagement_participation}
                    onSelect={value => formik.setFieldValue('engagement_participation', value)}
                    options={complianceOptions}
                    placeholder={isEditMode ? '' : STRINGS.COMPLIANCE_DROPDOWN_PLACEHOLDER3}
                    style={screenStyles.logsDropdowns}
                    error={formik.errors.engagement_participation}
                    touched={formik.touched.engagement_participation}
                    isRequired
                />
                <CustomInput
                    label={STRINGS.COMMENTS_TITLE}
                    placeholder={isEditMode ? '' : STRINGS.COMMENTS_PLACEHOLDER}
                    style={screenStyles.paddingVertical}
                    onChangeText={formik.handleChange('notes_participation')}
                    onBlur={formik.handleBlur('notes_participation')}
                    value={formik.values.notes_participation}
                    isOptional
                />
                <Header
                    style={commonPatterns.transparentSection}
                    title={STRINGS.SECTION32}
                    titleStyle={commonStyles.labelStyle}
                    subtitle={STRINGS.SECTION32_DESCRIPTION}
                />
                <CustomDropdown
                    label={STRINGS.COMPLIANCE_DROPDOWN_TITLE32}
                    value={formik.values.engagement_collaboration}
                    onSelect={value => formik.setFieldValue('engagement_collaboration', value)}
                    options={complianceOptions}
                    placeholder={isEditMode ? '' : STRINGS.COMPLIANCE_DROPDOWN_PLACEHOLDER3_2}
                    style={screenStyles.logsDropdowns}
                    error={formik.errors.engagement_collaboration}
                    touched={formik.touched.engagement_collaboration}
                    isRequired
                />
                <CustomInput
                    label={STRINGS.COMMENTS_TITLE}
                    placeholder={isEditMode ? '' : STRINGS.COMMENTS_PLACEHOLDER}
                    style={screenStyles.paddingVertical}
                    onChangeText={formik.handleChange('notes_collaboration')}
                    onBlur={formik.handleBlur('notes_collaboration')}
                    value={formik.values.notes_collaboration}
                    isOptional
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
            <View style={commonStyles.card}>
                <Header
                    style={commonPatterns.transparentSection}
                    title={STRINGS.SECTION4}
                    titleStyle={[commonStyles.labelStyle, commonStyles.logSectionHeader]}
                />
                <CustomInput
                    label={STRINGS.METRICS_INPUT_TITLE41}
                    placeholder={isEditMode ? '' : STRINGS.METRICS_INPUT_PLACEHOLDER41}
                    style={screenStyles.paddingVertical}
                    onChangeText={formik.handleChange('metrics_storyCompletion')}
                    onBlur={formik.handleBlur('metrics_storyCompletion')}
                    value={formik.values.metrics_storyCompletion}
                    error={formik.errors.metrics_storyCompletion}
                    touched={formik.touched.metrics_storyCompletion}
                    isRequired
                    keyboardType="numeric"
                />
                <CustomInput
                    label={STRINGS.METRICS_INPUT_TITLE42}
                    placeholder={isEditMode ? '' : STRINGS.METRICS_INPUT_PLACEHOLDER42}
                    style={screenStyles.paddingVertical}
                    onChangeText={formik.handleChange('metrics_storyPointCompletion')}
                    onBlur={formik.handleBlur('metrics_storyPointCompletion')}
                    value={formik.values.metrics_storyPointCompletion}
                    error={formik.errors.metrics_storyPointCompletion}
                    touched={formik.touched.metrics_storyPointCompletion}
                    isRequired
                    keyboardType="numeric"
                />
                <CustomInput
                    label={STRINGS.METRICS_INPUT_TITLE43}
                    placeholder={isEditMode ? '' : STRINGS.METRICS_INPUT_PLACEHOLDER43}
                    style={screenStyles.paddingVertical}
                    onChangeText={formik.handleChange('metrics_devPracticeCompletion')}
                    onBlur={formik.handleBlur('metrics_devPracticeCompletion')}
                    value={formik.values.metrics_devPracticeCompletion}
                    error={formik.errors.metrics_devPracticeCompletion}
                    touched={formik.touched.metrics_devPracticeCompletion}
                    isRequired
                    keyboardType="numeric"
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
                button2Style={{ backgroundColor: colors.white }}
                button2TextStyle={{ color: colors.darkText }}
            />
        </ScrollView>
    );
};

export default LogForm;
import React, { useMemo } from 'react';
import { ScrollView, View, TouchableOpacity, Animated, Text } from 'react-native';
import CustomInput from './customInput';
import CustomDropdown from './customDropdown';
import Header from '../navigation/header';
import CustomLink from '../primitives/customLink';
import CustomOverlay from '../primitives/customOverlay';
import CustomCard from '../primitives/customCard';
import { Ionicons } from '@expo/vector-icons';
import { calculateScoreAndPercentage } from '../../../utils/logCalculations';
import { useSelector } from 'react-redux';
import { selectLogs, selectAvailableMemberOptions, selectAvailableSprintOptions } from '../../../store/slices/logsSlice';
import { useRefreshAnimation } from '../../../hooks/useRefreshAnimation';
import { getSprintReport } from '../../../network/sprintReportsService';
import { getUser } from '../../../network/usersService';
import {
    screenStyles,
    commonPatterns,
    CONSTANTS,
    commonStyles,
    layout,
    colors
} from '../../design';

const LogForm = ({
    showSprintInfo = false,
    isEditMode = false,
    formik,
    allMemberOptions = [],
    sprintDate,
    onDelete,
    readOnly = false,
    hideUserDropdown = false,
    submissionCount,
    user,
}) => {
    const [isDeleteOverlayVisible, setDeleteOverlayVisible] = React.useState(false);
    const [isDeleting, setDeleting] = React.useState(false);
    const [metricsRefreshError, setMetricsRefreshError] = React.useState('');
    
    // Get all logs from Redux for filtering
    const allLogs = useSelector(selectLogs);
    
    // Custom functions
    const { rotate, triggerRefresh } = useRefreshAnimation();
    
    const handleRefreshMetrics = React.useCallback(async () => {
        const sprint = formik.values[CONSTANTS.FIELD_SPRINT];
        const teamMemberDocId = formik.values[CONSTANTS.FIELD_TEAM_MEMBER];
        
        if (!sprint || !teamMemberDocId) {
            setMetricsRefreshError(CONSTANTS.METRICS_REFRESH_ERROR);
            return;
        }
        
        setMetricsRefreshError('');
        triggerRefresh();
        
        try {
            // Fetch the sprint report from Firebase
            const sprintReport = await getSprintReport(sprint);
            
            // Check if sprint document exists
            if (!sprintReport) {
                setMetricsRefreshError(CONSTANTS.METRICS_NO_SPRINT_DATA_ERROR);
                return;
            }
            
            // Get the user document to retrieve the userId field
            const userDoc = await getUser(teamMemberDocId);
            
            if (!userDoc || !userDoc.userId) {
                setMetricsRefreshError('Unable to find user ID for selected team member.');
                return;
            }
            
            const userId = userDoc.userId;
            
            // Check if members object exists and has the user
            if (!sprintReport.members || !sprintReport.members[userId]) {
                setMetricsRefreshError(CONSTANTS.METRICS_NO_USER_DATA_ERROR);
                return;
            }
            
            // Get the user's metrics
            const userMetrics = sprintReport.members[userId];
            
            // Autofill the form fields
            formik.setFieldValue(
                CONSTANTS.FIELD_METRICS_STORY_COMPLETION,
                String(userMetrics.completionPercentage || 0)
            );
            formik.setFieldValue(
                CONSTANTS.FIELD_METRICS_STORY_POINT_COMPLETION,
                String(userMetrics.totalStoryPoints || 0)
            );
            formik.setFieldValue(
                CONSTANTS.FIELD_METRICS_DEV_PRACTICE_COMPLETION,
                String(userMetrics.differenceHours || 0)
            );
            
        } catch (error) {
            console.error('Error fetching sprint metrics:', error);
            setMetricsRefreshError('Failed to fetch metrics. Please try again.');
        }
    }, [formik, triggerRefresh]);    // Helper functions to filter options based on submitted logs
    const getAvailableMemberOptions = React.useCallback((sprint, options) => {
        if (!sprint || !options || options.length === 0) {
            return options || [];
        }
        
        const sprintLogs = allLogs.filter(log => log.sprint === sprint);
        const submittedUserIds = sprintLogs.map(log => log[CONSTANTS.FIELD_TEAM_MEMBER]);
        return options.filter(option => !submittedUserIds.includes(option.value));
    }, [allLogs]);
    
    const getAvailableSprintOptions = React.useCallback((uid) => {
        if (!uid) {
            return CONSTANTS.SPRINT_OPTIONS;
        }
        
        const userLogs = allLogs.filter(log => log[CONSTANTS.FIELD_TEAM_MEMBER] === uid);
        const submittedSprints = userLogs.map(log => log.sprint);
        return CONSTANTS.SPRINT_OPTIONS.filter(sprint => !submittedSprints.includes(sprint.value));
    }, [allLogs]);

    const section1Values = [
        formik.values[CONSTANTS.FIELD_COMPLIANCE_PR_CREATION],
        formik.values[CONSTANTS.FIELD_COMPLIANCE_PR_NOTIFICATION],
        formik.values[CONSTANTS.FIELD_COMPLIANCE_TICKET_CREATION],
        formik.values[CONSTANTS.FIELD_COMPLIANCE_TICKET_DAY_END_UPDATE],
    ];

    const { score: section1Score, percentage: section1Percentage } = React.useMemo(() => {
        return calculateScoreAndPercentage(
            section1Values,
            CONSTANTS.PROCESS_COMPLIANCE_OPTIONS,
            5
        );
    }, [section1Values]);

    const section2Values = [
        formik.values[CONSTANTS.FIELD_QUALITY_UNIT_TEST],
        formik.values[CONSTANTS.FIELD_QUALITY_FREE_FORM_CODE_SMELLS],
    ];

    const { score: section2Score, percentage: section2Percentage } = React.useMemo(() => {
        return calculateScoreAndPercentage(
            section2Values,
            CONSTANTS.CODE_QUALITY_OPTIONS,
            5
        );
    }, [section2Values]);

    const section3Values = [
        formik.values[CONSTANTS.FIELD_ENGAGEMENT_PARTICIPATION],
        formik.values[CONSTANTS.FIELD_ENGAGEMENT_COLLABORATION],
    ];

    const { score: section3Score, percentage: section3Percentage } = React.useMemo(() => {
        return calculateScoreAndPercentage(
            section3Values,
            CONSTANTS.ENGAGEMENT_OPTIONS,
            5
        );
    }, [section3Values]);

    // Compute available member options based on selected sprint
    const availableMemberOptions = useMemo(() => {
        if (!showSprintInfo) return [];
        
        const sprint = formik.values[CONSTANTS.FIELD_SPRINT];
        if (!sprint || !allMemberOptions || allMemberOptions.length === 0) {
            return allMemberOptions || [];
        }
        
        return getAvailableMemberOptions(sprint, allMemberOptions);
    }, [
        showSprintInfo,
        formik.values[CONSTANTS.FIELD_SPRINT],
        allMemberOptions,
        getAvailableMemberOptions,
        submissionCount, // Re-compute when submission happens
    ]);

    // Compute available sprint options based on selected team member
    const filteredSprintOptions = useMemo(() => {
        if (!showSprintInfo) return CONSTANTS.SPRINT_OPTIONS;
        
        const teamMember = formik.values[CONSTANTS.FIELD_TEAM_MEMBER];
        if (!teamMember) {
            return CONSTANTS.SPRINT_OPTIONS;
        }
        
        return getAvailableSprintOptions(teamMember);
    }, [
        showSprintInfo,
        formik.values[CONSTANTS.FIELD_TEAM_MEMBER],
        getAvailableSprintOptions,
    ]);

    return (
        <ScrollView
            contentContainerStyle={screenStyles.editProfileScrollContainer}
            showsVerticalScrollIndicator={true}
            keyboardShouldPersistTaps="handled"
        >
            {showSprintInfo && (
                <>
                    <View style={[commonStyles.flexRowSpaceBetween, commonStyles.card, screenStyles.logsSprintInfo]}>
                        <Header
                            style={commonPatterns.transparentSection}
                            title={CONSTANTS.CURRENT_SPRINT_LABEL}
                            titleStyle={commonStyles.labelStyle}
                            subtitle={formik.values[CONSTANTS.FIELD_SPRINT] || ''}
                        />
                        <Header
                            style={commonPatterns.transparentSection}
                            title={sprintDate}
                            titleStyle={commonStyles.labelStyle}
                        />
                    </View>
                    <CustomDropdown
                        label={CONSTANTS.SPRINT_LABEL}
                        value={formik.values[CONSTANTS.FIELD_SPRINT]}
                        onSelect={value => formik.setFieldValue(CONSTANTS.FIELD_SPRINT, value)}
                        options={filteredSprintOptions}
                        placeholder={CONSTANTS.SPRINT_LABEL}
                        style={screenStyles.logsDropdowns}
                        error={formik.errors[CONSTANTS.FIELD_SPRINT]}
                        touched={formik.touched[CONSTANTS.FIELD_SPRINT]}
                        isRequired
                        disabled={readOnly}
                    />
                </>
            )}
            {!hideUserDropdown && (
                <CustomDropdown
                    label={isEditMode ? CONSTANTS.EDIT_TEAM_MEMBER_TITLE : CONSTANTS.TEAM_MEMBER_TITLE}
                    value={formik.values[CONSTANTS.FIELD_TEAM_MEMBER]}
                    onSelect={value => formik.setFieldValue(CONSTANTS.FIELD_TEAM_MEMBER, value)}
                    options={isEditMode ? allMemberOptions : availableMemberOptions}
                    placeholder={CONSTANTS.TEAM_MEMBER_PLACEHOLDER}
                    style={screenStyles.logsDropdowns}
                    error={formik.errors[CONSTANTS.FIELD_TEAM_MEMBER]}
                    touched={formik.touched[CONSTANTS.FIELD_TEAM_MEMBER]}
                    isRequired
                    disabled={readOnly}
                />
            )}
            {/* Section 1: Process Compliance */}
            <View style={commonStyles.card}>
                <Header
                    style={commonPatterns.transparentSection}
                    title={CONSTANTS.SECTION1}
                    titleStyle={[commonStyles.labelStyle, commonStyles.logSectionHeader]}
                />
                <Header
                    style={commonPatterns.transparentSection}
                    title={CONSTANTS.SECTION11}
                    titleStyle={commonStyles.labelStyle}
                    subtitle={CONSTANTS.SECTION11_DESCRIPTION}
                />
                <CustomDropdown
                    label={CONSTANTS.COMPLIANCE_DROPDOWN_TITLE11}
                    value={formik.values[CONSTANTS.FIELD_COMPLIANCE_PR_CREATION]}
                    onSelect={value => formik.setFieldValue(CONSTANTS.FIELD_COMPLIANCE_PR_CREATION, value)}
                    options={CONSTANTS.PROCESS_COMPLIANCE_OPTIONS}
                    placeholder={isEditMode ? '' : CONSTANTS.COMPLIANCE_DROPDOWN_PLACEHOLDER1}
                    style={screenStyles.logsDropdowns}
                    error={formik.errors[CONSTANTS.FIELD_COMPLIANCE_PR_CREATION]}
                    touched={formik.touched[CONSTANTS.FIELD_COMPLIANCE_PR_CREATION]}
                    isRequired
                    disabled={readOnly}
                />
                <CustomInput
                    label={CONSTANTS.COMMENTS_TITLE}
                    placeholder={isEditMode ? '' : CONSTANTS.COMMENTS_PLACEHOLDER}
                    style={screenStyles.paddingVertical}
                    onChangeText={formik.handleChange(CONSTANTS.FIELD_NOTES_PR_CREATION)}
                    onBlur={formik.handleBlur(CONSTANTS.FIELD_NOTES_PR_CREATION)}
                    value={formik.values[CONSTANTS.FIELD_NOTES_PR_CREATION]}
                    isOptional
                    disabled={readOnly}
                />
                <Header
                    style={commonPatterns.transparentSection}
                    title={CONSTANTS.SECTION12}
                    titleStyle={commonStyles.labelStyle}
                    subtitle={CONSTANTS.SECTION12_DESCRIPTION}
                />
                <CustomDropdown
                    label={CONSTANTS.COMPLIANCE_DROPDOWN_TITLE12}
                    value={formik.values[CONSTANTS.FIELD_COMPLIANCE_PR_NOTIFICATION]}
                    onSelect={value => formik.setFieldValue(CONSTANTS.FIELD_COMPLIANCE_PR_NOTIFICATION, value)}
                    options={CONSTANTS.PROCESS_COMPLIANCE_OPTIONS}
                    placeholder={isEditMode ? '' : CONSTANTS.COMPLIANCE_DROPDOWN_PLACEHOLDER1}
                    style={screenStyles.logsDropdowns}
                    error={formik.errors[CONSTANTS.FIELD_COMPLIANCE_PR_NOTIFICATION]}
                    touched={formik.touched[CONSTANTS.FIELD_COMPLIANCE_PR_NOTIFICATION]}
                    isRequired
                    disabled={readOnly}
                />
                <CustomInput
                    label={CONSTANTS.COMMENTS_TITLE}
                    placeholder={isEditMode ? '' : CONSTANTS.COMMENTS_PLACEHOLDER}
                    style={screenStyles.paddingVertical}
                    onChangeText={formik.handleChange(CONSTANTS.FIELD_NOTES_PR_NOTIFICATION)}
                    onBlur={formik.handleBlur(CONSTANTS.FIELD_NOTES_PR_NOTIFICATION)}
                    value={formik.values[CONSTANTS.FIELD_NOTES_PR_NOTIFICATION]}
                    isOptional
                    disabled={readOnly}
                />
                <Header
                    style={commonPatterns.transparentSection}
                    title={CONSTANTS.SECTION13}
                    titleStyle={commonStyles.labelStyle}
                    subtitle={CONSTANTS.SECTION13_DESCRIPTION}
                />
                <CustomDropdown
                    label={CONSTANTS.COMPLIANCE_DROPDOWN_TITLE13}
                    value={formik.values[CONSTANTS.FIELD_COMPLIANCE_TICKET_CREATION]}
                    onSelect={value => formik.setFieldValue(CONSTANTS.FIELD_COMPLIANCE_TICKET_CREATION, value)}
                    options={CONSTANTS.PROCESS_COMPLIANCE_OPTIONS}
                    placeholder={isEditMode ? '' : CONSTANTS.COMPLIANCE_DROPDOWN_PLACEHOLDER1}
                    style={screenStyles.logsDropdowns}
                    error={formik.errors[CONSTANTS.FIELD_COMPLIANCE_TICKET_CREATION]}
                    touched={formik.touched[CONSTANTS.FIELD_COMPLIANCE_TICKET_CREATION]}
                    isRequired
                    disabled={readOnly}
                />
                <CustomInput
                    label={CONSTANTS.COMMENTS_TITLE}
                    placeholder={isEditMode ? '' : CONSTANTS.COMMENTS_PLACEHOLDER}
                    style={screenStyles.paddingVertical}
                    onChangeText={formik.handleChange(CONSTANTS.FIELD_NOTES_TICKET_CREATION)}
                    onBlur={formik.handleBlur(CONSTANTS.FIELD_NOTES_TICKET_CREATION)}
                    value={formik.values[CONSTANTS.FIELD_NOTES_TICKET_CREATION]}
                    isOptional
                    disabled={readOnly}
                />
                <Header
                    style={commonPatterns.transparentSection}
                    title={CONSTANTS.SECTION14}
                    titleStyle={commonStyles.labelStyle}
                    subtitle={CONSTANTS.SECTION14_DESCRIPTION}
                />
                <CustomDropdown
                    label={CONSTANTS.COMPLIANCE_DROPDOWN_TITLE14}
                    value={formik.values[CONSTANTS.FIELD_COMPLIANCE_TICKET_DAY_END_UPDATE]}
                    onSelect={value => formik.setFieldValue(CONSTANTS.FIELD_COMPLIANCE_TICKET_DAY_END_UPDATE, value)}
                    options={CONSTANTS.PROCESS_COMPLIANCE_OPTIONS}
                    placeholder={isEditMode ? '' : CONSTANTS.COMPLIANCE_DROPDOWN_PLACEHOLDER1}
                    style={screenStyles.logsDropdowns}
                    error={formik.errors[CONSTANTS.FIELD_COMPLIANCE_TICKET_DAY_END_UPDATE]}
                    touched={formik.touched[CONSTANTS.FIELD_COMPLIANCE_TICKET_DAY_END_UPDATE]}
                    isRequired
                    disabled={readOnly}
                />
                <CustomInput
                    label={CONSTANTS.COMMENTS_TITLE}
                    placeholder={isEditMode ? '' : CONSTANTS.COMMENTS_PLACEHOLDER}
                    style={screenStyles.paddingVertical}
                    onChangeText={formik.handleChange(CONSTANTS.FIELD_NOTES_TICKET_DAY_END_UPDATE)}
                    onBlur={formik.handleBlur(CONSTANTS.FIELD_NOTES_TICKET_DAY_END_UPDATE)}
                    value={formik.values[CONSTANTS.FIELD_NOTES_TICKET_DAY_END_UPDATE]}
                    isOptional
                    disabled={readOnly}
                />
                <View style={commonStyles.flexRowSpaceBetween}>
                    <CustomCard
                        style={screenStyles.logsPercentage}
                        title={CONSTANTS.SCORE1}
                        titleStyle={commonStyles.subtitle}
                        subtitle={String(section1Score)}
                    />
                    <CustomCard
                        style={screenStyles.logsPercentage}
                        title={CONSTANTS.PERCENTAGE1}
                        titleStyle={commonStyles.subtitle}
                        subtitle={section1Percentage}
                    />
                </View>
            </View>
            {/* Section 2: Code Quality */}
            <View style={commonStyles.card}>
                <Header
                    style={commonPatterns.transparentSection}
                    title={CONSTANTS.SECTION2}
                    titleStyle={[commonStyles.labelStyle, commonStyles.logSectionHeader]}
                />
                <Header
                    style={commonPatterns.transparentSection}
                    title={CONSTANTS.SECTION21}
                    titleStyle={commonStyles.labelStyle}
                    subtitle={CONSTANTS.SECTION21_DESCRIPTION}
                />
                <CustomDropdown
                    label={CONSTANTS.COMPLIANCE_DROPDOWN_TITLE21}
                    value={formik.values[CONSTANTS.FIELD_QUALITY_UNIT_TEST]}
                    onSelect={value => formik.setFieldValue(CONSTANTS.FIELD_QUALITY_UNIT_TEST, value)}
                    options={CONSTANTS.CODE_QUALITY_OPTIONS}
                    placeholder={isEditMode ? '' : CONSTANTS.COMPLIANCE_DROPDOWN_PLACEHOLDER2}
                    style={screenStyles.logsDropdowns}
                    error={formik.errors[CONSTANTS.FIELD_QUALITY_UNIT_TEST]}
                    touched={formik.touched[CONSTANTS.FIELD_QUALITY_UNIT_TEST]}
                    isRequired
                    disabled={readOnly}
                />
                <CustomInput
                    label={CONSTANTS.COMMENTS_TITLE}
                    placeholder={isEditMode ? '' : CONSTANTS.COMMENTS_PLACEHOLDER}
                    style={screenStyles.paddingVertical}
                    onChangeText={formik.handleChange(CONSTANTS.FIELD_NOTES_UNIT_TEST)}
                    onBlur={formik.handleBlur(CONSTANTS.FIELD_NOTES_UNIT_TEST)}
                    value={formik.values[CONSTANTS.FIELD_NOTES_UNIT_TEST]}
                    isOptional
                    disabled={readOnly}
                />
                <Header
                    style={commonPatterns.transparentSection}
                    title={CONSTANTS.SECTION22}
                    titleStyle={commonStyles.labelStyle}
                    subtitle={CONSTANTS.SECTION22_DESCRIPTION}
                />
                <CustomDropdown
                    label={CONSTANTS.COMPLIANCE_DROPDOWN_TITLE22}
                    value={formik.values[CONSTANTS.FIELD_QUALITY_FREE_FORM_CODE_SMELLS]}
                    onSelect={value => formik.setFieldValue(CONSTANTS.FIELD_QUALITY_FREE_FORM_CODE_SMELLS, value)}
                    options={CONSTANTS.CODE_QUALITY_OPTIONS}
                    placeholder={isEditMode ? '' : CONSTANTS.COMPLIANCE_DROPDOWN_PLACEHOLDER2}
                    style={screenStyles.logsDropdowns}
                    error={formik.errors[CONSTANTS.FIELD_QUALITY_FREE_FORM_CODE_SMELLS]}
                    touched={formik.touched[CONSTANTS.FIELD_QUALITY_FREE_FORM_CODE_SMELLS]}
                    isRequired
                    disabled={readOnly}
                />
                <CustomInput
                    label={CONSTANTS.COMMENTS_TITLE}
                    placeholder={isEditMode ? '' : CONSTANTS.COMMENTS_PLACEHOLDER}
                    style={screenStyles.paddingVertical}
                    onChangeText={formik.handleChange(CONSTANTS.FIELD_NOTES_FREE_FORM_CODE_SMELLS)}
                    onBlur={formik.handleBlur(CONSTANTS.FIELD_NOTES_FREE_FORM_CODE_SMELLS)}
                    value={formik.values[CONSTANTS.FIELD_NOTES_FREE_FORM_CODE_SMELLS]}
                    isOptional
                    disabled={readOnly}
                />
                <View style={commonStyles.flexRowSpaceBetween}>
                    <CustomCard
                        style={screenStyles.logsPercentage}
                        title={CONSTANTS.SCORE2}
                        titleStyle={commonStyles.subtitle}
                        subtitle={String(section2Score)}
                    />
                    <CustomCard
                        style={screenStyles.logsPercentage}
                        title={CONSTANTS.PERCENTAGE2}
                        titleStyle={commonStyles.subtitle}
                        subtitle={section2Percentage}
                    />
                </View>
            </View>
            {/* Section 3: Team Player (Engagement) */}
            <View style={commonStyles.card}>
                <Header
                    style={commonPatterns.transparentSection}
                    title={CONSTANTS.SECTION3}
                    titleStyle={[commonStyles.labelStyle, commonStyles.logSectionHeader]}
                />
                <Header
                    style={commonPatterns.transparentSection}
                    title={CONSTANTS.SECTION31}
                    titleStyle={commonStyles.labelStyle}
                    subtitle={CONSTANTS.SECTION31_DESCRIPTION}
                />
                <CustomDropdown
                    label={CONSTANTS.COMPLIANCE_DROPDOWN_TITLE31}
                    value={formik.values[CONSTANTS.FIELD_ENGAGEMENT_PARTICIPATION]}
                    onSelect={value => formik.setFieldValue(CONSTANTS.FIELD_ENGAGEMENT_PARTICIPATION, value)}
                    options={CONSTANTS.ENGAGEMENT_OPTIONS}
                    placeholder={isEditMode ? '' : CONSTANTS.COMPLIANCE_DROPDOWN_PLACEHOLDER3}
                    style={screenStyles.logsDropdowns}
                    error={formik.errors[CONSTANTS.FIELD_ENGAGEMENT_PARTICIPATION]}
                    touched={formik.touched[CONSTANTS.FIELD_ENGAGEMENT_PARTICIPATION]}
                    isRequired
                    disabled={readOnly}
                />
                <CustomInput
                    label={CONSTANTS.COMMENTS_TITLE}
                    placeholder={isEditMode ? '' : CONSTANTS.COMMENTS_PLACEHOLDER}
                    style={screenStyles.paddingVertical}
                    onChangeText={formik.handleChange(CONSTANTS.FIELD_NOTES_PARTICIPATION)}
                    onBlur={formik.handleBlur(CONSTANTS.FIELD_NOTES_PARTICIPATION)}
                    value={formik.values[CONSTANTS.FIELD_NOTES_PARTICIPATION]}
                    isOptional
                    disabled={readOnly}
                />
                <Header
                    style={commonPatterns.transparentSection}
                    title={CONSTANTS.SECTION32}
                    titleStyle={commonStyles.labelStyle}
                    subtitle={CONSTANTS.SECTION32_DESCRIPTION}
                />
                <CustomDropdown
                    label={CONSTANTS.COMPLIANCE_DROPDOWN_TITLE32}
                    value={formik.values[CONSTANTS.FIELD_ENGAGEMENT_COLLABORATION]}
                    onSelect={value => formik.setFieldValue(CONSTANTS.FIELD_ENGAGEMENT_COLLABORATION, value)}
                    options={CONSTANTS.ENGAGEMENT_OPTIONS}
                    placeholder={isEditMode ? '' : CONSTANTS.COMPLIANCE_DROPDOWN_PLACEHOLDER3_2}
                    style={screenStyles.logsDropdowns}
                    error={formik.errors[CONSTANTS.FIELD_ENGAGEMENT_COLLABORATION]}
                    touched={formik.touched[CONSTANTS.FIELD_ENGAGEMENT_COLLABORATION]}
                    isRequired
                    disabled={readOnly}
                />
                <CustomInput
                    label={CONSTANTS.COMMENTS_TITLE}
                    placeholder={isEditMode ? '' : CONSTANTS.COMMENTS_PLACEHOLDER}
                    style={screenStyles.paddingVertical}
                    onChangeText={formik.handleChange(CONSTANTS.FIELD_NOTES_COLLABORATION)}
                    onBlur={formik.handleBlur(CONSTANTS.FIELD_NOTES_COLLABORATION)}
                    value={formik.values[CONSTANTS.FIELD_NOTES_COLLABORATION]}
                    isOptional
                    disabled={readOnly}
                />
                <View style={commonStyles.flexRowSpaceBetween}>
                    <CustomCard
                        style={screenStyles.logsPercentage}
                        title={CONSTANTS.SCORE3}
                        titleStyle={commonStyles.subtitle}
                        subtitle={String(section3Score)}
                    />
                    <CustomCard
                        style={screenStyles.logsPercentage}
                        title={CONSTANTS.PERCENTAGE3}
                        titleStyle={commonStyles.subtitle}
                        subtitle={section3Percentage}
                    />
                </View>
            </View>
            {/* Section 4: Team Performance Metrics */}
            <View style={commonStyles.card}>
                <View style={commonStyles.flexRowSpaceBetween}>
                    <Header
                        style={commonPatterns.transparentSection}
                        title={CONSTANTS.SECTION4}
                        titleStyle={[commonStyles.labelStyle, commonStyles.logSectionHeader]}
                    />
                    {!isEditMode && (
                        <TouchableOpacity
                            onPress={handleRefreshMetrics}
                            style={screenStyles.refreshIconContainer}
                        >
                            <Animated.View style={{ transform: [{ rotate }] }}>
                                <Ionicons
                                    name={CONSTANTS.ICON_REFRESH}
                                    size={layout.icon.md}
                                    color={colors.primary}
                                />
                            </Animated.View>
                        </TouchableOpacity>
                    )}
                </View>
                {metricsRefreshError ? (
                    <Text style={commonStyles.errorText}>{metricsRefreshError}</Text>
                ) : null}
                <CustomInput
                    label={CONSTANTS.METRICS_INPUT_TITLE41}
                    placeholder={isEditMode ? '' : CONSTANTS.METRICS_INPUT_PLACEHOLDER41}
                    style={screenStyles.paddingVertical}
                    onChangeText={formik.handleChange(CONSTANTS.FIELD_METRICS_STORY_COMPLETION)}
                    onBlur={formik.handleBlur(CONSTANTS.FIELD_METRICS_STORY_COMPLETION)}
                    value={formik.values[CONSTANTS.FIELD_METRICS_STORY_COMPLETION]}
                    error={formik.errors[CONSTANTS.FIELD_METRICS_STORY_COMPLETION]}
                    touched={formik.touched[CONSTANTS.FIELD_METRICS_STORY_COMPLETION]}
                    isRequired
                    disabled={true}
                />
                <CustomInput
                    label={CONSTANTS.METRICS_INPUT_TITLE42}
                    placeholder={isEditMode ? '' : CONSTANTS.METRICS_INPUT_PLACEHOLDER42}
                    style={screenStyles.paddingVertical}
                    onChangeText={formik.handleChange(CONSTANTS.FIELD_METRICS_STORY_POINT_COMPLETION)}
                    onBlur={formik.handleBlur(CONSTANTS.FIELD_METRICS_STORY_POINT_COMPLETION)}
                    value={formik.values[CONSTANTS.FIELD_METRICS_STORY_POINT_COMPLETION]}
                    error={formik.errors[CONSTANTS.FIELD_METRICS_STORY_POINT_COMPLETION]}
                    touched={formik.touched[CONSTANTS.FIELD_METRICS_STORY_POINT_COMPLETION]}
                    isRequired
                    disabled={true}
                />
                <CustomInput
                    label={CONSTANTS.METRICS_INPUT_TITLE43}
                    placeholder={isEditMode ? '' : CONSTANTS.METRICS_INPUT_PLACEHOLDER43}
                    style={screenStyles.paddingVertical}
                    onChangeText={formik.handleChange(CONSTANTS.FIELD_METRICS_DEV_PRACTICE_COMPLETION)}
                    onBlur={formik.handleBlur(CONSTANTS.FIELD_METRICS_DEV_PRACTICE_COMPLETION)}
                    value={formik.values[CONSTANTS.FIELD_METRICS_DEV_PRACTICE_COMPLETION]}
                    error={formik.errors[CONSTANTS.FIELD_METRICS_DEV_PRACTICE_COMPLETION]}
                    touched={formik.touched[CONSTANTS.FIELD_METRICS_DEV_PRACTICE_COMPLETION]}
                    isRequired
                    disabled={true}
                />
            </View>
            {isEditMode && !readOnly && (
                <CustomLink
                    text={CONSTANTS.DELETE_LINK}
                    icon={CONSTANTS.ICON_TRASH_OUTLINE}
                    style={screenStyles.deleteContainer}
                    textStyle={screenStyles.logoutTxt}
                    iconSize={layout.icon.lg}
                    onPress={() => setDeleteOverlayVisible(true)}
                />
            )}
            <CustomOverlay
                visible={isDeleteOverlayVisible}
                onClose={() => setDeleteOverlayVisible(false)}
                headerTitle={CONSTANTS.OVERLAY_DELETE_LOG_TITLE}
                headerTitleStyle={{ color: colors.darkText }}
                buttonsContainerStyle={{ flexDirection: 'column' }}
                button1Title={CONSTANTS.OVERLAY_DELETE_BUTTON}
                button1OnPress={async () => {
                    setDeleting(true);
                    await onDelete();
                    setDeleting(false);
                    setDeleteOverlayVisible(false);
                }}
                button1Loading={isDeleting}
                button2Title={CONSTANTS.OVERLAY_CANCEL_BUTTON}
                button2OnPress={() => setDeleteOverlayVisible(false)}
                button2Style={{ backgroundColor: colors.white }}
                button2TextStyle={{ color: colors.darkText }}
            />
        </ScrollView>
    );
};

export default LogForm;
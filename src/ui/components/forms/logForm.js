import React from 'react';
import { ScrollView, View } from 'react-native';
import CustomInput from './customInput';
import CustomDropdown from './customDropdown';
import Header from '../navigation/header';
import CustomLink from '../primitives/customLink';
import CustomOverlay from '../primitives/customOverlay';
import CustomCard from '../primitives/customCard';
import { calculateScoreAndPercentage } from '../../../utils/logCalculations';
import { useLogs } from '../../features/sprintLog/context/useLogs';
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
    memberOptions = [],
    setAvailableMemberOptions,
    sprintOptions = CONSTANTS.SPRINT_OPTIONS,
    setFilteredSprintOptions,
    sprintDate,
    onDelete,
    readOnly = false,
    hideUserDropdown = false,
    submissionCount,
    user,
}) => {
    const [isDeleteOverlayVisible, setDeleteOverlayVisible] = React.useState(false);
    const [isDeleting, setDeleting] = React.useState(false);
    // Use the logs context to get all logs data
    const { logs } = useLogs();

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

    React.useEffect(() => {
        if (showSprintInfo) {
            const sprint = formik.values[CONSTANTS.FIELD_SPRINT_NUM];
            const filterSubmittedUsers = () => {
                if (allMemberOptions.length > 0 && sprint) {
                    try {
                        // Filter logs by sprint using context data
                        const sprintLogs = logs.filter(log => log.sprint === sprint);
                        const submittedUserIds = sprintLogs.map(log => log[CONSTANTS.FIELD_TEAM_MEMBER]);
                        const availableUsers = allMemberOptions.filter(u => !submittedUserIds.includes(u.value));
                        setAvailableMemberOptions(availableUsers);
                    } catch (error) {
                        console.error(CONSTANTS.FILTER_SUBMITTED_USERS_ERROR, error);
                    }
                } else if (user && user.role !== CONSTANTS.ROLE_ADMIN && user.role !== CONSTANTS.ROLE_MANAGER) {
                    setAvailableMemberOptions([]);
                } else {
                    setAvailableMemberOptions(allMemberOptions);
                }
            };

            filterSubmittedUsers();
        }
    }, [allMemberOptions, formik.values[CONSTANTS.FIELD_SPRINT_NUM], user?.role, submissionCount, showSprintInfo, logs]);

    React.useEffect(() => {
        if (showSprintInfo) {
            const teamMember = formik.values[CONSTANTS.FIELD_TEAM_MEMBER];
            const filterSprintOptions = () => {
                if (teamMember) {
                    try {
                        // Filter logs by user using context data
                        const userLogs = logs.filter(log => log[CONSTANTS.FIELD_TEAM_MEMBER] === teamMember);
                        const submittedSprints = userLogs.map(log => log.sprint);
                        const availableSprints = CONSTANTS.SPRINT_OPTIONS.filter(sprint => !submittedSprints.includes(sprint.value));
                        setFilteredSprintOptions(availableSprints);
                    } catch (error) {
                        console.error("Error filtering sprint options: ", error);
                    }
                } else {
                    setFilteredSprintOptions(CONSTANTS.SPRINT_OPTIONS);
                }
            };

            filterSprintOptions();
        }
    }, [formik.values[CONSTANTS.FIELD_TEAM_MEMBER], showSprintInfo, logs]);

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
                            subtitle={formik.values[CONSTANTS.FIELD_SPRINT_NUM] || ''}
                        />
                        <Header
                            style={commonPatterns.transparentSection}
                            title={sprintDate}
                            titleStyle={commonStyles.labelStyle}
                        />
                    </View>
                    <CustomDropdown
                        label={CONSTANTS.SPRINT_LABEL}
                        value={formik.values[CONSTANTS.FIELD_SPRINT_NUM]}
                        onSelect={value => formik.setFieldValue(CONSTANTS.FIELD_SPRINT_NUM, value)}
                        options={sprintOptions}
                        placeholder={CONSTANTS.SPRINT_LABEL}
                        style={screenStyles.logsDropdowns}
                        error={formik.errors[CONSTANTS.FIELD_SPRINT_NUM]}
                        touched={formik.touched[CONSTANTS.FIELD_SPRINT_NUM]}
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
                    options={memberOptions}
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
                <Header
                    style={commonPatterns.transparentSection}
                    title={CONSTANTS.SECTION4}
                    titleStyle={[commonStyles.labelStyle, commonStyles.logSectionHeader]}
                />
                <CustomInput
                    label={CONSTANTS.METRICS_INPUT_TITLE41}
                    placeholder={isEditMode ? '' : CONSTANTS.METRICS_INPUT_PLACEHOLDER41}
                    style={screenStyles.paddingVertical}
                    onChangeText={formik.handleChange(CONSTANTS.FIELD_METRICS_STORY_COMPLETION)}
                    onBlur={formik.handleBlur(CONSTANTS.FIELD_METRICS_STORY_COMPLETION)}
                    value={formik.values[CONSTANTS.FIELD_METRICS_STORY_COMPLETION]}
                    error={formik.errors[CONSTANTS.FIELD_METRICS_STORY_COMPLETION]}
                    touched={formik.touched[CONSTANTS.FIELD_METRICS_STORY_COMPLETION]}
                    disabled={readOnly}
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
                    disabled={readOnly}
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
                    disabled={readOnly}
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
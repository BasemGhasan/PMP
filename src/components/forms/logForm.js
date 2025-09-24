import React from 'react';
import { ScrollView, View } from 'react-native';
import CustomInput from '../ui/customInput';
import CustomDropdown from '../ui/customDropdown';
import Header from '../ui/header';
import CustomLink from '../ui/customLink';
import CustomOverlay from '../ui/customOverlay';
import CustomCard from '../ui/customCard';
import { calculateScoreAndPercentage } from '../../services/logCalculationsService';
import { getLogsInSprint, getLogsByUser } from '../../services/logsService';
import {
    screenStyles,
    commonPatterns,
    STRINGS,
    commonStyles,
    layout,
    colors
} from '../../design/tokens';

const LogForm = ({
    showSprintInfo = false,
    isEditMode = false,
    formik,
    allMemberOptions = [],
    memberOptions = [],
    setAvailableMemberOptions,
    sprintOptions = STRINGS.SPRINT_OPTIONS,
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

    const section1Values = [
        formik.values[STRINGS.FIELD_COMPLIANCE_PR_CREATION],
        formik.values[STRINGS.FIELD_COMPLIANCE_PR_NOTIFICATION],
        formik.values[STRINGS.FIELD_COMPLIANCE_TICKET_CREATION],
        formik.values[STRINGS.FIELD_COMPLIANCE_TICKET_DAY_END_UPDATE],
    ];

    const { score: section1Score, percentage: section1Percentage } = React.useMemo(() => {
        return calculateScoreAndPercentage(
            section1Values,
            STRINGS.PROCESS_COMPLIANCE_OPTIONS,
            5
        );
    }, [section1Values]);

    const section2Values = [
        formik.values[STRINGS.FIELD_QUALITY_UNIT_TEST],
        formik.values[STRINGS.FIELD_QUALITY_FREE_FORM_CODE_SMELLS],
    ];

    const { score: section2Score, percentage: section2Percentage } = React.useMemo(() => {
        return calculateScoreAndPercentage(
            section2Values,
            STRINGS.CODE_QUALITY_OPTIONS,
            5
        );
    }, [section2Values]);

    const section3Values = [
        formik.values[STRINGS.FIELD_ENGAGEMENT_PARTICIPATION],
        formik.values[STRINGS.FIELD_ENGAGEMENT_COLLABORATION],
    ];

    const { score: section3Score, percentage: section3Percentage } = React.useMemo(() => {
        return calculateScoreAndPercentage(
            section3Values,
            STRINGS.ENGAGEMENT_OPTIONS,
            5
        );
    }, [section3Values]);

    React.useEffect(() => {
        if (showSprintInfo) {
            const sprint = formik.values[STRINGS.FIELD_SPRINT_NUM];
            const filterSubmittedUsers = async () => {
                if (allMemberOptions.length > 0 && sprint) {
                    try {
                        const logs = await getLogsInSprint(sprint);
                        const submittedUserIds = logs.map(log => log[STRINGS.FIELD_TEAM_MEMBER]);
                        const availableUsers = allMemberOptions.filter(u => !submittedUserIds.includes(u.value));
                        setAvailableMemberOptions(availableUsers);
                    } catch (error) {
                        console.error(STRINGS.FILTER_SUBMITTED_USERS_ERROR, error);
                    }
                } else if (user && user.role !== 'admin' && user.role !== 'manager') {
                    setAvailableMemberOptions([]);
                } else {
                    setAvailableMemberOptions(allMemberOptions);
                }
            };

            filterSubmittedUsers();
        }
    }, [allMemberOptions, formik.values[STRINGS.FIELD_SPRINT_NUM], user?.role, submissionCount, showSprintInfo]);

    React.useEffect(() => {
        if (showSprintInfo) {
            const teamMember = formik.values[STRINGS.FIELD_TEAM_MEMBER];
            const filterSprintOptions = async () => {
                if (teamMember) {
                    try {
                        const logs = await getLogsByUser(teamMember);
                        const submittedSprints = logs.map(log => log.sprint);
                        const availableSprints = STRINGS.SPRINT_OPTIONS.filter(sprint => !submittedSprints.includes(sprint.value));
                        setFilteredSprintOptions(availableSprints);
                    } catch (error) {
                        console.error("Error filtering sprint options: ", error);
                    }
                } else {
                    setFilteredSprintOptions(STRINGS.SPRINT_OPTIONS);
                }
            };

            filterSprintOptions();
        }
    }, [formik.values[STRINGS.FIELD_TEAM_MEMBER], showSprintInfo]);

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
                            title={STRINGS.CURRENT_SPRINT_LABEL}
                            titleStyle={commonStyles.labelStyle}
                            subtitle={formik.values[STRINGS.FIELD_SPRINT_NUM] || ''}
                        />
                        <Header
                            style={commonPatterns.transparentSection}
                            title={sprintDate}
                            titleStyle={commonStyles.labelStyle}
                        />
                    </View>
                    <CustomDropdown
                        label="Select Sprint"
                        value={formik.values[STRINGS.FIELD_SPRINT_NUM]}
                        onSelect={value => formik.setFieldValue(STRINGS.FIELD_SPRINT_NUM, value)}
                        options={sprintOptions}
                        placeholder="Select Sprint"
                        style={screenStyles.logsDropdowns}
                        error={formik.errors[STRINGS.FIELD_SPRINT_NUM]}
                        touched={formik.touched[STRINGS.FIELD_SPRINT_NUM]}
                        isRequired
                        disabled={readOnly}
                    />
                </>
            )}
            {!hideUserDropdown && (
                <CustomDropdown
                    label={isEditMode ? STRINGS.EDIT_TEAM_MEMBER_TITLE : STRINGS.TEAM_MEMBER_TITLE}
                    value={formik.values[STRINGS.FIELD_TEAM_MEMBER]}
                    onSelect={value => formik.setFieldValue(STRINGS.FIELD_TEAM_MEMBER, value)}
                    options={memberOptions}
                    placeholder={STRINGS.TEAM_MEMBER_PLACEHOLDER}
                    style={screenStyles.logsDropdowns}
                    error={formik.errors[STRINGS.FIELD_TEAM_MEMBER]}
                    touched={formik.touched[STRINGS.FIELD_TEAM_MEMBER]}
                    isRequired
                    disabled={readOnly}
                />
            )}
            {/* Section 1: Process Compliance */}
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
                    value={formik.values[STRINGS.FIELD_COMPLIANCE_PR_CREATION]}
                    onSelect={value => formik.setFieldValue(STRINGS.FIELD_COMPLIANCE_PR_CREATION, value)}
                    options={STRINGS.PROCESS_COMPLIANCE_OPTIONS}
                    placeholder={isEditMode ? '' : STRINGS.COMPLIANCE_DROPDOWN_PLACEHOLDER1}
                    style={screenStyles.logsDropdowns}
                    error={formik.errors[STRINGS.FIELD_COMPLIANCE_PR_CREATION]}
                    touched={formik.touched[STRINGS.FIELD_COMPLIANCE_PR_CREATION]}
                    isRequired
                    disabled={readOnly}
                />
                <CustomInput
                    label={STRINGS.COMMENTS_TITLE}
                    placeholder={isEditMode ? '' : STRINGS.COMMENTS_PLACEHOLDER}
                    style={screenStyles.paddingVertical}
                    onChangeText={formik.handleChange(STRINGS.FIELD_NOTES_PR_CREATION)}
                    onBlur={formik.handleBlur(STRINGS.FIELD_NOTES_PR_CREATION)}
                    value={formik.values[STRINGS.FIELD_NOTES_PR_CREATION]}
                    isOptional
                    disabled={readOnly}
                />
                <Header
                    style={commonPatterns.transparentSection}
                    title={STRINGS.SECTION12}
                    titleStyle={commonStyles.labelStyle}
                    subtitle={STRINGS.SECTION12_DESCRIPTION}
                />
                <CustomDropdown
                    label={STRINGS.COMPLIANCE_DROPDOWN_TITLE12}
                    value={formik.values[STRINGS.FIELD_COMPLIANCE_PR_NOTIFICATION]}
                    onSelect={value => formik.setFieldValue(STRINGS.FIELD_COMPLIANCE_PR_NOTIFICATION, value)}
                    options={STRINGS.PROCESS_COMPLIANCE_OPTIONS}
                    placeholder={isEditMode ? '' : STRINGS.COMPLIANCE_DROPDOWN_PLACEHOLDER1}
                    style={screenStyles.logsDropdowns}
                    error={formik.errors[STRINGS.FIELD_COMPLIANCE_PR_NOTIFICATION]}
                    touched={formik.touched[STRINGS.FIELD_COMPLIANCE_PR_NOTIFICATION]}
                    isRequired
                    disabled={readOnly}
                />
                <CustomInput
                    label={STRINGS.COMMENTS_TITLE}
                    placeholder={isEditMode ? '' : STRINGS.COMMENTS_PLACEHOLDER}
                    style={screenStyles.paddingVertical}
                    onChangeText={formik.handleChange(STRINGS.FIELD_NOTES_PR_NOTIFICATION)}
                    onBlur={formik.handleBlur(STRINGS.FIELD_NOTES_PR_NOTIFICATION)}
                    value={formik.values[STRINGS.FIELD_NOTES_PR_NOTIFICATION]}
                    isOptional
                    disabled={readOnly}
                />
                <Header
                    style={commonPatterns.transparentSection}
                    title={STRINGS.SECTION13}
                    titleStyle={commonStyles.labelStyle}
                    subtitle={STRINGS.SECTION13_DESCRIPTION}
                />
                <CustomDropdown
                    label={STRINGS.COMPLIANCE_DROPDOWN_TITLE13}
                    value={formik.values[STRINGS.FIELD_COMPLIANCE_TICKET_CREATION]}
                    onSelect={value => formik.setFieldValue(STRINGS.FIELD_COMPLIANCE_TICKET_CREATION, value)}
                    options={STRINGS.PROCESS_COMPLIANCE_OPTIONS}
                    placeholder={isEditMode ? '' : STRINGS.COMPLIANCE_DROPDOWN_PLACEHOLDER1}
                    style={screenStyles.logsDropdowns}
                    error={formik.errors[STRINGS.FIELD_COMPLIANCE_TICKET_CREATION]}
                    touched={formik.touched[STRINGS.FIELD_COMPLIANCE_TICKET_CREATION]}
                    isRequired
                    disabled={readOnly}
                />
                <CustomInput
                    label={STRINGS.COMMENTS_TITLE}
                    placeholder={isEditMode ? '' : STRINGS.COMMENTS_PLACEHOLDER}
                    style={screenStyles.paddingVertical}
                    onChangeText={formik.handleChange(STRINGS.FIELD_NOTES_TICKET_CREATION)}
                    onBlur={formik.handleBlur(STRINGS.FIELD_NOTES_TICKET_CREATION)}
                    value={formik.values[STRINGS.FIELD_NOTES_TICKET_CREATION]}
                    isOptional
                    disabled={readOnly}
                />
                <Header
                    style={commonPatterns.transparentSection}
                    title={STRINGS.SECTION14}
                    titleStyle={commonStyles.labelStyle}
                    subtitle={STRINGS.SECTION14_DESCRIPTION}
                />
                <CustomDropdown
                    label={STRINGS.COMPLIANCE_DROPDOWN_TITLE14}
                    value={formik.values[STRINGS.FIELD_COMPLIANCE_TICKET_DAY_END_UPDATE]}
                    onSelect={value => formik.setFieldValue(STRINGS.FIELD_COMPLIANCE_TICKET_DAY_END_UPDATE, value)}
                    options={STRINGS.PROCESS_COMPLIANCE_OPTIONS}
                    placeholder={isEditMode ? '' : STRINGS.COMPLIANCE_DROPDOWN_PLACEHOLDER1}
                    style={screenStyles.logsDropdowns}
                    error={formik.errors[STRINGS.FIELD_COMPLIANCE_TICKET_DAY_END_UPDATE]}
                    touched={formik.touched[STRINGS.FIELD_COMPLIANCE_TICKET_DAY_END_UPDATE]}
                    isRequired
                    disabled={readOnly}
                />
                <CustomInput
                    label={STRINGS.COMMENTS_TITLE}
                    placeholder={isEditMode ? '' : STRINGS.COMMENTS_PLACEHOLDER}
                    style={screenStyles.paddingVertical}
                    onChangeText={formik.handleChange(STRINGS.FIELD_NOTES_TICKET_DAY_END_UPDATE)}
                    onBlur={formik.handleBlur(STRINGS.FIELD_NOTES_TICKET_DAY_END_UPDATE)}
                    value={formik.values[STRINGS.FIELD_NOTES_TICKET_DAY_END_UPDATE]}
                    isOptional
                    disabled={readOnly}
                />
                <View style={commonStyles.flexRowSpaceBetween}>
                    <CustomCard
                        style={screenStyles.logsPercentage}
                        title={STRINGS.SCORE1}
                        titleStyle={commonStyles.subtitle}
                        subtitle={String(section1Score)}
                    />
                    <CustomCard
                        style={screenStyles.logsPercentage}
                        title={STRINGS.PERCENTAGE1}
                        titleStyle={commonStyles.subtitle}
                        subtitle={section1Percentage}
                    />
                </View>
            </View>
            {/* Section 2: Code Quality */}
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
                    value={formik.values[STRINGS.FIELD_QUALITY_UNIT_TEST]}
                    onSelect={value => formik.setFieldValue(STRINGS.FIELD_QUALITY_UNIT_TEST, value)}
                    options={STRINGS.CODE_QUALITY_OPTIONS}
                    placeholder={isEditMode ? '' : STRINGS.COMPLIANCE_DROPDOWN_PLACEHOLDER2}
                    style={screenStyles.logsDropdowns}
                    error={formik.errors[STRINGS.FIELD_QUALITY_UNIT_TEST]}
                    touched={formik.touched[STRINGS.FIELD_QUALITY_UNIT_TEST]}
                    isRequired
                    disabled={readOnly}
                />
                <CustomInput
                    label={STRINGS.COMMENTS_TITLE}
                    placeholder={isEditMode ? '' : STRINGS.COMMENTS_PLACEHOLDER}
                    style={screenStyles.paddingVertical}
                    onChangeText={formik.handleChange(STRINGS.FIELD_NOTES_UNIT_TEST)}
                    onBlur={formik.handleBlur(STRINGS.FIELD_NOTES_UNIT_TEST)}
                    value={formik.values[STRINGS.FIELD_NOTES_UNIT_TEST]}
                    isOptional
                    disabled={readOnly}
                />
                <Header
                    style={commonPatterns.transparentSection}
                    title={STRINGS.SECTION22}
                    titleStyle={commonStyles.labelStyle}
                    subtitle={STRINGS.SECTION22_DESCRIPTION}
                />
                <CustomDropdown
                    label={STRINGS.COMPLIANCE_DROPDOWN_TITLE22}
                    value={formik.values[STRINGS.FIELD_QUALITY_FREE_FORM_CODE_SMELLS]}
                    onSelect={value => formik.setFieldValue(STRINGS.FIELD_QUALITY_FREE_FORM_CODE_SMELLS, value)}
                    options={STRINGS.CODE_QUALITY_OPTIONS}
                    placeholder={isEditMode ? '' : STRINGS.COMPLIANCE_DROPDOWN_PLACEHOLDER2}
                    style={screenStyles.logsDropdowns}
                    error={formik.errors[STRINGS.FIELD_QUALITY_FREE_FORM_CODE_SMELLS]}
                    touched={formik.touched[STRINGS.FIELD_QUALITY_FREE_FORM_CODE_SMELLS]}
                    isRequired
                    disabled={readOnly}
                />
                <CustomInput
                    label={STRINGS.COMMENTS_TITLE}
                    placeholder={isEditMode ? '' : STRINGS.COMMENTS_PLACEHOLDER}
                    style={screenStyles.paddingVertical}
                    onChangeText={formik.handleChange(STRINGS.FIELD_NOTES_FREE_FORM_CODE_SMELLS)}
                    onBlur={formik.handleBlur(STRINGS.FIELD_NOTES_FREE_FORM_CODE_SMELLS)}
                    value={formik.values[STRINGS.FIELD_NOTES_FREE_FORM_CODE_SMELLS]}
                    isOptional
                    disabled={readOnly}
                />
                <View style={commonStyles.flexRowSpaceBetween}>
                    <CustomCard
                        style={screenStyles.logsPercentage}
                        title={STRINGS.SCORE2}
                        titleStyle={commonStyles.subtitle}
                        subtitle={String(section2Score)}
                    />
                    <CustomCard
                        style={screenStyles.logsPercentage}
                        title={STRINGS.PERCENTAGE2}
                        titleStyle={commonStyles.subtitle}
                        subtitle={section2Percentage}
                    />
                </View>
            </View>
            {/* Section 3: Team Player (Engagement) */}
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
                    value={formik.values[STRINGS.FIELD_ENGAGEMENT_PARTICIPATION]}
                    onSelect={value => formik.setFieldValue(STRINGS.FIELD_ENGAGEMENT_PARTICIPATION, value)}
                    options={STRINGS.ENGAGEMENT_OPTIONS}
                    placeholder={isEditMode ? '' : STRINGS.COMPLIANCE_DROPDOWN_PLACEHOLDER3}
                    style={screenStyles.logsDropdowns}
                    error={formik.errors[STRINGS.FIELD_ENGAGEMENT_PARTICIPATION]}
                    touched={formik.touched[STRINGS.FIELD_ENGAGEMENT_PARTICIPATION]}
                    isRequired
                    disabled={readOnly}
                />
                <CustomInput
                    label={STRINGS.COMMENTS_TITLE}
                    placeholder={isEditMode ? '' : STRINGS.COMMENTS_PLACEHOLDER}
                    style={screenStyles.paddingVertical}
                    onChangeText={formik.handleChange(STRINGS.FIELD_NOTES_PARTICIPATION)}
                    onBlur={formik.handleBlur(STRINGS.FIELD_NOTES_PARTICIPATION)}
                    value={formik.values[STRINGS.FIELD_NOTES_PARTICIPATION]}
                    isOptional
                    disabled={readOnly}
                />
                <Header
                    style={commonPatterns.transparentSection}
                    title={STRINGS.SECTION32}
                    titleStyle={commonStyles.labelStyle}
                    subtitle={STRINGS.SECTION32_DESCRIPTION}
                />
                <CustomDropdown
                    label={STRINGS.COMPLIANCE_DROPDOWN_TITLE32}
                    value={formik.values[STRINGS.FIELD_ENGAGEMENT_COLLABORATION]}
                    onSelect={value => formik.setFieldValue(STRINGS.FIELD_ENGAGEMENT_COLLABORATION, value)}
                    options={STRINGS.ENGAGEMENT_OPTIONS}
                    placeholder={isEditMode ? '' : STRINGS.COMPLIANCE_DROPDOWN_PLACEHOLDER3_2}
                    style={screenStyles.logsDropdowns}
                    error={formik.errors[STRINGS.FIELD_ENGAGEMENT_COLLABORATION]}
                    touched={formik.touched[STRINGS.FIELD_ENGAGEMENT_COLLABORATION]}
                    isRequired
                    disabled={readOnly}
                />
                <CustomInput
                    label={STRINGS.COMMENTS_TITLE}
                    placeholder={isEditMode ? '' : STRINGS.COMMENTS_PLACEHOLDER}
                    style={screenStyles.paddingVertical}
                    onChangeText={formik.handleChange(STRINGS.FIELD_NOTES_COLLABORATION)}
                    onBlur={formik.handleBlur(STRINGS.FIELD_NOTES_COLLABORATION)}
                    value={formik.values[STRINGS.FIELD_NOTES_COLLABORATION]}
                    isOptional
                    disabled={readOnly}
                />
                <View style={commonStyles.flexRowSpaceBetween}>
                    <CustomCard
                        style={screenStyles.logsPercentage}
                        title={STRINGS.SCORE3}
                        titleStyle={commonStyles.subtitle}
                        subtitle={String(section3Score)}
                    />
                    <CustomCard
                        style={screenStyles.logsPercentage}
                        title={STRINGS.PERCENTAGE3}
                        titleStyle={commonStyles.subtitle}
                        subtitle={section3Percentage}
                    />
                </View>
            </View>
            {/* Section 4: Team Performance Metrics */}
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
                    onChangeText={formik.handleChange(STRINGS.FIELD_METRICS_STORY_COMPLETION)}
                    onBlur={formik.handleBlur(STRINGS.FIELD_METRICS_STORY_COMPLETION)}
                    value={formik.values[STRINGS.FIELD_METRICS_STORY_COMPLETION]}
                    error={formik.errors[STRINGS.FIELD_METRICS_STORY_COMPLETION]}
                    touched={formik.touched[STRINGS.FIELD_METRICS_STORY_COMPLETION]}
                    disabled={readOnly}
                />
                <CustomInput
                    label={STRINGS.METRICS_INPUT_TITLE42}
                    placeholder={isEditMode ? '' : STRINGS.METRICS_INPUT_PLACEHOLDER42}
                    style={screenStyles.paddingVertical}
                    onChangeText={formik.handleChange(STRINGS.FIELD_METRICS_STORY_POINT_COMPLETION)}
                    onBlur={formik.handleBlur(STRINGS.FIELD_METRICS_STORY_POINT_COMPLETION)}
                    value={formik.values[STRINGS.FIELD_METRICS_STORY_POINT_COMPLETION]}
                    error={formik.errors[STRINGS.FIELD_METRICS_STORY_POINT_COMPLETION]}
                    touched={formik.touched[STRINGS.FIELD_METRICS_STORY_POINT_COMPLETION]}
                    disabled={readOnly}
                />
                <CustomInput
                    label={STRINGS.METRICS_INPUT_TITLE43}
                    placeholder={isEditMode ? '' : STRINGS.METRICS_INPUT_PLACEHOLDER43}
                    style={screenStyles.paddingVertical}
                    onChangeText={formik.handleChange(STRINGS.FIELD_METRICS_DEV_PRACTICE_COMPLETION)}
                    onBlur={formik.handleBlur(STRINGS.FIELD_METRICS_DEV_PRACTICE_COMPLETION)}
                    value={formik.values[STRINGS.FIELD_METRICS_DEV_PRACTICE_COMPLETION]}
                    error={formik.errors[STRINGS.FIELD_METRICS_DEV_PRACTICE_COMPLETION]}
                    touched={formik.touched[STRINGS.FIELD_METRICS_DEV_PRACTICE_COMPLETION]}
                    disabled={readOnly}
                />
            </View>
            {isEditMode && !readOnly && (
                <CustomLink
                    text={STRINGS.DELETE_LINK}
                    icon={STRINGS.ICON_TRASH_OUTLINE}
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
                button1OnPress={async () => {
                    setDeleting(true);
                    await onDelete();
                    setDeleting(false);
                    setDeleteOverlayVisible(false);
                }}
                button1Loading={isDeleting}
                button2Title={STRINGS.OVERLAY_CANCEL_BUTTON}
                button2OnPress={() => setDeleteOverlayVisible(false)}
                button2Style={{ backgroundColor: colors.white }}
                button2TextStyle={{ color: colors.darkText }}
            />
        </ScrollView>
    );
};

export default LogForm;
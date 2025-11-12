// Centralized text constants for all app content
// This makes text editing and future internationalization easy
//Just adding a comment to check git
//checking commit from personal laptop

export const sprintsPerQuarter = 6;

const generateSprintOptions = () => {
    const currentYear = new Date().getFullYear().toString().slice(-2);
    const quarters = [1, 2, 3, 4];
    const options = [];

    quarters.forEach(q => {
        for (let i = 1; i <= sprintsPerQuarter; i++) {
            const sprintName = `${currentYear}Q${q}.${i}`;
            options.push({ label: sprintName, value: sprintName });
        }
    });

    return options;
};

export const CONSTANTS = {
    // App Branding
    APP_NAME: "Smart PMP",
    
    // Login Screen
    LOGIN_TITLE: "Login",
    EMAIL_LABEL: "Email Address",
    EMAIL_PLACEHOLDER: "Enter Your Email Address",
    PASSWORD_LABEL: "Password",
    PASSWORD_PLACEHOLDER: "Enter Your Password",
    LOGIN_BUTTON: "Login",
    FORGOT_PASSWORD_LINK: "Forgot Password?",
    INVALID_EMAIL_MESSAGE: "Please enter a valid email address.",
    EMAIL_REQUIRED_MESSAGE: "Email is required.",
    PASSWORD_MIN_LENGTH_MESSAGE: "Password must be at least 8 characters.",
    PASSWORD_REQUIRED_MESSAGE: "Password is required.",
    FIELD_REQUIRED_MESSAGE: "This field is required.",
    
    // Onboarding Screen
    ONBOARDING_TITLE: "Welcome aboard! Let's make your journey simple, fast, and enjoyable.",
    ONBOARDING_SUBTITLE: "Click on the button below to get started!",
    GET_STARTED_BUTTON: "GET STARTED",
    
    // Forgot Password Screen
    FORGOT_PASSWORD_TITLE: "Verify Your Email",
    FORGOT_PASSWORD_EMAIL_PLACEHOLDER: "Enter Your Current Email Address",
    SEND_CODE_BUTTON: "Send Code",
    RESET_PASSWORD_BUTTON: "Reset Password",
    SUCCESS_CODE_SENT_TITLE: "Success",
    SUCCESS_CODE_SENT_MESSAGE: "A password reset code has been sent to your email.",
    ERROR_SENDING_CODE_TITLE: "Error",
    ERROR_SENDING_CODE_MESSAGE: "Failed to send password reset code. Please try again.",
    ERROR_NO_USER_FOUND_MESSAGE: "No user found with this email address.",
    SUCCESS_PASSWORD_RESET_TITLE: "Success",
    SUCCESS_PASSWORD_RESET_MESSAGE: "Your password has been reset successfully. Please log in.",
    ERROR_RESETTING_PASSWORD_TITLE: "Error",
    ERROR_RESETTING_PASSWORD_MESSAGE: "Failed to reset password. Please try again.",
    VERIFICATION_CODE_LABEL: "Verification Code",
    VERIFICATION_CODE_PLACEHOLDER: "Enter 6-digit code",
    CODE_REQUIRED_MESSAGE: "Code is required.",
    CODE_LENGTH_MESSAGE: "Code must be 6 digits.",
    INVALID_CODE_MESSAGE: "Invalid code.",
    EXPIRED_CODE_MESSAGE: "Code has expired. Please request a new one.",
    CODE_SENT_PROMPT: "A 6-digit code was sent to %s. Please enter it below.",
    FIELD_CODE: "code",
    EMAIL_RESET_SUBJECT: "Your Password Reset Code",
    EMAIL_RESET_TEXT_BODY: "Hi %s,\n\nYour password reset code is: %s\n\nThis code will expire in 10 minutes.",
    EMAIL_RESET_HTML_BODY: "<h3>Hi %s,</h3><p>Your password reset code is: <strong>%s</strong></p><p>This code will expire in 10 minutes.</p>",
    CODE_SENDER_EMAIL: "basemghasan@gmail.com",

    // Edit Profile Screen
    MANAGE_PROFILE_TITLE: "Manage Profile",
    EMAIL_IN_USE_MESSAGE: "That email address is already in use!",
    CHANGE_LINK: "Change",
    FULL_NAME_LABEL: "Full Name",
    FULL_NAME_REQUIRED_MESSAGE: "Full name is required.",
    JIRA_ID_LABEL: "User ID (As in Jira)",
    ID_LABEL: "User ID",
    ID_PLACEHOLDER: "Enter user id",
    ID_REQUIRED_MESSAGE: "User ID is required.",
    ID_LENGTH_MESSAGE: "User ID must be exactly 6 characters.",
    CONFIRM_PASSWORD_MATCH_MESSAGE: "Passwords must match.",
    CONFIRM_PASSWORD_REQUIRED_MESSAGE: "Confirm password is required.",
    CHANGE_PASSWORD_TITLE: "Change Password",
    CURRENT_PASSWORD_LABEL: "Current Password",
    CURRENT_PASSWORD_PLACEHOLDER: "Enter Current Password",
    NEW_PASSWORD_LABEL: "New Password",
    NEW_PASSWORD_PLACEHOLDER: "Enter New Password",
    CONFIRM_PASSWORD_LABEL: "Confirm Password",
    CONFIRM_PASSWORD_PLACEHOLDER: "Confirm New Password",
    SAVE_BUTTON: "Save",
    LOGOUT_LINK: "Logout",
    
    // Dashboard Screens
    CHARTS_SCREEN_TITLE: "Charts Screen",
    LOGS_SCREEN_TITLE: "Logs Screen",
    USERS_SCREEN_TITLE: "Users Screen",
    
    // Navigation Labels
    USERS_TAB: "Users",
    CHARTS_TAB: "Charts",
    LOGS_TAB: "Logs",
    UPLOAD_TAB: "Upload",

    // Overlay Component
    OVERLAY_SUCCESS_TITLE: "Success",
    OVERLAY_SUCCESS_BODY: "Your profile has been updated successfully.",
    OVERLAY_OK_BUTTON: "OK",
    OVERLAY_LOGOUT_TITLE: "Logout of your account?",
    OVERLAY_LOGOUT_BUTTON: "Log out",
    OVERLAY_CANCEL_BUTTON: "Cancel",
    OVERLAY_REMOVE_PICTURE_TITLE: "Remove Profile Picture?",
    OVERLAY_REMOVE_BUTTON: "Remove",

    // Create User Screen
    CREATE_USER_TITLE: "Create User",
    INVALID_PASSWORD_MESSAGE: 'Invalid current password',
    ENTER_FULL_NAME_PLACEHOLDER: "Enter Full Name",
    ROLE_LABEL: "Role",
    ROLE_DROPDOWN_PLACEHOLDER: "Select Role",
    ROLE_REQUIRED_MESSAGE: "Role is required.",
    TEAM_LABEL: "Team Assignment",
    TEAM_DROPDOWN_PLACEHOLDER: "Select Team",
    TEAM_REQUIRED_MESSAGE: "Team is required.",
    TEAM_HAS_MANAGER_MESSAGE: "This team already has a manager.",
    SUCCESS_CREATION_TITLE: "User Was Created Successfully!",
    CONTINUE_LABEL: "Continue",

    // Edit User Screen
    EDIT_USER_TITLE: "Edit User",
    DELETE_LINK: "Delete",
    OVERLAY_DELETE_TITLE: "Delete this user permanently?",
    OVERLAY_DELETE_BUTTON: "Delete",

    // Users Screen
    USERS_TITLE: "Users",
    SEARCH_PLACEHOLDER: "Search Users...",
    ADD_NEW_USER_LABEL: "Add New User",

    // Upload Screen
    JIRA_METRICS_TITLE: "Jira Metrics",

    // Logs Screen
    SEND_LOG: "Send Log",
    HISTORY: "History",
    EDIT_LOG: "Edit Sprint Review",
    SPRINT_REVIEW_TITLE: "Sprint Review - Sprint #%s",
    CURRENT_SPRINT_LABEL: "Current Sprint",
    SPRINT_CARD_TITLE: "Sprint #%s",
    SPRINT_CARD_SUBTITLE: "Submitted on %s",
    LOADING_SPRINT_DETAILS: "Loading sprint details...",
    SPRINT_LABEL: "Select Sprint",
    // Logs Sprint Dummy Data
    SPRINT_DATE: "Sep 2 2025",
    TEAM_MEMBER_TITLE: "Team Member",
    EDIT_TEAM_MEMBER_TITLE: "Which member’s sprint to edit?",
    TEAM_MEMBER_PLACEHOLDER: "Select Member",
    // Section 1
    SECTION1: "1.0 Process Compliance",
    SECTION11: "1.1 PR Creation:",
    SECTION11_DESCRIPTION: "Clear titles, meaningful descriptions, captured necessary details",
    COMPLIANCE_DROPDOWN_TITLE11: "PR Creation?",
    COMPLIANCE_DROPDOWN_PLACEHOLDER1: "Select compliance",
    COMMENTS_TITLE: "Notes/Comments",
    COMMENTS_PLACEHOLDER: "Enter any notes/comments regarding the rating",

    SECTION12: "1.2 PR Notification:",
    SECTION12_DESCRIPTION: "Posted in Slack, tagged peers",
    COMPLIANCE_DROPDOWN_TITLE12: "PR Notification?",

    SECTION13: "1.3 Ticket Creation:",
    SECTION13_DESCRIPTION: "Fulfilled subtask requirements (e.g. analysis development-unit tests-functional tests)",
    COMPLIANCE_DROPDOWN_TITLE13: "Ticket Creation?",

    SECTION14: "1.4 Ticket Day-End Update:",
    SECTION14_DESCRIPTION: "Correct status, findings comments input, test results tagged",
    COMPLIANCE_DROPDOWN_TITLE14: "Ticket Day-End Update?",
    
    SCORE1: "Compliance Score:",
    PERCENTAGE1: "Compliance %:",

    //Section 2
    SECTION2: "2.0 Code Quality",
    SECTION21: "2.1 Unit Test:",
    SECTION21_DESCRIPTION: "Sufficient test coverage, includes positive and negative cases",
    COMPLIANCE_DROPDOWN_TITLE21: "Unit Test?",
    COMPLIANCE_DROPDOWN_PLACEHOLDER2: "Select quality",

    SECTION22: "2.2 Free Form Code Smells:",
    SECTION22_DESCRIPTION: "Long method, unnecessary complexity, poor logic, architectural issues",
    COMPLIANCE_DROPDOWN_TITLE22: "Free Form Code Smells?",

    SCORE2: "Quality Score:",
    PERCENTAGE2: "Quality %:",

    //Section 3
    SECTION3: "3.0 Team Player (Engagement)",
    SECTION31: "3.1 Participation:",
    SECTION31_DESCRIPTION: "Sprint planning, daily scrum, sprint review, sprint retrospective, social or team building activities, knowledge sharing",
    COMPLIANCE_DROPDOWN_TITLE31: "Participation?",
    COMPLIANCE_DROPDOWN_PLACEHOLDER3: "Select engagement",
    COMPLIANCE_DROPDOWN_PLACEHOLDER3_2: "Select collaboration",

    SECTION32: "3.2 Collaboration:",
    SECTION32_DESCRIPTION: "Peer review, pair programming, taking additional tasks, stepping in for teammate, cross-team support",
    COMPLIANCE_DROPDOWN_TITLE32: "Collaboration?",

    SCORE3: "Engagement Score:",
    PERCENTAGE3: "Engagement %:",

    //Section 4
    SECTION4: "4.0 Team Performance Metrics",
    METRICS_INPUT_TITLE41: "Story Completion",
    METRICS_INPUT_TITLE42: "Story Point Completion ",
    METRICS_INPUT_TITLE43: "Estimated VS Actual Time",
    METRICS_INPUT_PLACEHOLDER41: "Refresh to autofill the story completion",
    METRICS_INPUT_PLACEHOLDER42: "Refresh to autofill the story point completion",
    METRICS_INPUT_PLACEHOLDER43: "Refresh to autofill the estimated vs actual time",
    METRICS_REFRESH_ERROR: "Please select both Sprint and Team Member before refreshing metrics.",
    METRICS_NO_SPRINT_DATA_ERROR: "No uploaded metrics for this sprint, please contact an admin.",
    METRICS_NO_USER_DATA_ERROR: "No metrics were found for this user in this sprint, please contact an admin.",

    // Submit Button
    SUBMIT_LOG_LABEL: "Submit Sprint Log",
    SAVE_CHANGES: "Save Changes",
    SUCCESS_LOG_SUBMIT_TITLE : "Sprint log was submitted successfully !",

    SUCCESS_LOG_UPDATE_TITLE: "User info updated successfully !",
    OVERLAY_DELETE_LOG_TITLE: "Delete this log permanently?",

    
    // Charts
    MEMBER_TITLE: "Member",
    TEAM_TITLE: "Team",
    MEMBER_DROPDOWN_TITLE: "Select Member to Visualize",
    TEAM_DROPDOWN_TITLE: "Select Team to Visualize",
    AVG_STATUS: "Average",
    AI_INSIGHT: "Insight:",
    PREFORMANCE_STATUS: "Top Performer",
    ENGAGEMENT_CHART: "Overall Engagement",
    QUALITY_CHART: "Overall Quality",
    COMPLIANCE_CHART: "Overall Compliance",
    STORY_COMPLETION_CHART: "Story Completion %",
    STORY_POINT_COMPLETION_CHART: "Story Point Completion",
    DEVIATION_CHART: "Deviation (Estimated vs Actual)",

    // Dropdown Options
    USER_OPTIONS: [
        { label: "Admin", value: "admin" },
        { label: "Manager", value: "manager" },
        { label: "Team Member", value: "team member" },
    ],
    TEAM_OPTIONS: [
        { label: "TeamA", value: "teamA" },
        { label: "TeamB", value: "teamB" },
        { label: "TeamC", value: "teamC" },
    ],
    PROCESS_COMPLIANCE_OPTIONS: [
        { label: "Always Compliant (0-2 incidents)", value: "always-compliant" },
        { label: "Mostly Compliant (3-5 incidents)", value: "mostly-compliant" },
        { label: "Sometimes Compliant (6-8 incidents)", value: "sometimes-compliant" },
        { label: "Rarely Compliant (9-11 incidents)", value: "rarely-compliant" },
        { label: "Never Compliant (> 11 incidents)", value: "never-compliant" },
    ],
    CODE_QUALITY_OPTIONS: [
        { label: "Exceptional Quality (1-2 revisions)", value: "exceptional-quality" },
        { label: "High Quality (1-2 revisions)", value: "high-quality" },
        { label: "Solid Quality (3-4 revisions)", value: "solid-quality" },
        { label: "Moderate Quality (4-5 revisions)", value: "moderate-quality" },
        { label: "Low Quality (over 5 revisions)", value: "low-quality" },
    ],
    ENGAGEMENT_OPTIONS: [
        { label: "Exceptional Engagement", value: "exceptional-engagement" },
        { label: "High Engagement", value: "high-engagement" },
        { label: "Moderate Engagement", value: "moderate-engagement" },
        { label: "Low Engagement", value: "low-engagement" },
        { label: "Minimal Engagement", value: "minimal-engagement" },
    ],
    SPRINT_OPTIONS: generateSprintOptions(),

    // Icons
    ICON_REFRESH: "refresh",
    ICON_CLOUD_UPLOAD: "cloud-upload",
    ICON_CLOUD_UPLOAD_OUTLINE: "cloud-upload-outline",
    ICON_EYE: 'eye',
    ICON_EYE_OFF: 'eye-off',
    ICON_CHEVRON_BACK: 'chevron-back-outline',
    ICON_PERSON_CIRCLE_OUTLINE: 'person-circle-outline',
    ICON_TRASH_OUTLINE: 'trash-outline',
    ICON_LOG_OUT_OUTLINE: 'log-out-outline',
    ICON_NOTIFICATIONS_OUTLINE: 'notifications-outline',
    ICON_PERSON_CIRCLE: 'person-circle',
    ICON_ADD: 'add',
    ICON_CHEVRON_FORWARD: 'chevron-forward',
    ICON_PUSH_OUTLINE: 'push-outline',
    ICON_PEOPLE: 'people',
    ICON_PEOPLE_OUTLINE: 'people-outline',
    ICON_BAR_CHART: 'bar-chart',
    ICON_BAR_CHART_OUTLINE: 'bar-chart-outline',
    ICON_LIST: 'list',
    ICON_LIST_OUTLINE: 'list-outline',
    ICON_CHEVRON_DOWN_OUTLINE: 'chevron-down-outline',
    ICON_CHEVRON_UP_OUTLINE: 'chevron-up-outline',
    ICON_CLOSE: 'close',

    // Screen Names 
    SCREEN_LOGIN: 'Login',
    SCREEN_FORGOT_PASSWORD: 'ForgotPassword',
    SCREEN_ONBOARDING: 'Onboarding',
    SCREEN_MAIN: 'Main',
    SCREEN_EDIT_PROFILE: 'EditProfile',
    SCREEN_CREATE_USER: 'CreateUser',
    SCREEN_EDIT_USER: 'EditUser',
    SCREEN_EDIT_LOG: 'EditLog',
    SCREEN_CSV_UPLOAD: 'CsvUpload',

    // Log Form Validation
    DUPLICATE_LOG_ERROR_MESSAGE: 'A log for this team member has already been submitted for the current sprint.',

    // Error Messages
    FETCH_USERS_ERROR: "Failed to fetch users: ",
    FETCH_MEMBER_OPTIONS_ERROR: "Failed to fetch member options: ",
    FILTER_SUBMITTED_USERS_ERROR: "Failed to filter submitted users: ",
    SUBMIT_LOG_ERROR: "Error submitting log: ",
    NO_CHARTS_DATA_AVAILABLE: "No Data Available.",
    NO_INSIGHTS_DATA_AVAILABLE: "No data available to generate insights.",

    // Log Messages
    FETCHING_CHART_DATA_LOG: "Fetching chart data for: ",

    // Form Field Names
    FIELD_EMAIL: 'email',
    FIELD_PASSWORD: 'password',
    FIELD_FULL_NAME: 'fullName',
    FIELD_USER_ID: 'userId',
    FIELD_ROLE: 'role',
    FIELD_TEAM: 'team',
    FIELD_CURRENT_PASSWORD: 'currentPassword',
    FIELD_NEW_PASSWORD: 'newPassword',
    FIELD_CONFIRM_PASSWORD: 'confirmPassword',
    OPTIONAL_LABEL: ' (optional)',

    // Button States
    BUTTON_STATE_MEMBER: 'member',
    BUTTON_STATE_TEAM: 'team',
    BUTTON_STATE_SEND: 'send',
    BUTTON_STATE_HISTORY: 'history',
    ADMIN_ROLE_LABEL: '(Admin)',

    // Role Values
    ROLE_ADMIN: 'admin',
    ROLE_MANAGER: 'manager',
    ROLE_TEAM_MEMBER: 'team member',

    // Log Limits by Role
    LOG_LIMIT_ADMIN: 2000,
    LOG_LIMIT_MANAGER: 1000,
    LOG_LIMIT_TEAM_MEMBER: 500,

    // Log Form Field Names
    FIELD_SPRINT: 'sprint',
    FIELD_TEAM_MEMBER: 'teamMember',
    FIELD_COMPLIANCE_PR_CREATION: 'compliance_prCreation',
    FIELD_NOTES_PR_CREATION: 'notes_prCreation',
    FIELD_COMPLIANCE_PR_NOTIFICATION: 'compliance_prNotification',
    FIELD_NOTES_PR_NOTIFICATION: 'notes_prNotification',
    FIELD_COMPLIANCE_TICKET_CREATION: 'compliance_ticketCreation',
    FIELD_NOTES_TICKET_CREATION: 'notes_ticketCreation',
    FIELD_COMPLIANCE_TICKET_DAY_END_UPDATE: 'compliance_ticketDayEndUpdate',
    FIELD_NOTES_TICKET_DAY_END_UPDATE: 'notes_ticketDayEndUpdate',
    FIELD_QUALITY_UNIT_TEST: 'quality_unitTest',
    FIELD_NOTES_UNIT_TEST: 'notes_unitTest',
    FIELD_QUALITY_FREE_FORM_CODE_SMELLS: 'quality_freeFormCodeSmells',
    FIELD_NOTES_FREE_FORM_CODE_SMELLS: 'notes_freeFormCodeSmells',
    FIELD_ENGAGEMENT_PARTICIPATION: 'engagement_participation',
    FIELD_NOTES_PARTICIPATION: 'notes_participation',
    FIELD_ENGAGEMENT_COLLABORATION: 'engagement_collaboration',
    FIELD_NOTES_COLLABORATION: 'notes_collaboration',
    FIELD_METRICS_STORY_COMPLETION: 'metrics_storyCompletion',
    FIELD_METRICS_STORY_POINT_COMPLETION: 'metrics_storyPointCompletion',
    FIELD_METRICS_DEV_PRACTICE_COMPLETION: 'metrics_devPracticeCompletion',

    // User Display
    UNKNOWN_USER: 'Unknown User',
    NO_EMAIL: 'No email',

    // Sprint Upload Status
    SPRINT_STATUS_UPLOADED: 'Uploaded',
    SPRINT_STATUS_NOT_UPLOADED: 'Not Uploaded',

    // CSV Upload Feature
    CSV_UPLOAD_TITLE: "Metrics Upload",
    CSV_UPLOAD_DESCRIPTION: "Upload a Jira CSV/XLSX file to calculate team performance metrics automatically.",
    CSV_UPLOAD_BUTTON: "Select File",
    CSV_UPLOAD_PROCESSING: "Processing file...",
    CSV_UPLOAD_SUCCESS_TITLE: "Success",
    CSV_UPLOAD_SUCCESS_MESSAGE: "Sprint report uploaded successfully!",
    CSV_UPLOAD_ERROR_TITLE: "Upload Error",
    CSV_UPLOAD_ERROR_INVALID_FILE: "Please select a valid CSV or XLSX file.",
    CSV_UPLOAD_ERROR_PARSE_FAILED: "Failed to parse the file. Please check the format.",
    CSV_UPLOAD_ERROR_NO_DATA: "No data found in the file.",
    CSV_UPLOAD_ERROR_MISSING_COLUMNS: "Required columns are missing: ",
    CSV_UPLOAD_ERROR_FIRESTORE_WRITE: "Failed to save data to database.",
    CSV_UPLOAD_PLACEHOLDER_SPRINT_ID: "PLACEHOLDER_SPRINT_ID",
    
    // CSV Column Names (exact names from Jira export)
    CSV_COL_STATUS: "Status",
    CSV_COL_RESOLUTION: "Resolution",
    CSV_COL_ISSUE_KEY: "Issue key",
    CSV_COL_ASSIGNEE: "Assignee",
    CSV_COL_ORIGINAL_ESTIMATE: "Σ Original Estimate",
    CSV_COL_TIME_SPENT: "Σ Time Spent",
    CSV_COL_STORY_POINTS: "Custom field (Story Points)",
    
    // CSV Upload Status Values
    CSV_STATUS_DONE: "Done",
    CSV_STATUS_CLOSED: "Closed",
    
    // Firestore Collection Names
    COLLECTION_SPRINT_REPORTS: "sprintReports",
    
    // CSV Upload Warnings
    CSV_WARNING_MISSING_TICKETS: "Some completed tasks are missing time tracking data:",
    CSV_WARNING_INVALID_ROWS: "Some rows had invalid data and were skipped:",
    CSV_WARNING_NO_MATCHING_USERS: "No users in the CSV matched users in the system.",

    // CSV Upload Screen UI Texts
    CSV_UPLOAD_HEADER_TITLE: "Upload Your Jira Sprint Data",
    CSV_UPLOAD_SUPPORT_TEXT: "File type supported: CSV & XLSX only",
    CSV_UPLOAD_BUTTON_REPLACE: "Replace 🔁",
    CSV_UPLOAD_BUTTON_SELECT: "Select 📥",
    CSV_UPLOAD_DELETE: "Delete",
    CSV_UPLOAD_FILE_UPLOADED_SUFFIX: "uploaded successfully",
    CSV_UPLOAD_REQUIRED_COLUMNS_TITLE: "Required CSV Columns:",
    CSV_UPLOAD_UNMATCHED_USERS_TITLE: "Unmatched Users (not in system):",
    CSV_UPLOAD_MAX_PREVIEW_ITEMS: 10,
}

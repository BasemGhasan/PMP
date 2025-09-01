// Centralized text constants for all app content
// This makes text editing and future internationalization easy
//Just adding a comment to check git
//checking commit from personal laptop
export const STRINGS = {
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
    SEND_LINK_BUTTON: "Send Link",
    EMAIL_SENT_TITLE: "Email has been sent",
    VERIFIED_EMAIL: "Please check your email and follow the instructions to reset your password.",
    
    // Edit Profile Screen
    MANAGE_PROFILE_TITLE: "Manage Profile",
    CHANGE_LINK: "Change",
    FULL_NAME_LABEL: "Full Name",
    FULL_NAME_REQUIRED_MESSAGE: "Full name is required.",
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

    // Overlay Component
    OVERLAY_SUCCESS_TITLE: "Success",
    OVERLAY_SUCCESS_BODY: "Your profile has been updated successfully.",
    OVERLAY_OK_BUTTON: "OK",
    OVERLAY_LOGOUT_TITLE: "Logout of your account?",
    OVERLAY_LOGOUT_BUTTON: "Log out",
    OVERLAY_CANCEL_BUTTON: "Cancel",

    // Create User Screen
    CREATE_USER_TITLE: "Create User",
    ENTER_FULL_NAME_PLACEHOLDER: "Enter Full Name",
    ROLE_LABEL: "Role",
    ROLE_DROPDOWN_PLACEHOLDER: "Select Role",
    ROLE_REQUIRED_MESSAGE: "Role is required.",
    TEAM_LABEL: "Team Assignment",
    TEAM_DROPDOWN_PLACEHOLDER: "Select Team",
    TEAM_REQUIRED_MESSAGE: "Team is required.",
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
    // Users Dummy Data
    User1Name: "Sarah Johnson",
    User1Email: "sarah.johnson@email.com",
    User2Name: "Michael Chen",
    User2Email: "michael.chen@example.com",
    User3Name: "Priya Kapoor",
    User3Email: "priya.kapoor@example.com",
    User4Name: "Alex Martínez",
    User4Email: "alex.martinez@example.com",

    // Logs Screen
    SEND_LOG: "Send Log",
    HISTORY: "History",
    EDIT_LOG: "Edit Sprint Review",
    CURRENT_SPRINT_LABEL: "Current Sprint",
    // Logs Sprint Dummy Data
    SPRINT_NUM: "Sprint 22",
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
    METRICS_INPUT_TITLE43: "Dev Practice Completion",
    METRICS_INPUT_PLACEHOLDER41: "Enter the story completion",
    METRICS_INPUT_PLACEHOLDER42: "Enter the story point completion",
    METRICS_INPUT_PLACEHOLDER43: "Enter the dev practice completion",

    // Submit Button
    SUBMIT_LOG_LABEL: "Submit Sprint Log",
    SAVE_CHANGES: "Save Changes",
    SUCCESS_LOG_SUBMIT_TITLE : "Sprint log was submitted successfully !",

    // Logs History Dummy Data
    SPRINT_NUM24: "Sprint #24",
    SPRINT24_TIME: "Submitted on Jan 15, 2025",
    SPRINT_NUM23: "Sprint #23",
    SPRINT23_TIME: "Submitted on Jan 1, 2025",
    SPRINT_NUM22: "Sprint #22",
    SPRINT22_TIME: "Submitted on Dec 18, 2024",
    SPRINT_NUM21: "Sprint #21",
    SPRINT21_TIME: "Submitted on Dec 5, 2024",

    SUCCESS_LOG_UPDATE_TITLE: "User info updated successfully !",
    OVERLAY_DELETE_LOG_TITLE: "Delete this log permanently?",

    
    // Charts
    MEMBER_TITLE: "Member",
    TEAM_TITLE: "Team",
    MEMBER_DROPDOWN_TITLE: "Select Member to Visualize",
    TEAM_DROPDOWN_TITLE: "Select Team to Visualize",
    AVG_STATUS: "Average",
    PREFORMANCE_STATUS: "Top Performer",
    ENGAGEMENT_CHART: "Overall Engagement",
    QUALITY_CHART: "Overall Quality",
    COMPLAINCE_CHART: "Overall Compliance",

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
    TEAM_MEMBER_OPTIONS: [
        { label: "Team Member 1", value: "team-member-1" },
        { label: "Team Member 2", value: "team-member-2" },
        { label: "Team Member 3", value: "team-member-3" },
        { label: "Team Member 4", value: "team-member-4" },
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

    // Icons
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

    // Log Form Validation
    METRICS_INPUT_TYPE_ERROR_MESSAGE: 'Must be a number.',

    // Form Field Names
    FIELD_EMAIL: 'email',
    FIELD_PASSWORD: 'password',
    FIELD_FULL_NAME: 'fullName',
    FIELD_ROLE: 'role',
    FIELD_TEAM: 'team',
    FIELD_CURRENT_PASSWORD: 'currentPassword',
    FIELD_NEW_PASSWORD: 'newPassword',
    FIELD_CONFIRM_PASSWORD: 'confirmPassword',

    // Button States
    BUTTON_STATE_MEMBER: 'member',
    BUTTON_STATE_TEAM: 'team',

    // Log Form Field Names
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
}

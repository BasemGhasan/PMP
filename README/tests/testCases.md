# Test Cases Documentation

This document provides a comprehensive overview of all test cases executed for the PMP (Performance Management Platform) application, including both manual and automated unit tests.

---

## Test Summary

| Module | Manual Tests | Unit Tests | Total |
|--------|-------------|------------|-------|
| Authentication | 6 | 0 | 6 |
| User Management | 4 | 3 | 7 |
| Sprint Log | 5 | 4 | 9 |
| AI / Insights | 2 | 2 | 4 |
| Dashboard | 1 | 1 | 2 |
| *Total* | *18* | *10* | *28* |

*Overall Status*: ✅ All tests passed

---

## 1. Authentication Tests (Manual)

All authentication tests were performed manually to validate end-to-end user flows including email delivery and security mechanisms.

### Password Reset Flow

*KPB-114: Submit valid email for password reset*
- *Type*: Manual
- *Status*: ✅ Passed
- *Description*: Validates that users can request a password reset by submitting a valid email address. System sends a reset code via email.
- *Test Flow*: Navigate to Forgot Password screen → Enter valid email → Submit → Verify reset code email received

*KPB-115: Reset password using reset code*
- *Type*: Manual
- *Status*: ✅ Passed
- *Description*: Confirms users can successfully reset their password using the code received via email.
- *Test Flow*: Enter reset code → Submit new password → Verify password updated → Login with new credentials

### Login & Logout

*KPB-140: Successful login with valid credentials*
- *Type*: Manual
- *Status*: ✅ Passed
- *Description*: Verifies that users with valid credentials can successfully authenticate and access the application.
- *Test Flow*: Enter valid email and password → Submit → Verify redirect to dashboard

*KPB-141: Login failure with incorrect password*
- *Type*: Manual
- *Status*: ✅ Passed
- *Description*: Ensures the system properly rejects login attempts with incorrect passwords and displays appropriate error messages.
- *Test Flow*: Enter valid email with incorrect password → Submit → Verify error message displayed

*KPB-142: Prevent login with empty fields*
- *Type*: Manual
- *Status*: ✅ Passed
- *Description*: Validates that the login form prevents submission when required fields are empty.
- *Test Flow*: Leave email/password fields empty → Attempt submit → Verify validation error displayed

*KPB-143: Successful logout*
- *Type*: Manual
- *Status*: ✅ Passed
- *Description*: Confirms users can successfully log out and are redirected to the authentication screen.
- *Test Flow*: Click logout → Verify session cleared → Verify redirect to login screen

---

## 2. User Management Tests

User management tests combine unit testing for validation logic with manual testing for end-to-end workflows.

### User Creation (Unit Tests)

*Test File*: `tests/userManagement/createUser.test.js`

*KPB-116: Successfully create a user with valid data*
- *Type*: Unit Test
- *Status*: ✅ Passed
- *Description*: Validates that the Yup validation schema accepts complete, valid user data without errors.
- *Test Data*: Full name, valid email, role, team (for non-admin), password (8+ characters)

*KPB-117: Prevent creating a user with missing required fields*
- *Type*: Unit Test
- *Status*: ✅ Passed
- *Description*: Ensures validation schema rejects submissions when required fields (full name, role) are empty.
- *Expected Behavior*: Validation throws error with appropriate field-specific messages

*KPB-123: Prevent creating a user with invalid email format*
- *Type*: Unit Test
- *Status*: ✅ Passed
- *Description*: Validates that only properly formatted email addresses are accepted.
- *Test Data*: Invalid formats like "invalid-email-format" (missing @ and domain)
- *Expected Behavior*: Validation error with invalid email message

### User Management (Manual Tests)

*KPB-118: Successfully edit user details*
- *Type*: Manual
- *Status*: ✅ Passed
- *Description*: Verifies that admin users can modify existing user profiles.
- *Test Flow*: Navigate to user list → Select user → Edit details → Submit → Verify changes persisted

*KPB-119: Prevent editing user with invalid email format*
- *Type*: Manual
- *Status*: ✅ Passed
- *Description*: Ensures validation prevents saving user profiles with malformed email addresses.
- *Test Flow*: Edit user → Enter invalid email → Submit → Verify validation error

*KPB-120: Successfully delete an existing user*
- *Type*: Manual
- *Status*: ✅ Passed
- *Description*: Confirms admin users can remove users from the system.
- *Test Flow*: Select user → Click delete → Confirm deletion → Verify user removed from list

*KPB-121: View all users and verify user list accuracy*
- *Type*: Manual
- *Status*: ✅ Passed
- *Description*: Validates that the user directory displays all system users with accurate information.
- *Test Flow*: Navigate to users screen → Verify all users displayed → Check role-based filtering

---

## 3. Sprint Log Tests

Sprint log functionality is tested with both unit tests for validation logic and manual tests for complete workflows.

### Log Creation (Unit Tests)

*Test File*: `tests/sprintLog/submitLogs.test.js`

*KPB-124: Successfully create a sprint log with valid data*
- *Type*: Unit Test
- *Status*: ✅ Passed
- *Description*: Verifies that valid sprint log data passes validation and is processed correctly.
- *Test Data*: Sprint name, team member, all compliance/quality/engagement fields populated
- *Validation*: Log created with correct team assignment and timestamp

*KPB-125: Prevent creating a log with missing required fields*
- *Type*: Unit Test
- *Status*: ✅ Passed
- *Description*: Ensures validation rejects log submissions with empty required fields.
- *Test Data*: Missing sprint or team member
- *Expected Behavior*: Validation error with field required message

### Log Editing (Unit Tests)

*Test File*: `tests/sprintLog/editLogs.test.js`

*KPB-128: Successfully edit a log with valid updates*
- *Type*: Unit Test
- *Status*: ✅ Passed
- *Description*: Validates that valid log updates are processed through the updateLog service.
- *Test Data*: Updated compliance/quality/engagement scores
- *Validation*: Log updated with submitter information and timestamp

*KPB-129: Prevent editing a log with invalid data*
- *Type*: Unit Test
- *Status*: ✅ Passed
- *Description*: Ensures validation prevents saving logs with missing required fields.
- *Test Data*: Empty team member or compliance fields
- *Expected Behavior*: Validation error thrown

### Log Management (Manual Tests)

*KPB-120: Successfully delete an existing log* (Note: Same ID as user delete)
- *Type*: Manual
- *Status*: ✅ Passed
- *Description*: Confirms authorized users can remove sprint log entries.
- *Test Flow*: Navigate to logs → Select log → Delete → Confirm → Verify removal

*KPB-126: View all submitted logs*
- *Type*: Manual
- *Status*: ✅ Passed
- *Description*: Validates that users can browse all sprint logs based on their role permissions.
- *Test Flow*: Navigate to logs history → Verify logs displayed → Check role-based filtering

*KPB-127: Verify logs display correct content after submission*
- *Type*: Manual
- *Status*: ✅ Passed
- *Description*: Ensures submitted log data is accurately stored and displayed.
- *Test Flow*: Submit log → View in history → Verify all fields match submission

*KPB-131: Verify deleted logs no longer appear*
- *Type*: Manual
- *Status*: ✅ Passed
- *Description*: Confirms that deleted logs are properly removed from all views.
- *Test Flow*: Delete log → Refresh logs list → Verify log not displayed

---

## 4. AI / Insights Tests

AI functionality tests validate both edge cases (no data) and successful insight generation.

### Edge Case Handling (Unit Tests)

*Test File*: `tests/AI/chartsAndInsights.test.js`

*KPB-133: Handle no logs when viewing performance summary*
- *Type*: Unit Test
- *Status*: ✅ Passed
- *Description*: Validates graceful handling when no log data exists for a team member or team.
- *Expected Behavior*: Display "No Data Available" and "No data available to generate insights" messages
- *Validation*: No chart rendered, appropriate error messages shown

*KPB-135: Handle no data when viewing patterns and charts*
- *Type*: Unit Test
- *Status*: ✅ Passed
- *Description*: Ensures the application handles empty datasets without crashing.
- *Test Data*: Empty chart data arrays
- *Expected Behavior*: User-friendly "No Data" messages displayed

### AI Insights (Manual Tests)

*KPB-132: View performance summary successfully*
- *Type*: Manual
- *Status*: ✅ Passed
- *Description*: Confirms AI-generated insights are displayed when sufficient log data exists.
- *Test Flow*: Navigate to charts → Select team member → Verify AI insights generated

*KPB-134: View patterns and charts for the team members successfully*
- *Type*: Manual
- *Status*: ✅ Passed
- *Description*: Validates that performance charts render correctly with trend analysis.
- *Test Flow*: Navigate to charts → Toggle between member/team view → Verify charts and patterns

---

## 5. Dashboard Tests

Dashboard access control is validated through both unit and manual testing to ensure role-based permissions.

### Access Control (Unit Test)

*Test File*: `tests/dashboard/accessDashboard.test.js`

*KPB-136: Access dashboard successfully based on role*
- *Type*: Unit Test
- *Status*: ✅ Passed
- *Description*: Validates that dashboard UI elements render correctly based on user role.
- *Test Cases*:
  - *Admin*: Can see Member and Team tabs for flexible view switching
  - *Manager*: Can see member dropdown to select team members, no tabs
  - *Team Member*: No tabs or dropdown, sees only personal data
- *Validation*: Correct UI components rendered for each role

### View Switching (Manual Test)

*KPB-137: Switch dashboard view successfully*
- *Type*: Manual
- *Status*: ✅ Passed
- *Description*: Confirms users can navigate between different dashboard screens.
- *Test Flow*: Toggle between Charts/Logs/Users screens → Verify data loads correctly for each view

---

## Test Execution Notes

### Unit Test Setup
- *Framework*: Jest with React Native Testing Library
- *Configuration*: jest.config.js with Expo preset
- *Mocks*: Firebase, AsyncStorage, AI service components
- *Run Command*: `npm test`

### Manual Test Environment
- *Platform*: React Native with Expo (Expo Go)
- *Devices Tested*: Android Emulator, iOS Device
- *Test Data*: Production-like Firebase data with multiple roles

# PMP Architecture Documentation
# Application Architecture

This application follows a component-based architecture with clear separation of concerns between UI Components, State Management, and Business Logic. This modular approach ensures scalability and maintainability.

---

### Technology Stack

*Core Framework:* React Native with Expo and React

*Key Dependencies:*
- *Navigation:* React Navigation (Stack + Bottom Tabs)
- *State Management:* Redux Toolkit
- *Forms:* Formik + Yup validation
- *Backend:* Firebase (Firestore, Auth, Storage)
- *AI Integration:* Google Gemini API for performance insights
- *Visualization:* React Native Chart Kit
- *Local Storage:* AsyncStorage for session persistence
- *Email Service:* MailJet for sending emails
- *File Processing:* Expo Document Picker, Expo File System, PapaParse for CSV/XLSX parsing

<br>

<img src="../src/assets/PMP%20Abstract%20Architecture%20Diagram.png" width="600">

---

## Application Modules

The PMP application is organized into six core modules, each providing specific functionality for project management and performance tracking:

### 🔐 Authentication Module
*Location:* `src/ui/features/authentication/`

The authentication system provides secure user access management with Firebase integration.

<br>

<img src="../src/assets/Authentication%20Module%20Architecture%20Diagram.png" width="500">

<br>

**Key Features:**
- **Login** - Secure user authentication with email/password
- **Logout** - Session termination and state cleanup
- **Forgot Password** - Password recovery via email reset links

**Components:**
- `loginScreen.js` - Main authentication interface
- `forgotPasswordScreen.js` - Password recovery workflow

**State Management:**
- `authSlice.js` - Redux slice for authentication state management

---

### 👥 User Management Module
*Location:* `src/ui/features/userManagement/`

Comprehensive user administration system with role-based permissions and profile management.

<br>

<img src="../src/assets/User%20Management%20Module%20Architecture%20Diagram.png" width="500">

<br>

**Key Features:**
- **Create Users** - Add new team members with role assignment
- **Edit Users (Admin & Own)** - Update user profiles with permission-based access
- **View Users** - Browse and filter user directory
- **Delete Users** - Remove users from the system (admin-only)

**Components:**
- `createUserScreen.js` - New user creation interface
- `editUserScreen.js` - User profile modification (admin)
- `editProfileScreen.js` - Self-profile management

**State Management:**
- `usersSlice.js` - Redux slice for user data management

---

### 📋 Sprint Log Module
*Location:* `src/ui/features/sprintLog/`

Sprint tracking and performance evaluation system with automated scoring and historical analysis.

<br>

<img src="../src/assets/Sprint%20Log%20Module%20Architecture%20Diagram.png" width="500">

<br>

**Key Features:**
- **Create Logs** - Submit new sprint evaluations with scoring
- **Edit Logs** - Modify existing sprint entries
- **View Logs** - Browse sprint history and performance data
- **Delete Logs** - Remove sprint entries (with permission checks)

**Components:**
- `submitLogsScreen.js` - New sprint log creation
- `editLogsScreen.js` - Sprint log modification interface
- `logsHistoryScreen.js` - Historical sprint data browser

**Business Logic:**
- `logCalculations.js` - Automated performance scoring algorithms

**State Management:**
- `logsSlice.js` - Redux slice for sprint logs management

---

### 🤖 AI Module
*Location:* `src/network/aiService/`

Intelligent performance analysis powered by Google Gemini API with caching and insight generation.

<br>

<img src="../src/assets/AI%20Module%20Architecture%20Diagram.png" width="500">

<br>

**Key Features:**
- **View AI Summaries** - Generated performance insights and recommendations
- **View Patterns & Charts** - Visual charts of logs data that can be analyzed using AI for insights generation

**Components:**
- `gemini.js` - AI service integration and response handling
- Intelligent caching system for performance optimization
- Error handling and retry logic for reliable AI interactions

**Integration Points:**
- Performance data analysis from sprint logs
- Trend identification across user activities
- Automated insights generation for dashboard displays

---

### 📊 Dashboard Module
*Location:* `src/ui/features/dashboard/`

Multi-functional dashboard system providing four core interfaces: performance analytics with AI insights, sprint log management, user administration, and CSV-based metrics upload - all with role-based access control.

<br>

<img src="../src/assets/Dashboard%20Module%20Architecture%20Diagram.png" width="500">

<br>

**Key Features:**
- **Access Dashboard (Role-Based)** - Permission-controlled access with different views for admins, team managers, and team members
- **Switch View** - Toggle between dashboard perspectives (charts, logs, users, upload)

**Screen Components:**
- `chartsScreen.js` - Performance analytics with three chart types, AI insights, and role-based user selection
- `logsScreen.js` - Sprint log hub that adapts by role — history-only for members, submit/history toggle for admins
- `usersScreen.js` - User directory with search, role-based filtering, and management navigation
- `uploadScreen.js` - Sprint selection interface with upload status tracking and CSV upload navigation

**Chart System Components:**
- `chartsContainer.js` - Container with form validation, member selection, and state management
- `lineChart.js` - Reusable chart component using react-native-chart-kit with custom styling
- `chartsForm.js` - Chart display with AI insights, refresh functionality, and performance statistics

---

### 📤 CSV Upload Module
*Location:* `src/ui/features/csvUpload/`

Automated metrics calculation system that processes Jira CSV/XLSX exports to compute team performance metrics with intelligent validation and error handling.

<br>

**Key Features:**
- **File Upload** - Support for CSV and XLSX file formats from Jira exports
- **Automated Metric Calculation** - Computes story completion, story points, and time tracking metrics per team member
- **Data Validation** - Multi-layer validation with user matching, completion criteria, and data quality checks
- **Auto-fill Integration** - Automatically populates Section 4 metrics in sprint log forms via refresh button
- **Upload Status Tracking** - Visual indicators showing which sprints have uploaded data

**Components:**
- `csvUploadScreen.js` - Main upload interface with file selection, processing feedback, and validation warnings

**Business Logic:**
- `useCsvUpload.js` - Custom hook handling file parsing, metric calculation, and Firestore operations
- `useSprintUploadStatus.js` - Tracks which sprints have uploaded data for status display

**Service Layer:**
- `sprintReportsService.js` - Firestore operations for sprint report CRUD operations

**Metric Calculations:**
The system processes each CSV row and computes per-member metrics:
- **Story Completion Percentage** - (Completed stories / Total assigned stories) × 100
- **Total Story Points** - Sum of story points from completed tasks
- **Time Tracking** - Estimated vs actual time with difference calculation in hours
- **Incomplete Story Tracking** - Captures Issue keys of all incomplete stories per team member

**Completion Criteria:**
A task counts as "completed" only if:
- Status is "Done" OR "Closed" AND
- Resolution field is not empty

**Required CSV Columns:**
- Status
- Resolution
- Issue key
- Assignee
- Σ Original Estimate
- Σ Time Spent
- Custom field (Story Points)

**Validation & Error Handling:**
- Missing columns detection with specific error messaging
- Unmatched users warning (CSV assignees not in system)
- Missing time data tracking for completed tasks
- Invalid data row detection and logging

**Integration with Sprint Logs:**
Section 4 of the log form includes a refresh button that:
1. Validates sprint and team member selection
2. Fetches corresponding sprint report from Firestore
3. Retrieves user's userId to match CSV assignee data
4. Auto-fills the three metrics fields with calculated values

---

## Component Architecture

#### Design System Hierarchy

*Atomic Components (src/ui/components/)* - Basic UI building blocks:
- customInput.js, customButton.js, customDropdown.js - Form elements with consistent styling
- customCard.js, customLink.js - Content containers and navigation elements

*Molecular Components (src/ui/components/)* - Combined functionality:
- customAppbar.js - Navigation header with context-aware actions
- customOverlay.js - Modal system for confirmations and forms
- header.js - Semantic headings with subtitle support

*Organism Components (src/ui/components/)* - Complex business features:
- logForm.js - Complete sprint evaluation with automated scoring
- chartsForm.js - Data visualization with AI-powered insights
- bottomNavi.js - Main navigation with role-based access
- chartsContainer.js - Chart display and interaction handling
- lineChart.js - Performance visualization component
- safeScreen.js - Screen wrapper with safe area handling

#### Communication Patterns
- *Data Flow:* Props down from parent to child components
- *Event Flow:* Callbacks up from child to parent components  
- *Global State:* Redux provides shared data (authentication, user lists, logs)
- *Form State:* Formik manages complex form validation and submission

---

## State Management Architecture

The application uses Redux Toolkit for global state management with a modular slice-based architecture:

*Global State (Redux Slices):*
- *authSlice* - User authentication, profile data, and session management
- *usersSlice* - Cached list of all system users for dropdowns and filtering
- *logsSlice* - Sprint logs data and operations

*Local State (useState):*
- Component-specific UI state (modals, loading indicators, form inputs)
- Temporary data that doesn't need to persist or be shared

*Form State (Formik & Yup):*
- Complex form validation with real-time error handling
- Multi-step forms with field dependencies and conditional validation

*Caching Strategy:*
- AsyncStorage for session persistence and AI insight caching
- Redux store for frequently accessed data
- Component memoization for expensive calculations

---

## Custom Hooks for Reusability
*Location:* `src/hooks/`

- **useAuthForm.js** - Handles authentication form logic and validation
- **useChartData.js** - Processes chart data with filtering and aggregation logic
- **useChartInsights.js** - Manages AI-generated insights for performance charts
- **useCsvUpload.js** - Manages CSV file upload, parsing, metric calculation, and Firestore write operations
- **useMemberOptions.js** - Provides role-based user filtering with automatic permission checks
- **useProfilePictureManager.js** - Encapsulates image upload/deletion with callback pattern for decoupled success handling
- **useRefreshAnimation.js** - Provides reusable rotation animation for refresh buttons across components
- **useSprintAggregation.js** - Aggregates sprint data from logs with memoization for performance
- **useSprintUploadStatus.js** - Fetches and manages sprint report upload status for UI indicators
- **useUserDetails.js** - Manages user data fetching with profile pictures and loading states

---

## Navigation Architecture

Navigation is managed by React Navigation with authentication-based routing:

*Stack Structure:*
- *AuthStack* - Onboarding, Login, and Forgot Password screens
- *MainStack* - Authenticated user experience with nested tab navigation
- *BottomNavi* - Primary tab navigation (Users, Charts, Logs)

*Screen Organization:*
- **Authentication (src/ui/features/authentication/):** 
loginScreen.js, forgotPasswordScreen.js

- **Dashboard (src/ui/features/dashboard/):** 
chartsScreen.js, logsScreen.js, usersScreen.js, uploadScreen.js

- **CSV Upload (src/ui/features/csvUpload/):** 
csvUploadScreen.js

- **Sprint Log (src/ui/features/sprintLog/):** 
editLogsScreen.js, logsHistoryScreen.js, submitLogsScreen.js

- **User Management (src/ui/features/userManagement/):** 
createUserScreen.js, editProfileScreen.js, editUserScreen.js

- **Main UI (src/ui/):** 
main.js (onboarding screen)

*Navigation Guard:* The app automatically routes users between auth and main stacks based on authentication state managed by Redux.

*Programmatic Navigation:* Navigation reset functionality is provided by App.js and handled through Redux to manage authentication flow transitions and stack resets.

---

## Security & Performance

#### Security Architecture
*Authentication Flow:* Firebase Auth → Profile Fetch → Session Storage → Navigation Reset
*Authorization:* Role-based data filtering at both component and service levels
*Data Validation:* Multi-layer validation (client Yup schemas, business logic, Firebase rules)

#### Performance Optimizations
*Caching Strategy:*
- AsyncStorage: User sessions and AI insights (persistent)
- Redux store: User lists, auth state, and logs data (session-scoped)
- Component state: UI state and form data (component-scoped)

*Optimization Techniques:*
- Strategic data pre-fetching before navigation
- Hash-based caching for AI insights
- Dynamic user filtering to reduce dropdown sizes
- Image optimization pipeline for profile pictures
- React memoization (`useMemo`, `useCallback`) for expensive computations
- Custom hooks for data processing to prevent unnecessary re-renders

---

## Application Folder Structure

```
smart_pmp/
├── App.js                          # Entry point with navigation provider setup & utilities
├── tests/                          # Unit tests and test configurations
└── src/
    ├── assets/                     # Images, logos, and static resources
    ├── hooks/                      # Custom React hooks for state management
    │   ├── useAuthForm.js          # Authentication form logic
    │   ├── useChartData.js         # Chart data processing
    │   ├── useChartInsights.js     # AI insights management
    │   ├── useCsvUpload.js         # CSV upload and metric calculation
    │   ├── useMemberOptions.js     # Role-based user filtering
    │   ├── useProfilePictureManager.js  # Image upload/deletion
    │   ├── useRefreshAnimation.js  # Reusable rotation animation
    │   ├── useSprintAggregation.js # Sprint data aggregation
    │   ├── useSprintUploadStatus.js # Sprint upload status tracking
    │   └── useUserDetails.js       # User data fetching
    ├── network/                    # API services and backend communication
    │   ├── authService.js          # Authentication utilities
    │   ├── logsService.js          # Sprint log operations
    │   ├── sprintReportsService.js # Sprint report CRUD operations
    │   ├── usersService.js         # User management operations
    │   └── aiService/              # AI integration services (Gemini)
    │       └── gemini.js           # AI service integration
    ├── store/                      # Redux store configuration and slices
    │   ├── store.js                # Redux store setup
    │   └── slices/                 # Redux state slices
    │       ├── authSlice.js        # Authentication state slice
    │       ├── logsSlice.js        # Sprint logs state slice
    │       └── usersSlice.js       # Users state slice
    ├── ui/                         # User interface components and screens
    │   ├── components/             # Reusable UI components (atomic to organism level)
    │   │   ├── charts/             # Chart-specific components
    │   │   ├── forms/              # Form-related components
    │   │   ├── layouts/            # Layout components (DashboardLayout)
    │   │   ├── navigation/         # Navigation components
    │   │   └── primitives/         # Basic UI building blocks
    │   ├── design/                 # Design system and styling
    │   │   ├── styles/             # Stylesheet definitions
    │   │   ├── theme/              # Color schemes and sizing tokens
    │   │   └── assets.js           # Centralized asset imports
    │   ├── features/               # Feature-based screen organization
    │   │   ├── authentication/     # Login and password recovery
    │   │   ├── csvUpload/          # CSV upload screen
    │   │   ├── dashboard/          # Main dashboard screens
    │   │   ├── sprintLog/          # Sprint logging functionality
    │   │   └── userManagement/     # User CRUD operations
    │   ├── navigation/             # Navigation configuration
    │   │   ├── authStack.js        # Authentication stack navigator
    │   │   ├── mainStack.js        # Main app stack navigator
    │   │   └── bottomNavi.js       # Bottom tab navigator
    │   └── main.js                 # Onboarding screen
    ├── utils/                      # General utility functions and constants
    │   ├── constants.js            # App constants and configuration
    │   ├── localStorage.js         # AsyncStorage utilities
    │   ├── logCalculations.js      # Performance scoring algorithms
    │   └── navigation.js           # Navigation utilities
    └── validations/                # Centralized validation schemas
        ├── authSchemas.js          # Authentication validations
        ├── chartSchemas.js         # Chart filter validations
        ├── logSchemas.js           # Sprint log validations
        ├── userSchemas.js          # User management validations
        └── index.js                # Central exports
```

&nbsp;

&nbsp;

# Server Architecture

### Service Layer Organization

The server architecture is built around Firebase services with custom abstraction layers for business logic and external integrations.

#### Firebase Abstraction (src/network/)
- **usersService.js** - User CRUD operations with role validation and profile management
- **logsService.js** - Sprint log management with automated scoring and performance tracking
- **authService.js** - Authentication utilities, session management, and role-based access control
- **sprintReportsService.js** - Sprint report CRUD operations for CSV upload data with Firestore integration

#### Business Logic Layer (src/utils/)
- **logCalculations.js** - Performance scoring algorithms and analytics calculations
- **constants.js** - Application constants including roles, field names, log limits, and UI strings
- **localStorage.js** - AsyncStorage utilities for session persistence

#### External Services Integration (src/network/aiService/)
- **gemini.js** - AI service integration with error handling, response caching, and performance insights

---

## Data Flow Architecture


User Action → Component Handler → Validation → Service Layer → Firebase → State Update → UI Refresh


*Data Processing Pipeline:*
1. *Input Validation:* Client-side Yup schemas validate user input
2. *Business Logic:* Custom functions process and transform data
3. *Service Layer:* Firebase abstractions handle CRUD operations
4. *External APIs:* Google Gemini processes performance analytics
5. *State Management:* Redux updates global application state
6. *UI Updates:* Components re-render based on state changes

---

## Backend Integration

*Firebase Services:*
- *Firestore Database:* Real-time document storage with subcollections for user logs
- *Firebase Authentication:* JWT-based user authentication with role management
- *Firebase Storage:* Profile picture and document storage with URL generation

*External API Integration:*
- *Google Gemini AI:* Performance insight generation with intelligent caching
- *Error Handling:* Comprehensive try-catch patterns with user-friendly error messaging
- *Retry Logic:* Automatic retry for failed API calls with exponential backoff

---

## Firestore Database Structure

The application uses Firebase Firestore with three main collections:

### 1. users Collection
**Purpose:** User profile information and authentication details

**Structure:**
```javascript
users/{userId}
{
  id: string,                    // Auto-generated document ID
  email: string,                 // User's email (unique)
  fullName: string,              // Display name
  userId: string,                // Jira user ID (matches CSV assignee)
  role: string,                  // "admin" | "manager" | "team member"
  team: string,                  // "teamA" | "teamB" | "teamC"
  profilePicture?: string,       // Optional: Firebase Storage URL
  createdAt?: string,            // ISO timestamp
  passwordReset?: {              // Optional: Password reset data
    code: string,                // 6-digit verification code
    expiresAt: string,           // ISO timestamp
    email: string
  }
}
```

**Indexes:** `email`, `userId`, `role`

---

### 2. logs Collection
**Purpose:** Sprint review logs with performance evaluations

**Structure:**
```javascript
logs/{logId}
{
  sprint: string,                              // Sprint ID (e.g., "24Q4.1")
  teamMember: string,                          // User document ID
  createdAt: string,                           // ISO timestamp
  submittedBy: string,                         // Submitter document ID
  submitterRole: string,                       // Submitter role
  teamId: string,                              // Team identifier
  
  // Section 1: Process Compliance (4 fields + optional notes)
  compliance_prCreation: string,
  compliance_prNotification: string,
  compliance_ticketCreation: string,
  compliance_ticketDayEndUpdate: string,
  
  // Section 2: Code Quality (2 fields + optional notes)
  quality_unitTest: string,
  quality_freeFormCodeSmells: string,
  
  // Section 3: Team Engagement (2 fields + optional notes)
  engagement_participation: string,
  engagement_collaboration: string,
  
  // Section 4: Team Performance Metrics (auto-filled from CSV)
  metrics_storyCompletion: string,             // Completion % (e.g., "75.5")
  metrics_storyPointCompletion: string,        // Story points (e.g., "34")
  metrics_devPracticeCompletion: string        // Time diff in hours (e.g., "-2.5")
}
```

**Indexes:** Composite (`teamMember`, `sprint`), Single (`sprint`, `createdAt`)

---

### 3. sprintReports Collection
**Purpose:** Calculated metrics from CSV uploads for auto-filling sprint logs

**Structure:**
```javascript
sprintReports/{sprintId}
{
  sprintId: string,                            // Sprint ID (document ID)
  uploadedAt: string,                          // ISO timestamp
  
  members: {
    [userId: string]: {                        // Keyed by Jira userId (lowercase)
      completedStoryCount: number,             // Completed stories
      totalStoryCount: number,                 // Total assigned stories
      completionPercentage: number,            // (completed/total) * 100
      totalStoryPoints: number,                // Sum of story points
      totalEstimateSeconds: number,            // Time estimate (seconds)
      totalSpentSeconds: number,               // Actual time (seconds)
      differenceSeconds: number,               // Estimate - Actual
      totalEstimateHours: number,              // Hours (2 decimals)
      totalSpentHours: number,                 // Hours (2 decimals)
      differenceHours: number,                 // Hours (2 decimals)
      incompleteStoryIds: string[]             // Issue keys of incomplete stories
    }
  },
  
  missingTickets: string[]                     // Issue keys with missing data (Estimated/actual time)
}
```

**Example:**
```javascript
sprintReports/24Q4.1
{
  sprintId: "24Q4.1",
  uploadedAt: "2025-11-07T10:30:00.000Z",
  members: {
    "user01": {
      completedStoryCount: 8,
      totalStoryCount: 10,
      completionPercentage: 80.00,
      totalStoryPoints: 34,
      totalEstimateHours: 40.00,
      totalSpentHours: 42.00,
      differenceHours: -2.00,
      incompleteStoryIds: ["PROJ-124", "PROJ-125"]
      // ... other fields
    }
  },
  missingTickets: ["PROJ-123"]
}
```

**Indexes:** `sprintId`, `uploadedAt`

---

## Server-Side Security

*Data Validation:* Multi-layer validation ensuring data integrity
*Role-Based Access:* Server-side permission checks for all data operations  
*API Security:* Secure API key management and request authentication
*Data Sanitization:* Input sanitization before database operations

---

## Server Folder Structure

```
src/
├── network/                        # Data layer - API services and backend communication
│   ├── authService.js              # Authentication utilities
│   ├── logsService.js              # Sprint log operations
│   ├── sprintReportsService.js     # Sprint report CRUD operations
│   ├── usersService.js             # User management operations
│   └── aiService/                  # AI service integration (Gemini API)
└── utils/                          # Business logic and utility functions
    ├── logCalculations.js          # Performance scoring algorithms
    ├── constants.js                # Application constants and configuration
    └── localStorage.js             # Local storage utilities
```
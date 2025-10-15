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

<br>

<img src="../src/assets/PMP%20Abstract%20Architecture%20Diagram.png" width="600">

---

## Application Modules

The PMP application is organized into five core modules, each providing specific functionality for project management and performance tracking:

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

Multi-functional dashboard system providing three core interfaces: performance analytics with AI insights, sprint log management, and user administration - all with role-based access control.

<br>

<img src="../src/assets/Dashboard%20Module%20Architecture%20Diagram.png" width="500">

<br>

**Key Features:**
- **Access Dashboard (Role-Based)** - Permission-controlled access with different views for admins, team managers, and team members
- **Switch View** - Toggle between dashboard perspectives (charts, logs, users)

**Screen Components:**
- `chartsScreen.js` - Performance analytics with three chart types, AI insights, and role-based user selection
- `logsScreen.js` - Sprint log hub that adapts by role — history-only for members, submit/history toggle for admins
- `usersScreen.js` - User directory with search, role-based filtering, and management navigation

**Chart System Components:**
- `chartsContainer.js` - Container with form validation, member selection, and state management
- `lineChart.js` - Reusable chart component using react-native-chart-kit with custom styling
- `chartsForm.js` - Chart display with AI insights, refresh functionality, and performance statistics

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
- **useMemberOptions.js** - Provides role-based user filtering with automatic permission checks
- **useProfilePictureManager.js** - Encapsulates image upload/deletion with callback pattern for decoupled success handling
- **useSprintAggregation.js** - Aggregates sprint data from logs with memoization for performance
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
chartsScreen.js, logsScreen.js, usersScreen.js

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
    ├── network/                    # API services and backend communication
    │   └── aiService/              # AI integration services (Gemini)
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
    │   │   ├── navigation/         # Navigation components
    │   │   └── primitives/         # Basic UI building blocks
    │   ├── design/                 # Design system and styling
    │   │   ├── styles/             # Stylesheet definitions
    │   │   ├── theme/              # Color schemes and sizing tokens
    │   │   └── assets.js           # Centralized asset imports
    │   ├── features/               # Feature-based screen organization
    │   │   ├── authentication/    # Login and password recovery
    │   │   ├── dashboard/          # Main dashboard screens
    │   │   ├── sprintLog/          # Sprint logging functionality
    │   │   └── userManagement/     # User CRUD operations
    │   └── main.js                 # Onboarding screen
    └── utils/                      # General utility functions and constants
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
│   └── aiService/                  # AI service integration (Gemini API)
└── utils/                          # Business logic and utility functions
    ├── logCalculations.js          # Performance scoring algorithms
    ├── constants.js                # Application constants and configuration
    └── localStorage.js             # Local storage utilities
```
# PMP Architecture Documentation

## Application Architecture

This application follows a component-based architecture with clear separation of concerns between UI Components, State Management, and Business Logic. This modular approach ensures scalability and maintainability.

### Technology Stack

*Core Framework:* React Native 0.81.4 with Expo 54.0.6 and React 19.1.0

*Key Dependencies:*
- *Navigation:* React Navigation v7 (Stack + Bottom Tabs)
- *State Management:* React Context API with custom hooks
- *Forms:* Formik + Yup validation
- *Backend:* Firebase 12.2.1 (Firestore, Auth, Storage)
- *AI Integration:* Google Gemini API for performance insights
- *Visualization:* React Native Chart Kit
- *Local Storage:* AsyncStorage for session persistence

### Component Architecture

#### Design System Hierarchy

*Atomic Components (src/components/)* - Basic UI building blocks:
- customInput.js, customButton.js, customDropdown.js - Form elements with consistent styling
- customCard.js, customLink.js - Content containers and navigation elements

*Molecular Components (src/components/)* - Combined functionality:
- customAppbar.js - Navigation header with context-aware actions
- customOverlay.js - Modal system for confirmations and forms
- header.js - Semantic headings with subtitle support

*Organism Components (src/components/)* - Complex business features:
- logForm.js - Complete sprint evaluation with automated scoring
- chartsForm.js - Data visualization with AI-powered insights
- bottomNavi.js - Main navigation with role-based access
- chartsContainer.js - Chart display and interaction handling
- lineChart.js - Performance visualization component
- safeScreen.js - Screen wrapper with safe area handling

#### Communication Patterns
- *Data Flow:* Props down from parent to child components
- *Event Flow:* Callbacks up from child to parent components  
- *Global State:* Context API provides shared data (authentication, user lists)
- *Form State:* Formik manages complex form validation and submission

### State Management Architecture

The application uses a hybrid state management approach:

*Global State (React Context):*
- *AuthProvider* - User authentication, profile data, and session management
- *UsersProvider* - Cached list of all system users for dropdowns and filtering

*Local State (useState):*
- Component-specific UI state (modals, loading indicators, form inputs)
- Temporary data that doesn't need to persist or be shared

*Form State (Formik & Yup):*
- Complex form validation with real-time error handling
- Multi-step forms with field dependencies and conditional validation

*Caching Strategy:*
- AsyncStorage for session persistence and AI insight caching
- Context providers for frequently accessed data
- Component memoization for expensive calculations

### Custom Hooks for Reusability (src/hooks/)
- **useProfilePictureManager.js** - Encapsulates image upload/deletion with callback pattern for decoupled success handling
- **useMemberOptions.js** - Provides role-based user filtering with automatic permission checks
- **useAuth.js** - Manages authentication state with session persistence
- **useUsers.js** - Caches user lists to avoid repeated API calls
- **useAuthForm.js** - Handles authentication form logic and validation

### Navigation Architecture

Navigation is managed by React Navigation with authentication-based routing:

*Stack Structure:*
- *AuthStack* - Onboarding, Login, and Forgot Password screens
- *MainStack* - Authenticated user experience with nested tab navigation
- *BottomNavi* - Primary tab navigation (Users, Charts, Logs)

*Screen Organization:*
- **Authentication (src/screens/authentication/):** 
loginScreen.js, forgotPasswordScreen.js

- **Dashboard (src/screens/dashboard/):** 
chartsScreen.js, logsScreen.js, usersScreen.js, onboardingScreen.js

- **Sprint Log (src/screens/sprintLog/):** 
editLogsScreen.js, logsHistoryScreen.js, submitLogsScreen.js

- **User Management (src/screens/userManagement/):** 
createUserScreen.js, editProfileScreen.js, editUserScreen.js

*Navigation Guard:* The app automatically routes users between auth and main stacks based on authentication state managed by the useAuth hook.

*Programmatic Navigation:* navigationService.js enables navigation from non-UI contexts, particularly for authentication flow transitions and stack resets.

### Security & Performance

#### Security Architecture
*Authentication Flow:* Firebase Auth → Profile Fetch → Session Storage → Navigation Reset
*Authorization:* Role-based data filtering at both component and service levels
*Data Validation:* Multi-layer validation (client Yup schemas, business logic, Firebase rules)

#### Performance Optimizations
*Caching Strategy:*
- AsyncStorage: User sessions and AI insights (persistent)
- React Context: User lists and auth state (session-scoped)
- Component state: UI state and form data (component-scoped)

*Optimization Techniques:*
- Strategic data pre-fetching before navigation
- Hash-based caching for AI insights
- Dynamic user filtering to reduce dropdown sizes
- Image optimization pipeline for profile pictures

### Application Folder Structure

- App.js                          # Entry point with navigation and provider setup
- /assets                         # Images, logos, and static resources
- /src
  - /components                   # Reusable UI components (atomic to organism level)
  - /hooks                        # Custom React hooks for state management
  - /importingTokens             # Centralized style and asset imports
  - /screens                      # Application screens organized by feature
    - /authentication             # Login and password recovery
    - /dashboard                  # Main dashboard screens
    - /sprintLog                 # Sprint logging functionality
    - /userManagement            # User CRUD operations
  - /styles                       # Design system and global styles
  - /text                         # String constants and localization
  - /theme                        # Color schemes and sizing tokens
  - /utils                        # General utility functions

## Server Architecture

### Service Layer Organization

The server architecture is built around Firebase services with custom abstraction layers for business logic and external integrations.

#### Firebase Abstraction (src/firebase/)
- **users.js** - User CRUD operations with role validation and profile management
- **logs.js** - Sprint log management with automated scoring and performance tracking

#### Business Logic Layer (src/functions/)
- **auth.js** - Authentication utilities, session management, and role-based access control
- **logCalculations.js** - Performance scoring algorithms and analytics calculations

#### External Services Integration (src/services/)
- **navigationService.js** - Programmatic navigation from non-UI contexts
- **gemini.js** - AI service integration with error handling, response caching, and performance insights

### Data Flow Architecture


User Action → Component Handler → Validation → Service Layer → Firebase → State Update → UI Refresh


*Data Processing Pipeline:*
1. *Input Validation:* Client-side Yup schemas validate user input
2. *Business Logic:* Custom functions process and transform data
3. *Service Layer:* Firebase abstractions handle CRUD operations
4. *External APIs:* Google Gemini processes performance analytics
5. *State Management:* React Context updates global application state
6. *UI Updates:* Components re-render based on state changes

### Backend Integration

*Firebase Services:*
- *Firestore Database:* Real-time document storage with subcollections for user logs
- *Firebase Authentication:* JWT-based user authentication with role management
- *Firebase Storage:* Profile picture and document storage with URL generation

*External API Integration:*
- *Google Gemini AI:* Performance insight generation with intelligent caching
- *Error Handling:* Comprehensive try-catch patterns with user-friendly error messaging
- *Retry Logic:* Automatic retry for failed API calls with exponential backoff

### Server-Side Security

*Data Validation:* Multi-layer validation ensuring data integrity
*Role-Based Access:* Server-side permission checks for all data operations  
*API Security:* Secure API key management and request authentication
*Data Sanitization:* Input sanitization before database operations

### Server Folder Structure

- /src
  - /firebase                     # Data layer - Firebase service integrations
  - /functions                    # Business logic and utility functions
  - /services                     # Shared services (navigation, AI integration)
  - /utils                        # General utility functions
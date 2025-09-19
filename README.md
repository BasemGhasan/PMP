## Application Architecture

This application follows a component-based architecture with clear separation of concerns between UI Components, State Management, and Business Logic. This modular approach ensures scalability and maintainability.

## Technology Stack

**Core Framework:** React Native 0.81.4 with Expo 54.0.6 and React 19.1.0

**Key Dependencies:**
- **Navigation:** React Navigation v7 (Stack + Bottom Tabs)
- **State Management:** React Context API with custom hooks
- **Forms:** Formik + Yup validation
- **Backend:** Firebase 12.2.1 (Firestore, Auth, Storage)
- **AI Integration:** Google Gemini API for performance insights
- **Visualization:** React Native Chart Kit
- **Local Storage:** AsyncStorage for session persistence

### State Management Architecture

The application uses a hybrid state management model to efficiently handle different types of data.

## Component Architecture

### Design System Hierarchy

**Atomic Components** - Basic UI building blocks:
- `CustomInput`, `CustomButton`, `CustomDropdown` - Form elements with consistent styling
- `CustomCard`, `CustomLink` - Content containers and navigation elements

**Molecular Components** - Combined functionality:
- `CustomAppbar` - Navigation header with context-aware actions
- `CustomOverlay` - Modal system for confirmations and forms
- `Header` - Semantic headings with subtitle support

**Organism Components** - Complex business features:
- `LogForm` - Complete sprint evaluation with automated scoring
- `ChartsForm` - Data visualization with AI-powered insights
- `BottomNavi` - Main navigation with role-based access

### Communication Patterns
- **Data Flow:** Props down from parent to child components
- **Event Flow:** Callbacks up from child to parent components  
- **Global State:** Context API provides shared data (authentication, user lists)
- **Form State:** Formik manages complex form validation and submission

### State Management Architecture

The application uses a hybrid state management approach:

**Global State (React Context):**
- **AuthProvider** - User authentication, profile data, and session management
- **UsersProvider** - Cached list of all system users for dropdowns and filtering

**Local State (useState):**
- Component-specific UI state (modals, loading indicators, form inputs)
- Temporary data that doesn't need to persist or be shared

**Form State (Formik & Yup):**
- Complex form validation with real-time error handling
- Multi-step forms with field dependencies and conditional validation

**Caching Strategy:**
- AsyncStorage for session persistence and AI insight caching
- Context providers for frequently accessed data
- Component memoization for expensive calculations

## Data Architecture

### Service Layer Organization

**Firebase Abstraction (`src/firebase/`):**
- `users.js` - User CRUD operations with role validation
- `logs.js` - Sprint log management with automated scoring

**Business Logic (`src/functions/`):**
- `auth.js` - Authentication utilities and session management  
- `logCalculations.js` - Performance scoring algorithms

**External Services (`src/services/`):**
- `NavigationService.js` - Programmatic navigation from non-UI contexts
- `gemini.js` - AI service integration with error handling and caching

### Data Flow Pattern
```
User Action → Component Handler → Validation → Service Layer → Firebase → State Update → UI Refresh
```

### Navigation Architecture

Navigation is managed by React Navigation with authentication-based routing:

**Stack Structure:**
- **AuthStack** - Onboarding, Login, and Forgot Password screens
- **MainStack** - Authenticated user experience with nested tab navigation
- **BottomNavi** - Primary tab navigation (Users, Charts, Logs)

**Navigation Guard:** The app automatically routes users between auth and main stacks based on authentication state managed by the `useAuth` hook.

**Programmatic Navigation:** `NavigationService` enables navigation from non-UI contexts, particularly for authentication flow transitions and stack resets.

This component navigation diagram shows the relationship between navigators and key screens:
<img src="assets/High-Level%20Navigation%20Architecture.png" alt="UI Snapshots" width="700">

## Security & Performance

### Security Architecture
**Authentication Flow:** Firebase Auth → Profile Fetch → Session Storage → Navigation Reset
**Authorization:** Role-based data filtering at both component and service levels
**Data Validation:** Multi-layer validation (client Yup schemas, business logic, Firebase rules)

### Performance Optimizations
**Caching Strategy:**
- AsyncStorage: User sessions and AI insights (persistent)
- React Context: User lists and auth state (session-scoped)
- Component state: UI state and form data (component-scoped)

**Optimization Techniques:**
- Strategic data pre-fetching before navigation
- Hash-based caching for AI insights
- Dynamic user filtering to reduce dropdown sizes
- Image optimization pipeline for profile pictures

## Advanced Patterns

### Custom Hooks for Reusability
- **`useProfilePictureManager`** - Encapsulates image upload/deletion with callback pattern for decoupled success handling
- **`useMemberOptions`** - Provides role-based user filtering with automatic permission checks
- **`useAuth`** - Manages authentication state with session persistence
- **`useUsers`** - Caches user lists to avoid repeated API calls

### Service Integration
- **AI Integration:** Google Gemini API with fallback handling and caching
- **Navigation Service:** Programmatic navigation for authentication flows
- **Error Handling:** Comprehensive try-catch patterns with user-friendly messaging

## Folder Structure

- `App.js`              # Entry point with navigation and provider setup
- `/assets`             # Images, logos, and static resources
- `/src`
  - `/components`       # Reusable UI components (atomic to organism level)
  - `/firebase`         # Data layer - Firebase service integrations
  - `/functions`        # Business logic and utility functions
  - `/Hooks`            # Custom React hooks for state management
  - `/importing-tokens` # Centralized style and asset imports
  - `/screens`          # Application screens organized by feature
  - `/services`         # Shared services (navigation, AI integration)
  - `/styles`           # Design system and global styles
  - `/text`             # String constants and localization
  - `/theme`            # Color schemes and sizing tokens
  - `/utils`            # General utility functions
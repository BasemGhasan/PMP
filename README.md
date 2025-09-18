# PMP Project

This is a new [**React Native**](https://reactnative.dev) project, bootstrapped using [`expo-cli`](https://docs.expo.dev/).

# Getting Started

> **Note**: Make sure you have completed the [Set Up Your Environment](https://reactnative.dev/docs/set-up-your-environment) guide before proceeding.

## Environment Variables

This project uses environment variables to handle sensitive information like API keys. To run the application locally, you will need to create a `.env` file in the root of the project.

1.  Create a new file named `.env` in the project root.
2.  Copy the contents of the `.env.example` file into your new `.env` file.
3.  Replace the placeholder values in the `.env` file with your actual API keys.

The `.env` file is included in `.gitignore` and should never be committed to the repository.

## Step 1: Install Dependencies

First, you will need to install the project dependencies.

```sh
# Using npm
npm install

# OR using Yarn
yarn install
```

## Step 2: Start Metro

Next, you will need to run **Metro**, the JavaScript build tool for React Native.

To start the Metro dev server, run the following command from the root of your React Native project:

```sh
# Using npm
npm start

# OR using Yarn
yarn start
```

## Step 3: Build and run your app

With Metro running, you can run your app on Android, iOS, or web.

### Android

```sh
# Using npm
npm run android

# OR using Yarn
yarn android
```

### iOS

```sh
# Using npm
npm run ios

# OR using Yarn
yarn ios
```

### Web

```sh
# Using npm
npm run web

# OR using Yarn
yarn web
```

If everything is set up correctly, you should see your new app running in the Android Emulator, iOS Simulator, or your web browser.

# UI Style Guide
This guide defines the visual and functional reference for the application, ensuring a consistent look and feel across all screens.

## Color Palette
- **Primary**: `#1E3A5F` (For headers, navbars, and key accents)
- **Secondary**: `#2C5E99` (Buttons, highlights, and bottom navigation bars)
- **Background**: `#DCE6F2` (Page background)
- **Surface**: `#F4F6F8` (Cards, containers)
- **Text**: `#000000` (Dark), `#FFFFFF` (Light), `#6C757D` (Secondary)
- **Semantic**:
    - **Success**: `#28A745`
    - **Warning**: `#FFC107`
    - **Error**: `#DC3545`
    - **Info**: `#17A2B8`

## Typography
- **Font Sizes (in px)**:
    - `sm`: 14
    - `base`: 16
    - `lg`: 18
    - `xl`: 26
    - `xxl`: 32
    - `xxxl`: 40
- **Font Weights**:
    - `light`: '300'
    - `normal`: '400'
    - `medium`: '500'
    - `semibold`: '600'
    - `bold`: '700'
    - `heavy`: '800'

## Spacing
This project uses a T-shirt sizing system for spacing (all values in pixels):
- `none`: 0
- `xxs`: 4
- `xs`: 5
- `sm`: 8
- `md`: 10
- `lg`: 12
- `xl`: 15
- `xxl`: 20
- `xxxl`: 35
- `large`: 40
- `xxxxl`: 50

## Iconography
The project uses icons from a library, likely **Ionicons**. The following icons are used:
- `eye`
- `eye-off`
- `chevron-back-outline`
- `person-circle-outline`
- `trash-outline`
- `log-out-outline`
- `notifications-outline`
- `person-circle`
- `add`
- `chevron-forward`
- `people`
- `people-outline`
- `bar-chart`
- `bar-chart-outline`
- `list`
- `list-outline`
- `chevron-down-outline`
- `chevron-up-outline`
- `close`

## Architecture Setup
- **Frontend (UI)**: React Native (Expo)
- **Backend**: Firebase APIs
- **Database**: Firebase
- **Authentication**: Firebase
- **Local Storage**: AsyncStorage
- **AI Integration**: OpenAI API
- **Navigation**: React Navigation
- **Form Handling**: Formik & Yup
- **Charting**: react-native-chart-kit

## Folder Structure

- `App.js`            # Entry point of the application

- `/assets`
  # Store Images, logos, and placeholders

- `/src`
  - `/components`     # Reusable UI Components (Buttons, Inputs, Cards, etc.)
  - `/firebase`       # Firebase service integrations (e.g., `logs.js`, `users.js`)
  - `/functions`      # Business logic and utility functions (e.g., `auth.js`)
  - `/hooks`          # Custom React Hooks (e.g., `useAuth.js`)
  - `/importing-tokens` # Style and asset imports
  - `/screens`        # Application screens, organized by feature
  - `/styles`         # Global and shared styles
  - `/text`           # String constants (`strings.js`)
  - `/theme`          # Application theme settings (`colors.js`, `sizing.js`)

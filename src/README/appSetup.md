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
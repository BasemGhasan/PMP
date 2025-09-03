// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { initializeAuth, getReactNativePersistence } from "firebase/auth";
import { getAnalytics, isSupported } from "firebase/analytics";
import ReactNativeAsyncStorage from '@react-native-async-storage/async-storage';
import { initializeFirestore, CACHE_SIZE_UNLIMITED } from "firebase/firestore";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyBp0WLNANsnV8f7JoPdQIKwctNBJ6zHjMw",
  authDomain: "smartpmp-682ec.firebaseapp.com",
  projectId: "smartpmp-682ec",
  storageBucket: "smartpmp-682ec.firebasestorage.app",
  messagingSenderId: "836665445828",
  appId: "1:836665445828:web:e5d3381ff3377f63842891",
  measurementId: "G-XC1BLYK973"
};

// Initialize Firebase
export const app = initializeApp(firebaseConfig);
export const auth = initializeAuth(app, {persistence: getReactNativePersistence(ReactNativeAsyncStorage)});
export const db = initializeFirestore(app, {
    cacheSizeBytes: CACHE_SIZE_UNLIMITED,
    experimentalForceLongPolling: true,
});
export const analytics = isSupported().then(yes => yes ? getAnalytics(app) : null);
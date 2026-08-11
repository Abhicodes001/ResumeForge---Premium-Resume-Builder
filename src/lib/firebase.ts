/// <reference types="vite/client" />
import { initializeApp, getApps } from "firebase/app";
import { getAuth, GoogleAuthProvider } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY,
  authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN,
  projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID,
  storageBucket: import.meta.env.VITE_FIREBASE_STORAGE_BUCKET,
  messagingSenderId: import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID,
  appId: import.meta.env.VITE_FIREBASE_APP_ID,
};

const hasValidKey = firebaseConfig.apiKey && firebaseConfig.apiKey !== "your_firebase_api_key";

const effectiveConfig = hasValidKey ? firebaseConfig : {
  apiKey: "AIzaSyDemoKeyForLocalDevelopment12345",
  authDomain: "demo-resumeforge.firebaseapp.com",
  projectId: "demo-resumeforge",
  storageBucket: "demo-resumeforge.appspot.com",
  messagingSenderId: "123456789012",
  appId: "1:123456789012:web:1234567890abcdef",
};

const app = getApps().length === 0
  ? initializeApp(effectiveConfig)
  : getApps()[0];

export const auth = getAuth(app);
export const db = getFirestore(app);
export const googleProvider = new GoogleAuthProvider();
export default app;

import { initializeApp } from '@react-native-firebase/app';
import auth from '@react-native-firebase/auth';
import firestore from '@react-native-firebase/firestore';

// Firebase configuration - إعدادات تطوير مؤقتة
const firebaseConfig = {
  apiKey: "AIzaSyDummyKeyForDevelopment123456789",
  authDomain: "medical-lab-app-dev.firebaseapp.com",
  projectId: "medical-lab-app-dev",
  storageBucket: "medical-lab-app-dev.appspot.com",
  messagingSenderId: "123456789",
  appId: "1:123456789:android:abcdef123456"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

export { auth, firestore };
export default app;

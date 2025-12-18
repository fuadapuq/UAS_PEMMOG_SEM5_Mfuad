import { initializeApp } from "firebase/app";
import { 
  initializeAuth, 
  getReactNativePersistence 
} from "firebase/auth";
import { getFirestore } from "firebase/firestore";
import ReactNativeAsyncStorage from '@react-native-async-storage/async-storage';

const firebaseConfig = {
  apiKey: "AIzaSyCPmB9UkWJdXs0Rr4dOSitX7h9XsA5c8Xs",
  authDomain: "e-pilah-9c890.firebaseapp.com",
  projectId: "e-pilah-9c890",
  storageBucket: "e-pilah-9c890.firebasestorage.app",
  messagingSenderId: "706716850626",
  appId: "1:706716850626:web:a5d23fdb33430648cb5e5b"
};

const app = initializeApp(firebaseConfig);

// Inisialisasi Auth dengan Persistence agar sesi tersimpan
export const auth = initializeAuth(app, {
  persistence: getReactNativePersistence(ReactNativeAsyncStorage)
});

export const db = getFirestore(app);
export default app;
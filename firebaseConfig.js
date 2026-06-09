import { initializeApp } from "firebase/app";
import { initializeAuth, getReactNativePersistence } from "firebase/auth";
import { getDatabase } from "firebase/database";
import AsyncStorage from "@react-native-async-storage/async-storage";

const firebaseConfig = {
  apiKey: "AIzaSyBlFVpoEe0QQkYnSy7r1j43QXoNK2EnmJw",
  authDomain: "assignment2-718df.appspot.com",
  databaseURL: "https://assignment2-718df-default-rtdb.firebaseio.com",
  projectId: "assignment2-718df",
  storageBucket: "assignment2-718df.firebasestorage.app",
  messagingSenderId: "440681498798",
  appId: "1:440681498798:web:f04d753c200feb8343c53f",
  measurementId: "G-P34M94TD6R"
};
const app = initializeApp(firebaseConfig);
export const auth = initializeAuth(app, {
  persistence: getReactNativePersistence(AsyncStorage)
});
export const db = getDatabase(app);
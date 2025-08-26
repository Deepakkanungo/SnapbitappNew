// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getFirestore } from 'firebase/firestore';

// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyAG1u7vUjyEn9pkFuskISH44chyOXrXoKI",
  authDomain: "snaapbitapp.firebaseapp.com",
  projectId: "snaapbitapp",
  storageBucket: "snaapbitapp.firebasestorage.app",
  messagingSenderId: "389432366400",
  appId: "1:389432366400:web:b7b83720e2266eb32716a5",
  measurementId: "G-77WE5HK8J1"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);
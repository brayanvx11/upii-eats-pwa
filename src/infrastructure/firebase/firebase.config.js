// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

// TODO: Replace the following with your app's Firebase project configuration
const firebaseConfig = {
    apiKey: "AIzaSyAeq4ZZj27d26jzMi-k7xFH1m_0usJznuc",
    authDomain: "upii-eats.firebaseapp.com",
    projectId: "upii-eats",
    storageBucket: "upii-eats.firebasestorage.app",
    messagingSenderId: "1017285244100",
    appId: "1:1017285244100:web:f4a8a52abed366b43d0591",
    measurementId: "G-ZZM8EFT526"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
// const analytics = getAnalytics(app); // Optional
export const auth = getAuth(app);
export const db = getFirestore(app);

export default app;

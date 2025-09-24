// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyAbAfAF9dd0hHgrq7AEDlrcyaJN8MN7en0",
  authDomain: "email-password-firebase-62261.firebaseapp.com",
  projectId: "email-password-firebase-62261",
  storageBucket: "email-password-firebase-62261.firebasestorage.app",
  messagingSenderId: "369024649323",
  appId: "1:369024649323:web:d3d0b07fb686dbfb93c92e"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);
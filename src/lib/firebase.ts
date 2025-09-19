// Import the functions you need from the SDKs you need
import { initializeApp, getApps, getApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyARtgKt3hA63eODfE1bPaoco9sQWrvmOWI",
  authDomain: "studio-7108159795-343f5.firebaseapp.com",
  projectId: "studio-7108159795-343f5",
  storageBucket: "studio-7108159795-343f5.firebasestorage.app",
  messagingSenderId: "767862776830",
  appId: "1:767862776830:web:af4b62dfd20595b679d6af"
};

// Initialize Firebase
const app = !getApps().length ? initializeApp(firebaseConfig) : getApp();
const auth = getAuth(app);
const db = getFirestore(app);

export { app, auth, db };

// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyBatoICXKbQ2-to8OqoM6VqrzPqsKPMgFM",
  authDomain: "my-react-app-9cc19.firebaseapp.com",
  projectId: "my-react-app-9cc19",
  storageBucket: "my-react-app-9cc19.firebasestorage.app",
  messagingSenderId: "975073063414",
  appId: "1:975073063414:web:e9479ada4110f735fe17d7",
  measurementId: "G-GXPD7YRRS8"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);
const auth = getAuth(app);
const firestore = getFirestore(app);

export { analytics, auth, firestore };
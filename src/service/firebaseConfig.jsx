// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
// import { getAnalytics } from "firebase/analytics";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries
import {getFirestore} from 'firebase/firestore';
// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyDLfqp7y19iOkMuZD921-ozHCBNiij_2as",
  authDomain: "travel-planner-2d128.firebaseapp.com",
  projectId: "travel-planner-2d128",
  storageBucket: "travel-planner-2d128.firebasestorage.app",
  messagingSenderId: "721269845211",
  appId: "1:721269845211:web:e4b4e2d4186455583db0fe",
  measurementId: "G-LY4QHPMJG1"
};

// Initialize Firebase
export const app = initializeApp(firebaseConfig);
// const analytics = getAnalytics(app);

export const db = getFirestore(app);
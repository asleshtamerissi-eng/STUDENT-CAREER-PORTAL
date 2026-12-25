// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyCu76C8qa5FPqZoa52R1U3sY0HTBaXZgOs",
  authDomain: "student-career-portal-4d3c4.firebaseapp.com",
  projectId: "student-career-portal-4d3c4",
  storageBucket: "student-career-portal-4d3c4.firebasestorage.app",
  messagingSenderId: "569542355577",
  appId: "1:569542355577:web:b5e1ef2bb278a7755042a8",
  measurementId: "G-FZB6GE9W31"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);

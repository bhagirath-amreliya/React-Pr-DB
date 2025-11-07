import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyDzuBvITOBVX1xNJzC4H0iXPJg-wA8VV6Y",
  authDomain: "clone-a4dd8.firebaseapp.com",
  projectId: "clone-a4dd8",
  storageBucket: "clone-a4dd8.firebasestorage.app",
  messagingSenderId: "943671940999",
  appId: "1:943671940999:web:76c2922aaf4ce0acbbe522",
  measurementId: "G-SGNEB79NCX"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);
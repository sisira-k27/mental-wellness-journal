// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import {getFirestore} from 'firebase/firestore'
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyCajXgVEXu6cfqpSYgxNHeNtuWY8aypL_o",
  authDomain: "mental-wellnes-journal.firebaseapp.com",
  projectId: "mental-wellnes-journal",
  storageBucket: "mental-wellnes-journal.firebasestorage.app",
  messagingSenderId: "1087266489411",
  appId: "1:1087266489411:web:5c74c17e46e6ad5e1580f6",
  measurementId: "G-7Q43MH9GPM"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const db= getFirestore(app)

export{db}
// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyDjkUUBr2CCxCw0SNXh-JBAebKQZuNpEVo",
  authDomain: "trends-f2977.firebaseapp.com",
  projectId: "trends-f2977",
  storageBucket: "trends-f2977.firebasestorage.app",
  messagingSenderId: "747810220303",
  appId: "1:747810220303:web:2e9ed8f408a4303d0d367a",
  measurementId: "G-D3X02LQW9T"
};

// Initialize Firebase
export const app = initializeApp(firebaseConfig);
export const analytics = getAnalytics(app);

export default app;

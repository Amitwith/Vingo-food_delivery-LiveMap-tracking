// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY,
  authDomain: "vingo-e30ec.firebaseapp.com",
  projectId: "vingo-e30ec",
  storageBucket: "vingo-e30ec.firebasestorage.app",
  messagingSenderId: "772152459805",
  appId: "1:772152459805:web:169aa2fa68b83b1f02fcf4",
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const auth = getAuth(app);

export { app, auth };

import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore, collection, addDoc } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyBnrbDjFXnmbzhoYm5IumwJMGHaNTZ7Hnw",
  authDomain: "localhost",
  projectId: "chefmate-451",
  storageBucket: "chefmate-451.firebasestorage.app",
  messagingSenderId: "102003115235",
  appId: "1:102003115235:android:69421afcdd4f81331bf1d6",
};

const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const db = getFirestore(app);


export { auth, db, collection, addDoc };

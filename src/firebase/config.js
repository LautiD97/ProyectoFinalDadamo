import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyCYrfOWw2Y8KtMJs29NclNg7nF7J9r9LyM",
  authDomain: "tech-store-28c09.firebaseapp.com",
  projectId: "tech-store-28c09",
  storageBucket: "tech-store-28c09.firebasestorage.app",
  messagingSenderId: "942500468988",
  appId: "1:942500468988:web:8243459074a9c3c7b39f79"
};

const app = initializeApp(firebaseConfig);

export const db = getFirestore(app);
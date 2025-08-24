// js/firebase.js
import { initializeApp } from "https://www.gstatic.com/firebasejs/11.0.1/firebase-app.js";
import { getFirestore } from "https://www.gstatic.com/firebasejs/11.0.1/firebase-firestore.js";

const firebaseConfig = {
  apiKey: "AIzaSyASqIxgO-xfbXdyJF9Q6CXW9rih40hJ1ME",
  authDomain: "goraksha-d2d09.firebaseapp.com",
  projectId: "goraksha-d2d09",
  storageBucket: "goraksha-d2d09.appspot.com",
  messagingSenderId: "244765908730",
  appId: "1:244765908730:web:d013e8289eeab9a405dd03"
};

const app = initializeApp(firebaseConfig);
const db = getFirestore(app);

export { db };

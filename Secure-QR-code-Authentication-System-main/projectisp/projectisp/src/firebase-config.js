import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getDatabase } from "firebase/database";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyC9hFJUEtT8PHX2-xJq4StB1JaqN8dSmDQ",
  authDomain: "isp-project-b996a.firebaseapp.com",
  projectId: "isp-project-b996a",
  storageBucket: "isp-project-b996a.firebasestorage.app",
  messagingSenderId: "736402076132",
  appId: "1:736402076132:web:58ed3dbc0e07199e7197f1",
  measurementId: "G-BY70NNZYEZ"
};

const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const database = getDatabase(app);
const firestore = getFirestore(app);

export { auth, database, firestore };

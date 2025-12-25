
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyC_C5_B_V_ehmBnyKbCFGZIudt-keNed4U",
  authDomain: "dashboard-react-caea4.firebaseapp.com",
  projectId: "dashboard-react-caea4",
  storageBucket: "dashboard-react-caea4.firebasestorage.app",
  messagingSenderId: "647855470544",
  appId: "1:647855470544:web:82fea77299a2d323512bd5"
};


const app = initializeApp(firebaseConfig);
// On le initialise pour le login,register
export const auth = getAuth();
// On le initialise pour la bd
export const db = getFirestore(app);
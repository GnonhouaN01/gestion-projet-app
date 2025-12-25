// doc(): il permet de référencer un documents dans la BD: un peu comment le modele de la bd
// setDo(): Permet de créer ou remplacer un document
import { doc, setDoc } from "firebase/firestore";
import { db } from "../firebase/firebaseConfig";


const createUserData = async (user) => {

  await setDoc(doc(db,"users",user.uid),{
    email:user.email
  })

}
import { initializeApp } from "firebase/app";
import { getFirestore,doc, setDoc,getDocFromCache ,getDoc,deleteDoc} from "firebase/firestore";
const firebaseConfig = {
  apiKey: "AIzaSyDXvjI3lasP9h-AAK4C8qkXcs_q_wNwZ3A",
  authDomain: "airforshare-774d4.firebaseapp.com",
  projectId: "airforshare-774d4",
  storageBucket: "airforshare-774d4.firebasestorage.app",
  messagingSenderId: "487102906473",
  appId: "1:487102906473:web:a2becd1316af6e1ab962f8",
  measurementId: "G-0BJYNL21V1"
};
  const app = initializeApp(firebaseConfig)  
  const db = getFirestore(app);

  export {
    doc,setDoc,db,getDocFromCache,getDoc,deleteDoc
  }
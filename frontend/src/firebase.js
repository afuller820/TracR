// Import the functions you need from the SDKs you need
import { initializeApp} from "firebase/app";
//import { getAnalytics } from "firebase/analytics";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyAbTSzOqVmmR4Wrvgy-28xaFkv7AAVjR1M",
  authDomain: "tracr-d1e10.firebaseapp.com",
  projectId: "tracr-d1e10",
  storageBucket: "tracr-d1e10.firebasestorage.app",
  messagingSenderId: "843092308823",
  appId: "1:843092308823:web:9da2ed2814ee78fec50412",
  measurementId: "G-HM3WMRQSM5"
};

// Initialize Firebase
export const app = initializeApp(firebaseConfig);
//export const analytics = getAnalytics(app);
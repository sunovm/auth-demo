import { initializeApp } from "https://www.gstatic.com/firebasejs/11.2.0/firebase-app.js";
import { getAuth } from "https://www.gstatic.com/firebasejs/11.2.0/firebase-auth.js";

// firebase/docs에서 프로젝트 설정에서 가져오기
const firebaseConfig = {
    apiKey: "AIzaSyDBJDxuh2xNPWCiuni1hV1Vzi4tLEMI0vM",
    authDomain: "auth-demo-8505a.firebaseapp.com",
    projectId: "auth-demo-8505a",
    storageBucket: "auth-demo-8505a.firebasestorage.app",
    messagingSenderId: "12376460206",
    appId: "1:12376460206:web:aa9dd4ba108d682f4a563f"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const auth=getAuth(app)

export {app, auth}
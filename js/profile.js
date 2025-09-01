import { auth } from "./firebase/firebase-init.js";
import { onAuthStateChanged } from "https://www.gstatic.com/firebasejs/11.2.0/firebase-auth.js"; //로그인 상태여부 감지

const userName = document.getElementById("user-name");
const userEmail = document.getElementById("user-email");
const userUid = document.getElementById("user-uid");
const userCreated = document.getElementById("user-created");
const userLastLogin = document.getElementById("user-last-login");
const userVerified = document.getElementById("user-verified");

onAuthStateChanged(auth, (user) => {
  if (user) {
    userName.textContent = user.displayName || "None";
    userEmail.textContent = user.email;
    userUid.textContent = user.uid;

    const createdDate = new Date(user.metadata.creationTime);
    userCreated.textContent = createdDate.toLocaleDateString("ko-KR", {
      year: "numeric",
      month: "long",
      day: "numeric",
    });

    const lastLoginDate = new Date(user.metadata.lastSignInTime);
    userLastLogin.textContent = lastLoginDate.toLocaleDateString("ko-KR", {
      year: "numeric",
      month: "long",
      day: "numeric",
      hour: '2-digit',
      minute: '2-digit'
    });
    userVerified.textContent = user.emailVerified ? 'Verified' : 'Not Verified'
    userVerified.className=user.emailVerified? 'ml-2 text-green-600 font-bold' : 'ml-2 text-red-600 font-bold'
  } else {
    alert('Please log in to continue.')
  }
});

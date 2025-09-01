import { resetPW } from "./firebase/firebase-auth.js";

const emailInput = document.getElementById("email");
const resetButton = document.getElementById("reset-password-button");

resetButton.addEventListener("click", async () => {
    const email = emailInput.value.trim();

    if(!email) {
        alert("Please enter your email.");
        return;
    }

    try {
        await resetPW(email);
        alert("A password reset link has been sent to your email.");
        emailInput.value = "";
        window.location.href = "login.html";
    } catch(error) {
        switch(error.message) {
            case "auth/user-not-found":
                alert("This email is not registered.");
                break;
            case "auth/invalid-email":
                alert("Invalid email address.");
                break;
            case "auth/too-many-requests":
                alert("Too many requests. Please try again later.");
                break;
            default:
                alert("An error occurred. Please try again.");
                console.error(error);
        }
    }
})

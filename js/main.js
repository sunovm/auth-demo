import { auth } from "./firebase/firebase-init.js";
import { logout,deleteAccount } from "./firebase/firebase-auth.js";
import { onAuthStateChanged } from "https://www.gstatic.com/firebasejs/11.2.0/firebase-auth.js"; //로그인 상태여부 감지


onAuthStateChanged(auth,(user)=>{
    if(user){
        alert(user)
    } else {
        alert('Please log in to continue.')
        window.location.href='login.html'
    }
})


document.getElementById('logout-btn').addEventListener('click',async()=>{
    try{
        const confirmed=confirm('Are you sure you want to log out?')

        if(confirmed){
            await logout()
            window.location.href='login.html'
        }
    } catch (error){
        console.log('Logout Failed: ',error.message)
        alert('Logout failed. Please try again.')
    }
})

document.getElementById('delete-account-btn').addEventListener('click',async()=>{
    try {
        const confirmed=confirm('Are you sure you want to delete your account?');
        if(!confirmed) return;
        await deleteAccount();

    } catch(error){
        console.error('delete account failed: ',error.message);
        alert(error.message)
    }
})
import {signup} from "./firebase/firebase-auth.js"; //js에서 import할 때는 같은 경로여도 ./ 를 써야함

// 변수 지정
const nameInput=document.getElementById('name')
const emailInput=document.getElementById('email')
const passwordInput=document.getElementById('password')
const confirmPWInput=document.getElementById('confirm-password')
const errMsg=document.getElementById('error-message')
const submitBtn=document.getElementById('join-btn')

/* 
    1. 버튼클릭-입력값 확인
    2. 누락된 값 또는 비번 불일치 > 에러 표시
    3. 모든 값들이 통과되면 firebase signup() 호출
    4. 가입이 성공하면 email 인증(실제 이메일 주소 기재해야함)
    5. 로그인 페이지로 이동
    6. 가입 실패시 에러메시지 표시
*/

// 1. 에러메시지 보여주는 함수
// 에러텍스트를 보여주고 .hidden 클래스 숨기기 > 에러영역 표시
const showError=(message)=>{
    errMsg.textContent=message;
    errMsg.classList.remove('hidden')
}

// 에러메시지 숨기기
const hideError=()=>{
    errMsg.textContent='';
    errMsg.classList.add('hidden')
}

// 2. 회원가입 버튼 클릭시 함수 실행
submitBtn.addEventListener('click', async () =>{
    // 클릭하면 기존에 보였던 에러 메시지 숨기기
    hideError();

    // 입력값을 변수에 담기 > trim으로 공백 제거하기 (input[type=password]는 자체적으로 trim효과가 있기 때문에 js에서는 생략)
    const name=nameInput.value.trim();
    const email=emailInput.value.trim();
    const password=passwordInput.value;
    const confirmPW=confirmPWInput.value;

    // 누락된 값 여부 확인 > '모든 항목을 입력하세요' 에러메시지 show
    if(!name || !email || !password || !confirmPW){
        showError('Please fill in all fields.')
        return;
    }

    // 비밀번호 불일치 > '비밀번호가 일치하지 않습니다' 에러메시지 show
    if(password !== confirmPW){
        showError('Passwords do not match.')
        return;
    }

    // 위 조건을 통과하면 signup() 함수를 실행해서 firebase에 회원가입 시도
    try {
        const user=await signup(email, password, name);
        alert('Verification email has been sent.');

        // 성공하면 로그인 페이지로 이동
        window.location.href='login.html';

        // 브라우저 콘솔에 가입된 사용자 정보 확인
        console.log('가입된 사용자: ',user)
    }
    // 에러 발생시 콘솔 출력 및 alert
    catch(error){
        console.error('failed', error.message);
        showError(`failed: ${error.message}`);
    }
    
})
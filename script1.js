function mataPw(){
    const showPw = document.querySelector('.showPw-check')
    const password = document.querySelector('.pw')
    if (showPw.checked == true){
        password.type = 'text'
    }else{
        password.type = 'password'
    }

}
function mataPw2(){
    const showPw = document.querySelector('.showPw-check2')
    const password = document.querySelector('.pw2')
    if (showPw.checked == true){
        password.type = 'text'
    }else{
        password.type = 'password'
    }

}

async function loginClick(){
    const email = document.querySelector('.email').value
    const pw = document.querySelector('.pw').value
    const loginBtn = document.querySelector('.login-btn')
    const errorText = document.querySelector('.error-text')
    const errorText2 = document.querySelector('.error-text1')

    loginBtn.innerText = 'Loading...'
    errorText.style.display = 'none'
    errorText2.style.display = 'none'
    errorText.innerText = ''
    errorText2.innerText = ''

    const dataKirim = {
        email : email,
        password : pw
    }

    if(email == "" || pw == ""){
        if(email == ""){
            errorText.innerText = 'Your Email cannot be empty'
            errorText.style.display = 'inline-block'
        }
        if(pw == ""){
            errorText2.innerText = 'Your Password cannot be empty'
            errorText2.style.display = 'inline-block'
        }
        return
    }

    try {
        const urlN8n = 'http://localhost:5678/webhook/2799055b-a370-4de9-96af-e915a024962c';
        
        const response = await fetch(urlN8n, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json' 
            },
            body: JSON.stringify(dataKirim)
            
        });
        
        loginBtn.innerText = 'Loading...'
        if (!response.ok) {
            throw new Error(`Server n8n menolak: ${response.status}`);
        }

        const data = await response.json();
        console.log (data)
        const teksBalasan = JSON.stringify(data).toLowerCase();
        console.log (teksBalasan)
        if (teksBalasan.includes("ada")) {
            localStorage.setItem('userEmail', email);
            
            const retrievedName = data.username || email.split("@")[0];
            localStorage.setItem('userName', retrievedName);
            window.location.href = 'Main/index.html'
            loginBtn.innerText = 'Sucsses'
        } else {
            errorText.innerText = 'Your Email or Password Incorrect';
            errorText.style.display = 'inline-block'
            loginBtn.innerText = 'Login'
        }

    } catch (error) {
        console.error("Error Detail:", error);
        
    }
}


async function signClick(){
    const errorText = document.querySelector('.error-text2')
    const errorText1 = document.querySelector('.error-text3')
    const errorText2 = document.querySelector('.error-text4')
    const email = document.querySelector('.email2').value
    const pw = document.querySelector('.pw2').value
    const username = document.querySelector('.username').value
    const loginBtn = document.querySelector('.sign-btn3')

    loginBtn.innerText = 'Loading...'
    errorText.style.display = 'none'
    errorText1.style.display = 'none'
    errorText2.style.display = 'none'
    errorText.innerText = ''
    errorText1.innerText = ''
    errorText2.innerText = ''
    
    console.log(email)
    

    const dataKirim = {
        username : username,
        email : email,
        password : pw
    }

    if(email == "" || username == "" || pw == ""){
        if(email == ""){
            errorText.innerText = 'Your Email cannot be empty'
            errorText.style.display = 'inline-block'
            loginBtn.innerText = 'Sign Up'
        }
        if(username == ""){
            errorText1.innerText = 'Your Username cannot be empty'
            errorText1.style.display = 'inline-block'
            loginBtn.innerText = 'Sign Up'
        }
        if(pw == ""){
            errorText2.innerText = 'Your Password cannot be empty'
            errorText2.style.display = 'inline-block'
            loginBtn.innerText = 'Sign Up'
        }
        return
    }
    if(email.includes("@gmail.com")){
        console.log('benar')
    }else{
        errorText.innerText = 'Your Email Invalid'
        errorText.style.display = 'inline-block'

        loginBtn.innerText = 'Sign Up'
        return
    }

    try {
        const urlN8n = 'http://localhost:5678/webhook/00435810-d558-4127-a558-8a9d654654f2';
        
        const response = await fetch(urlN8n, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json' 
            },
            body: JSON.stringify(dataKirim)
            
        });
        
        loginBtn.innerText = 'Loading...'
        if (!response.ok) {
            throw new Error(`Server n8n menolak: ${response.status}`);
        }

        const data = await response.json();
        console.log (data)
        const teksBalasan = JSON.stringify(data).toLowerCase();
        console.log (teksBalasan)
        if (teksBalasan.includes("blm")) {
            localStorage.setItem('userEmail', email);
            localStorage.setItem('userName', username);
            window.location.href = 'Main/index.html'
            loginBtn.innerText = 'Sucsses'
        } else {
            console.log ("N8n terhubung, tapi AI memberikan jawaban kosong.");
            loginBtn.innerText = 'Sign Up'
            errorText.innerText = 'Your Email Already Exist'
            errorText.style.display = 'inline-block'
        }

    } catch (error) {
        console.error("Error Detail:", error);
        
    }
}



let ingatEmail = ''
let ingatCode = ''


function fgClick(){
    const fgBox = document.querySelector('.forgot-ctn')
    const bgGelap = document.querySelector('.bg-gelap') 
    bgGelap.style.display = 'inline-block'
    fgBox.style.display = 'flex' 
}

function fgClose(){
    const fgBox = document.querySelector('.forgot-ctn')
    const bgGelap = document.querySelector('.bg-gelap') 
    bgGelap.style.display = 'none'
    fgBox.style.display = 'none'
}
async function fgCta(){
    const email = document.querySelector('.fg-email').value
    const fgBox = document.querySelector('.forgot-ctn')
    const fgCta = document.querySelector('.fg-cta')
    const codeBox = document.querySelector('.code-ctn')
    const errorText = document.querySelector('.error-text6')

    fgCta.innerText = 'Send Code'
    ingatEmail = email
    errorText.innerText = ''

    if(email == ''){
        errorText.innerText = 'Your Email cannot be empty'
        errorText.style.display = 'inline-block'  
        fgCta.innerText = 'Send Code'      
    }

    try {
        const urlN8n = 'http://localhost:5678/webhook/c0fd3277-a174-4e59-a7d2-c02c2beb3874';
        fgCta.innerText = 'Loading...'
        const response = await fetch(urlN8n, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json' 
            },
            body: JSON.stringify(email)
            
        });
        
        if (!response.ok) {
            throw new Error(`Server n8n menolak: ${response.status}`);
            fgCta.innerText = 'Send Code'
        }
        const data = await response.json();
        console.log (data)
        const teksBalasan = JSON.stringify(data).toLowerCase();
        console.log (teksBalasan)
        ingatCode = data.data
        console.log(ingatCode)
        if(teksBalasan.includes("tidak")){
            errorText.innerText = 'Your Email not yet in FixHub'
            errorText.style.display = 'inline-block'
            fgCta.innerText = 'Send Code'
        }else{
            fgBox.style.display = 'none'
            codeBox.style.display = 'flex'
            fgCta.innerText = 'Send Code'
        }

    } catch (error) {
        console.error("Error Detail:", error);
        
    }
}

async function reSendCode(){
    const email = ingatEmail
    const reSendCta = document.querySelector('.reSend-cta')
    let waktu = 30

    
    console.log(email)
    reSendCta.disabled = true
    reSendCta.style.cursor = 'not-allowed'
    reSendCta.style.opacity = '0.5'

    const timer = setInterval(() => {
        reSendCta.innerText = `Wait ${waktu} second...`

        waktu--

        if(waktu < 0){
            clearInterval(timer)
            reSendCta.disable = false
            reSendCta.innerText = 'Resend Code'
            reSendCta.style.cursor = 'pointer'
            reSendCta.style.opacity = '1'
        }
    },1000)

    try {
        const urlN8n = 'http://localhost:5678/webhook/c0fd3277-a174-4e59-a7d2-c02c2beb3874';
        
        const response = await fetch(urlN8n, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json' 
            },
            body: JSON.stringify(email)
            
        });
        
        if (!response.ok) {
            throw new Error(`Server n8n menolak: ${response.status}`);
        }

        const data = await response.json();
        console.log (data)
        const teksBalasan = JSON.stringify(data).toLowerCase();
        console.log (teksBalasan)
        ingatCode = data.data
        console.log(ingatCode)
        if (teksBalasan.includes("tidak")) {
            alert("Akun Lu Belum Terdaftar di FixHub")
        } else {
            console.log("Berhasil woiii")
        }

    } catch (error) {
        console.error("Error Detail:", error);
        
    }
}

const firebaseConfig = {
    apiKey: "AIzaSyDUFKbyinyij-JkdiZv_gG_FGr8agS2paA",
    authDomain: "login-spk-c2847.firebaseapp.com",
    projectId: "login-spk-c2847",
    storageBucket: "login-spk-c2847.firebasestorage.app",
    messagingSenderId: "501024744333",
    appId: "1:501024744333:web:be60ef3a2a53e04d9a53c4",
    measurementId: "G-ZMDKD7BJQM"
};


firebase.initializeApp(firebaseConfig);
const auth = firebase.auth();
const provider = new firebase.auth.GoogleAuthProvider();

async function loginGoogle(event) {
    if(event) event.preventDefault(); 
    
    try {

        const result = await auth.signInWithPopup(provider);
        
        const emailUser = result.user.email;
        const namaUser = result.user.displayName;
        
        console.log("Berhasil login Google!", emailUser, namaUser);
        
        const dataKirim = { email: emailUser, username: namaUser };
        try {
            const urlN8n = 'http://localhost:5678/webhook/45a3acc3-df0f-465c-a121-96cda684a1f5A';
            
            const response = await fetch(urlN8n, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json' 
                },
                body: JSON.stringify(dataKirim)
                
            });
            
            
            if (!response.ok) {
                throw new Error(`Server n8n menolak: ${response.status}`);
            }

            const data = await response.json();
            console.log (data)
            const teksBalasan = JSON.stringify(data).toLowerCase();
            console.log (teksBalasan)
            if (teksBalasan.includes("ada")) {
                localStorage.setItem('userEmail', emailUser);
                localStorage.setItem('userName', namaUser);
                window.location.href = 'Main/index.html'
                
            } else if(teksBalasan.includes("buat")){
                localStorage.setItem('userEmail', emailUser);
                localStorage.setItem('userName', namaUser);
                window.location.href = 'Main/index.html'
            }else{
                console.error("Error oi")
            }

        } catch (error) {
            console.error("Error Detail:", error);
            
        }

        
        
    } catch (error) {
        console.error("Gagal memunculkan Google:", error);

    }
}



const githubProvider = new firebase.auth.GithubAuthProvider();

async function loginGithub(event) {
    if(event) event.preventDefault(); 
    
    try {
        const result = await auth.signInWithPopup(githubProvider);

        const namaUser = result.additionalUserInfo?.username || result.user.displayName || "Anak Senja";

        const emailUser = result.user.email || `${namaUser}@private-github.com`;

        console.log("Berhasil login GitHub!", emailUser, namaUser);
        
        const dataKirim = {email: emailUser, username: namaUser};
        
        try {
            const urlN8n = 'http://localhost:5678/webhook/45a3acc3-df0f-465c-a121-96cda684a1f5';
            
            const response = await fetch(urlN8n, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json' 
                },
                body: JSON.stringify(dataKirim)
            });
            
            if (!response.ok) {
                throw new Error(`Server n8n menolak: ${response.status}`);
            }

            const data = await response.json();
            console.log (data);
            const teksBalasan = JSON.stringify(data).toLowerCase();
            console.log (teksBalasan);
            
            if (teksBalasan.includes("ada")) {
                localStorage.setItem('userEmail', emailUser);
                localStorage.setItem('userName', namaUser);
                window.location.href = 'Main/index.html';
            } else if(teksBalasan.includes("buat")){
                localStorage.setItem('userEmail', emailUser);
                localStorage.setItem('userName', namaUser);
                window.location.href = 'Main/index.html';
            } else {
                console.error("Error oi");
            }

        } catch (error) {
            console.error("Error Detail n8n:", error);
        }
        
    } catch (error) {
        console.error("Gagal login GitHub:", error);
        alert("Yah, gagal login pakai GitHub. Coba lagi ya!");
    }
}

let ingatPw = ''

async function verifCode(){
    const errorText = document.querySelector('.error-text5')
    const inputCode = document.querySelector('.inputCode').value
    const SendCta = document.querySelector('.send-cta')
    const notifSukses = document.querySelector('.notif-sukses')

    notifSukses.classList.remove('notif-sukses-animasi')
    errorText.style.display = 'none'
    errorText.innerText = ''
    SendCta.innerText = 'Verification'


    try {
        const urlN8n = 'http://localhost:5678/webhook/d9e95c74-df14-4a33-8047-cb368c18382f';
        const response = await fetch(urlN8n, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json' 
            },
            body: JSON.stringify(ingatEmail)
            
        });
        
        if (!response.ok) {
            throw new Error(`Server n8n menolak: ${response.status}`);
        }
        const data = await response.json();
        console.log (data)
        const teksBalasan = JSON.stringify(data).toLowerCase();
        console.log (teksBalasan)
        ingatPw = data.data
        console.log(ingatPw)

    } catch (error) {
        console.error("Error Detail:", error);
        
    }

    if(inputCode == ''){
        errorText.innerText = 'Your OTP Code cannot be empty'
        errorText.style.display = 'inline-block'
    }else if(inputCode == ingatCode){
        
        SendCta.innerText = 'Success'
        notifSukses.classList.add('notif-sukses-animasi')
    }else{
        errorText.innerText = 'Your OTP Code incorrect'
        errorText.style.display = 'inline-block'
    }

}

function codeClose() {
    const codeBox = document.querySelector('.code-ctn')
    const bgGelap = document.querySelector('.bg-gelap') 
    bgGelap.style.display = 'none'
    codeBox.style.display = 'none'
}


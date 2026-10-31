const signP = document.querySelector('.sign-btn')
const loginP = document.querySelector('.sign-btn2')
const input = document.input

if(input.value != ""){
    
}


function pindah(){
    const tumpukanCtn1 = document.querySelector('.tumpukan-content1')
    const tumpukanCtn2 = document.querySelector('.tumpukan-content2')
    const loginTumpukan = document.querySelector('.login-tumpukan')
    const loginLeft = document.querySelector('.login-left')
    const loginRight = document.querySelector('.login-right')
    const loginRightCtn = document.querySelector('.login-right-content')
    const loginLeftCtn = document.querySelector('.login-left-content')
    const signTitle = document.querySelector('.sign-title')
    const loginTitle = document.querySelector('.login-title')

    loginRightCtn.classList.add('login-R-Ctn-Anm')
    loginLeftCtn.classList.add('login-L-Ctn-Anm')
    tumpukanCtn2.classList.add('tumpukan-content-animasi2')
    tumpukanCtn1.classList.add('tumpukan-content-animasi')
    loginTumpukan.classList.add('login-tumpukan-animasi')
    loginLeft.classList.add('login-left-border')
    loginRight.classList.add('login-right-border')
    signTitle.classList.add('sign-title-anm')
    loginTitle.classList.add('login-title-anm')


    tumpukanCtn1.classList.remove('tumpukan-content-animasi4')
    tumpukanCtn2.classList.remove('tumpukan-content-animasi3')
    loginTumpukan.classList.remove('login-tumpukan-animasi2')
    loginLeft.classList.remove('login-left-border2')
    loginRight.classList.remove('login-right-border2')
    loginRightCtn.classList.remove('login-R-Ctn-Anm2')
    loginLeftCtn.classList.remove('login-L-Ctn-Anm2')
    signTitle.classList.remove('sign-title-anm2')
    loginTitle.classList.remove('login-title-anm2')
}

function pindah2(){
    const tumpukanCtn1 = document.querySelector('.tumpukan-content1')
    const tumpukanCtn2 = document.querySelector('.tumpukan-content2')
    const loginTumpukan = document.querySelector('.login-tumpukan')
    const loginLeft = document.querySelector('.login-left')
    const loginRight = document.querySelector('.login-right')
    const loginRightCtn = document.querySelector('.login-right-content')
    const loginLeftCtn = document.querySelector('.login-left-content')
    const signTitle = document.querySelector('.sign-title')
    const loginTitle = document.querySelector('.login-title')

    loginRightCtn.classList.add('login-R-Ctn-Anm2')
    loginLeftCtn.classList.add('login-L-Ctn-Anm2')
    tumpukanCtn1.classList.add('tumpukan-content-animasi4')
    tumpukanCtn2.classList.add('tumpukan-content-animasi3')
    loginTumpukan.classList.add('login-tumpukan-animasi2')
    loginLeft.classList.add('login-left-border2')
    loginRight.classList.add('login-right-border2')
    signTitle.classList.add('sign-title-anm2')
    loginTitle.classList.add('login-title-anm2')

    tumpukanCtn2.classList.remove('tumpukan-content-animasi2')
    tumpukanCtn1.classList.remove('tumpukan-content-animasi')
    loginTumpukan.classList.remove('login-tumpukan-animasi')
    loginLeft.classList.remove('login-left-border')
    loginRight.classList.remove('login-right-border')
    loginRightCtn.classList.remove('login-R-Ctn-Anm')
    loginLeftCtn.classList.remove('login-L-Ctn-Anm')
    signTitle.classList.remove('sign-title-anm')
    loginTitle.classList.remove('login-title-anm')
}
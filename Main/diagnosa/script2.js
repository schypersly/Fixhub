

let namaLengkap = "";
let noTelpon = "";
let jenisGadget = "Komputer"; 
let alamat = ""
let ringkasan = "";

let q1="", q2="", q3="", q4="", q5="";           
let q6="", q7="", q8="", q9="", q10="";          
let q11="", q12="", q13="", q14="", q15="";                      

let diagKamera = "";
let diagLayar = "";
let diagBaterai = "";

function typeWriter(text, elementSelector, speed) {
    let i = 0;
    const element = document.querySelector(elementSelector);
    if (!element) return;
    
    element.innerHTML = ""; 
    const cursor = document.createElement('span');
    cursor.className = 'typewriter-cursor';
    element.parentNode.appendChild(cursor);

    function typing() {
        if (i < text.length) {
            element.innerHTML += text.charAt(i);
            i++;
            setTimeout(typing, speed);
        } else {
            if (cursor) cursor.remove();
        }
    }
    typing();
}

function kirimData() {
    const inputNama = document.querySelector('.nama');
    const inputLahir = document.querySelector('.lahir');
    const inputTelp = document.querySelector('.noTelp');
    const inputAlamat = document.querySelector('.alamat');

    const err1 = document.querySelector('.eror1');
    const err2 = document.querySelector('.eror2');
    const err3 = document.querySelector('.eror3');
    const err4 = document.querySelector('.eror4');

    [err1, err2, err3, err4].forEach(e => e.style.display = 'none');
    [inputNama, inputLahir, inputTelp, inputAlamat].forEach(i => i.style.borderColor = '#e0e0e0');
    
    let isValid = true;

    if (inputNama.value.trim() === "") { 
        err1.style.display = 'inline'; err1.innerText = "Nama wajib diisi"; 
        inputNama.style.borderColor = 'red'; isValid = false; 
    }
    if (inputLahir.value === "") { 
        err2.style.display = 'inline'; err2.innerText = "Tanggal lahir wajib diisi"; 
        inputLahir.style.borderColor = 'red'; isValid = false; 
    }
    if (inputTelp.value.trim() === "") { 
        err3.style.display = 'inline'; err3.innerText = "Nomor telp wajib diisi"; 
        inputTelp.style.borderColor = 'red'; isValid = false; 
    }
    if (inputAlamat.value.trim() === "") { 
        err4.style.display = 'inline'; err4.innerText = "Alamat wajib diisi"; 
        inputAlamat.style.borderColor = 'red'; isValid = false; 
    }

    if (isValid) {
        namaLengkap = inputNama.value;
        noTelpon = inputTelp.value;
        alamat= inputAlamat.value;

        document.querySelector('.form').style.display = 'none';
        document.querySelector('.diagnosa').style.display = 'block';
        window.location.hash = "1"; 
    }
}

function aturWarnaTombol(i

    sYa, nomor) {
    const btnYa = document.querySelector(`.ya${nomor}`);
    const btnTdk = document.querySelector(`.td${nomor}`);
    
    if (isYa) {
        btnYa.classList.add('ya-cta-aktif');
        btnTdk.classList.remove('tdk-cta-aktif');
    } else {
        btnTdk.classList.add('tdk-cta-aktif');
        btnYa.classList.remove('ya-cta-aktif');                          n  n              m   m  m 

    }
}

function ky1() { aturWarnaTombol(true, 1); q1 = "Kamera force close/tidak bisa dibuka, "; }
function kt1() { aturWarnaTombol(false, 1); q1 = ""; }

function ky2() { aturWarnaTombol(true, 2); q2 = "hasil kamera buram dan ada bercak hitam, "; }
function kt2() { aturWarnaTombol(false, 2); q2 = ""; }

function ky3() { aturWarnaTombol(true, 3); q3 = "muncul tulisan 'camera eror', "; }
function kt3() { aturWarnaTombol(false, 3); q3 = ""; }

function ky4() { aturWarnaTombol(true, 4); q4 = "auto fokus tidak befungsi, "; }
function kt4() { aturWarnaTombol(false, 4); q4 = ""; }

function ky5() { aturWarnaTombol(true, 5); q5 = "kaca kamera pecah, "; }
function kt5() { aturWarnaTombol(false, 5); q5 = ""; }

function ky6() { aturWarnaTombol(true, 6); q6 = "Layar pecah atau retak, "; }
function kt6() { aturWarnaTombol(false, 6); q6 = ""; }

function ky7() { aturWarnaTombol(true, 7); q7 = "Layar tidak merespon sentuhan, "; }
function kt7() { aturWarnaTombol(false, 7); q7 = ""; }

function ky8() { aturWarnaTombol(true, 8); q8 = "Ada garis permanen di layar, "; }
function kt8() { aturWarnaTombol(false, 8); q8 = ""; }

function ky9() { aturWarnaTombol(true, 9); q9 = "Layar berkedip atau flicker, "; }
function kt9() { aturWarnaTombol(false, 9); q9 = ""; }

function ky10() { aturWarnaTombol(true, 10); q10 = "layar hitam tapi hp masih menyala, "; }
function kt10() { aturWarnaTombol(false, 10); q10 = ""; }

function ky11() { aturWarnaTombol(true, 11); q11 = "Baterai cepat drop, "; }
function kt11() { aturWarnaTombol(false, 11); q11 = ""; }

function ky12() { aturWarnaTombol(true, 12); q12 = "Baterai tidak mengisi saat dicas, "; }
function kt12() { aturWarnaTombol(false, 12); q12 = ""; }

function ky13() { aturWarnaTombol(true, 13); q13 = "hp mati mendadak saat cas dicabut, "; }
function kt13() { aturWarnaTombol(false, 13); q13 = ""; }

function ky14() { aturWarnaTombol(true, 14); q14 = "pengisian daya terasa sangat lambat, "; }
function kt14() { aturWarnaTombol(false, 14); q14 = ""; }

function ky15() { aturWarnaTombol(true, 15); q15 = "presentase baterai loncat loncat, "; }
function kt15() { aturWarnaTombol(false, 15); q15 = ""; }

const sectionKamera = document.querySelector('.diagnosa-kamera');
const sectionLayar = document.querySelector('.diagnosa-layar');
const sectionBaterai = document.querySelector('.diagnosa-baterai');

function selanjutnya1() {
    const teksLainKamera = document.querySelector('.lainya-text').value.trim();
    const masalahLain = teksLainKamera !== "" ? `Masalah lain: ${teksLainKamera}` : "";
    
    diagKamera = `Gejala Kamera: ${q1}${q2}${q3}${q4}${q5}${masalahLain} | `;
    
    sectionKamera.style.display = 'none';
    sectionLayar.style.display = 'block';
}

function selanjutnya2() {
    const teksLainLayar = document.querySelector('.lainya-text2').value.trim();
    const masalahLain = teksLainLayar !== "" ? `Masalah lain: ${teksLainLayar}` : "";
    
    diagLayar = `Gejala Layar: ${q6}${q7}${q8}${q9}${q10}${masalahLain} | `;
    
    sectionLayar.style.display = 'none';
    sectionBaterai.style.display = 'block';
}

function urutan1(el) {
    sectionKamera.style.display = 'block';
    sectionLayar.style.display = 'none';
    sectionBaterai.style.display = 'none';
}
function urutan2(el) {
    sectionKamera.style.display = 'none';
    sectionLayar.style.display = 'block';
    sectionBaterai.style.display = 'none';
}
function urutan3(el) {
    sectionKamera.style.display = 'none';
    sectionLayar.style.display = 'none';
    sectionBaterai.style.display = 'block';
}

async function kirimGejala() {
    
    const teksLainBaterai = document.querySelector('.lainya-text3').value.trim();
    const masalahLain = teksLainBaterai !== "" ? `Masalah lain: ${teksLainBaterai}` : "";
    diagBaterai = `Gejala Baterai: ${q11}${q12}${q13}${q14}${q15}${masalahLain}`;

    ringkasan = diagKamera + diagLayar + diagBaterai;

    const cekKosong = ringkasan.replace(/Gejala Kamera:  \| Gejala Layar:  \| Gejala Baterai: /g, "").trim();
    if (cekKosong === "" || ringkasan === "") {
        ringkasan = "Tidak ada gejala spesifik yang dialami, kemungkinan laptop sehat dan baik-baik saja.";
    }

    console.log("Data yang dikirim ke AI:", ringkasan);

    document.querySelector('.output-container').style.display = 'block';
    document.querySelector('.jwbS').innerText = "Menganalisis Gejala...";
    document.querySelector('.detailText').innerText = "AI FixHub sedang memproses data Anda. Mohon tunggu...";

    document.querySelector('.output-container').scrollIntoView({ behavior: 'smooth' });
    let hasilDiagnosa = {
        penyakitSkt : "",
        penyakitDetail: ""
    }
    try {
        const urlN8n = 'http://localhost:5678/webhook/0b3f51fc-de5c-4bd7-b2ff-036f1be3668e';
        
        const dataKirim = {
            namaLengkap: namaLengkap,
            noTelp: noTelpon,
            gejala: ringkasan,
            jenisGadget: jenisGadget,
            alamat : alamat
        };

        const response = await fetch(urlN8n, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(dataKirim)
        });

        if (!response.ok) throw new Error(`Server menolak: ${response.status}`);

        const data = await response.json();
        console.log("Jawaban AI Diterima:", data);

        document.querySelector('.jwbS').innerText = data.penyakit_singkat || "Tidak Terdeteksi";

        const skor = data.penyakit_persen || 0; 
        const fill = document.querySelector('.progress-fill');
        const angka = document.querySelector('.persen-angka');

        angka.innerText = skor + "%";
        fill.style.width = "0%"; 
        
        setTimeout(() => {
            fill.style.width = skor + "%";
            
            if (skor < 50) {
                fill.style.background = "linear-gradient(90deg, #f1c40f, #f39c12)"; 
            } else {
                fill.style.background = "linear-gradient(90deg, #2ecc71, #27ae60)"; 
            }
        }, 500);

        const hasilDetail = data.detail_diagnosa || "Hubungi teknisi FixHub segera untuk pengecekan fisik.";
        typeWriter(hasilDetail, '.detailText', 10);
        
        hasilDiagnosa = {
            penyakitSkt : data.penyakit_singkat,
            penyakitDetail : data.detail_diagnosa
        }

        const historyData = {
            gadget: jenisGadget,
            gejala: ringkasan,
            hasilSingkat: data.penyakit_singkat,
            hasilDetail: data.detail_diagnosa || hasilDetail,
            waktu: new Date().toLocaleString('id-ID')
        };
        const userEmail = localStorage.getItem('userEmail') || 'guest@example.com';
        let histories = JSON.parse(localStorage.getItem('diagnosisHistory_' + userEmail) || '[]');
        histories.push(historyData);
        localStorage.setItem('diagnosisHistory_' + userEmail, JSON.stringify(histories));

        const notifBox = document.querySelector('.notif');

        notifBox.classList.add('show');

        setTimeout(() => {
            notifBox.classList.remove('show');
        }, 4000);

    } catch (error) {
        console.error("Waduh Error:", error);
        document.querySelector('.jwbS').innerText = "Koneksi Terputus";
        document.querySelector('.detailText').innerText = "Gagal menghubungi Server AI FixHub. Pastikan N8N di localhost sudah menyala.";
    }

}


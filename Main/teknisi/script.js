
const daftarTeknisi = [
    {
        id: "1",
        nama: "Baskara Adi Wijaya",
        spesialis: "Senior Hardware",
        bio: "Seorang insinyur veteran dengan pengalaman lebih dari 15 tahun di industri perangkat keras. Baskara dikenal sebagai 'tangan dingin' yang mampu menghidupkan kembali perangkat dengan kerusakan fatal pada logic board. Ia mengombinasikan prinsip teknik fundamental dengan pendekatan modern untuk memastikan setiap perbaikan memiliki daya tahan jangka panjang, bukan sekadar solusi sementara."
    },
    {
        "id": "2",
        "nama": "Arkananta Putra, S.T.",
        "spesialis": "Chief Technology",
        "bio": "Sebagai pemimpin inovasi teknis, Arkananta bertanggung jawab atas standarisasi metodologi perbaikan di seluruh unit kerja. Ia memastikan setiap teknisi mengadopsi protokol terbaru dan peralatan paling mutakhir. Dengan latar belakang teknik yang kuat, ia menjembatani visi teknologi perusahaan dengan eksekusi teknis yang presisi dan efisien."
    },
    {
        "id": "3",
        "nama": "Siti Nurhaliza A.Ma.",
        "spesialis": "Lead AI Diagnostic",
        "bio": "Pakar dalam pemanfaatan algoritma diagnostik tingkat lanjut untuk membedah masalah sistem yang kompleks secara instan. Siti memiliki ketajaman dalam menerjemahkan data teknis berbasis AI menjadi langkah perbaikan yang akurat. Fokus utamanya adalah memastikan setiap unit yang diperiksa mendapatkan diagnosa yang tepat sasaran hingga ke akar permasalahan."
    },
    {
        "id": "4",
        "nama": "Rangga Raditya S.T.",
        "spesialis": "Micro-Soldering",
        "bio": "Spesialis penyolderan tingkat tinggi yang berfokus pada ketelitian pengerjaan komponen nano pada papan sirkuit terintegrasi. Rangga dikenal karena ketenangan dan ketepatannya dalam menangani jalur-jalur mikroskopis yang sulit dijangkau. Keahliannya memastikan bahwa perbaikan pada level komponen terkecil sekalipun tetap terjaga integritas dan fungsionalitasnya."
    },
    {
        "id": "5",
        "nama": "Aisyah Putri Kusuma",
        "spesialis": "Repair Engineer",
        "bio": "Insinyur perbaikan yang berdedikasi penuh pada restorasi fungsionalitas perangkat sesuai standar original pabrikan. Aisyah sangat teliti dalam proses perakitan kembali dan pengujian performa menyeluruh. Baginya, sebuah perangkat belum dikatakan 'sembuh' jika belum melewati serangkaian tes beban kerja yang memastikan kestabilan komponen pasca-perbaikan."
    },
    {
        "id": "6",
        "nama": "Farhan Ramadhan",
        "spesialis": "Data Recovery",
        "bio": "Ahli penyelamatan data digital yang berfokus pada pemulihan informasi dari perangkat yang mengalami kerusakan fisik maupun kegagalan sistem yang parah. Farhan menggunakan teknik forensik digital untuk menyelamatkan file berharga milik pengguna. Ia sangat mengutamakan privasi dan integritas data dalam setiap prosedur pemulihan yang dilakukannya."
    },
    {
        "id": "7",
        "nama": "Yudha Pramana",
        "spesialis": "Diagnostic Cepat",
        "bio": "Teknisi respons cepat yang ahli dalam melakukan screening awal dan deteksi kerusakan instan untuk efisiensi waktu tunggu pelanggan. Yudha memiliki insting teknis yang tajam untuk mengidentifikasi gejala kerusakan umum maupun langka dalam hitungan menit, sehingga proses antrean perbaikan dapat berjalan lebih lancar dan terorganisir."
    },
    {
        "id": "8",
        "nama": "Gilang Setiawan",
        "spesialis": "Software Specialist",
        "bio": "Spesialis perangkat lunak yang mahir dalam menangani masalah sistem operasi, optimasi firmware, hingga perbaikan kegagalan booting yang kompleks. Gilang memastikan stabilitas internal perangkat tidak hanya pulih, tetapi juga berjalan dengan performa maksimal melalui sinkronisasi antara hardware dan software yang sempurna."
    },
    {
        "id": "9",
        "nama": "Adrian Putra",
        "spesialis": "Chipset Specialist",
        "bio": "Pakar dalam struktur arsitektur chipset dan komponen inti prosesor. Adrian memiliki keahlian mendalam dalam menganalisis sirkuit pusat yang mengatur komunikasi antar komponen perangkat. Dengan pemahaman mendalam tentang manajemen termal dan distribusi daya, ia mampu mengatasi masalah pada level otak perangkat secara detail."
    },
    {
        "id": "10",
        "nama": "Daffa Aryasuta",
        "spesialis": "Motherboard Repair",
        "bio": "Ahli perbaikan motherboard yang memiliki pemahaman mendalam tentang logika sirkuit dan distribusi arus pada papan utama. Daffa dikenal karena kemampuannya dalam melacak korsleting atau kerusakan jalur yang paling rumit sekalipun, menjadikannya andalan utama dalam menangani kasus perbaikan perangkat keras yang paling menantang."
    }
];

function openModal(el) { 
    
    const cardV = el.dataset.value; 

    const gelap = document.querySelector('.gelap');
    const modal = document.querySelector('.teknisi-modal');

    const nama = modal.querySelector('.nama');
    const spesialis = modal.querySelector('.spesialis');
    const biodata = modal.querySelector('.biodata');
    const img = modal.querySelector('.modalImg');

    const teknisiTerpilih = daftarTeknisi.find(t => t.id === String(cardV));

    if (teknisiTerpilih) {
        
        nama.innerText = teknisiTerpilih.nama;
        spesialis.innerText = teknisiTerpilih.spesialis;
        biodata.innerText = teknisiTerpilih.bio;
        img.src = `../img/org${teknisiTerpilih.id}.png`;

        modal.classList.add('active');

        if (gelap) gelap.style.display = 'flex';

        document.body.style.overflowY = 'hidden'; 
    } else {
        console.error("Data teknisi dengan ID " + cardV + " tidak ditemukan!");
    }
}

function modalClose() {
    const gelap = document.querySelector('.gelap');
    const modal = document.querySelector('.teknisi-modal');

    modal.classList.remove('active');
    
    if (gelap) gelap.style.display = 'none';

    document.body.style.overflowY = 'auto';

}
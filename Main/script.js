
/* ── FixHub Custom Dialog System ── */
(function(){
  const s = document.createElement('style');
  s.textContent = `
  #fh-dialog-overlay{position:fixed;inset:0;background:rgba(15,25,60,.45);backdrop-filter:blur(5px);
    z-index:999999;display:flex;align-items:center;justify-content:center;
    opacity:0;transition:opacity .25s ease;pointer-events:none;}
  #fh-dialog-overlay.show{opacity:1;pointer-events:all;}
  #fh-dialog-box{background:#fff;border-radius:22px;padding:34px 30px 26px;
    width:min(420px,90vw);box-shadow:0 28px 70px rgba(44,96,206,.22);
    transform:scale(.9) translateY(16px);transition:transform .35s cubic-bezier(.34,1.56,.64,1);
    border:1.5px solid #D6E2F8;font-family:'Poppins',sans-serif;text-align:center;}
  #fh-dialog-overlay.show #fh-dialog-box{transform:scale(1) translateY(0);}
  .fh-dlg-icon{width:58px;height:58px;border-radius:50%;display:flex;align-items:center;
    justify-content:center;margin:0 auto 18px;font-size:26px;}
  .fh-dlg-icon.warn{background:#FFF8E1;color:#F57C00;}
  .fh-dlg-icon.info{background:#E8F0FE;color:#2C60CE;}
  .fh-dlg-icon.danger{background:#FFEBEE;color:#e53935;}
  .fh-dlg-icon.success{background:#E8F5E9;color:#2e7d32;}
  #fh-dlg-title{font-size:16.5px;font-weight:700;color:#1A2340;margin-bottom:9px;line-height:1.3;}
  #fh-dlg-msg{font-size:13.5px;color:#5A6A8A;line-height:1.65;margin-bottom:26px;}
  .fh-dlg-btns{display:flex;gap:10px;justify-content:center;}
  .fh-dbtn{padding:11px 26px;border-radius:13px;font-size:13.5px;font-weight:600;
    cursor:pointer;border:none;transition:all .22s;font-family:'Poppins',sans-serif;min-width:110px;}
  .fh-dbtn.primary{background:linear-gradient(135deg,#2C60CE,#4276E5);color:#fff;}
  .fh-dbtn.primary:hover{box-shadow:0 5px 18px rgba(44,96,206,.4);transform:translateY(-1px);}
  .fh-dbtn.secondary{background:#F0F5FF;color:#2C60CE;border:1.5px solid #D6E2F8;}
  .fh-dbtn.secondary:hover{background:#E0EBFF;}
  .fh-dbtn.danger-btn{background:linear-gradient(135deg,#e53935,#c62828);color:#fff;}
  .fh-dbtn.danger-btn:hover{box-shadow:0 5px 18px rgba(229,57,53,.35);transform:translateY(-1px);}
  `;
  document.head.appendChild(s);
  const overlay = document.createElement('div');
  overlay.id = 'fh-dialog-overlay';
  overlay.innerHTML = `<div id="fh-dialog-box">
    <div class="fh-dlg-icon" id="fhDlgIcon"></div>
    <div id="fh-dlg-title"></div>
    <div id="fh-dlg-msg"></div>
    <div class="fh-dlg-btns" id="fhDlgBtns"></div>
  </div>`;
  document.addEventListener('DOMContentLoaded',()=>document.body.appendChild(overlay));
  function openDlg(opts){
    document.getElementById('fhDlgIcon').className='fh-dlg-icon '+(opts.iconType||'info');
    document.getElementById('fhDlgIcon').innerHTML=opts.icon||'<i class="fas fa-info-circle"></i>';
    document.getElementById('fh-dlg-title').innerHTML=opts.title||'';
    document.getElementById('fh-dlg-msg').innerHTML=opts.message||'';
    const btns=document.getElementById('fhDlgBtns'); btns.innerHTML='';
    (opts.buttons||[]).forEach(btn=>{
      const b=document.createElement('button'); b.className='fh-dbtn '+(btn.cls||'secondary');
      b.innerHTML=btn.label; b.onclick=()=>{overlay.classList.remove('show');btn.action&&btn.action();};
      btns.appendChild(b);
    });
    overlay.classList.add('show');
  }
  window.showConfirm=function(message,title,onConfirm,opts={}){
    openDlg({icon:opts.icon||'<i class="fas fa-exclamation-triangle"></i>',iconType:opts.iconType||'warn',
      title:title||'Konfirmasi',message,buttons:[
        {label:opts.cancelLabel||'Batal',cls:'secondary',action:opts.onCancel||null},
        {label:opts.confirmLabel||'Ya, Lanjutkan',cls:opts.dangerConfirm?'danger-btn':'primary',action:onConfirm}
      ]});
  };
  window.showAlert=function(message,title,type='info'){
    const m={info:{icon:'<i class="fas fa-info-circle"></i>',iconType:'info',t:title||'Informasi'},
      success:{icon:'<i class="fas fa-check-circle"></i>',iconType:'success',t:title||'Berhasil'},
      error:{icon:'<i class="fas fa-times-circle"></i>',iconType:'danger',t:title||'Terjadi Kesalahan'},
      warn:{icon:'<i class="fas fa-exclamation-triangle"></i>',iconType:'warn',t:title||'Perhatian'}}[type]||{};
    openDlg({icon:m.icon,iconType:m.iconType,title:m.t,message,
      buttons:[{label:'Oke, Mengerti',cls:'primary',action:null}]});
  };
})();



/* ══════════════════════════════════════════
   REVIEWS SECTION — Global User Reviews
   ══════════════════════════════════════════ */
const REVIEWS_PER_PAGE = 6;
let _revCurrentFilter = 'all';
let _revCurrentPage = 1;

function getStarsHtml(n) {
    return '★'.repeat(n) + '☆'.repeat(5 - n);
}

function buildReviewCard(r) {
    const initial = r.user ? r.user.charAt(0).toUpperCase() : 'U';
    const starsHtml = getStarsHtml(r.stars);
    const chipsHtml = (r.chips || []).map(c =>
        `<span class="review-chip-pill">${c}</span>`).join('');
    const confPct = r.confidence || 0;

    // Avatar: profile pic if available, else gradient initial
    const avatarHtml = r.profilePic
        ? `<div class="review-avatar"><img src="${r.profilePic}" alt="${r.user}" style="width:100%;height:100%;border-radius:50%;object-fit:cover;"></div>`
        : `<div class="review-avatar">${initial}</div>`;

    return `
    <div class="review-card" data-device="${r.device || 'laptop'}" data-stars="${r.stars}">
        <span class="review-verified-badge">✓ Terverifikasi</span>
        <div class="review-card-top">
            ${avatarHtml}
            <div class="review-user-info">
                <div class="review-username">${r.user}</div>
                <div class="review-date">${r.dateLabel || ''}</div>
            </div>
            <div class="review-stars">${starsHtml}</div>
        </div>
        <div class="review-device-tag">
            <i class="${r.deviceIcon || 'fas fa-laptop'}"></i> ${r.deviceName || 'Perangkat'}
        </div>
        ${r.diagnosis ? `<span class="review-diagnosis-tag"><i class="fas fa-microscope" style="margin-right:4px;color:#2563eb"></i>Diagnosa: ${r.diagnosis}</span>` : ''}
        ${chipsHtml ? `<div class="review-chips">${chipsHtml}</div>` : ''}
        ${r.review ? `<div class="review-text">"${r.review}"</div>` : ''}
        ${confPct > 0 ? `
        <div class="review-confidence-bar">
            <span><i class="fas fa-brain" style="margin-right:4px;color:#2563eb"></i> Akurasi AI: ${confPct}%</span>
            <div class="review-conf-track"><div class="review-conf-fill" style="width:${confPct}%"></div></div>
        </div>` : ''}
    </div>`;
}

function renderReviewStats(reviews) {
    if (!reviews.length) return;
    const avg = (reviews.reduce((s, r) => s + r.stars, 0) / reviews.length).toFixed(1);
    document.getElementById('reviewsAvgBig').textContent = avg;
    document.getElementById('reviewsStarDisplay').textContent = '★'.repeat(Math.round(avg)) + '☆'.repeat(5 - Math.round(avg));
    const lang = localStorage.getItem('preferredLanguage') || 'id';
    document.getElementById('reviewsTotalCount').textContent = `${reviews.length} ${lang === 'en' ? 'reviews' : 'ulasan'}`;

    const dist = document.getElementById('reviewsDistribution');
    dist.innerHTML = [5,4,3,2,1].map(star => {
        const cnt = reviews.filter(r => r.stars === star).length;
        const pct = reviews.length ? Math.round((cnt / reviews.length) * 100) : 0;
        return `<div class="reviews-dist-row">
            <span class="reviews-dist-label">${star}★</span>
            <div class="reviews-dist-bar-wrap"><div class="reviews-dist-bar" style="width:${pct}%"></div></div>
            <span class="reviews-dist-count">${cnt}</span>
        </div>`;
    }).join('');
}

function renderReviewsGrid(filter, page) {
    const allReviews = JSON.parse(localStorage.getItem('fixhub_global_reviews') || '[]');
    const grid = document.getElementById('reviewsGrid');
    const empty = document.getElementById('reviewsEmpty');
    const loadMoreWrap = document.getElementById('revLoadMoreWrap');
    if (!grid) return;

    let filtered = allReviews;
    if (filter === 'all') {
        filtered = allReviews;
    } else if (!isNaN(parseInt(filter))) {
        filtered = allReviews.filter(r => r.stars === parseInt(filter));
    } else {
        filtered = allReviews.filter(r => r.device === filter);
    }

    renderReviewStats(allReviews);

    const total = filtered.length;
    const toShow = filtered.slice(0, page * REVIEWS_PER_PAGE);

    if (total === 0) {
        grid.innerHTML = '';
        if (empty) { empty.style.display = 'block'; grid.appendChild(empty); }
        if (loadMoreWrap) loadMoreWrap.style.display = 'none';
        return;
    }

    if (empty) empty.style.display = 'none';
    grid.innerHTML = toShow.map(r => buildReviewCard(r)).join('');
    if (loadMoreWrap) {
        loadMoreWrap.style.display = toShow.length < total ? 'block' : 'none';
    }
}

function filterReviews(btn) {
    document.querySelectorAll('.rev-filter-btn').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    _revCurrentFilter = btn.dataset.filter;
    _revCurrentPage = 1;
    renderReviewsGrid(_revCurrentFilter, _revCurrentPage);
}

function loadMoreReviews() {
    _revCurrentPage++;
    renderReviewsGrid(_revCurrentFilter, _revCurrentPage);
}

document.addEventListener('DOMContentLoaded', () => {
    renderReviewsGrid('all', 1);
});
/* ══════════════════════════════════════════ */

const blogArticles = [
    { title: 'Jangan Tunggu Mati Total! Kenali 5 Tanda Fatal Laptop Wajib Segera Dibawa ke Servis', tag: 'Edukasi', url: 'Blog/blog1.html', img: 'img/blog1.jpg' },
    { title: 'Rahasia Baterai Awet: Mitos vs Fakta Cara Charging Laptop yang Benar', tag: 'Edukasi', url: 'Blog/blog2.html', img: 'img/blog2.png' },
    { title: 'Laptop Lelet Kayak Siput? 7 Langkah Membersihkan File Sampah di Windows', tag: 'Perangkat Lunak', url: 'Blog/blog3.html', img: 'img/blog3.jpg' },
    { title: 'Dilema SSD vs HDD: Kenapa Beralih ke SSD Adalah Keputusan Terbaik untuk Laptop Jadul', tag: 'Perangkat Keras', url: 'Blog/blog4.html', img: 'img/blog4.jpg' },
    { title: 'Apakah RAM 4GB Masih Relevan di 2024? Panduan Lengkap Memilih Kapasitas RAM', tag: 'Panduan', url: 'Blog/blog5.html', img: 'img/blog5.jpg' },
    { title: 'Merakit PC Gaming Budget Terbatas: Tips Memilih Komponen Bekas Berkualitas', tag: 'Edukasi', url: 'Blog/blog6.html', img: 'img/blog6.jpg' },
    { title: 'Laptop Tersiram Air! 4 Langkah Penyelamatan Dalam 10 Menit Pertama', tag: 'Edukasi', url: 'Blog/blog7.html', img: 'img/blog7.jpg' },
    { title: 'Layar Blue Screen (BSOD)? Panduan Membaca Kode Error Windows', tag: 'Edukasi', url: 'Blog/blog8.html', img: 'img/blog8.jpg' },
    { title: 'Wi-Fi Laptop Sering Putus? Atasi dengan 5 Pengaturan Windows Ini', tag: 'Edukasi', url: 'Blog/blog9.html', img: 'img/blog9.jpg' },
    { title: 'Windows 10 vs Windows 11: Haruskah Upgrade Sekarang?', tag: 'Edukasi', url: 'Blog/blog10.html', img: 'img/blog10.jpg' },
    { title: 'Bahaya Software Bajakan: Data Pribadi dan Perbankanmu Jadi Taruhan', tag: 'Edukasi', url: 'Blog/blog11.html', img: 'img/blog11.jpg' },
    { title: 'Mitos DIY Repair: Mengapa Jasa Teknisi Profesional Lebih Murah dan Aman', tag: 'Edukasi', url: 'Blog/blog12.html', img: 'img/blog12.jpg' },
];


function highlight(text, query) {
    if (!query) return text;
    const regex = new RegExp(`(${query.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')})`, 'gi');
    return text.replace(regex, '<span class="search-highlight">$1</span>');
}

function handleNavSearch(query) {
    const dropdown = document.getElementById('navSearchDropdown');
    const clearBtn = document.getElementById('navSearchClear');
    if (!dropdown) return;

    clearBtn.style.display = query.length > 0 ? 'flex' : 'none';

    if (!query || query.trim().length < 1) {
        dropdown.classList.remove('show');
        return;
    }

    const q = query.trim().toLowerCase();
    const productResults = (typeof productsData !== 'undefined' ? productsData : [])
        .filter(p => p.name.toLowerCase().includes(q))
        .slice(0, 5);
    const articleResults = blogArticles
        .filter(a => a.title.toLowerCase().includes(q) || a.tag.toLowerCase().includes(q))
        .slice(0, 4);

    let html = '';

    if (productResults.length === 0 && articleResults.length === 0) {
        html = `<div class="search-no-result"><i class="fas fa-search"></i>Tidak ada hasil untuk "<strong>${query}</strong>"</div>`;
    } else {
        if (productResults.length > 0) {
            html += `<div class="search-section-label"><i class="fas fa-box"></i> Produk</div>`;
            productResults.forEach(p => {
                const safeName = p.name.replace(/'/g, "\\'").replace(/"/g, "&quot;");
                html += `
                <div class="search-result-item" onclick="searchOpenProduct('${safeName}')">
                    <img src="img/ssd1.jpeg" alt="${p.name.replace(/"/g, "&quot;")}" class="search-result-thumb product-thumb">
                    <div class="search-result-info">
                        <div class="search-result-name">${highlight(p.name, query)}</div>
                        <div class="search-result-sub">${p.category.charAt(0).toUpperCase() + p.category.slice(1)}</div>
                    </div>f
                    <span class="search-result-price">${p.price}</span>
                </div>`;
            });
        }
        if (articleResults.length > 0) {
            html += `<div class="search-section-label"><i class="fas fa-newspaper"></i> Artikel Blog</div>`;
            articleResults.forEach(a => {
                html += `
                <a class="search-result-item" href="${a.url}">
                    <img src="${a.img}" alt="" class="search-result-thumb" onerror="this.style.display='none'">
                    <div class="search-result-info">
                        <div class="search-result-name">${highlight(a.title, query)}</div>
                        <div class="search-result-sub"><i class="fas fa-tag" style="font-size:9px;margin-right:3px;"></i>${a.tag}</div>
                    </div>
                </a>`;
            });
        }
    }

    dropdown.innerHTML = html;
    dropdown.classList.add('show');
}

function searchOpenProduct(productName) {
    closeNavSearch();
    const cards = document.querySelectorAll('.product-card');
    for (const card of cards) {
        if (card.dataset.name === productName) {
            card.scrollIntoView({ behavior: 'smooth', block: 'center' });
            setTimeout(() => openPdModal(card), 400);
            return;
        }
    }
    document.getElementById('toko')?.scrollIntoView({ behavior: 'smooth' });
}

function clearNavSearch() {
    const input = document.getElementById('navSearchInput');
    const clearBtn = document.getElementById('navSearchClear');
    const dropdown = document.getElementById('navSearchDropdown');
    if (input) input.value = '';
    if (clearBtn) clearBtn.style.display = 'none';
    if (dropdown) dropdown.classList.remove('show');
}

function closeNavSearch() { clearNavSearch(); }

document.addEventListener('click', function(e) {
    const wrap = document.getElementById('navSearchWrap');
    if (wrap && !wrap.contains(e.target)) {
        const dropdown = document.getElementById('navSearchDropdown');
        if (dropdown) dropdown.classList.remove('show');
    }
});

function gantiHalaman(nomorHalaman) {
        document.getElementById('page-1').style.display = 'none';
        document.getElementById('page-2').style.display = 'none';

        document.getElementById('btn-1').classList.remove('active');
        document.getElementById('btn-2').classList.remove('active');

        document.getElementById('page-' + nomorHalaman).style.display = '';

        document.getElementById('btn-' + nomorHalaman).classList.add('active');

        document.getElementById('page-' + nomorHalaman).scrollIntoView({ behavior: 'smooth' });
    }

function ggMenu(){
    const homeDg = document.querySelector(".home-dg")
    const blackOv = document.querySelector(".black-overlay")
    const dgClose = document.querySelector(".dg-close")

    homeDg.classList.remove('home-dg-cl')
    blackOv.classList.remove('black-overlay-cl')
    blackOv.classList.remove('black-overlay-in')
    homeDg.classList.remove('home-dg-in')
    homeDg.classList.add('home-dg-in')
    blackOv.classList.add('black-overlay-in')
    document.body.style.overflowY = 'hidden';
    document.documentElement.style.overflowY = 'hidden';
}
function dgClose(){
    const homeDg = document.querySelector(".home-dg")
    const blackOv = document.querySelector(".black-overlay")

    homeDg.classList.remove('home-dg-cl')
    blackOv.classList.remove('black-overlay-cl')
    blackOv.classList.remove('black-overlay-in')
    homeDg.classList.remove('home-dg-in')
    homeDg.classList.add('home-dg-cl')
    blackOv.classList.add('black-overlay-cl')
    document.body.style.overflowY = 'auto';
    document.documentElement.style.overflowY = 'auto';
}

function laptop(){
    window.location.href = 'diagnosa/laptop.html'
}
function hp(){
    window.location.href = 'diagnosa/hp.html'
}
function pc(){
    window.location.href = 'diagnosa/pc.html'
}
function kamera(){
    window.location.href = 'diagnosa/kamera.html'
}
function mouse(){
    window.location.href = 'diagnosa/mouse.html'
}

/* ── Auto-close chatbot when any panel opens ── */
function closeChatbotIfOpen() {
    try {
        if (window.ChatbotWidget && typeof window.ChatbotWidget.close === 'function') {
            window.ChatbotWidget.close();
        }
    } catch (e) {}
}

function toggleProfile() {
    closeChatbotIfOpen();
    const profileSidebar = document.getElementById('profileSidebar');
    const profileOverlay = document.querySelector('.profile-overlay');
    
    profileSidebar.classList.toggle('active');
    profileOverlay.classList.toggle('active');
    
    if (profileSidebar.classList.contains('active')) {
        document.body.style.overflowY = 'hidden';
    } else {
        document.body.style.overflowY = 'auto';
    }
}

function toggleNotif() {
    closeChatbotIfOpen();
    const notifSidebar = document.getElementById('notifSidebar');
    const notifOverlay = document.querySelector('.notif-overlay');

    notifSidebar.classList.toggle('active');
    notifOverlay.classList.toggle('active');

    if (notifSidebar.classList.contains('active')) {
        document.body.style.overflowY = 'hidden';
        initNotifHistory();

        const userEmail = localStorage.getItem('userEmail') || 'guest@example.com';
        const diagnoses   = JSON.parse(localStorage.getItem('diagnosisHistory_' + userEmail) || '[]');
        const orderNotifs = JSON.parse(localStorage.getItem('orderNotifs_' + userEmail) || '[]');
        const total = diagnoses.length + orderNotifs.length;
        localStorage.setItem('lastViewedNotifCount_' + userEmail, String(total));
        const badge = document.getElementById('notifBadge');
        if(badge) badge.style.display = 'none';
    } else {
        document.body.style.overflowY = 'auto';
    }
}

function initNotifHistory() {
    const notifList = document.getElementById('notifList');
    if (!notifList) return;

    const userEmail = localStorage.getItem('userEmail') || 'guest@example.com';
    // Diagnosa
    const diagnoses = JSON.parse(localStorage.getItem('diagnosisHistory_' + userEmail) || '[]');
    // Order notifs
    const orderNotifs = JSON.parse(localStorage.getItem('orderNotifs_' + userEmail) || '[]');

    // Gabungkan dan sort terbaru di atas (pakai index sebagai proxy waktu)
    let items = [];
    diagnoses.forEach((h, i) => items.push({ type: 'diagnosa', data: h, idx: i }));
    orderNotifs.forEach((o, i) => items.push({ type: 'order', data: o, idx: i + diagnoses.length }));
    items.sort((a, b) => b.idx - a.idx);

    if (items.length === 0) {
        notifList.innerHTML = '<p style="text-align:center;color:#888;font-size:14px;margin-top:20px;">Belum ada notifikasi.</p>';
        return;
    }

    let html = '';
    items.forEach(item => {
        if (item.type === 'diagnosa') {
            const h = item.data;
            html += `
            <div style="padding:14px;border-bottom:1px solid #eee;background:#f8f9fa;border-radius:10px;margin-bottom:10px;">
                <div style="display:flex;justify-content:space-between;align-items:baseline;margin-bottom:5px;">
                    <h4 style="margin:0;font-size:13px;color:#2C60CE;"><i class='bx bx-check-circle'></i> Selesai Diagnosa</h4>
                    <span style="font-size:10px;color:#aaa;">${h.waktu}</span>
                </div>
                <p style="margin:4px 0 0;font-size:12px;color:#555;">Perangkat: <strong>${h.gadget || '-'}</strong></p>
                <p style="margin:2px 0 0;font-size:12px;color:#555;">${h.hasilSingkat || 'Cek rincian di riwayat.'}</p>
            </div>`;
        } else {
            const o = item.data;
            const isWaiting = o.status === 'Menunggu Pembayaran';
            const iconColor = isWaiting ? '#f59e0b' : '#2C60CE';
            const icon = isWaiting ? 'bx-time' : 'bx-check-shield';
            html += `
            <div style="padding:14px;border-bottom:1px solid #eee;background:#fff7ed;border-radius:10px;margin-bottom:10px;border-left:3px solid ${iconColor};">
                <div style="display:flex;justify-content:space-between;align-items:baseline;margin-bottom:5px;">
                    <h4 style="margin:0;font-size:13px;color:${iconColor};"><i class='bx ${icon}'></i> Pesanan ${o.status}</h4>
                    <span style="font-size:10px;color:#aaa;">${o.waktu}</span>
                </div>
                <p style="margin:4px 0 0;font-size:12px;color:#555;">Produk: <strong>${o.produk}</strong></p>
                <p style="margin:2px 0 0;font-size:12px;color:#555;">Total: <strong>${o.total}</strong> · ${o.metodeBayar}</p>
                <p style="margin:2px 0 0;font-size:11px;color:#aaa;">ID: ${o.orderId}</p>
            </div>`;
        }
    });
    notifList.innerHTML = html;
}

document.addEventListener('DOMContentLoaded', () => {
    let rawUserName = localStorage.getItem('userName') || 'User Guest';
    const userName = rawUserName.replace(/^=/, '');
    const userEmail = localStorage.getItem('userEmail') || 'guest@example.com';
    
    document.getElementById('profileName').innerText = userName;
    document.getElementById('profileEmail').innerText = userEmail;
    
    function checkUnreadNotif() {
        const userEmail = localStorage.getItem('userEmail') || 'guest@example.com';
        const diagnoses  = JSON.parse(localStorage.getItem('diagnosisHistory_' + userEmail) || '[]');
        const orderNotifs= JSON.parse(localStorage.getItem('orderNotifs_' + userEmail) || '[]');
        const total = diagnoses.length + orderNotifs.length;
        const lastViewed = parseInt(localStorage.getItem('lastViewedNotifCount_' + userEmail) || '0', 10);
        const badge = document.getElementById('notifBadge');
        if(badge) badge.style.display = total > lastViewed ? 'block' : 'none';
    }
    checkUnreadNotif();
    window.addEventListener('focus', checkUnreadNotif);

    function updateProfileHeaderPic() {
        const initialDiv = document.getElementById('userInitial');
        const profPic = localStorage.getItem('userProfilePic');
        if(profPic) {
            initialDiv.style.backgroundColor = 'transparent';
            initialDiv.innerHTML = `<img src="${profPic}" style="width:100%; height:100%; border-radius:50%; object-fit:cover;">`;
        } else {
            initialDiv.style.backgroundColor = '#2C60CE';
            initialDiv.innerHTML = userName.charAt(0).toUpperCase();
        }
    }
    updateProfileHeaderPic();
    
    window.updateProfileHeaderPicGlobal = updateProfileHeaderPic;

    const onlineStatus = document.getElementById('onlineStatus');
    const onlineDot = document.querySelector('.online-dot');

    const isOnline = localStorage.getItem('isOnline') !== 'false';
    onlineStatus.checked = isOnline;
    updateOnlineDot(isOnline);
    
    onlineStatus.addEventListener('change', (e) => {
        const checked = e.target.checked;
        localStorage.setItem('isOnline', checked);
        updateOnlineDot(checked);
    });
    
    function updateOnlineDot(online) {
        if(onlineDot) {
            onlineDot.style.backgroundColor = online ? '#2ed573' : '#a4b0be';
        }
    }
});

function openModal(modalId) {
    closeChatbotIfOpen();
    const modal = document.getElementById(modalId);
    if(modal) {
        modal.classList.add('active');
        if(modalId === 'modalProfile') initProfileModal();
        if(modalId === 'modalHistory') initHistoryModal();
        if(modalId === 'modalPayment') initPaymentModal();
    }
}

function closeModal(modalId) {
    const modal = document.getElementById(modalId);
    if(modal) modal.classList.remove('active');
}

window.onclick = function(event) {
    if (event.target.classList.contains('custom-modal')) {
        event.target.classList.remove('active');
    }
}

function initProfileModal() {
    let rawUserName = localStorage.getItem('userName') || '';
    const cleanName = rawUserName.replace(/^=/, '');
    document.getElementById('editUserName').value = cleanName;
    
    let userBio = localStorage.getItem('userBio') || '';
    document.getElementById('editUserBio').value = userBio;

    let userPhone = localStorage.getItem('userPhone') || '';
    document.getElementById('editUserPhone').value = userPhone;

    let userAddress = localStorage.getItem('userAddress') || '';
    document.getElementById('editUserAddress').value = userAddress;

    let userDOB = localStorage.getItem('userDOB') || '';
    document.getElementById('editUserDOB').value = userDOB;

    const modInitial = document.getElementById('modalProfInitial');
    const modImg = document.getElementById('modalProfImg');
    const profPic = localStorage.getItem('userProfilePic');
    
    if(profPic) {
        modInitial.style.display = 'none';
        modImg.src = profPic;
        modImg.style.display = 'block';
    } else {
        modImg.style.display = 'none';
        modInitial.style.display = 'flex';
        modInitial.innerText = cleanName ? cleanName.charAt(0).toUpperCase() : 'U';
    }
}

function previewProfilePic(event) {
    const file = event.target.files[0];
    if(file) {
        const reader = new FileReader();
        reader.onload = function(e) {
            const img = new Image();
            img.onload = function() {
                const canvas = document.createElement('canvas');
                const MAX_WIDTH = 250;
                const MAX_HEIGHT = 250;
                let width = img.width;
                let height = img.height;
                
                if (width > height) {
                    if (width > MAX_WIDTH) {
                        height *= MAX_WIDTH / width;
                        width = MAX_WIDTH;
                    }
                } else {
                    if (height > MAX_HEIGHT) {
                        width *= MAX_HEIGHT / height;
                        height = MAX_HEIGHT;
                    }
                }
                canvas.width = width;
                canvas.height = height;
                
                const ctx = canvas.getContext('2d');
                ctx.drawImage(img, 0, 0, width, height);

                const dataUrl = canvas.toDataURL('image/jpeg', 0.7);

                document.getElementById('modalProfInitial').style.display = 'none';
                document.getElementById('modalProfImg').src = dataUrl;
                document.getElementById('modalProfImg').style.display = 'block';

                window.tempProfilePic = dataUrl;
            }
            img.src = e.target.result;
        };
        reader.readAsDataURL(file);
    }
}

function saveProfile() {
    const newName = document.getElementById('editUserName').value.trim();
    const newBio = document.getElementById('editUserBio').value.trim();
    const newPhone = document.getElementById('editUserPhone').value.trim();
    const newAddress = document.getElementById('editUserAddress').value.trim();
    const newDOB = document.getElementById('editUserDOB').value;
    
    if(newName) {
        localStorage.setItem('userName', newName);
        localStorage.setItem('userBio', newBio);
        localStorage.setItem('userPhone', newPhone);
        localStorage.setItem('userAddress', newAddress);
        localStorage.setItem('userDOB', newDOB);
        
        if(window.tempProfilePic) {
            localStorage.setItem('userProfilePic', window.tempProfilePic);
            window.tempProfilePic = null;
        }
        
        document.getElementById('profileName').innerText = newName;
        if(window.updateProfileHeaderPicGlobal) {
            window.updateProfileHeaderPicGlobal();
        }
        
        showToast('Profil berhasil diperbarui!', 'success');
        closeModal('modalProfile');
    } else {
        showToast('Nama tidak boleh kosong!', 'error');
    }
}

function initHistoryModal() {
    const historyList = document.getElementById('historyList');
    const userEmail = localStorage.getItem('userEmail') || 'guest@example.com';
    const histories = JSON.parse(localStorage.getItem('diagnosisHistory_' + userEmail) || '[]');
    
    if(histories.length === 0) {
        historyList.innerHTML = '<p style="text-align: center; color: #888;">Belum ada riwayat diagnosa.</p>';
        return;
    }
    
    let html = '';
    const reversed = [...histories].reverse();
    
    reversed.forEach(h => {
        html += `
        <div class="history-card">
            <h4>${h.hasilSingkat || 'Hasil Diagnosa'}</h4>
            <p><strong>Gadget:</strong> ${h.gadget || 'Tidak Diketahui'}</p>
            <p><strong>Gejala:</strong> ${h.gejala || '-'}</p>
            <p><strong>Saran AI:</strong> ${h.hasilDetail || '-'}</p>
            <span class="history-date">${h.waktu}</span>
        </div>`;
    });
    
    historyList.innerHTML = html;
}

// ===== RIWAYAT PEMBAYARAN (ala Shopee) =====
let _allOrders = [];

function initPaymentModal() {
    const userEmail = localStorage.getItem('userEmail') || 'guest@example.com';
    _allOrders = JSON.parse(localStorage.getItem('orderHistory_' + userEmail) || '[]').reverse();
    renderPaymentOrders('all');

    // Inject tab CSS jika belum ada
    if (!document.getElementById('payTabStyle')) {
        const s = document.createElement('style');
        s.id = 'payTabStyle';
        s.textContent = `
            .pay-tab { flex:1; min-width:90px; padding:10px 6px; border:none; background:transparent;
                font-family:'Poppins',sans-serif; font-size:12px; font-weight:600; color:#888;
                cursor:pointer; border-bottom:3px solid transparent; transition:all .2s; white-space:nowrap; }
            .pay-tab.active { color:#2C60CE; border-bottom-color:#2C60CE; }
            .pay-tab:hover { color:#2C60CE; }
            .order-card { border:1.5px solid #e5e7eb; border-radius:14px; padding:16px; margin-bottom:14px;
                background:#fff; box-shadow:0 2px 10px rgba(0,0,0,.05); transition:box-shadow .2s; }
            .order-card:hover { box-shadow:0 4px 20px rgba(44,96,206,.12); }
            .order-card-header { display:flex; justify-content:space-between; align-items:center;
                margin-bottom:12px; padding-bottom:10px; border-bottom:1px solid #f1f1f1; }
            .order-id { font-size:11px; font-weight:700; color:#2C60CE; letter-spacing:.5px; }
            .order-status { font-size:11px; font-weight:700; padding:3px 10px; border-radius:20px; }
            .status-menunggu-pembayaran { background:#fff3cd; color:#856404; }
            .status-menunggu-konfirmasi { background:#cfe2ff; color:#0a58ca; }
            .status-selesai { background:#d1fae5; color:#065f46; }
            .order-product { display:flex; align-items:center; gap:12px; margin-bottom:12px; }
            .order-product img { width:60px; height:60px; object-fit:contain; border-radius:10px;
                background:#f7f9fc; padding:4px; border:1px solid #e5e7eb; flex-shrink:0; }
            .order-product-name { font-size:13px; font-weight:700; color:#1a1a2e; }
            .order-product-qty  { font-size:11px; color:#6b7280; margin-top:2px; }
            .order-product-price{ font-size:13px; font-weight:700; color:#2C60CE; margin-top:4px; }
            .order-detail-grid { display:grid; grid-template-columns:1fr 1fr; gap:6px 14px;
                font-size:11px; color:#6b7280; margin-bottom:12px; }
            .order-detail-grid span { color:#1a1a2e; font-weight:600; }
            .order-total-row { display:flex; justify-content:space-between; align-items:center;
                padding:10px 12px; background:#f7f9fc; border-radius:10px; }
            .order-total-row .label { font-size:12px; font-weight:600; color:#6b7280; }
            .order-total-row .value { font-size:15px; font-weight:800; color:#2C60CE; }
            .btn-konfirmasi { margin-top:10px; width:100%; padding:9px; background:linear-gradient(135deg,#2C60CE,#4f46e5);
                color:white; border:none; border-radius:10px; font-size:12px; font-weight:700;
                cursor:pointer; font-family:'Poppins',sans-serif; transition:all .2s; }
            .btn-konfirmasi:hover { opacity:.9; transform:translateY(-1px); }
            .btn-batal { margin-top:10px; width:100%; padding:9px; background:transparent; border:1px solid #ef4444; color:#ef4444; border-radius:10px; font-size:12px; font-weight:700; cursor:pointer; font-family:'Poppins',sans-serif; transition:all .2s; }
            .btn-batal:hover { background:#fee2e2; }
            .status-dibatalkan { background:#fee2e2; color:#b91c1c; }
            .no-order-msg { text-align:center; padding:40px 20px; color:#888; font-size:14px; }
            .no-order-msg i { font-size:48px; color:#e5e7eb; display:block; margin-bottom:12px; }
        `;
        document.head.appendChild(s);
    }
}

function filterPaymentTab(btn) {
    document.querySelectorAll('.pay-tab').forEach(t => t.classList.remove('active'));
    btn.classList.add('active');
    renderPaymentOrders(btn.dataset.status);
}

function renderPaymentOrders(statusFilter) {
    const list = document.getElementById('paymentList');
    if (!list) return;

    const filtered = statusFilter === 'all' ? _allOrders
        : _allOrders.filter(o => o.status === statusFilter);

    if (filtered.length === 0) {
        list.innerHTML = `<div class="no-order-msg"><i class="bx bx-box"></i>Belum ada pesanan di kategori ini.</div>`;
        return;
    }

    list.innerHTML = filtered.map(o => {
        const statusClass = 'status-' + o.status.toLowerCase().replace(/ /g, '-');
        const imgHtml = o.img
            ? `<img src="${o.img}" alt="" onerror="this.src='https://via.placeholder.com/60'"/>`
            : `<div style="width:60px;height:60px;background:#e5e7eb;border-radius:10px;display:flex;align-items:center;justify-content:center;"><i class='bx bx-box' style='font-size:24px;color:#aaa'></i></div>`;

        const now = Date.now();
        const orderTime = o.timestampOrder || now;
        const estimasiHari = o.estimasiHari || 3;
        // Waktu tiba sesungguhnya
        const arrivedTime = orderTime + (estimasiHari * 24 * 60 * 60 * 1000);
        const sudahSampai = now >= arrivedTime;
        // Tombol hanya muncul jika sudah sampai (atau status udah Selesai)
        let konfirmasiBtn = '';
        let nilaiBtn = '';
        if (o.status !== 'Selesai' && o.status !== 'Dibatalkan' && sudahSampai) {
            konfirmasiBtn = `
            <button class="btn-konfirmasi" onclick="event.stopPropagation(); konfirmasiPesanan('${o.orderId}', this)">
                ${ o.status === 'Menunggu Konfirmasi' ? '<i class="fas fa-check-circle"></i> Konfirmasi Pembayaran Diterima'
                   : '<i class="fas fa-check"></i> Tandai Sudah Bayar' }
            </button>`;
        } else if (o.status === 'Selesai' && !o.isRated) {
            nilaiBtn = `
            <button class="btn-konfirmasi" style="background: linear-gradient(135deg, #ff5722, #e64a19); margin-top: 5px;" onclick="event.stopPropagation(); openRatingModal('${o.orderId}', '${o.produk.replace(/'/g, "\\'")}')">
                <i class="bx bx-star"></i> Beri Penilaian
            </button>`;
        }

        // Tombol Batal Pesanan (< 1 jam)
        let batalBtn = '';
        const passedHours = (now - orderTime) / (60 * 60 * 1000);
        if (o.status !== 'Selesai' && o.status !== 'Dibatalkan' && passedHours < 1) {
            batalBtn = `
            <button class="btn-batal" onclick="event.stopPropagation(); batalkanPesanan('${o.orderId}', this)">
                <i class="fas fa-times"></i> Batalkan Pesanan
            </button>`;
        }

        return `
        <div class="order-card" id="order-${o.orderId}" style="cursor: pointer;" onclick="window.location.href='tracking.html?id=${o.orderId}'">
            <div class="order-card-header">
                <span class="order-id"><i class="fas fa-hashtag" style="font-size:9px"></i> ${o.orderId}</span>
                <span class="order-status ${statusClass}">${o.status}</span>
            </div>
            <div class="order-product">
                ${imgHtml}
                <div>
                    <div class="order-product-name">${o.produk}</div>
                    <div class="order-product-qty">Qty: ${o.qty} × ${o.hargaSatuan}</div>
                    <div class="order-product-price">${o.subtotal}</div>
                </div>
            </div>
            <div class="order-detail-grid">
                <div>Pengiriman</div><div><span>${o.metodePengiriman}</span></div>
                <div>Ongkos Kirim</div><div><span>${o.ongkir}</span></div>
                <div>Pembayaran</div><div><span>${o.metodeBayar}</span></div>
                <div>Alamat</div><div><span>${o.alamat}</span></div>
                <div>Tanggal</div><div><span>${o.waktu}</span></div>
            </div>
            <div class="order-total-row">
                <span class="label">Total Pembayaran</span>
                <span class="value">${o.total}</span>
            </div>
            ${konfirmasiBtn}
            ${nilaiBtn}
            ${batalBtn}
        </div>`;
    }).join('');
}

function konfirmasiPesanan(orderId, btn) {
    const userEmail = localStorage.getItem('userEmail') || 'guest@example.com';
    const orders = JSON.parse(localStorage.getItem('orderHistory_' + userEmail) || '[]');
    const idx = orders.findIndex(o => o.orderId === orderId);
    if (idx >= 0) {
        orders[idx].status = 'Selesai';
        localStorage.setItem('orderHistory_' + userEmail, JSON.stringify(orders));
    }
    // Re-render
    _allOrders = orders.slice().reverse();
    const activeTab = document.querySelector('.pay-tab.active');
    renderPaymentOrders(activeTab ? activeTab.dataset.status : 'all');
}

function batalkanPesanan(orderId, btn) {
    showConfirm(
        'Pesanan yang dibatalkan <strong>tidak dapat dikembalikan</strong>. Lanjutkan?',
        'Batalkan Pesanan?',
        () => {
            const userEmail = localStorage.getItem('userEmail') || 'guest@example.com';
            const orders = JSON.parse(localStorage.getItem('orderHistory_' + userEmail) || '[]');
            const idx = orders.findIndex(o => o.orderId === orderId);
            if (idx >= 0) {
                orders[idx].status = 'Dibatalkan';
                localStorage.setItem('orderHistory_' + userEmail, JSON.stringify(orders));
            }
            _allOrders = orders.slice().reverse();
            const activeTab = document.querySelector('.pay-tab.active');
            renderPaymentOrders(activeTab ? activeTab.dataset.status : 'all');
            showToast('Pesanan berhasil dibatalkan.', 'info');
        },
        { icon:'<i class="fas fa-trash-alt"></i>', iconType:'danger', confirmLabel:'Ya, Batalkan', dangerConfirm:true }
    );
}

function logout() {
    showConfirm(
        'Sesi Anda akan diakhiri. Apakah Anda yakin ingin keluar?',
        'Keluar dari FixHub?',
        () => {
            localStorage.removeItem('userEmail');
            localStorage.removeItem('userName');
            localStorage.removeItem('isOnline');
            window.location.href = '../index.html';
        },
        { icon:'<i class="fas fa-sign-out-alt"></i>', iconType:'warn', confirmLabel:'Ya, Keluar' }
    );
}

// Data Produk
const productsData = [
    { name: 'SSD SATA 2.5" 256GB', price: 'Rp 250.000', category: 'penyimpanan' },
    { name: 'SSD SATA 2.5" 512GB', price: 'Rp 450.000', category: 'penyimpanan' },
    { name: 'SSD NVMe M.2 256GB', price: 'Rp 350.000', category: 'penyimpanan' },
    { name: 'SSD NVMe M.2 512GB', price: 'Rp 600.000', category: 'penyimpanan' },
    { name: 'SSD NVMe M.2 1TB', price: 'Rp 1.100.000', category: 'penyimpanan' },
    { name: 'HDD Internal 2.5" 1TB', price: 'Rp 500.000', category: 'penyimpanan' },
    { name: 'Caddy HDD/SSD', price: 'Rp 35.000', category: 'penyimpanan' },

    { name: 'RAM SODIMM DDR4 4GB', price: 'Rp 150.000', category: 'ram' },
    { name: 'RAM SODIMM DDR4 8GB', price: 'Rp 300.000', category: 'ram' },
    { name: 'RAM SODIMM DDR4 16GB', price: 'Rp 650.000', category: 'ram' },
    { name: 'RAM SODIMM DDR5 8GB', price: 'Rp 450.000', category: 'ram' },
    { name: 'RAM SODIMM DDR5 16GB', price: 'Rp 900.000', category: 'ram' },

    { name: 'Baterai Laptop Internal (OEM)', price: 'Rp 350.000', category: 'baterai' },
    { name: 'Baterai Laptop Internal (Original)', price: 'Rp 800.000', category: 'baterai' },
    { name: 'Adaptor / Charger Laptop (OEM)', price: 'Rp 150.000', category: 'baterai' },
    { name: 'Adaptor / Charger Laptop (Original)', price: 'Rp 450.000', category: 'baterai' },
    { name: 'Jack DC Port', price: 'Rp 50.000', category: 'baterai' },

    { name: 'LCD/LED Panel 14.0" HD/FHD', price: 'Rp 650.000', category: 'layar' },
    { name: 'LCD/LED Panel 15.6" FHD', price: 'Rp 850.000', category: 'layar' },
    { name: 'LCD/LED Panel 14.0" IPS 144Hz', price: 'Rp 1.200.000', category: 'layar' },
    { name: 'Fleksibel Layar', price: 'Rp 100.000', category: 'layar' },
    { name: 'Engsel Laptop Kanan-Kiri', price: 'Rp 150.000', category: 'layar' },

    { name: 'Keyboard Laptop Internal', price: 'Rp 150.000', category: 'aksesoris' },
    { name: 'Keyboard Laptop (Backlight)', price: 'Rp 300.000', category: 'aksesoris' },
    { name: 'Touchpad / Trackpad Module', price: 'Rp 200.000', category: 'aksesoris' },
    { name: 'Wi-Fi Card Internal', price: 'Rp 150.000', category: 'aksesoris' },
    { name: 'Speaker Internal Laptop', price: 'Rp 100.000', category: 'aksesoris' },

    { name: 'Kipas Pendingin', price: 'Rp 100.000', category: 'mikro' },
    { name: 'Thermal Paste Premium', price: 'Rp 80.000', category: 'mikro' },
    { name: 'IC Power / IC Charger', price: 'Rp 50.000', category: 'mikro' },
];

function getProductReviews(productName) {
    return JSON.parse(localStorage.getItem('ratings_' + productName) || '[]');
}

function getRating(productName) {
    const reviews = getProductReviews(productName);
    if (reviews.length === 0) return 0.0;
    const sum = reviews.reduce((acc, rev) => acc + rev.stars, 0);
    return sum / reviews.length;
}

function getRandomDiscount() {
    // Generate discount: 5%, 10%, 15%, 20%, 25%, 30%
    const discounts = [5, 10, 15, 20, 25, 30];
    return discounts[Math.floor(Math.random() * discounts.length)];
}

function buildStarHTML(rating) {
    let stars = '';
    const full = Math.floor(rating);
    const half = rating % 1 >= 0.5 ? 1 : 0;
    const empty = 5 - full - half;
    for (let i = 0; i < full; i++) stars += `<i class='bx bxs-star'></i>`;
    if (half) stars += `<i class='bx bxs-star-half'></i>`;
    for (let i = 0; i < empty; i++) stars += `<i class='bx bx-star'></i>`;
    return stars;
}

function priceToNumber(priceStr) {
    return parseInt(priceStr.replace(/[^0-9]/g, ''), 10);
}

function numberToRupiah(num) {
    return 'Rp ' + num.toLocaleString('id-ID');
}

// ============ PRODUCT SPECS / DESC MAP ============
const productDetails = {
    'penyimpanan': {
        specs: ['Interface: SATA / NVMe', 'Form Factor: 2.5" / M.2', 'Garansi: 3 Tahun', 'OS Support: Windows, Linux, macOS'],
        desc: 'Komponen penyimpanan berkualitas tinggi untuk meningkatkan performa laptop Anda. Cocok untuk upgrade dari HDD ke SSD demi kecepatan baca-tulis yang jauh lebih cepat.'
    },
    'ram': {
        specs: ['Tipe: SODIMM DDR4 / DDR5', 'Tegangan: 1.1V – 1.2V', 'Garansi: Seumur Hidup', 'Kompatibel: Multi-brand Laptop'],
        desc: 'Modul RAM laptop berkualitas premium untuk meningkatkan multitasking dan performa sistem secara keseluruhan. Mudah dipasang tanpa konfigurasi tambahan.'
    },
    'baterai': {
        specs: ['Sel: Lithium-Ion', 'Siklus Pengisian: ±500 siklus', 'Sertifikasi: CE, RoHS', 'Garansi: 6 Bulan'],
        desc: 'Baterai pengganti berkapasitas setara atau lebih tinggi dari bawaan pabrik. Menjaga daya tahan laptop agar tetap optimal sepanjang hari.'
    },
    'layar': {
        specs: ['Koneksi: eDP / LVDS', 'Resolusi: HD / FHD / QHD', 'Permukaan: Anti-Glare', 'Garansi: 3 Bulan'],
        desc: 'Panel layar pengganti untuk laptop dengan kualitas warna yang akurat dan tampilan jernih. Tersedia berbagai ukuran dan resolusi sesuai model laptop Anda.'
    },
    'aksesoris': {
        specs: ['Plug & Play', 'Kompatibel Multi-brand', 'Garansi: 3 Bulan', 'Kondisi: Baru / Original'],
        desc: 'Aksesori internal laptop berkualitas untuk mengganti komponen yang rusak atau hilang. Pemasangan mudah dan langsung berfungsi tanpa driver tambahan.'
    },
    'mikro': {
        specs: ['Komponen Level Papan', 'Memerlukan Keahlian Teknis', 'Garansi: Uji Fungsi', 'Kondisi: Baru'],
        desc: 'Komponen mikro untuk perbaikan tingkat lanjut pada level motherboard. Disarankan dikerjakan oleh teknisi berpengalaman untuk hasil optimal.'
    }
};

// State untuk modal produk detail
let pdCurrentProduct = null;
let pdCurrentSlide = 0;
let pdCurrentQty = 1;
const pdImages = ['img/ssd1.jpeg', 'img/ssd1.jpeg']; // 2 gambar per produk

function renderProducts(filter = 'all') {
    const grid = document.getElementById('productGrid');
    if (!grid) return;
    
    grid.innerHTML = '';
    
    const filteredProducts = filter === 'all' 
        ? productsData 
        : productsData.filter(p => p.category === filter);
        
    filteredProducts.forEach(product => {
        const rating = getRating(product.name);
        const discount = getRandomDiscount();
        const originalNum = priceToNumber(product.price);
        const discountedNum = Math.round(originalNum * (1 - discount / 100));
        const discountedPrice = numberToRupiah(discountedNum);
        const stars = buildStarHTML(rating);

        const card = document.createElement('div');
        card.className = 'product-card';
        // Store data in dataset for modal
        card.dataset.name = product.name;
        card.dataset.price = product.price;
        card.dataset.discountedPrice = discountedPrice;
        card.dataset.discount = discount;
        card.dataset.rating = rating;
        card.dataset.category = product.category;

        card.innerHTML = `
            <div class="product-img-wrapper">
                <i class='bx bx-heart product-fav' onclick="event.stopPropagation(); this.classList.toggle('bxs-heart'); this.classList.toggle('bx-heart');"></i>
                <img src="img/ssd1.jpeg" alt="${product.name}" class="product-img">
            </div>
            <div class="product-info">
                <h4>${product.name}</h4>
                <div class="product-price-wrap">
                    <p class="product-price">${discountedPrice}</p>
                    <span class="product-original-price">${product.price}</span>
                    <span class="product-discount-badge">-${discount}%</span>
                </div>
                <div class="product-rating">
                    ${stars}
                    <span>${rating.toFixed(1)}</span>
                </div>
                <div class="product-actions">
                    <button class="btn-beli" onclick="event.stopPropagation(); processCheckoutDirect(this.closest('.product-card'))" data-i18n="buy_now">Beli Sekarang</button>
                     <button class="btn-cart" onclick="event.stopPropagation(); addToCart('${product.name.replace(/'/g, "\\'").replace(/"/g, "&quot;")}', '${discountedPrice}', 'img/ssd1.jpeg')"><i class='bx bx-cart'></i></button>
                </div>
            </div>
        `;
        // Click anywhere on card opens the modal
        card.addEventListener('click', function() {
            openPdModal(this);
        });
        grid.appendChild(card);
    });

    if (typeof applyTranslations === 'function') {
        applyTranslations(localStorage.getItem('preferredLanguage') || 'id');
    }
}

// ============ PRODUCT DETAIL MODAL ============
function openPdModal(card) {
    const name     = card.dataset.name;
    const origPrice  = card.dataset.price;
    const discPrice  = card.dataset.discountedPrice;
    const discount   = parseInt(card.dataset.discount);
    const rating     = parseFloat(card.dataset.rating);
    const category   = card.dataset.category;

    pdCurrentProduct = { name, origPrice, discPrice, discount, rating, category };
    pdCurrentQty = 1;
    pdCurrentSlide = 0;

    // Populate slides
    const slidesEl = document.getElementById('pdSlides');
    slidesEl.innerHTML = '';
    pdImages.forEach((src, i) => {
        const slide = document.createElement('div');
        slide.className = 'pd-slide';
        slide.innerHTML = `<img src="${src}" alt="Gambar ${i + 1}">`;
        slidesEl.appendChild(slide);
    });

    // Dots
    const dotsEl = document.getElementById('pdDots');
    dotsEl.innerHTML = '';
    pdImages.forEach((_, i) => {
        const dot = document.createElement('span');
        dot.className = 'pd-dot' + (i === 0 ? ' active' : '');
        dot.onclick = () => goToPdSlide(i);
        dotsEl.appendChild(dot);
    });

    pdUpdateSlider();

    // Category badge
    const categoryLabels = {
        penyimpanan: 'Penyimpanan', ram: 'RAM', baterai: 'Baterai',
        layar: 'Layar', aksesoris: 'Aksesoris', mikro: 'Komponen Mikro'
    };
    document.getElementById('pdCategory').textContent = categoryLabels[category] || category;

    // Name
    document.getElementById('pdName').textContent = name;

    const reviews = getProductReviews(name);
    // Rating
    document.getElementById('pdRatingRow').innerHTML = `
        <span class="pd-stars">${buildStarHTML(rating)}</span>
        <span class="pd-rating-val">${rating.toFixed(1)}</span>
        <span class="pd-rating-count">(${reviews.length} ulasan)</span>
    `;

    // Ulasan
    const reviewsList = document.getElementById('pdReviewsList');
    if (reviewsList) {
        if (reviews.length === 0) {
            reviewsList.innerHTML = '<p style="text-align:center; color:#888; font-size:12px; margin: 20px 0;">Belum ada ulasan untuk produk ini.</p>';
        } else {
            reviewsList.innerHTML = reviews.reverse().map(rev => {
                const mediaHtml = rev.media && rev.media.length > 0 ? rev.media.map(m => `<img src="${m}" onclick="showToast('Fitur zoom gambar akan datang!')">`).join('') : '';
                const reportBtn = rev.media && rev.media.length > 0 ? `<button class="btn-report" onclick="reportMedia()"><i class="bx bx-flag"></i> Laporkan Foto/Video</button>` : '';
                return `
                <div class="pd-review-card">
                    <div class="pd-review-header">
                        <div class="pd-review-user">
                            <img src="https://via.placeholder.com/20" alt="User">
                            ${rev.user}
                        </div>
                        <span class="pd-review-date">${rev.date}</span>
                    </div>
                    <div class="pd-review-stars">${buildStarHTML(rev.stars)}</div>
                    <div class="pd-review-text">${rev.text}</div>
                    <div class="pd-review-media">
                        ${mediaHtml}
                        ${reportBtn}
                    </div>
                </div>`;
            }).join('');
        }
    }

    // Price
    document.getElementById('pdPrice').textContent = discPrice;
    document.getElementById('pdOrigPrice').textContent = origPrice;
    document.getElementById('pdBadge').textContent = `-${discount}%`;

    // Specs
    const details = productDetails[category] || { specs: [], desc: '' };
    const specsEl = document.getElementById('pdSpecs');
    specsEl.innerHTML = details.specs.map(s => `<li><i class='bx bx-check'></i> ${s}</li>`).join('');

    // Description
    document.getElementById('pdDesc').textContent = details.desc;

    // Qty
    document.getElementById('pdQty').textContent = pdCurrentQty;

    // Show modal
    document.getElementById('pdModal').classList.add('active');
    document.getElementById('pdOverlay').classList.add('active');
    document.body.style.overflowY = 'hidden';
}

function closePdModal() {
    document.getElementById('pdModal').classList.remove('active');
    document.getElementById('pdOverlay').classList.remove('active');
    document.body.style.overflowY = 'auto';
}

function pdSlide(dir) {
    pdCurrentSlide = (pdCurrentSlide + dir + pdImages.length) % pdImages.length;
    pdUpdateSlider();
}

function goToPdSlide(idx) {
    pdCurrentSlide = idx;
    pdUpdateSlider();
}

function pdUpdateSlider() {
    const slidesEl = document.getElementById('pdSlides');
    slidesEl.style.transform = `translateX(-${pdCurrentSlide * 100}%)`;
    document.querySelectorAll('.pd-dot').forEach((dot, i) => {
        dot.classList.toggle('active', i === pdCurrentSlide);
    });
}

function pdChangeQty(delta) {
    pdCurrentQty = Math.max(1, pdCurrentQty + delta);
    document.getElementById('pdQty').textContent = pdCurrentQty;
}

function pdAddToCart() {
    if (!pdCurrentProduct) return;
    for (let i = 0; i < pdCurrentQty; i++) {
        addToCart(pdCurrentProduct.name, pdCurrentProduct.discPrice, 'img/ssd1.jpeg');
    }
    // Flash feedback
    const btn = document.getElementById('pdBtnCart');
    btn.textContent = '✓ Ditambahkan!';
    btn.style.background = '#2ed573';
    setTimeout(() => {
        btn.innerHTML = "<i class='bx bx-cart-add'></i> Tambah Keranjang";
        btn.style.background = '';
    }, 1500);
}

function pdBuyNow() {
    if (!pdCurrentProduct) return;
    
    // Navigate to checkout page
    closePdModal();
    goToCheckoutPage({
        name: pdCurrentProduct.name,
        price: pdCurrentProduct.discPrice,
        img: 'img/ssd1.jpeg',
        qty: pdCurrentQty
    });
}

// ============ CHECKOUT SYSTEM ============
const provinceShippingRates = {
    'Bali': 10000,
    'Jawa Timur': 20000,
    'Jawa Tengah': 25000,
    'DI Yogyakarta': 25000,
    'Jawa Barat': 30000,
    'DKI Jakarta': 30000,
    'Banten': 35000,
    'Nusa Tenggara Barat': 20000,
    'Nusa Tenggara Timur': 30000,
    'Sumatera Selatan': 45000,
    'Lainnya': 50000
};

let coCurrentItem = null;

function processCheckoutDirect(card) {
    const name = card.dataset.name;
    const price = card.dataset.discountedPrice;
    
    goToCheckoutPage({
        name: name,
        price: price,
        img: 'img/ssd1.jpeg',
        qty: 1
    });
}

function processCheckoutFromModal() {
    pdBuyNow();
}

function goToCheckoutPage(product) {
    // Save product data to localStorage then navigate
    localStorage.setItem('fixhub_checkout_item', JSON.stringify(product));
    window.location.href = 'checkout.html';
}

function initiateCheckout(product) {
    goToCheckoutPage(product);
}

function closeCheckout() {
    const checkoutModal = document.getElementById('checkoutModal');
    const checkoutOverlay = document.getElementById('checkoutOverlay');
    
    if (checkoutModal && checkoutOverlay) {
        checkoutModal.classList.remove('active');
        checkoutOverlay.classList.remove('active');
        document.body.style.overflowY = 'auto';
    }
}

function coChangeQty(delta) {
    if (!coCurrentItem) return;
    coCurrentItem.qty = Math.max(1, coCurrentItem.qty + delta);
    renderCheckoutSummary();
}

function renderCheckoutSummary() {
    const listEl = document.getElementById('coProductList');
    if (!coCurrentItem) return;
    
    listEl.innerHTML = `
        <div class="co-product-item">
            <img src="${coCurrentItem.img}" alt="${coCurrentItem.name}" class="co-product-img">
            <div class="co-product-detail">
                <div class="co-product-name">${coCurrentItem.name}</div>
                <div class="co-product-price">${coCurrentItem.price}</div>
                <div class="co-product-qty-row">
                    <div class="co-qty-ctrl">
                        <button onclick="coChangeQty(-1)">−</button>
                        <span>${coCurrentItem.qty}</span>
                        <button onclick="coChangeQty(1)">+</button>
                    </div>
                    <span class="co-product-total">${numberToRupiah(priceToNumber(coCurrentItem.price) * coCurrentItem.qty)}</span>
                </div>
            </div>
        </div>
    `;
    
    calculateShipping();
}

function calculateShipping() {
    const provSelect = document.getElementById('coProvince');
    const selectedProv = provSelect.value;
    
    let regulerCost = 0;
    if (selectedProv) {
        regulerCost = provinceShippingRates[selectedProv] || 50000;
    }
    
    // Update label
    document.getElementById('priceReguler').textContent = numberToRupiah(regulerCost);
    
    // Determine which method is checked
    const shippingRadios = document.getElementsByName('shippingMethod');
    let finalShippingCost = 0;
    
    for (const radio of shippingRadios) {
        if (radio.checked) {
            if (radio.value === 'reguler') finalShippingCost = regulerCost;
            if (radio.value === 'hemat') finalShippingCost = 0;
        }
    }
    
    document.getElementById('coShippingCost').textContent = numberToRupiah(finalShippingCost);
    
    // Subtotal
    const subtotal = coCurrentItem ? priceToNumber(coCurrentItem.price) * coCurrentItem.qty : 0;
    document.getElementById('coSubtotal').textContent = numberToRupiah(subtotal);
    
    // Total Final
    const totalPayment = subtotal + finalShippingCost;
    const finalRupiah = numberToRupiah(totalPayment);
    
    document.getElementById('coTotalPayment').textContent = finalRupiah;
    document.getElementById('coBtnTotal').textContent = finalRupiah;
}

function toggleQrisView() {
    const qrisRadio = document.querySelector('input[name="paymentOption"][value="qris"]');
    const qrisView = document.getElementById('qrisView');
    
    if (qrisRadio && qrisRadio.checked) {
        qrisView.style.display = 'block';
    } else {
        qrisView.style.display = 'none';
    }
}

function processCheckout() {
    const name = document.getElementById('coName').value;
    const prov = document.getElementById('coProvince').value;
    const city = document.getElementById('coCity').value;
    const addr = document.getElementById('coAddress').value;
    
    if(!name || !prov || !city || !addr) {
        showToast('Harap lengkapi semua kolom alamat pengiriman', 'error');
        return;
    }
    
    showToast('Pesanan berhasil dibuat! Terima kasih telah berbelanja di FixHub.', 'success');
    
    // Clear and go to home
    document.getElementById('coName').value = '';
    document.getElementById('coCity').value = '';
    document.getElementById('coAddress').value = '';
    document.getElementById('coProvince').value = '';
    
    closeCheckout();
}

document.addEventListener('DOMContentLoaded', () => {
    renderProducts();

    const catBtns = document.querySelectorAll('.cat-btn');
    catBtns.forEach(btn => {
        btn.addEventListener('click', (e) => {
            catBtns.forEach(b => b.classList.remove('active'));
            e.target.classList.add('active');
            const filter = e.target.getAttribute('data-filter');
            renderProducts(filter);
        });
    });

    // Close modal on Escape
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') closePdModal();
    });
});

// ============ CART SYSTEM ============
let cartItems = [];

function toggleCart() {
    const sidebar = document.getElementById('cartSidebar');
    const overlay = document.getElementById('cartOverlay');
    sidebar.classList.toggle('open');
    overlay.classList.toggle('open');
}

function addToCart(name, price, img) {
    const existing = cartItems.find(item => item.name === name);
    if (existing) {
        existing.qty += 1;
    } else {
        // Parse numeric price value (e.g. "Rp 250.000" -> 250000)
        const numericPrice = parseInt(price.replace(/[^0-9]/g, ''), 10);
        cartItems.push({ name, price: numericPrice, img, qty: 1 });
    }
    renderCart();
    updateCartBadge();
    // Auto open cart sidebar
    const sidebar = document.getElementById('cartSidebar');
    const overlay = document.getElementById('cartOverlay');
    if (!sidebar.classList.contains('open')) {
        sidebar.classList.add('open');
        overlay.classList.add('open');
    }
}

function changeQty(name, delta) {
    const item = cartItems.find(i => i.name === name);
    if (!item) return;
    item.qty += delta;
    if (item.qty <= 0) {
        cartItems = cartItems.filter(i => i.name !== name);
    }
    renderCart();
    updateCartBadge();
}

function renderCart() {
    const container = document.getElementById('cartItemsContainer');
    const totalEl = document.getElementById('cartTotalPrice');
    if (!container || !totalEl) return;

    const activeItems = cartItems.filter(i => i.qty > 0);

    if (activeItems.length === 0) {
        container.innerHTML = `<div class="cart-empty"><i class='bx bx-cart-alt'></i><p>Keranjang masih kosong</p></div>`;
        totalEl.textContent = 'Rp 0';
        return;
    }

    let html = '';
    let total = 0;

    activeItems.forEach(item => {
        const subtotal = item.price * item.qty;
        total += subtotal;
        const safeName = item.name.replace(/'/g, "\\'").replace(/"/g, "&quot;");
        html += `
            <div class="cart-item">
                <img src="${item.img}" alt="${item.name.replace(/"/g, "&quot;")}" class="cart-item-img">
                <div class="cart-item-info">
                    <p class="cart-item-name">${item.name}</p>
                    <p class="cart-item-price">Rp ${item.price.toLocaleString('id-ID')}</p>
                </div>
                <div class="cart-item-qty">
                    <button onclick="changeQty('${safeName}', -1)">-</button>
                    <span>${item.qty}</span>
                    <button onclick="changeQty('${safeName}', 1)">+</button>
                </div>
            </div>
        `;
    });

    container.innerHTML = html;
    totalEl.textContent = 'Rp ' + total.toLocaleString('id-ID');
}

function updateCartBadge() {
    const badge = document.getElementById('cartBadge');
    if (!badge) return;
    const totalQty = cartItems.reduce((sum, i) => sum + i.qty, 0);
    if (totalQty > 0) {
        badge.style.display = 'inline-block';
        badge.textContent = totalQty;
    } else {
        badge.style.display = 'none';
    }
}

// ============ CART → CHECKOUT ============
function cartCheckout() {
    const activeItems = cartItems.filter(i => i.qty > 0);
    if (activeItems.length === 0) {
        showToast('Keranjang masih kosong!', 'error');
        return;
    }

    // Jika hanya 1 item unik, kirim seperti biasa
    if (activeItems.length === 1) {
        const item = activeItems[0];
        goToCheckoutPage({
            name: item.name,
            price: 'Rp ' + item.price.toLocaleString('id-ID'),
            img: item.img,
            qty: item.qty
        });
        return;
    }

    // Multi-item: buat summary gabungan
    const productSummary = activeItems.map(i => `${i.name} (${i.qty}×)`).join(', ');
    const totalPrice = activeItems.reduce((sum, i) => sum + i.price * i.qty, 0);

    goToCheckoutPage({
        name: productSummary,
        price: 'Rp ' + totalPrice.toLocaleString('id-ID'),
        img: activeItems[0].img,
        qty: 1,
        isCart: true,
        items: activeItems.map(i => ({
            name: i.name,
            price: 'Rp ' + i.price.toLocaleString('id-ID'),
            img: i.img,
            qty: i.qty
        }))
    });
}



function showToast(message, type = 'info') {
    let container = document.getElementById('customToastContainer');
    if (!container) {
        container = document.createElement('div');
        container.id = 'customToastContainer';
        document.body.appendChild(container);
    }
    const toast = document.createElement('div');
    toast.className = 'custom-toast ' + type;
    
    let iconClass = 'fas fa-info-circle';
    let title = 'Informasi';
    if (type === 'success') { iconClass = 'fas fa-check-circle'; title = 'Berhasil'; }
    else if (type === 'error') { iconClass = 'fas fa-exclamation-circle'; title = 'Peringatan'; }

    toast.innerHTML = '<div class="toast-icon"><i class="' + iconClass + '"></i></div><div class="toast-content"><span class="toast-title">' + title + '</span><span class="toast-msg">' + message + '</span></div>';

    container.appendChild(toast);
    setTimeout(() => { toast.classList.add('show'); }, 10);
    setTimeout(() => {
        toast.classList.remove('show');
        setTimeout(() => toast.remove(), 400);
    }, 3000);
}
if (typeof window !== 'undefined' && !window.alertOverridden) {
    window.alert = function(msg) { showToast(msg, 'info'); };
    window.alertOverridden = true;
}

// ============ RATING MODAL LOGIC ============
let currentRatingOrderId = null;
let currentRatingProduct = null;
let currentRatingStars = 5;
let currentRatingMedia = [];

function openRatingModal(orderId, productName) {
    currentRatingOrderId = orderId;
    currentRatingProduct = productName;
    currentRatingStars = 5;
    currentRatingMedia = [];
    
    document.getElementById('ratingProductName').textContent = productName;
    document.getElementById('ratingTextInput').value = '';
    document.getElementById('ratingMediaPreview').innerHTML = '';
    
    updateRatingStars();
    
    document.getElementById('ratingOverlay').classList.add('active');
    document.getElementById('ratingModal').classList.add('active');
}

function closeRatingModal() {
    document.getElementById('ratingOverlay').classList.remove('active');
    document.getElementById('ratingModal').classList.remove('active');
}

function updateRatingStars() {
    const stars = document.querySelectorAll('#ratingStarsInput i');
    const labels = ["Sangat Buruk", "Buruk", "Cukup", "Baik", "Sangat Bagus"];
    stars.forEach((s, idx) => {
        if (idx < currentRatingStars) s.className = 'bx bxs-star active';
        else s.className = 'bx bx-star';
    });
    document.getElementById('ratingStarsLabel').textContent = labels[currentRatingStars - 1] || "Bagus";
}

document.addEventListener('DOMContentLoaded', () => {
    const stars = document.querySelectorAll('#ratingStarsInput i');
    stars.forEach(s => {
        s.addEventListener('click', (e) => {
            currentRatingStars = parseInt(e.target.dataset.val);
            updateRatingStars();
        });
        s.addEventListener('mouseover', (e) => {
            const val = parseInt(e.target.dataset.val);
            stars.forEach((st, idx) => {
                if (idx < val) st.style.color = '#ffce31';
                else st.style.color = '#ddd';
            });
        });
        s.addEventListener('mouseout', () => {
            stars.forEach(st => st.style.color = '');
        });
    });
});

function handleFakeUpload(e) {
    const file = e.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (event) => {
        currentRatingMedia.push(event.target.result);
        renderRatingMediaPreview();
    };
    reader.readAsDataURL(file);
}

function renderRatingMediaPreview() {
    const preview = document.getElementById('ratingMediaPreview');
    preview.innerHTML = currentRatingMedia.map(m => `<img src="${m}">`).join('');
}

function submitRating() {
    const text = document.getElementById('ratingTextInput').value;
    
    const reviews = getProductReviews(currentRatingProduct);
    const userName = localStorage.getItem('userName') || 'User Guest';
    const d = new Date();
    const dateStr = d.toLocaleDateString('id-ID') + ' ' + d.toLocaleTimeString('id-ID', {hour:'2-digit', minute:'2-digit'});
    
    reviews.push({
        user: userName.replace(/^=/, ''),
        stars: currentRatingStars,
        text: text,
        media: currentRatingMedia,
        date: dateStr
    });
    
    localStorage.setItem('ratings_' + currentRatingProduct, JSON.stringify(reviews));
    
    const userEmail = localStorage.getItem('userEmail') || 'guest@example.com';
    const orders = JSON.parse(localStorage.getItem('orderHistory_' + userEmail) || '[]');
    const orderIdx = orders.findIndex(o => o.orderId === currentRatingOrderId);
    if (orderIdx >= 0) {
        orders[orderIdx].isRated = true;
        localStorage.setItem('orderHistory_' + userEmail, JSON.stringify(orders));
    }
    
    showToast('Penilaian berhasil dikirim!', 'success');
    closeRatingModal();
    
    if(typeof _allOrders !== 'undefined') {
        _allOrders = orders.slice().reverse();
        const activeTab = document.querySelector('.pay-tab.active');
        renderPaymentOrders(activeTab ? activeTab.dataset.status : 'all');
    }
    renderProducts();
}

// ============ RATING MODAL SUGGESTIONS ============
function addCommentSuggestion(pillElement) {
    const textInput = document.getElementById('ratingTextInput');
    const textToAdd = pillElement.textContent;
    
    if (textInput.value.trim() === '') {
        textInput.value = textToAdd;
    } else {
        textInput.value = textInput.value + ', ' + textToAdd;
    }
    
    textInput.focus();
}

// ============ IMAGE ZOOM MODAL ============
function openImageZoom(src) {
    const modalImg = document.getElementById('zoomModalImg');
    if(modalImg) modalImg.src = src;
    
    const overlay = document.getElementById('zoomOverlay');
    const modal = document.getElementById('zoomModal');
    if(overlay) overlay.classList.add('active');
    if(modal) modal.classList.add('active');
}

function closeImageZoom() {
    const overlay = document.getElementById('zoomOverlay');
    const modal = document.getElementById('zoomModal');
    if(overlay) overlay.classList.remove('active');
    if(modal) modal.classList.remove('active');
}

// ============ REPORT MEDIA LOGIC ============
function reportMedia(productName, originalIdx) {
    const confirmReport = confirm("Apakah Anda yakin ingin melaporkan foto/video ini karena mengandung pornografi, spam, atau konten yang tidak relevan?");
    if (confirmReport) {
        const reviews = getProductReviews(productName);
        if (reviews[originalIdx]) {
            reviews[originalIdx].isReported = true;
            localStorage.setItem('ratings_' + productName, JSON.stringify(reviews));
            showToast('Laporan berhasil dikirim. Media telah disembunyikan untuk ditinjau.', 'success');
            
            // Re-render list
            const pdNameEl = document.getElementById('pdName');
            if(pdNameEl && pdNameEl.textContent === productName) {
                const updatedReviews = getProductReviews(productName);
                const reviewsList = document.getElementById('pdReviewsList');
                
                if (reviewsList) {
                    reviewsList.innerHTML = [...updatedReviews].reverse().map((rev, revIdx) => {
                        const oIdx = updatedReviews.length - 1 - revIdx;
                        let mediaHtml = '';
                        let reportBtn = '';
                        
                        if (rev.media && rev.media.length > 0) {
                            if (rev.isReported) {
                                mediaHtml = `<div style="width:100%; padding: 10px; background: #fee2e2; border: 1px solid #fca5a5; border-radius: 8px; text-align: center; color: #b91c1c; font-size: 11px;">
                                    <i class='bx bx-shield-x' style="font-size: 16px; margin-bottom: 4px;"></i><br>
                                    Media disembunyikan karena indikasi pelanggaran kebijakan.
                                </div>`;
                            } else {
                                mediaHtml = rev.media.map(m => `<img src="${m}" onclick="openImageZoom('${m}')">`).join('');
                                reportBtn = `<button class="btn-report" onclick="reportMedia('${productName.replace(/'/g, "\\'")}', ${oIdx})"><i class="bx bx-flag"></i> Laporkan Foto/Video</button>`;
                            }
                        }
                        
                        return `
                        <div class="pd-review-card">
                            <div class="pd-review-header">
                                <div class="pd-review-user">
                                    <img src="https://via.placeholder.com/20" alt="User">
                                    ${rev.user}
                                </div>
                                <span class="pd-review-date">${rev.date}</span>
                            </div>
                            <div class="pd-review-stars">${buildStarHTML(rev.stars)}</div>
                            <div class="pd-review-text">${rev.text}</div>
                            <div class="pd-review-media">
                                ${mediaHtml}
                                ${reportBtn}
                            </div>
                        </div>`;
                    }).join('');
                }
            }
        }
    }
}

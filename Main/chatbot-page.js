/* =============================================================
   chatbot-page.js  —  FixHub AI Full Page Script
   Webhook: http://localhost:5678/webhook-test/5f50425c-0f5d-42e4-bdb5-80029e83b5db
   ============================================================= */

// ── Custom Toast & Dialog (standalone, tidak butuh script.js) ─
function cpToast(msg, type = 'success') {
    let container = document.getElementById('cp-toast-container');
    if (!container) {
        container = document.createElement('div');
        container.id = 'cp-toast-container';
        container.style.cssText = 'position:fixed;top:22px;right:22px;z-index:99999;display:flex;flex-direction:column;gap:10px;font-family:Inter,sans-serif';
        document.body.appendChild(container);
    }
    const colors = {
        success: { bg:'#E8F5E9', border:'#2e7d32', icon:'fa-check-circle', color:'#2e7d32' },
        error:   { bg:'#FFEBEE', border:'#e53935', icon:'fa-times-circle',  color:'#e53935' },
        info:    { bg:'#E8F0FE', border:'#2C60CE', icon:'fa-info-circle',   color:'#2C60CE' },
        warn:    { bg:'#FFF8E1', border:'#F57C00', icon:'fa-exclamation-triangle', color:'#F57C00' },
    };
    const c = colors[type] || colors.info;
    const t = document.createElement('div');
    t.style.cssText = `background:${c.bg};border:1.5px solid ${c.border};color:${c.color};padding:12px 18px;border-radius:14px;font-size:13.5px;font-weight:600;display:flex;align-items:center;gap:10px;box-shadow:0 6px 24px rgba(0,0,0,.12);opacity:0;transform:translateX(20px);transition:all .3s ease;max-width:320px`;
    t.innerHTML = `<i class="fas ${c.icon}" style="font-size:16px;flex-shrink:0"></i><span>${msg}</span>`;
    container.appendChild(t);
    requestAnimationFrame(() => { t.style.opacity='1'; t.style.transform='translateX(0)'; });
    setTimeout(() => { t.style.opacity='0'; t.style.transform='translateX(20px)'; setTimeout(()=>t.remove(),300); }, 3500);
}

function cpConfirm(message, title, onConfirm, opts = {}) {
    let ov = document.getElementById('cp-dialog-overlay');
    if (!ov) {
        const css = document.createElement('style');
        css.textContent = `#cp-dialog-overlay{position:fixed;inset:0;background:rgba(15,25,60,.42);backdrop-filter:blur(5px);z-index:99998;display:flex;align-items:center;justify-content:center;opacity:0;transition:opacity .25s;pointer-events:none}#cp-dialog-overlay.show{opacity:1;pointer-events:all}#cp-dialog-box{background:#fff;border-radius:22px;padding:34px 30px 26px;width:min(420px,90vw);box-shadow:0 28px 70px rgba(44,96,206,.22);transform:scale(.9) translateY(14px);transition:transform .35s cubic-bezier(.34,1.56,.64,1);border:1.5px solid #D6E2F8;text-align:center;font-family:Inter,sans-serif}#cp-dialog-overlay.show #cp-dialog-box{transform:scale(1) translateY(0)}.cpdlg-icon{width:58px;height:58px;border-radius:50%;display:flex;align-items:center;justify-content:center;margin:0 auto 16px;font-size:26px}.cpdlg-icon.warn{background:#FFF8E1;color:#F57C00}.cpdlg-icon.danger{background:#FFEBEE;color:#e53935}.cpdlg-icon.info{background:#E8F0FE;color:#2C60CE}#cp-dlg-title{font-size:16px;font-weight:700;color:#1A2340;margin-bottom:8px}#cp-dlg-msg{font-size:13.5px;color:#5A6A8A;line-height:1.65;margin-bottom:24px}.cp-dlg-btns{display:flex;gap:10px;justify-content:center}.cp-dbtn{padding:11px 26px;border-radius:13px;font-size:13.5px;font-weight:600;cursor:pointer;border:none;transition:all .22s;font-family:inherit;min-width:110px}.cp-dbtn.primary{background:linear-gradient(135deg,#2C60CE,#4276E5);color:#fff}.cp-dbtn.primary:hover{box-shadow:0 5px 18px rgba(44,96,206,.4);transform:translateY(-1px)}.cp-dbtn.secondary{background:#F0F5FF;color:#2C60CE;border:1.5px solid #D6E2F8}.cp-dbtn.secondary:hover{background:#E0EBFF}.cp-dbtn.danger-btn{background:linear-gradient(135deg,#e53935,#c62828);color:#fff}.cp-dbtn.danger-btn:hover{box-shadow:0 5px 18px rgba(229,57,53,.35);transform:translateY(-1px)}`;
        document.head.appendChild(css);
        ov = document.createElement('div'); ov.id='cp-dialog-overlay';
        ov.innerHTML = '<div id="cp-dialog-box"><div class="cpdlg-icon" id="cpDlgIc"></div><div id="cp-dlg-title"></div><div id="cp-dlg-msg"></div><div class="cp-dlg-btns" id="cpDlgBtns"></div></div>';
        document.body.appendChild(ov);
    }
    document.getElementById('cpDlgIc').className = 'cpdlg-icon ' + (opts.iconType||'warn');
    document.getElementById('cpDlgIc').innerHTML = opts.icon || '<i class="fas fa-exclamation-triangle"></i>';
    document.getElementById('cp-dlg-title').textContent = title || 'Konfirmasi';
    document.getElementById('cp-dlg-msg').innerHTML = message;
    const btns = document.getElementById('cpDlgBtns'); btns.innerHTML='';
    const cancel = document.createElement('button'); cancel.className='cp-dbtn secondary'; cancel.textContent=opts.cancelLabel||'Batal';
    cancel.onclick = () => ov.classList.remove('show');
    const confirm = document.createElement('button'); confirm.className='cp-dbtn '+(opts.dangerConfirm?'danger-btn':'primary'); confirm.textContent=opts.confirmLabel||'Ya, Lanjutkan';
    confirm.onclick = () => { ov.classList.remove('show'); onConfirm && onConfirm(); };
    btns.appendChild(cancel); btns.appendChild(confirm);
    ov.classList.add('show');
}

// ── Konfigurasi ──────────────────────────────────────────────
const WEBHOOK = 'http://localhost:5678/webhook/5f50425c-0f5d-42e4-bdb5-80029e83b5db';
const STORAGE_KEY = 'fixhub_chatbot_sessions';

const SUGGESTIONS = [
    { icon: 'fa-laptop',          text: 'Laptop tidak bisa menyala', key: 'q_laptop_dead' },
    { icon: 'fa-mobile-alt',      text: 'Layar HP retak, perlu diganti?', key: 'q_screen_crack' },
    { icon: 'fa-tachometer-alt',  text: 'Laptop sangat lemot', key: 'q_laptop_slow' },
    { icon: 'fa-battery-half',    text: 'Baterai cepat habis', key: 'q_battery_drain' },
    { icon: 'fa-wifi',            text: 'WiFi laptop sering putus', key: 'q_wifi_drop' },
    { icon: 'fa-thermometer-half',text: 'Laptop overheat', key: 'q_laptop_hot' }
];

// ── Baca profil dari localStorage (TANPA set DOM — elemen ini tidak ada di halaman ini) ──
const rawUserName = localStorage.getItem('userName') || '';
const cleanName   = rawUserName.replace(/^=/, '');
const userBio     = localStorage.getItem('userBio')    || '';
const userPhone   = localStorage.getItem('userPhone')  || '';
const userAddress = localStorage.getItem('userAddress')|| '';

// ── State ─────────────────────────────────────────────────────
let sessions = [];
let curId    = null;
let loading  = false;

// ── Session Management ────────────────────────────────────────
function loadSessions() {
    try { sessions = JSON.parse(localStorage.getItem(STORAGE_KEY) || '[]'); }
    catch { sessions = []; }
}

function saveSessions() {
    try { localStorage.setItem(STORAGE_KEY, JSON.stringify(sessions.slice(0, 20))); }
    catch { /* storage penuh */ }
}

function curSess() {
    return sessions.find(s => s.id === curId);
}

// ── Format Helper ─────────────────────────────────────────────
function fmtTime(d) {
    return d.toLocaleTimeString('id-ID', { hour: '2-digit', minute: '2-digit' });
}

function fmtMarkdown(text) {
    return text
        .replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>')
        .replace(/\*(.*?)\*/g,     '<em>$1</em>')
        .replace(/`(.*?)`/g, '<code style="background:#EEF3FF;color:#2C60CE;padding:2px 6px;border-radius:4px;font-size:12px">$1</code>')
        .replace(/\n/g, '<br>');
}

// ── Session CRUD ──────────────────────────────────────────────
function newSession() {
    const id = 'sess_' + Date.now();
    const sess = { id, title: 'Sesi Baru', messages: [], createdAt: new Date().toISOString() };
    sessions.unshift(sess);
    saveSessions();
    curId = id;
    renderMessages();
    renderSidebar();
    document.getElementById('suggWrap').style.display = '';
}

function loadSession(id) {
    curId = id;
    renderMessages();
    renderSidebar();
    document.getElementById('suggWrap').style.display = 'none';
}

// ── Render: Sidebar ───────────────────────────────────────────
function renderSidebar() {
    const el = document.getElementById('sbList');
    if (!sessions.length) {
        el.innerHTML = '<div class="sb-empty"><i class="fas fa-comments"></i><p>Belum ada riwayat obrolan</p></div>';
        return;
    }
    el.innerHTML = sessions.map(s => `
        <div class="sb-item${s.id === curId ? ' active' : ''}" onclick="loadSession('${s.id}')">
            <div class="sb-item-title">${s.title}</div>
            <div class="sb-item-meta">
                <span>${s.messages.length} pesan</span>
                <span>${new Date(s.createdAt).toLocaleDateString('id-ID', { day: 'numeric', month: 'short' })}</span>
            </div>
        </div>`).join('');
}

// ── Render: Pesan ─────────────────────────────────────────────
function renderMessages() {
    const el = document.getElementById('messages');
    el.innerHTML = `
        <div class="welcome">
            <h2>👋 <span data-i18n="hello_bot">Halo! Saya FixA</span></h2>
            <p data-i18n="bot_intro">Ceritakan masalah perangkat Anda dan saya akan membantu mendiagnosanya secara tepat dan cepat!</p>
        </div>`;
    const sess = curSess();
    if (sess && sess.messages.length) {
        sess.messages.forEach(m => addBubble(m.role, m.text, m.time, false));
    }
    scrollToBottom();
}

function addBubble(role, text, time, animate = true) {
    const el    = document.getElementById('messages');
    const isUser = role === 'user';
    const div   = document.createElement('div');
    div.className = 'msg-row ' + (isUser ? 'user' : 'bot');

    if (animate) div.style.cssText = 'opacity:0;transform:translateY(10px);transition:all .3s ease';

    div.innerHTML = `
        <div class="msg-av"><i class="fas ${isUser ? 'fa-user' : 'fa-robot'}" style="font-size:14px"></i></div>
        <div>
            <div class="bubble">${fmtMarkdown(text)}</div>
            <div class="msg-time">${time || fmtTime(new Date())}</div>
        </div>`;

    el.appendChild(div);
    if (animate) requestAnimationFrame(() => { div.style.opacity = '1'; div.style.transform = 'translateY(0)'; });
    scrollToBottom();
}

function showTyping() {
    removeTyping();
    const el  = document.getElementById('messages');
    const div = document.createElement('div');
    div.className = 'msg-row bot';
    div.id = 'typingRow';
    div.innerHTML = '<div class="msg-av"><i class="fas fa-robot" style="font-size:14px"></i></div><div class="bubble typing-bbl"><span></span><span></span><span></span></div>';
    el.appendChild(div);
    scrollToBottom();
}

function removeTyping() {
    const el = document.getElementById('typingRow');
    if (el) el.remove();
}

function scrollToBottom() {
    setTimeout(() => {
        const el = document.getElementById('messages');
        el.scrollTop = el.scrollHeight;
    }, 60);
}

// ── UI State ──────────────────────────────────────────────────
function setStatus(text) {
    document.getElementById('statusTxt').textContent = text;
}

function setLoading(val) {
    loading = val;
    document.getElementById('sendBtn').disabled   = val;
    document.getElementById('msgInput').disabled  = val;
}

// ── Kirim Pesan ───────────────────────────────────────────────
async function sendMsg(text) {
    const inp = document.getElementById('msgInput');
    text = (text || inp.value).trim();
    if (!text || loading) return;

    inp.value = '';
    inp.style.height = 'auto';
    document.getElementById('charCount').textContent = '0';
    setLoading(true);
    document.getElementById('suggWrap').style.display = 'none';

    // Buat sesi baru jika belum ada
    if (!curId || !curSess()) newSession();

    const time = fmtTime(new Date());
    const sess = curSess();
    if (!sess.messages.length) {
        sess.title = text.length > 36 ? text.slice(0, 33) + '…' : text;
    }
    sess.messages.push({ role: 'user', text, time });
    saveSessions();
    renderSidebar();
    addBubble('user', text, time);
    showTyping();
    setStatus('FixA sedang mengetik…');

    const payload = {
        username:    cleanName,
        userNumber:  userPhone,
        userAddress: userAddress,
        userBio:     userBio,
        message:     text,
        sessionId:   curId,          // ✅ pakai curId, bukan currentSessionId
        timestamp:   new Date().toISOString(),
        source:      'FixHub Full Page',
    };

    try {
        const res = await fetch(WEBHOOK, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(payload),
        });
        if (!res.ok) throw new Error('HTTP ' + res.status);

        const data  = await res.json();
        const reply = data.output || data.reply || data.message || data.text
            || (Array.isArray(data) && (data[0]?.output || data[0]?.reply))
            || 'Maaf, respons tidak valid dari server.';

        removeTyping();
        const botTime = fmtTime(new Date());
        sess.messages.push({ role: 'bot', text: reply, time: botTime });
        saveSessions();
        renderSidebar();
        addBubble('bot', reply, botTime);
        setStatus('Terhubung ke FixA');
        chime();

    } catch (err) {
        removeTyping();
        const errMsg = err.message.includes('fetch')
            ? '⚠️ Tidak bisa terhubung ke n8n. Pastikan server berjalan di localhost:5678 dan webhook aktif.'
            : '⚠️ Error: ' + err.message;
        const botTime = fmtTime(new Date());
        sess.messages.push({ role: 'bot', text: errMsg, time: botTime });
        saveSessions();
        addBubble('bot', errMsg, botTime);
        setStatus('Gagal terhubung — coba lagi');

    } finally {
        setLoading(false);
    }
}

// ── Aksi Cepat ────────────────────────────────────────────────
function askTip(question) {
    sendMsg(question);
}

function handleKey(e) {
    if (e.key === 'Enter' && !e.shiftKey) {
        e.preventDefault();
        sendMsg();
    }
}

function onInput(el) {
    el.style.height = 'auto';
    el.style.height = Math.min(el.scrollHeight, 100) + 'px';
    document.getElementById('charCount').textContent = el.value.length;
}

function copyChat() {
    const sess = curSess();
    if (!sess || !sess.messages.length) {
        cpToast('Tidak ada percakapan untuk disalin.', 'warn');
        return;
    }
    const text = sess.messages
        .map(m => `[${m.time}] ${m.role === 'user' ? 'Anda' : 'FixA'}: ${m.text}`)
        .join('\n\n');
    navigator.clipboard.writeText(text)
        .then(() => cpToast('✅ Percakapan berhasil disalin ke clipboard!', 'success'))
        .catch(() => cpToast('Gagal menyalin. Coba lagi.', 'error'));
}

function clearChat() {
    cpConfirm(
        'Semua pesan di sesi ini akan dihapus permanen.',
        'Hapus Percakapan?',
        () => {
            const sess = curSess();
            if (sess) { sess.messages = []; sess.title = 'Sesi Baru'; saveSessions(); }
            renderMessages();
            renderSidebar();
            document.getElementById('suggWrap').style.display = '';
            cpToast('Percakapan berhasil dibersihkan.', 'info');
        },
        { icon:'<i class="fas fa-broom"></i>', iconType:'warn', confirmLabel:'Ya, Hapus' }
    );
}

// ── Suggestion Chips ──────────────────────────────────────────
function buildSuggestions() {
    const container = document.getElementById('suggChips');
    container.innerHTML = SUGGESTIONS.map(s =>
        `<button class="chip" onclick="sendMsg(this.innerText.trim())">
            <i class="fas ${s.icon}"></i><span data-i18n="${s.key}">${s.text}</span>
        </button>`
    ).join('');
}

// ── Notifikasi Suara ──────────────────────────────────────────
function chime() {
    try {
        const ctx = new (window.AudioContext || window.webkitAudioContext)();
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.type = 'sine';
        osc.frequency.setValueAtTime(880, ctx.currentTime);
        osc.frequency.setValueAtTime(1100, ctx.currentTime + 0.08);
        gain.gain.setValueAtTime(0.1, ctx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.3);
        osc.start(ctx.currentTime);
        osc.stop(ctx.currentTime + 0.3);
    } catch { /* browser tidak support */ }
}

// ── Init ──────────────────────────────────────────────────────
loadSessions();
buildSuggestions();

if (!sessions.length) {
    newSession();
} else {
    curId = sessions[0].id;
    renderMessages();
    renderSidebar();
}

if (typeof applyTranslations === 'function') {
    applyTranslations(localStorage.getItem('preferredLanguage') || 'id');
}
/**
 * FixHub AI Chatbot Widget
 * Webhook: http://localhost:5678/webhook-test/5f50425c-0f5d-42e4-bdb5-80029e83b5db
 */
(function () {
  'use strict';

  // Baca profil dari localStorage — elemen profilnya baru ada di index.html
  // (diisi oleh script.js), bukan di sini. Cukup baca nilainya saja.
  const rawUserName = localStorage.getItem('userName') || '';
  const cleanName   = rawUserName.replace(/^=/, '');
  const userBio     = localStorage.getItem('userBio')     || '';
  const userPhone   = localStorage.getItem('userPhone')   || '';
  const userAddress = localStorage.getItem('userAddress') || '';

  const WEBHOOK_URL = 'http://localhost:5678/webhook/5f50425c-0f5d-42e4-bdb5-80029e83b5db';
  const STORAGE_KEY = 'fixhub_chatbot_sessions';
  const MAX_SESS    = 20;
  const BOT_NAME    = 'FixA';

  const SUGGESTIONS = [
    { icon: 'fas fa-laptop',          text: 'Laptop tidak bisa menyala', key: 'q_laptop_dead' },
    { icon: 'fas fa-mobile-alt',      text: 'Layar HP retak, perlu diganti?', key: 'q_screen_crack' },
    { icon: 'fas fa-tachometer-alt',  text: 'Laptop sangat lemot', key: 'q_laptop_slow' },
    { icon: 'fas fa-battery-half',    text: 'Baterai cepat habis', key: 'q_battery_drain' },
    { icon: 'fas fa-wifi',            text: 'WiFi laptop sering putus', key: 'q_wifi_drop' },
    { icon: 'fas fa-thermometer-half',text: 'Laptop overheat', key: 'q_laptop_hot' },
  ];

  /* ── State ── */
  let isOpen = false;
  let sessions = [];
  let currentSessionId = null;
  let isLoading = false;

  /* ── DOM ── */
  let fab, win, msgList, textarea, sendBtn, histPanel;

  /* ════════════════════════════════
     BUILD HTML
  ════════════════════════════════ */
  function buildHTML() {
    const css = document.createElement('link');
    css.rel = 'stylesheet';
    css.href = 'chatbot.css';
    document.head.appendChild(css);

    const tpl = `
    <button id="chatbot-fab" aria-label="Buka Asisten AI" onclick="ChatbotWidget.toggle()">
      <span class="fab-notif-dot" id="cbFabDot"></span>
      <svg class="fab-icon-chat" viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
        <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/>
      </svg>
      <svg class="fab-icon-close" viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="2.5" stroke-linecap="round">
        <line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/>
      </svg>
    </button>
    <div id="chatbot-fab-label">💬 Tanya FixA</div>

    <div id="chatbot-window" role="dialog" aria-modal="true">
      <!-- Header -->
      <div class="cb-header">
        <div class="cb-avatar">
          <svg viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">
            <circle cx="12" cy="8" r="4"/><path d="M4 20c0-4 3.6-7 8-7s8 3 8 7"/>
          </svg>
          <span class="cb-online-ring"></span>
        </div>
        <div class="cb-header-info">
          <h3>${BOT_NAME}</h3>
          <p><span class="cb-online-txt">● Online</span> &mdash; <span data-i18n="online_ready">Siap Membantu</span></p>
        </div>
        <div class="cb-header-actions">
          <button class="cb-hbtn" title="Sesi baru" onclick="ChatbotWidget.newSession()">
            <i class="fas fa-plus"></i>
          </button>
          <button class="cb-hbtn" title="Buka halaman penuh" onclick="ChatbotWidget.openFullPage()">
            <i class="fas fa-expand-alt"></i>
          </button>
        </div>
      </div>

      <!-- Tabs -->
      <div class="cb-tabs">
        <button class="cb-tab active" id="cb-tab-chat" onclick="ChatbotWidget.switchTab('chat')">
          <i class="fas fa-comment-dots" style="margin-right:5px"></i><span data-i18n="chat_tab">Chat</span>
        </button>
        <button class="cb-tab" id="cb-tab-history" onclick="ChatbotWidget.switchTab('history')">
          <i class="fas fa-history" style="margin-right:5px"></i><span data-i18n="history">Riwayat</span>
        </button>
      </div>

      <!-- Chat Panel -->
      <div class="cb-panel active" id="cb-panel-chat">
        <div class="cb-messages" id="cbMessages"></div>
        <div class="cb-suggestions-wrap" id="cbSuggestionsWrap">
          <div class="cb-suggestions-label"><i class="fas fa-bolt" style="margin-right:4px;color:#F9CA24"></i><span data-i18n="quick_questions">Pertanyaan Cepat</span></div>
          <div class="cb-suggestions" id="cbSuggestions"></div>
        </div>
        <div class="cb-input-area">
          <div class="cb-input-wrap">
            <textarea id="cbTextarea" placeholder="Ketik pertanyaan Anda..." data-i18n="chat_placeholder" rows="1"
              onkeydown="ChatbotWidget.handleKey(event)"
              oninput="ChatbotWidget.autoResize(this)"></textarea>
          </div>
          <button class="cb-send-btn" id="cbSendBtn" onclick="ChatbotWidget.send()" title="Kirim pesan">
            <i class="fas fa-paper-plane"></i>
          </button>
        </div>
        <div class="cb-status-bar">
          <span class="cb-status-dot"></span>
          <span id="cbStatusText" data-i18n="connected_to">Terhubung ke ${BOT_NAME}</span>
        </div>
      </div>

      <!-- History Panel -->
      <div class="cb-panel" id="cb-panel-history">
        <div class="cb-history-toolbar">
          <button class="cb-hist-btn" onclick="ChatbotWidget.newSession();ChatbotWidget.switchTab('chat')">
            <i class="fas fa-plus"></i> Sesi Baru
          </button>
          <button class="cb-hist-btn danger" onclick="ChatbotWidget.clearAll()">
            <i class="fas fa-trash-alt"></i> Hapus Semua
          </button>
        </div>
        <div class="cb-history-panel" id="cbHistPanel"></div>
      </div>
    </div>`;

    const wrap = document.createElement('div');
    wrap.innerHTML = tpl;
    document.body.appendChild(wrap);

    fab       = document.getElementById('chatbot-fab');
    win       = document.getElementById('chatbot-window');
    msgList   = document.getElementById('cbMessages');
    textarea  = document.getElementById('cbTextarea');
    sendBtn   = document.getElementById('cbSendBtn');
    histPanel = document.getElementById('cbHistPanel');

    buildSuggestions();
  }

  /* ════════════════════════════════
     SUGGESTIONS
  ════════════════════════════════ */
  function buildSuggestions() {
    const c = document.getElementById('cbSuggestions');
    c.innerHTML = '';
    SUGGESTIONS.forEach(s => {
      const btn = document.createElement('button');
      btn.className = 'cb-suggestion-chip';
      btn.innerHTML = `<i class="${s.icon}"></i><span data-i18n="${s.key}">${s.text}</span>`;
      btn.onclick = () => sendMessage(btn.innerText.trim());
      c.appendChild(btn);
    });
  }

  /* ════════════════════════════════
     SESSION
  ════════════════════════════════ */
  function loadSessions() {
    try { sessions = JSON.parse(localStorage.getItem(STORAGE_KEY) || '[]'); }
    catch { sessions = []; }
  }
  function saveSessions() {
    try { localStorage.setItem(STORAGE_KEY, JSON.stringify(sessions.slice(0, MAX_SESS))); }
    catch {}
  }
  function createSession() {
    const id = 'sess_' + Date.now();
    const s  = { id, title: 'Sesi Baru', messages: [], createdAt: new Date().toISOString() };
    sessions.unshift(s);
    saveSessions();
    return s;
  }
  function currentSess() { return sessions.find(s => s.id === currentSessionId); }

  /* ════════════════════════════════
     RENDER
  ════════════════════════════════ */
  function renderMessages() {
    msgList.innerHTML = '';
    const welcome = document.createElement('div');
    welcome.className = 'cb-welcome';
    welcome.innerHTML = `<h4>👋 <span data-i18n="hello_bot">Halo! Saya ${BOT_NAME}</span></h4>
      <p data-i18n="bot_intro">Ceritakan masalah perangkat Anda dan saya akan membantu mendiagnosanya dengan tepat!</p>`;
    msgList.appendChild(welcome);
    const sess = currentSess();
    if (sess && sess.messages.length) {
      sess.messages.forEach(m => appendBubble(m.role, m.text, m.time, false));
    }
    scrollBottom();
  }

  function appendBubble(role, text, time, animate = true) {
    const isUser = role === 'user';
    const row  = document.createElement('div');
    row.className = `cb-msg-row ${isUser ? 'user' : 'bot'}`;
    if (animate) { row.style.cssText = 'opacity:0;transform:translateY(8px);transition:all 0.3s ease;'; }

    const av  = document.createElement('div');
    av.className = 'cb-msg-avatar';
    av.innerHTML = isUser ? '<i class="fas fa-user" style="font-size:12px"></i>' : '<i class="fas fa-robot" style="font-size:12px"></i>';

    const inner  = document.createElement('div');
    const bubble = document.createElement('div');
    bubble.className = 'cb-msg-bubble';
    bubble.innerHTML = fmt(text);

    const timeEl = document.createElement('div');
    timeEl.className = 'cb-msg-time';
    timeEl.textContent = time || fmtTime(new Date());

    inner.appendChild(bubble); inner.appendChild(timeEl);
    row.appendChild(av); row.appendChild(inner);
    msgList.appendChild(row);

    if (animate) requestAnimationFrame(() => { row.style.opacity='1'; row.style.transform='translateY(0)'; });
    scrollBottom();
  }

  function showTyping() {
    removeTyping();
    const row = document.createElement('div');
    row.className = 'cb-msg-row bot'; row.id = 'cbTypingRow';
    const av  = document.createElement('div'); av.className = 'cb-msg-avatar';
    av.innerHTML = '<i class="fas fa-robot" style="font-size:12px"></i>';
    const bbl = document.createElement('div'); bbl.className = 'cb-msg-bubble cb-typing-bubble';
    bbl.innerHTML = '<span></span><span></span><span></span>';
    row.appendChild(av); row.appendChild(bbl); msgList.appendChild(row);
    scrollBottom();
  }
  function removeTyping() { const el=document.getElementById('cbTypingRow'); if(el) el.remove(); }
  function scrollBottom() { setTimeout(() => { msgList.scrollTop = msgList.scrollHeight; }, 60); }
  function fmt(t) {
    return t.replace(/\*\*(.*?)\*\*/g,'<strong>$1</strong>')
            .replace(/\*(.*?)\*/g,'<em>$1</em>')
            .replace(/`(.*?)`/g,'<code style="background:#EEF3FF;color:#2C60CE;padding:1px 5px;border-radius:4px;font-size:12px">$1</code>')
            .replace(/\n/g,'<br>');
  }
  function fmtTime(d) { return d.toLocaleTimeString('id-ID',{hour:'2-digit',minute:'2-digit'}); }

  /* ════════════════════════════════
     SEND
  ════════════════════════════════ */
  async function sendMessage(text) {
    text = (text || textarea.value).trim();
    if (!text || isLoading) return;
    textarea.value = ''; textarea.style.height = 'auto';
    setLoading(true); hideSugg();

    if (!currentSessionId || !currentSess()) {
      const s = createSession(); currentSessionId = s.id;
    }
    const time = fmtTime(new Date());
    const sess = currentSess();
    if (sess.messages.length === 0) {
      sess.title = text.length > 38 ? text.slice(0,35)+'…' : text;
    }
    sess.messages.push({ role:'user', text, time });
    saveSessions();
    appendBubble('user', text, time);
    showTyping(); setStatus('FixA sedang mengetik…');

    try {
      const dataKirim = {
        username: cleanName,
        userNumber: userPhone,
        userAddress: userAddress,
        userBio: userBio,
        message: text,
        sessionId: currentSessionId,
        timestamp: new Date().toISOString(),
        source: 'FixHub Widget'
      }
      const res = await fetch(WEBHOOK_URL, {
        method: 'POST',
        headers: { 'Content-Type':'application/json' },
        body: JSON.stringify(dataKirim)
      });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const data = await res.json();
      removeTyping();
      const reply =
        data.output || data.reply || data.message || data.text || data.response ||
        (Array.isArray(data) && (data[0]?.output || data[0]?.reply || data[0]?.message)) ||
        'Maaf, respons tidak valid dari server. Silakan coba lagi.';
      const bt = fmtTime(new Date());
      sess.messages.push({ role:'bot', text:reply, time:bt });
      saveSessions(); appendBubble('bot', reply, bt);
      setStatus('Terhubung ke ' + BOT_NAME); chime();
    } catch(e) {
      removeTyping();
      const errMsg = e.message.includes('fetch')
        ? '⚠️ Tidak bisa terhubung ke server AI. Pastikan n8n berjalan di localhost:5678 dan webhook aktif.'
        : `⚠️ Error: ${e.message}`;
      const bt = fmtTime(new Date());
      sess.messages.push({ role:'bot', text:errMsg, time:bt });
      saveSessions(); appendBubble('bot', errMsg, bt);
      setStatus('Gagal terhubung — coba lagi');
    } finally { setLoading(false); }
  }

  /* ════════════════════════════════
     HISTORY
  ════════════════════════════════ */
  function renderHistory() {
    histPanel.innerHTML = '';
    if (!sessions.length) {
      histPanel.innerHTML = `<div class="cb-history-empty">
        <i class="fas fa-comments"></i>
        <p>Belum ada riwayat.<br>Mulai chat untuk menyimpan.</p></div>`;
      return;
    }
    sessions.forEach(sess => {
      const item = document.createElement('div');
      item.className = 'cb-history-item' + (sess.id===currentSessionId?' active':'');
      const last = sess.messages[sess.messages.length-1];
      const prev = last ? last.text.slice(0,58)+(last.text.length>58?'…':'') : 'Sesi kosong';
      const date = new Date(sess.createdAt).toLocaleDateString('id-ID',{day:'numeric',month:'short'});
      item.innerHTML = `
        <div class="cb-history-item-header">
          <span class="cb-history-item-title">${sess.title}</span>
          <span class="cb-history-item-date">${date}</span>
        </div>
        <div class="cb-history-item-preview">${prev}</div>
        <span class="cb-history-item-count"><i class="fas fa-comment" style="font-size:9px;margin-right:3px"></i>${sess.messages.length} pesan</span>`;
      item.onclick = () => { currentSessionId = sess.id; switchTab('chat'); renderMessages(); };
      histPanel.appendChild(item);
    });
  }

  /* ════════════════════════════════
     HELPERS
  ════════════════════════════════ */
  function setLoading(v) { isLoading=v; sendBtn.disabled=v; textarea.disabled=v; }
  function hideSugg() { const w=document.getElementById('cbSuggestionsWrap'); if(w) w.style.display='none'; }
  function setStatus(txt) { const e=document.getElementById('cbStatusText'); if(e) e.textContent=txt; }
  function switchTab(tab) {
    ['chat','history'].forEach(t => {
      document.getElementById(`cb-tab-${t}`).classList.toggle('active', t===tab);
      document.getElementById(`cb-panel-${t}`).classList.toggle('active', t===tab);
    });
    if (tab==='history') renderHistory();
    if (tab==='chat' && textarea) setTimeout(() => textarea.focus(), 100);
  }
  function chime() {
    try {
      const ctx = new (window.AudioContext||window.webkitAudioContext)();
      const osc = ctx.createOscillator(), g = ctx.createGain();
      osc.connect(g); g.connect(ctx.destination);
      osc.type='sine'; osc.frequency.setValueAtTime(880,ctx.currentTime);
      osc.frequency.setValueAtTime(1100,ctx.currentTime+0.08);
      g.gain.setValueAtTime(0.12,ctx.currentTime);
      g.gain.exponentialRampToValueAtTime(0.001,ctx.currentTime+0.28);
      osc.start(ctx.currentTime); osc.stop(ctx.currentTime+0.28);
    } catch {}
  }

  /* ════════════════════════════════
     PUBLIC API
  ════════════════════════════════ */
  window.ChatbotWidget = {
    toggle() {
      isOpen = !isOpen;
      fab.classList.toggle('is-open', isOpen);
      win.classList.toggle('is-open', isOpen);
      document.getElementById('cbFabDot').style.display = 'none';
      if (isOpen) { switchTab('chat'); renderMessages(); setTimeout(() => textarea && textarea.focus(), 420); }
    },
    close() {
      if (!isOpen) return;
      isOpen = false;
      fab.classList.remove('is-open');
      win.classList.remove('is-open');
    },
    newSession() {
      const s = createSession(); currentSessionId = s.id;
      const w = document.getElementById('cbSuggestionsWrap'); if(w) w.style.display='';
      renderMessages();
    },
    openFullPage() {
      window.open('chatbot-page.html', '_blank');
    },
    switchTab,
    handleKey(e) { if(e.key==='Enter'&&!e.shiftKey){ e.preventDefault(); sendMessage(); } },
    autoResize(el) { el.style.height='auto'; el.style.height=Math.min(el.scrollHeight,90)+'px'; },
    send() { sendMessage(); },
    clearAll() {
      showConfirm(
        'Semua riwayat obrolan akan dihapus permanen dan tidak bisa dikembalikan.',
        'Hapus Semua Riwayat?',
        () => {
          sessions=[]; saveSessions(); currentSessionId=null;
          this.newSession(); renderHistory();
        },
        { icon:'<i class="fas fa-trash-alt"></i>', iconType:'danger', confirmLabel:'Ya, Hapus Semua', dangerConfirm:true }
      );
    }
  };

  /* ════════════════════════════════
     INIT
  ════════════════════════════════ */
  function init() {
    loadSessions(); buildHTML();
    if (!sessions.length) { const s=createSession(); currentSessionId=s.id; }
    else currentSessionId = sessions[0].id;
    setTimeout(() => {
      const d=document.getElementById('cbFabDot');
      if(d&&!isOpen) d.style.display='block';
    }, 3500);

    if (typeof applyTranslations === 'function') {
        applyTranslations(localStorage.getItem('preferredLanguage') || 'id');
    }
  }

  document.readyState === 'loading'
    ? document.addEventListener('DOMContentLoaded', init)
    : init();
})();

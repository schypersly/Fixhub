

const DiagEngine = {
  deviceData: null,
  userData: {},
  answers: {},

  init(deviceData) {
    this.deviceData = deviceData;
    this.initAnswers();
    this.renderHero();
    this.checkAutofill();
    this.showStep('form');
    this.renderTips();
  },

  initAnswers() {
    this.deviceData.sections.forEach(sec => {
      this.answers[sec.id] = sec.type === 'text' ? '' : {};
    });
  },

  renderHero() {
    const el = document.getElementById('heroDeviceName');
    if (el) el.textContent = this.deviceData.deviceName;
    const ic = document.getElementById('heroDeviceIcon');
    if (ic) ic.className = this.deviceData.deviceIcon;
    const sub = document.getElementById('heroDeviceSub');
    if (sub) sub.textContent = this.deviceData.heroSub || 'Jawab beberapa pertanyaan untuk mengetahui masalah perangkat Anda.';
  },

  checkAutofill() {
    const n = localStorage.getItem('userName') || '';
    const p = localStorage.getItem('userPhone') || '';
    const a = localStorage.getItem('userAddress') || '';
    if (n || p || a) {
      const banner = document.getElementById('autofillBanner');
      if (banner) banner.classList.add('show');
    }
  },

  autofill() {
    const name = (localStorage.getItem('userName') || '').replace(/^=/, '');
    const phone = localStorage.getItem('userPhone') || '';
    const dob = localStorage.getItem('userDob') || '';
    const address = localStorage.getItem('userAddress') || '';
    if (name) document.getElementById('fieldNama').value = name;
    if (phone) document.getElementById('fieldPhone').value = phone;
    if (dob) document.getElementById('fieldLahir').value = dob;
    if (address) document.getElementById('fieldAlamat').value = address;
    document.getElementById('autofillBanner').classList.remove('show');
    this.showNotif('✅ Data profil berhasil diisi otomatis!', 'success');
  },

  submitForm() {
    const nama = document.getElementById('fieldNama').value.trim();
    const phone = document.getElementById('fieldPhone').value.trim();
    const lahir = document.getElementById('fieldLahir').value;
    const alamat = document.getElementById('fieldAlamat').value.trim();
    if (!nama) { this.shakeField('fieldNama', 'Nama tidak boleh kosong'); return; }
    if (!phone) { this.shakeField('fieldPhone', 'No. HP tidak boleh kosong'); return; }
    this.userData = { nama, phone, lahir, alamat };
    this.showStep('questions');
    this.renderQuestions();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  },

  renderQuestions() {
    const container = document.getElementById('questionsContainer');
    const { sections } = this.deviceData;

    const tabsHtml = sections.map((sec, i) => `
      <button class="diag-tab ${i === 0 ? 'active' : ''}" data-section="${sec.id}" id="tab-${sec.id}" onclick="Diag.switchTab('${sec.id}')">
        <i class="${sec.icon}"></i>
        <span>${sec.name}</span>
        <div class="tab-dot" id="dot-${sec.id}"></div>
      </button>`).join('');

    const panelsHtml = sections.map((sec, i) => {
      if (sec.type === 'text') {
        const isLast = i === sections.length - 1;
        const prevSec = sections[i - 1];
        return `
          <div class="section-panel ${i === 0 ? 'active' : ''}" id="panel-${sec.id}">
            <div class="section-header">
              <div class="section-icon-wrap"><i class="${sec.icon}"></i></div>
              <div>
                <h3>${sec.name}</h3>
                <p>Ceritakan keluhan lain yang belum tercakup di atas — opsional</p>
              </div>
            </div>
            <div class="freetext-wrap">
              <textarea id="freetext-${sec.id}" placeholder="Contoh: perangkat sering panas, ada suara aneh, performa menurun mendadak..."></textarea>
              <div class="freetext-tip">
                <i class="fas fa-lightbulb"></i>
                <span>Semakin detail keluhan Anda, semakin akurat hasil diagnosa AI FixHub</span>
              </div>
            </div>
            <div class="section-nav-row">
              ${prevSec ? `<button class="btn-back-section" onclick="Diag.switchTab('${prevSec.id}')"><i class="fas fa-arrow-left"></i> ${prevSec.name}</button>` : '<div></div>'}
              <button class="btn-ai-check" id="btnAiCheck" onclick="Diag.submitDiagnosa()">
                <i class="fas fa-brain"></i> Periksa dengan AI
              </button>
            </div>
          </div>`;
      }

      const questions = sec.questions.map((q, qi) => `
        <div class="question-card" id="qc-${sec.id}-${qi}">
          <div class="q-number" id="qnum-${sec.id}-${qi}">${qi + 1}</div>
          <div class="q-text">${q.text}</div>
          <div class="q-actions">
            <button class="btn-ya" id="ya-${sec.id}-${qi}" onclick="Diag.answer('${sec.id}',${qi},true)"><i class="fas fa-check"></i> Ya</button>
            <button class="btn-tidak" id="tdk-${sec.id}-${qi}" onclick="Diag.answer('${sec.id}',${qi},false)"><i class="fas fa-times"></i> Tidak</button>
          </div>
        </div>`).join('');

      const nextSec = sections[i + 1];
      const prevSec2 = sections[i - 1];
      const isLastQ = i === sections.length - 1;

      return `
        <div class="section-panel ${i === 0 ? 'active' : ''}" id="panel-${sec.id}">
          <div class="section-header">
            <div class="section-icon-wrap"><i class="${sec.icon}"></i></div>
            <div>
              <h3>Diagnosa ${sec.name}</h3>
              <p>Jawab semua pertanyaan di bawah dengan jujur</p>
            </div>
          </div>
          <div class="questions-list">${questions}</div>
          <div class="section-progress">
            <div class="section-progress-bar">
              <div class="section-progress-fill" id="prog-${sec.id}"></div>
            </div>
            <span id="prog-text-${sec.id}">0/${sec.questions.length} dijawab</span>
          </div>
          <div class="section-nav-row">
            ${prevSec2 ? `<button class="btn-back-section" onclick="Diag.switchTab('${prevSec2.id}')"><i class="fas fa-arrow-left"></i> ${prevSec2.name}</button>` : '<div></div>'}
            ${nextSec ? `<button class="btn-next-section" id="btn-next-${sec.id}" onclick="Diag.nextSection('${sec.id}')">Lanjut: ${nextSec.name} <i class="fas fa-arrow-right"></i></button>` : `<button class="btn-ai-check" id="btnAiCheck" onclick="Diag.submitDiagnosa()"><i class="fas fa-brain"></i> Periksa dengan AI</button>`}
          </div>
        </div>`;
    }).join('');

    container.innerHTML = `
      <div class="diag-tab-bar">${tabsHtml}</div>
      <div class="diag-panels">${panelsHtml}</div>`;

    this.updateAiButton();
  },

  answer(secId, qi, isYes) {
    this.answers[secId][qi] = isYes;
    const card = document.getElementById(`qc-${secId}-${qi}`);
    card.classList.remove('answered', 'answered-no');
    card.classList.add(isYes ? 'answered' : 'answered-no');
    document.getElementById(`ya-${secId}-${qi}`).classList.toggle('active', isYes);
    document.getElementById(`tdk-${secId}-${qi}`).classList.toggle('active', !isYes);
    const qnum = document.getElementById(`qnum-${secId}-${qi}`);
    if (isYes) {
      qnum.innerHTML = '<i class="fas fa-check"></i>';
      qnum.classList.add('yes');
    } else {
      qnum.innerHTML = qi + 1;
      qnum.classList.remove('yes');
    }
    this.updateProgress(secId);
    this.updateAiButton();
  },

  updateProgress(secId) {
    const sec = this.deviceData.sections.find(s => s.id === secId);
    if (!sec || sec.type === 'text') return;
    const answered = Object.keys(this.answers[secId]).length;
    const total = sec.questions.length;
    const pct = (answered / total) * 100;
    document.getElementById(`prog-${secId}`).style.width = pct + '%';
    document.getElementById(`prog-text-${secId}`).textContent = `${answered}/${total} dijawab`;
    if (answered >= total) {
      document.getElementById(`dot-${secId}`).classList.add('done');
    }
  },

  updateAiButton() {
    const btn = document.getElementById('btnAiCheck');
    if (!btn) return;
    const allDone = this.deviceData.sections.every(sec => {
      if (sec.type === 'text') return true;
      return Object.keys(this.answers[sec.id]).length >= sec.questions.length;
    });
    if (allDone) {
      btn.classList.add('ready');
      btn.innerHTML = '<i class="fas fa-brain"></i> Periksa dengan AI <span class="pulse-badge">Siap!</span>';
    }
  },

  switchTab(secId) {
    document.querySelectorAll('.diag-tab').forEach(t => t.classList.remove('active'));
    document.querySelectorAll('.section-panel').forEach(p => p.classList.remove('active'));
    const tab = document.getElementById(`tab-${secId}`);
    const panel = document.getElementById(`panel-${secId}`);
    if (tab) tab.classList.add('active');
    if (panel) { panel.classList.add('active'); }
    document.getElementById('questionsContainer').scrollIntoView({ behavior: 'smooth', block: 'start' });
  },

  nextSection(currId) {
    const secs = this.deviceData.sections;
    const idx = secs.findIndex(s => s.id === currId);
    if (idx < secs.length - 1) this.switchTab(secs[idx + 1].id);
  },

  markTextDone(secId) {
    const val = document.getElementById(`freetext-${secId}`).value.trim();
    this.answers[secId] = val;
    document.getElementById(`dot-${secId}`).classList.add('done');
    this.showNotif('✅ Keluhan tambahan disimpan!', 'success');
    this.updateAiButton();
  },

  submitDiagnosa() {
    const results = this.generateResults();
    const payload = {
      device: this.deviceData.device,
      deviceName: this.deviceData.deviceName,
      deviceIcon: this.deviceData.deviceIcon,
      userData: this.userData,
      answers: this.answers,
      results,
      timestamp: new Date().toISOString()
    };
    localStorage.setItem('fixhub_diagnosa_result', JSON.stringify(payload));
    window.location.href = 'hasil.html';
  },

  generateResults() {
    const found = [];
    this.deviceData.sections.forEach(sec => {
      if (sec.type === 'text') {
        if (this.answers[sec.id]) found.push({ section: 'Keluhan Lainnya', icon: sec.icon, diagnosis: this.answers[sec.id], isFreeText: true });
        return;
      }
      sec.questions.forEach((q, i) => {
        if (this.answers[sec.id][i] === true) {
          found.push({ section: sec.name, icon: sec.icon, diagnosis: q.diagnosis, question: q.text, fix: q.fix || null });
        }
      });
    });

    const totalQ = this.deviceData.sections.filter(s => s.type !== 'text').reduce((a, s) => a + s.questions.length, 0);
    const yesCount = found.filter(f => !f.isFreeText).length;

    let confidence;
    if (yesCount === 0) confidence = 30;
    else if (yesCount >= totalQ * 0.6) confidence = 90;
    else confidence = Math.round(50 + (yesCount / Math.max(totalQ, 1)) * 45);

    const mainDiag = found.length > 0
      ? `${found.filter(f => !f.isFreeText).length} masalah terdeteksi pada ${this.deviceData.deviceName}`
      : 'Tidak ada masalah signifikan terdeteksi';

    return { found, confidence, mainDiag, totalQ, yesCount };
  },

  showStep(step) {
    const formEl = document.getElementById('stepForm');
    const qEl = document.getElementById('stepQuestions');
    if (formEl) formEl.style.display = step === 'form' ? 'block' : 'none';
    if (qEl) qEl.style.display = step === 'questions' ? 'block' : 'none';
    document.querySelectorAll('.step-item').forEach((el, i) => {
      el.classList.remove('active', 'done');
      if (step === 'form' && i === 0) el.classList.add('active');
      if (step === 'questions') {
        if (i === 0) el.classList.add('done');
        if (i === 1) el.classList.add('active');
      }
    });
  },

  renderTips() {
    const el = document.getElementById('tipsGrid');
    if (!el || !this.deviceData.tips) return;
    el.innerHTML = this.deviceData.tips.map(t => `
      <div class="tip-card">
        <div class="tip-icon" style="background:${t.bg}"><i class="${t.icon}" style="color:${t.color}"></i></div>
        <h4>${t.title}</h4>
        <p>${t.text}</p>
      </div>`).join('');
  },

  shakeField(id, msg) {
    const el = document.getElementById(id);
    if (!el) return;
    el.classList.add('shake');
    el.focus();
    setTimeout(() => el.classList.remove('shake'), 500);
    this.showNotif('⚠️ ' + msg, 'error');
  },

  showNotif(msg, type = 'info') {
    let notif = document.getElementById('diagNotif');
    if (!notif) {
      notif = document.createElement('div');
      notif.id = 'diagNotif';
      notif.className = 'diag-notif';
      document.body.appendChild(notif);
    }
    notif.className = `diag-notif notif-${type} show`;
    notif.textContent = msg;
    clearTimeout(this._notifTimer);
    this._notifTimer = setTimeout(() => notif.classList.remove('show'), 3500);
  }
};

const Diag = DiagEngine;

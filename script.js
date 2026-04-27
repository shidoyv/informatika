/* =========================================
   RamadanKu — script.js (Timer Fokus)
   ========================================= */

// ─── DATA JADWAL ───────────────────────────
const JADWAL = {
  jabar: {
    bandung:   { imsak:'04:26', subuh:'04:36', zuhur:'11:57', ashar:'15:16', maghrib:'17:59', isya:'19:09' },
    garut:     { imsak:'04:25', subuh:'04:35', zuhur:'11:55', ashar:'15:14', maghrib:'17:57', isya:'19:07' },
    bogor:     { imsak:'04:27', subuh:'04:37', zuhur:'11:58', ashar:'15:17', maghrib:'18:00', isya:'19:10' },
    cirebon:   { imsak:'04:19', subuh:'04:29', zuhur:'11:52', ashar:'15:10', maghrib:'17:53', isya:'19:03' },
    bekasi:    { imsak:'04:22', subuh:'04:32', zuhur:'11:55', ashar:'15:13', maghrib:'17:56', isya:'19:06' },
    depok:     { imsak:'04:23', subuh:'04:33', zuhur:'11:56', ashar:'15:14', maghrib:'17:57', isya:'19:07' },
    sukabumi:  { imsak:'04:26', subuh:'04:36', zuhur:'11:57', ashar:'15:16', maghrib:'17:59', isya:'19:09' },
    tasikmalaya:{ imsak:'04:24', subuh:'04:34', zuhur:'11:56', ashar:'15:15', maghrib:'17:58', isya:'19:08' },
  },
  jateng: {
    semarang:  { imsak:'04:10', subuh:'04:20', zuhur:'11:41', ashar:'14:59', maghrib:'17:43', isya:'18:52' },
    solo:      { imsak:'04:11', subuh:'04:21', zuhur:'11:43', ashar:'15:01', maghrib:'17:45', isya:'18:54' },
    yogya:     { imsak:'04:13', subuh:'04:23', zuhur:'11:45', ashar:'15:03', maghrib:'17:47', isya:'18:57' },
    purwokerto:{ imsak:'04:16', subuh:'04:26', zuhur:'11:47', ashar:'15:06', maghrib:'17:49', isya:'18:59' },
    pekalongan:{ imsak:'04:12', subuh:'04:22', zuhur:'11:43', ashar:'15:02', maghrib:'17:45', isya:'18:55' },
    tegal:     { imsak:'04:13', subuh:'04:23', zuhur:'11:44', ashar:'15:03', maghrib:'17:46', isya:'18:56' },
    magelang:  { imsak:'04:14', subuh:'04:24', zuhur:'11:45', ashar:'15:04', maghrib:'17:47', isya:'18:57' },
    kudus:     { imsak:'04:09', subuh:'04:19', zuhur:'11:40', ashar:'14:58', maghrib:'17:42', isya:'18:51' },
  },
  jatim: {
    surabaya:  { imsak:'04:00', subuh:'04:10', zuhur:'11:30', ashar:'14:48', maghrib:'17:31', isya:'18:41' },
    malang:    { imsak:'04:02', subuh:'04:12', zuhur:'11:32', ashar:'14:51', maghrib:'17:34', isya:'18:44' },
    sidoarjo:  { imsak:'04:01', subuh:'04:11', zuhur:'11:31', ashar:'14:49', maghrib:'17:32', isya:'18:42' },
    kediri:    { imsak:'04:03', subuh:'04:13', zuhur:'11:33', ashar:'14:52', maghrib:'17:35', isya:'18:45' },
    jember:    { imsak:'03:58', subuh:'04:08', zuhur:'11:28', ashar:'14:47', maghrib:'17:29', isya:'18:39' },
    madiun:    { imsak:'04:05', subuh:'04:15', zuhur:'11:35', ashar:'14:53', maghrib:'17:37', isya:'18:47' },
    mojokerto: { imsak:'04:01', subuh:'04:11', zuhur:'11:31', ashar:'14:50', maghrib:'17:33', isya:'18:43' },
    pasuruan:  { imsak:'04:00', subuh:'04:10', zuhur:'11:30', ashar:'14:49', maghrib:'17:32', isya:'18:42' },
  },
};

const KOTA_LIST = {
  jabar:  [['bandung','Bandung'],['garut','Garut'],['bogor','Bogor'],['cirebon','Cirebon'],['bekasi','Bekasi'],['depok','Depok'],['sukabumi','Sukabumi'],['tasikmalaya','Tasikmalaya']],
  jateng: [['semarang','Semarang'],['solo','Solo'],['yogya','Yogyakarta'],['purwokerto','Purwokerto'],['pekalongan','Pekalongan'],['tegal','Tegal'],['magelang','Magelang'],['kudus','Kudus']],
  jatim:  [['surabaya','Surabaya'],['malang','Malang'],['sidoarjo','Sidoarjo'],['kediri','Kediri'],['jember','Jember'],['madiun','Madiun'],['mojokerto','Mojokerto'],['pasuruan','Pasuruan']],
};

// ─── STATE ─────────────────────────────────
let timerInterval = null;
let activeJadwal  = null;
let activeKota    = '';

// ─── DOM ───────────────────────────────────
const selProvinsi = document.getElementById('selProvinsi');
const selKota     = document.getElementById('selKota');
const resultArea  = document.getElementById('resultArea');
const emptyState  = document.getElementById('emptyState');

// ─── CLOCK ─────────────────────────────────
const DAYS   = ['Minggu','Senin','Selasa','Rabu','Kamis','Jumat','Sabtu'];
const MONTHS = ['Januari','Februari','Maret','April','Mei','Juni','Juli','Agustus','September','Oktober','November','Desember'];

function tickClock() {
  const n = new Date();
  document.getElementById('clockTime').textContent =
    `${pad(n.getHours())}:${pad(n.getMinutes())}:${pad(n.getSeconds())}`;
  document.getElementById('clockDate').textContent =
    `${DAYS[n.getDay()]}, ${n.getDate()} ${MONTHS[n.getMonth()]} ${n.getFullYear()}`;
}
tickClock();
setInterval(tickClock, 1000);

function pad(n){ return String(n).padStart(2,'0') }
function toSec(timeStr){
  const [h,m] = timeStr.split(':').map(Number);
  return h*3600 + m*60;
}
function nowSec(){
  const n = new Date();
  return n.getHours()*3600 + n.getMinutes()*60 + n.getSeconds();
}

// ─── STARS ─────────────────────────────────
(function buildStars(){
  const f = document.getElementById('stars');
  for(let i=0;i<70;i++){
    const s = document.createElement('div');
    s.className = 'star';
    const sz = Math.random()*2.5+.5;
    s.style.cssText = `width:${sz}px;height:${sz}px;top:${Math.random()*100}%;left:${Math.random()*100}%;animation-delay:${Math.random()*4}s;animation-duration:${2+Math.random()*3}s`;
    f.appendChild(s);
  }
})();

// ─── DARK MODE ─────────────────────────────
const savedTheme = localStorage.getItem('rk-theme') || 'light';
document.documentElement.setAttribute('data-theme', savedTheme);
document.getElementById('themeIcon').textContent = savedTheme === 'dark' ? '☀️' : '🌙';

document.getElementById('darkToggle').addEventListener('click', () => {
  const cur  = document.documentElement.getAttribute('data-theme');
  const next = cur === 'dark' ? 'light' : 'dark';
  document.documentElement.setAttribute('data-theme', next);
  localStorage.setItem('rk-theme', next);
  document.getElementById('themeIcon').textContent = next === 'dark' ? '☀️' : '🌙';
});

// ─── NAVBAR SHADOW ─────────────────────────
window.addEventListener('scroll', () => {
  document.getElementById('navbar').style.boxShadow =
    window.scrollY > 40 ? '0 4px 20px rgba(0,0,0,.15)' : 'none';
});

// ─── PROVINSI CHANGE ───────────────────────
selProvinsi.addEventListener('change', function(){
  const prov = this.value;
  selKota.innerHTML = '<option value="">— Pilih Kota —</option>';
  if(prov && KOTA_LIST[prov]){
    KOTA_LIST[prov].forEach(([val, label]) => {
      const o = document.createElement('option');
      o.value = val; o.textContent = label;
      selKota.appendChild(o);
    });
    selKota.disabled = false;
  } else {
    selKota.disabled = true;
    hideResult();
  }
  selKota.value = '';
  hideResult();
});

// ─── KOTA CHANGE → LANGSUNG TAMPIL ─────────
selKota.addEventListener('change', function(){
  const prov = selProvinsi.value;
  const kota = this.value;
  if(!prov || !kota) { hideResult(); return; }

  const jadwal = JADWAL[prov]?.[kota];
  if(!jadwal) { hideResult(); return; }

  activeJadwal = jadwal;
  activeKota   = KOTA_LIST[prov].find(([v]) => v === kota)?.[1] || kota;

  localStorage.setItem('rk-prov', prov);
  localStorage.setItem('rk-kota', kota);

  tampilkanJadwal(jadwal);
  startTimer(jadwal);
  showToast(`📍 Jadwal ${activeKota} dimuat otomatis`);
});

// ─── TAMPILKAN JADWAL ──────────────────────
function tampilkanJadwal(j){
  document.getElementById('t-imsak').textContent   = j.imsak;
  document.getElementById('t-subuh').textContent   = j.subuh;
  document.getElementById('t-zuhur').textContent   = j.zuhur;
  document.getElementById('t-ashar').textContent   = j.ashar;
  document.getElementById('t-maghrib').textContent = j.maghrib;
  document.getElementById('t-isya').textContent    = j.isya;
  resultArea.style.display = 'block';
  emptyState.style.display = 'none';
  if(typeof updateAlarmTimes === 'function') updateAlarmTimes(j);
}

function hideResult(){
  if(timerInterval) clearInterval(timerInterval);
  resultArea.style.display = 'none';
  emptyState.style.display = 'block';
}

// ─── TIMER UTAMA ───────────────────────────
function startTimer(jadwal){
  if(timerInterval) clearInterval(timerInterval);

  function tick(){
    const now = nowSec();
    const times = {
      imsak:   toSec(jadwal.imsak),
      subuh:   toSec(jadwal.subuh),
      zuhur:   toSec(jadwal.zuhur),
      ashar:   toSec(jadwal.ashar),
      maghrib: toSec(jadwal.maghrib),
      isya:    toSec(jadwal.isya),
    };

    let status, targetSec, cdLabel, cdNote, dotClass, cardClass = '';

    const DAY = 86400;

    if(now < times.imsak){
      status   = `🌙 Sahur masih ada waktu — Imsak pukul ${jadwal.imsak} WIB`;
      targetSec = times.imsak;
      cdLabel   = 'Menuju Imsak';
      cdNote    = `Segera selesaikan sahur sebelum ${jadwal.imsak} WIB`;
      dotClass  = 'imsak';
      cardClass = 'state-imsak';
      highlightJadwal('imsak');

    } else if(now < times.subuh){
      status   = `🌅 Imsak telah tiba — Subuh pukul ${jadwal.subuh} WIB`;
      targetSec = times.subuh;
      cdLabel   = 'Menuju Subuh';
      cdNote    = `Sudah wajib berhenti makan & minum`;
      dotClass  = 'imsak';
      cardClass = 'state-imsak';
      highlightJadwal('subuh');

    } else if(now < times.zuhur){
      status   = `☀️ Sedang berpuasa — Buka puasa pukul ${jadwal.maghrib} WIB di ${activeKota}`;
      targetSec = times.maghrib;
      cdLabel   = `Menuju Buka Puasa — ${activeKota}`;
      cdNote    = `Tetap semangat! Buka pukul ${jadwal.maghrib} WIB`;
      dotClass  = 'normal';
      highlightJadwal('subuh');

    } else if(now < times.ashar){
      status   = `🌤️ Sedang berpuasa — Buka puasa pukul ${jadwal.maghrib} WIB`;
      targetSec = times.maghrib;
      cdLabel   = `Menuju Buka Puasa — ${activeKota}`;
      cdNote    = `Sholat Zuhur sudah, tetap kuat puasanya!`;
      dotClass  = 'normal';
      highlightJadwal('zuhur');

    } else if(now < times.maghrib){
      const sisaSec = times.maghrib - now;
      status = sisaSec <= 1800
        ? `🔥 Sebentar lagi buka puasa! ${jadwal.maghrib} WIB — ${activeKota}`
        : `🌇 Ngabuburit yuk! Buka puasa pukul ${jadwal.maghrib} WIB`;
      targetSec = times.maghrib;
      cdLabel   = sisaSec <= 1800 ? '🔥 Hampir Buka Puasa!' : `Menuju Buka Puasa — ${activeKota}`;
      cdNote    = `Segera siapkan takjil untuk buka di ${activeKota}`;
      dotClass  = sisaSec <= 1800 ? 'buka' : 'normal';
      highlightJadwal('ashar');

    } else if(now < times.isya){
      status   = `🌙 Alhamdulillah! Sudah buka puasa — Isya pukul ${jadwal.isya} WIB`;
      targetSec = times.isya;
      cdLabel   = 'Menuju Isya & Tarawih';
      cdNote    = `Selamat berbuka! Jangan lupa sholat Maghrib & Isya`;
      dotClass  = 'normal';
      cardClass = '';
      highlightJadwal('maghrib');

    } else {
      const imsakBesok = times.imsak + DAY;
      status   = `🌙 Hari ini selesai — Imsak besok pukul ${jadwal.imsak} WIB`;
      targetSec = imsakBesok;
      cdLabel   = 'Menuju Imsak Besok';
      cdNote    = `Istirahat yang cukup, sahur tepat waktu ya!`;
      dotClass  = 'imsak';
      cardClass = 'state-imsak';
      highlightJadwal('isya');
    }

    document.getElementById('statusText').textContent = status;
    const dot = document.getElementById('statusDot');
    dot.className = 'status-dot ' + dotClass;

    const card = document.getElementById('countdownCard');
    card.className = 'countdown-card' + (cardClass ? ' ' + cardClass : '');

    document.getElementById('cdLabel').textContent = cdLabel;
    document.getElementById('cdNote').textContent  = cdNote;

    let sisa = targetSec - now;
    if(sisa < 0) sisa += 86400;

    const hh = Math.floor(sisa / 3600);
    const mm = Math.floor((sisa % 3600) / 60);
    const ss = sisa % 60;

    document.getElementById('cdH').textContent = pad(hh);
    document.getElementById('cdM').textContent = pad(mm);
    document.getElementById('cdS').textContent = pad(ss);
  }

  tick();
  timerInterval = setInterval(tick, 1000);
}

// ─── HIGHLIGHT JADWAL AKTIF ────────────────
function highlightJadwal(active){
  const keys = ['imsak','subuh','zuhur','ashar','maghrib','isya'];
  keys.forEach(k => {
    const el = document.getElementById('ji-' + k);
    if(!el) return;
    el.classList.toggle('active-now', k === active);
  });
}

// ─── RESTORE PREFERENSI ────────────────────
window.addEventListener('DOMContentLoaded', () => {
  const savedProv = localStorage.getItem('rk-prov');
  const savedKota = localStorage.getItem('rk-kota');

  if(savedProv && JADWAL[savedProv]){
    selProvinsi.value = savedProv;
    KOTA_LIST[savedProv].forEach(([val, label]) => {
      const o = document.createElement('option');
      o.value = val; o.textContent = label;
      selKota.appendChild(o);
    });
    selKota.disabled = false;

    if(savedKota && JADWAL[savedProv][savedKota]){
      selKota.value = savedKota;
      const jadwal = JADWAL[savedProv][savedKota];
      activeJadwal = jadwal;
      activeKota   = KOTA_LIST[savedProv].find(([v]) => v === savedKota)?.[1] || savedKota;
      tampilkanJadwal(jadwal);
      startTimer(jadwal);
    }
  }

  if(!savedKota){
    setTimeout(() => showToast('🌙 Pilih kotamu untuk melihat timer buka puasa!'), 800);
  }
});

// ─── TOAST ─────────────────────────────────
let toastT = null;
function showToast(msg){
  const t = document.getElementById('toast');
  t.textContent = msg;
  t.classList.add('show');
  if(toastT) clearTimeout(toastT);
  toastT = setTimeout(() => t.classList.remove('show'), 3200);
}

// =========================================
// ALARM SYSTEM — hanya Buka Puasa (Imsak dihapus)
// =========================================

const ALM = {
  bukaOn:    true,
  earlyMin:  10,
  volume:    0.8,
  sound:     'azan',       // 'azan' | 'bedug' | 'soft' | 'custom'
  customUrl: null,
  customName:'',
  active:    false,
  timers:    [],
  ringing:   false,
  snoozeN:   0,
};

// Daftar file yang sudah diupload (bisa banyak)
let uploadedFiles = [];   // array of { url, name, id }
let selectedFileId = null; // id file yang dipilih sebagai alarm
let uploadCounter  = 0;

let prevAudio  = null;
let ringAudio  = null;
let ringRepeat = null;
let autoStopT  = null;

// ── Volume slider ──
document.getElementById('volSlider').addEventListener('input', function(){
  ALM.volume = this.value / 100;
  document.getElementById('volLabel').textContent = this.value + '%';
  if(ringAudio) ringAudio.volume = ALM.volume;
});

// ── Set Sound (preset) ──
function setSound(key, btn){
  ALM.sound      = key;
  ALM.customUrl  = null;
  selectedFileId = null;
  document.querySelectorAll('.sound-btn:not(.upload-btn)').forEach(b => b.classList.remove('active'));
  btn.classList.add('active');
  // Deselect semua file
  document.querySelectorAll('.file-item').forEach(el => el.classList.remove('selected'));
  showToast(`✅ Suara "${btn.textContent.trim()}" dipilih`);
}

// ── Upload File (bisa banyak) ──
function handleUpload(e){
  const files = Array.from(e.target.files);
  if(!files.length) return;

  let added = 0;
  files.forEach(file => {
    if(file.size > 30*1024*1024){ showToast(`⚠️ "${file.name}" maks. 30MB`); return; }
    if(!file.type.startsWith('audio/')){ showToast(`⚠️ "${file.name}" bukan file audio`); return; }

    const url  = URL.createObjectURL(file);
    const name = file.name.length > 36 ? file.name.slice(0,34)+'…' : file.name;
    const id   = ++uploadCounter;
    uploadedFiles.push({ url, name, id });
    added++;
  });

  if(added > 0){
    renderFileList();
    // Otomatis pilih file terakhir
    const last = uploadedFiles[uploadedFiles.length - 1];
    selectFile(last.id);
    showToast(`🎵 ${added} file berhasil diupload!`);
  }

  e.target.value = '';
}

// ── Render daftar file ──
function renderFileList(){
  const container = document.getElementById('fileList');
  if(!uploadedFiles.length){
    document.getElementById('fileListSection').style.display = 'none';
    return;
  }
  document.getElementById('fileListSection').style.display = 'block';
  document.getElementById('fileCount').textContent = uploadedFiles.length + ' file';
  container.innerHTML = '';

  uploadedFiles.forEach(f => {
    const item = document.createElement('div');
    item.className = 'file-item' + (f.id === selectedFileId ? ' selected' : '');
    item.dataset.id = f.id;
    item.innerHTML = `
      <span class="file-icon">🎵</span>
      <span class="file-name" title="${f.name}">${f.name}</span>
      <div class="file-actions">
        <button class="btn-file-play" onclick="togglePreview(${f.id}, this)" title="Preview">▶</button>
        <button class="btn-file-use ${f.id === selectedFileId ? 'active' : ''}" onclick="selectFile(${f.id})" title="Pakai sebagai alarm">
          ${f.id === selectedFileId ? '✓ Aktif' : 'Pakai'}
        </button>
        <button class="btn-file-del" onclick="deleteFile(${f.id})" title="Hapus">✕</button>
      </div>
    `;
    container.appendChild(item);
  });
}

// ── Pilih file sebagai alarm ──
function selectFile(id){
  const f = uploadedFiles.find(x => x.id === id);
  if(!f) return;

  selectedFileId = id;
  ALM.sound      = 'custom';
  ALM.customUrl  = f.url;
  ALM.customName = f.name;

  // Deactivate preset buttons
  document.querySelectorAll('.sound-btn:not(.upload-btn)').forEach(b => b.classList.remove('active'));
  renderFileList();
  showToast(`✅ "${f.name}" dipilih sebagai alarm`);
}

// ── Preview file ──
const previewStates = {}; // id → Audio

function togglePreview(id, btn){
  const f = uploadedFiles.find(x => x.id === id);
  if(!f) return;

  // Hentikan preview file lain
  Object.keys(previewStates).forEach(k => {
    if(parseInt(k) !== id && previewStates[k]){
      previewStates[k].pause();
      delete previewStates[k];
    }
  });

  // Reset semua tombol play
  document.querySelectorAll('.btn-file-play').forEach(b => b.textContent = '▶');

  if(previewStates[id] && !previewStates[id].paused){
    previewStates[id].pause();
    delete previewStates[id];
    btn.textContent = '▶';
    return;
  }

  const audio = new Audio(f.url);
  audio.volume = ALM.volume;
  audio.play().catch(() => showToast('⚠️ Tidak bisa memutar file'));
  previewStates[id] = audio;
  btn.textContent = '⏸';
  audio.onended = () => { btn.textContent = '▶'; delete previewStates[id]; };
}

// ── Hapus file ──
function deleteFile(id){
  // Hentikan preview jika sedang putar
  if(previewStates[id]){ previewStates[id].pause(); delete previewStates[id]; }

  const f = uploadedFiles.find(x => x.id === id);
  if(f) URL.revokeObjectURL(f.url);

  uploadedFiles = uploadedFiles.filter(x => x.id !== id);

  if(selectedFileId === id){
    selectedFileId = null;
    ALM.customUrl  = null;
    ALM.sound      = 'azan';
    document.getElementById('sbAzan').classList.add('active');
    showToast('🗑️ File dihapus, kembali ke Azan');
  } else {
    showToast('🗑️ File dihapus');
  }

  renderFileList();
}

// ── Web Audio Tone Generator ──
function playTone(freqs, vol = 0.45){
  const ctx = new (window.AudioContext || window.webkitAudioContext)();
  const len = 0.44;
  freqs.forEach((freq, i) => {
    const osc  = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.connect(gain); gain.connect(ctx.destination);
    osc.type = 'sine';
    osc.frequency.value = freq;
    const t = ctx.currentTime + i * len;
    gain.gain.setValueAtTime(0, t);
    gain.gain.linearRampToValueAtTime(vol, t + 0.04);
    gain.gain.linearRampToValueAtTime(0, t + len - 0.04);
    osc.start(t); osc.stop(t + len);
  });
  return ctx;
}

function playBedug(vol = 0.7){
  const ctx = new (window.AudioContext || window.webkitAudioContext)();
  [0, 0.5, 1.0, 1.5, 2.0].forEach(t => {
    const buf  = ctx.createBuffer(1, ctx.sampleRate * 0.3, ctx.sampleRate);
    const data = buf.getChannelData(0);
    for(let i=0;i<data.length;i++) data[i] = (Math.random()*2-1)*Math.pow(1-i/data.length,3);
    const src  = ctx.createBufferSource();
    src.buffer = buf;
    const gain = ctx.createGain();
    gain.gain.setValueAtTime(vol, ctx.currentTime+t);
    gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime+t+0.3);
    src.connect(gain); gain.connect(ctx.destination);
    src.start(ctx.currentTime+t);
  });
  return ctx;
}

const SOUND_GEN = {
  azan:  () => playTone([440,495,440,370,440,495,550,440]),
  bedug: () => playBedug(),
  soft:  () => playTone([396,440,495,528,495,440,396,352], 0.3),
};

// ── Activate / Deactivate ──
function toggleAlarm(){
  if(!activeJadwal){
    showToast('⚠️ Pilih kota terlebih dahulu!'); return;
  }
  ALM.active = !ALM.active;
  if(ALM.active){
    registerAlarms();
    updateAlarmUI(true);
    showToast('🔔 Alarm buka puasa aktif!');
  } else {
    cancelAlarms();
    updateAlarmUI(false);
    showToast('🔕 Alarm dinonaktifkan');
  }
}

function updateAlarmUI(on){
  const chip = document.getElementById('alarmChip');
  const btn  = document.getElementById('btnActivate');
  if(on){
    chip.textContent = '🟢 Aktif';
    chip.classList.add('on');
    btn.classList.add('active');
    btn.innerHTML = '<i class="fa fa-circle-xmark"></i> Nonaktifkan Alarm';
  } else {
    chip.textContent = '⚫ Nonaktif';
    chip.classList.remove('on');
    btn.classList.remove('active');
    btn.innerHTML = '<i class="fa fa-circle-check"></i> Aktifkan Alarm';
  }
}

function updateAlarmTimes(jadwal){
  document.getElementById('alarmBukaTime').textContent = `Maghrib: ${jadwal.maghrib} WIB`;
  if(ALM.active) registerAlarms();
}

// ── Register Timers (hanya Buka Puasa) ──
function registerAlarms(){
  cancelAlarms();
  if(!activeJadwal) return;

  const earlyMs = (parseInt(document.getElementById('earlyWarn').value) || 0) * 60000;
  ALM.bukaOn    = document.getElementById('togBuka').checked;

  if(ALM.bukaOn){
    scheduleOne(activeJadwal.maghrib, earlyMs,
      '🌙 Waktu Buka Puasa!',
      `Allahu Akbar! Waktunya berbuka di ${activeKota}. Selamat berbuka! 🍉`
    );
  }
}

function scheduleOne(timeStr, earlyMs, title, msg){
  const [h, m]  = timeStr.split(':').map(Number);
  const now      = new Date();
  const target   = new Date(); target.setHours(h, m, 0, 0);
  if(target <= now) return;

  if(earlyMs > 0){
    const earlyTarget = new Date(target - earlyMs);
    const msEarly     = earlyTarget - now;
    if(msEarly > 0){
      const t = setTimeout(() => {
        const minLeft = Math.round(earlyMs / 60000);
        triggerRing(`⏰ ${minLeft} Menit Menuju ${title.replace('Waktu ','')}`,
          `Bersiaplah! ${timeStr} WIB akan tiba ${minLeft} menit lagi di ${activeKota}.`,
          timeStr);
      }, msEarly);
      ALM.timers.push(t);
    }
  }

  const msMain = target - now;
  if(msMain > 0){
    const t = setTimeout(() => triggerRing(title, msg, timeStr), msMain);
    ALM.timers.push(t);
  }
}

function cancelAlarms(){
  ALM.timers.forEach(clearTimeout);
  ALM.timers = [];
}

// ── Trigger Ring ──
function triggerRing(title, msg, timeStr){
  ALM.ringing = true;
  document.getElementById('ringTitle').textContent = title;
  document.getElementById('ringMsg').textContent   = msg;
  document.getElementById('ringTime').textContent  = timeStr;
  document.getElementById('ringOverlay').classList.add('on');
  document.body.style.overflow = 'hidden';

  startRingSound();
  autoStopT = setTimeout(dismissAlarm, 60000);

  if(Notification.permission === 'granted'){
    new Notification(title, { body: msg });
  }
}

function startRingSound(){
  stopRingSound();
  if(ALM.sound === 'custom' && ALM.customUrl){
    ringAudio = new Audio(ALM.customUrl);
    ringAudio.volume = ALM.volume;
    ringAudio.loop   = true;
    ringAudio.play().catch(() => {});
  } else {
    const gen = SOUND_GEN[ALM.sound] || SOUND_GEN.azan;
    gen();
    ringRepeat = setInterval(() => { if(ALM.ringing) gen(); }, 4500);
  }
}

function stopRingSound(){
  if(ringAudio){ ringAudio.pause(); ringAudio = null; }
  if(ringRepeat){ clearInterval(ringRepeat); ringRepeat = null; }
}

function dismissAlarm(){
  ALM.ringing = false;
  ALM.snoozeN = 0;
  document.getElementById('ringOverlay').classList.remove('on');
  document.body.style.overflow = '';
  stopRingSound();
  if(autoStopT) clearTimeout(autoStopT);
}

function snoozeAlarm(){
  stopRingSound();
  document.getElementById('ringOverlay').classList.remove('on');
  document.body.style.overflow = '';
  ALM.snoozeN++;
  const t = setTimeout(() => {
    triggerRing('⏰ Snooze Alarm',
      `Pengingat snooze ke-${ALM.snoozeN}. Jangan lupa ya!`,
      new Date().toTimeString().slice(0,5));
  }, 5 * 60 * 1000);
  ALM.timers.push(t);
  showToast('💤 Alarm ditunda 5 menit');
}

function testAlarm(){
  triggerRing('🔔 Test Alarm RamadanKu',
    'Alarm berfungsi dengan baik! Siap menemanimu berpuasa 🌙',
    new Date().toTimeString().slice(0,5));
}

document.getElementById('ringOverlay').addEventListener('click', function(e){
  if(e.target === this) dismissAlarm();
});
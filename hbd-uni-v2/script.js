// ============================================
// KONFIGURASI MUDAH (Bisa diedit sesuai selera!)
// ============================================
const CONFIG = {
  nickname: 'Uniii',
  // Tanggal ulang tahun ke-20 (besok tanggal 30 Desember 2026 jam 00:00 WIB)
  birthdayTargetISO: '2026-12-30T00:00:00+07:00',
  // Foto kecil untuk Slide 1 (di tengah angka 2 & 0).
  babyPhotoUrl: 'foto-kecil.png',
  // Foto utama untuk kartu ucapan (Slide 3).
  photoUrl: 'foto-uni.jpg',
  // Opsional: isi nama file mp3 (misal 'lagu.mp3') kalau mau pakai lagu sendiri.
  customAudioUrl: '',
};

// ============================================
// PHOTO SETUP (Slide 1 Baby Photo & Slide 3 Main Photo)
// ============================================
document.getElementById('introName').textContent = CONFIG.nickname;

function setupPhoto(imgId, fallbackId, url) {
  const imgEl = document.getElementById(imgId);
  const fallbackEl = document.getElementById(fallbackId);
  if (!url) return;
  imgEl.src = url;
  imgEl.classList.remove('hidden');
  fallbackEl.classList.add('hidden');
  imgEl.onerror = () => {
    imgEl.classList.add('hidden');
    fallbackEl.classList.remove('hidden');
  };
}

setupPhoto('babyPhoto', 'babyPhotoFallback', CONFIG.babyPhotoUrl);
setupPhoto('birthdayPhoto', 'photoFallback', CONFIG.photoUrl);

// ============================================
// LIVE COUNTDOWN TIMER (Menuju 30 Desember 2026)
// ============================================
const cdDays = document.getElementById('cdDays');
const cdHours = document.getElementById('cdHours');
const cdMins = document.getElementById('cdMins');
const cdSecs = document.getElementById('cdSecs');
const countdownLabel = document.getElementById('countdownLabel');
const countdownGrid = document.getElementById('countdownGrid');
const targetTime = new Date(CONFIG.birthdayTargetISO).getTime();

function updateCountdown() {
  const now = Date.now();
  const diff = targetTime - now;

  if (diff <= 0) {
    countdownLabel.textContent = '🎉 HARI INI ULANG TAHUN KE-20 UNIII! 🎂💖';
    countdownGrid.classList.add('hidden');
    return;
  }

  const days = Math.floor(diff / (1000 * 60 * 60 * 24));
  const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
  const mins = Math.floor((diff / (1000 * 60)) % 60);
  const secs = Math.floor((diff / 1000) % 60);

  cdDays.textContent = String(days).padStart(2, '0');
  cdHours.textContent = String(hours).padStart(2, '0');
  cdMins.textContent = String(mins).padStart(2, '0');
  cdSecs.textContent = String(secs).padStart(2, '0');
}

updateCountdown();
setInterval(updateCountdown, 1000);

// ============================================
// CONFETTI & SPARKLE CANVAS FX
// ============================================
const canvas = document.getElementById('fxCanvas');
const ctx = canvas.getContext('2d');
let particles = [];

function resizeCanvas() {
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
}
window.addEventListener('resize', resizeCanvas);
resizeCanvas();

const fxColors = ['#ff5c93', '#ff9ebb', '#ffd166', '#d988ff', '#ff4785', '#ffffff'];

function burstConfetti(x = window.innerWidth / 2, y = window.innerHeight / 2, count = 65) {
  for (let i = 0; i < count; i++) {
    const angle = Math.random() * Math.PI * 2;
    const speed = 2.5 + Math.random() * 7.5;
    particles.push({
      x,
      y,
      vx: Math.cos(angle) * speed,
      vy: Math.sin(angle) * speed - 3,
      size: 5 + Math.random() * 6,
      color: fxColors[Math.floor(Math.random() * fxColors.length)],
      alpha: 1,
      gravity: 0.16,
      rotation: Math.random() * 360,
      spin: (Math.random() - 0.5) * 12,
      shape: Math.random() > 0.35 ? 'rect' : 'heart',
    });
  }
}

function drawHeart(x, y, size, color, alpha) {
  ctx.save();
  ctx.globalAlpha = alpha;
  ctx.fillStyle = color;
  ctx.translate(x, y);
  ctx.beginPath();
  const s = size * 0.6;
  ctx.moveTo(0, s);
  ctx.bezierCurveTo(-s * 2, -s * 0.5, -s, -s * 2, 0, -s * 0.7);
  ctx.bezierCurveTo(s, -s * 2, s * 2, -s * 0.5, 0, s);
  ctx.fill();
  ctx.restore();
}

function animateFX() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  particles = particles.filter((p) => p.alpha > 0.02);

  for (const p of particles) {
    p.x += p.vx;
    p.y += p.vy;
    p.vy += p.gravity;
    p.alpha -= 0.014;
    p.rotation += p.spin;

    if (p.shape === 'heart') {
      drawHeart(p.x, p.y, p.size, p.color, p.alpha);
    } else {
      ctx.save();
      ctx.globalAlpha = p.alpha;
      ctx.translate(p.x, p.y);
      ctx.rotate((p.rotation * Math.PI) / 180);
      ctx.fillStyle = p.color;
      ctx.fillRect(-p.size / 2, -p.size / 2, p.size, p.size * 0.65);
      ctx.restore();
    }
  }
  requestAnimationFrame(animateFX);
}
animateFX();

// ============================================
// WEB AUDIO MUSIC BOX ("Happy Birthday")
// ============================================
const musicBtn = document.getElementById('musicBtn');
const musicIcon = document.getElementById('musicIcon');
const musicLabel = document.getElementById('musicLabel');

let audioCtx = null;
let isPlaying = false;
let melodyTimer = null;
let customAudio = CONFIG.customAudioUrl ? new Audio(CONFIG.customAudioUrl) : null;
if (customAudio) customAudio.loop = true;

const melody = [
  [261.63, 280], [261.63, 180], [293.66, 450], [261.63, 450], [349.23, 450], [329.63, 800],
  [261.63, 280], [261.63, 180], [293.66, 450], [261.63, 450], [392.00, 450], [349.23, 800],
  [261.63, 280], [261.63, 180], [523.25, 450], [440.00, 450], [349.23, 450], [329.63, 450], [293.66, 750],
  [466.16, 280], [466.16, 180], [440.00, 450], [349.23, 450], [392.00, 450], [349.23, 900],
];
let noteIndex = 0;

function playBellNote(freq, dur) {
  if (!audioCtx || !isPlaying) return;
  const osc = audioCtx.createOscillator();
  const gain = audioCtx.createGain();
  osc.type = 'sine';
  osc.frequency.setValueAtTime(freq, audioCtx.currentTime);

  gain.gain.setValueAtTime(0.001, audioCtx.currentTime);
  gain.gain.exponentialRampToValueAtTime(0.12, audioCtx.currentTime + 0.03);
  gain.gain.exponentialRampToValueAtTime(0.0001, audioCtx.currentTime + dur / 1000);

  osc.connect(gain);
  gain.connect(audioCtx.destination);
  osc.start();
  osc.stop(audioCtx.currentTime + dur / 1000 + 0.05);
}

function scheduleNextNote() {
  if (!isPlaying) return;
  const [freq, dur] = melody[noteIndex];
  playBellNote(freq, dur);
  noteIndex = (noteIndex + 1) % melody.length;
  melodyTimer = setTimeout(scheduleNextNote, dur + 70);
}

function startMusic() {
  if (isPlaying) return;
  isPlaying = true;
  musicBtn.classList.add('playing');
  musicIcon.textContent = '🔊';
  musicLabel.textContent = 'Lagu Nyala 🎶';

  if (customAudio) {
    customAudio.play().catch(() => {});
  } else {
    if (!audioCtx) {
      audioCtx = new (window.AudioContext || window.webkitAudioContext)();
    }
    if (audioCtx.state === 'suspended') audioCtx.resume();
    noteIndex = 0;
    scheduleNextNote();
  }
}

function stopMusic() {
  isPlaying = false;
  musicBtn.classList.remove('playing');
  musicIcon.textContent = '🔇';
  musicLabel.textContent = 'Putar Lagu';
  clearTimeout(melodyTimer);
  if (customAudio) customAudio.pause();
}

musicBtn.addEventListener('click', () => {
  if (isPlaying) stopMusic();
  else startMusic();
});

// ============================================
// STAGE TRANSITIONS (CURTAIN OPEN -> CAKE -> CARD)
// ============================================
const curtainBackdrop = document.getElementById('curtainBackdrop');
const stageCurtain = document.getElementById('stageCurtain');
const stageCake = document.getElementById('stageCake');
const stageCard = document.getElementById('stageCard');
const stageGifts = document.getElementById('stageGifts');
const openCurtainBtn = document.getElementById('openCurtainBtn');
const toGiftsBtn = document.getElementById('toGiftsBtn');
const backToLetterBtn = document.getElementById('backToLetterBtn');

function showStage(target) {
  [stageCurtain, stageCake, stageCard, stageGifts].forEach((s) => {
    s.classList.remove('active');
    s.setAttribute('aria-hidden', 'true');
  });
  target.classList.add('active');
  target.setAttribute('aria-hidden', 'false');
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

let curtainOpened = false;
openCurtainBtn.addEventListener('click', () => {
  if (curtainOpened) return;
  curtainOpened = true;
  curtainBackdrop.classList.add('opened');
  startMusic();
  burstConfetti(window.innerWidth / 2, window.innerHeight / 2, 75);

  setTimeout(() => {
    showStage(stageCake);
  }, 850);
});

// Stage 2 -> Stage 3 (Cake Candles)
const candles = Array.from(document.querySelectorAll('.candle'));
const blowAllBtn = document.getElementById('blowAllBtn');
const cakeHint = document.getElementById('cakeHint');

function checkAllCandlesOut() {
  const anyLit = candles.some((c) => c.dataset.lit === 'true');
  if (!anyLit) {
    cakeHint.textContent = 'YEEEAY! Semoga semua doanya terkabul ya Uniii! 🎉💖';
    burstConfetti(window.innerWidth / 2, window.innerHeight * 0.4, 110);
    setTimeout(() => {
      showStage(stageCard);
      burstConfetti(window.innerWidth / 2, window.innerHeight * 0.35, 80);
    }, 1050);
  }
}

candles.forEach((candle) => {
  candle.addEventListener('click', () => {
    if (candle.dataset.lit === 'false') return;
    candle.dataset.lit = 'false';
    burstConfetti(
      candle.getBoundingClientRect().left + 8,
      candle.getBoundingClientRect().top,
      20
    );
    checkAllCandlesOut();
  });
});

blowAllBtn.addEventListener('click', () => {
  candles.forEach((c, idx) => {
    setTimeout(() => {
      c.dataset.lit = 'false';
      if (idx === candles.length - 1) checkAllCandlesOut();
    }, idx * 140);
  });
});

toGiftsBtn.addEventListener('click', () => {
  showStage(stageGifts);
  burstConfetti(window.innerWidth / 2, window.innerHeight * 0.4, 90);
});

backToLetterBtn.addEventListener('click', () => {
  showStage(stageCard);
});

// ============================================
// STAGE 4: 9 INTERACTIVE GIFTS, COMPLIMENTS & DODGING BUTTON
// ============================================
const giftMessages = {
  voucher:
    '🎟️ <strong>Voucher Spesial Uni:</strong> Bebas request peluk hangat, traktiran es krim/boba, atau teman curhat kapan aja (berlaku seumur hidup, no expired!). 🍨💖',
  doa:
    '<em>Bertambah dalam hitunganku,<br />berkurang dalam hitunganmu.</em><br /><br />“Dan kesejahteraan semoga dilimpahkan kepadaku, pada hari kelahiranku, pada hari wafatku, dan pada hari kebangkitan.”<br /><strong>— Q.S. Maryam : 33</strong> 💖✨',
  semangat20:
    '✨ <strong>Semangat Kepala Dua!</strong> Gak apa-apa kalau kadang capek atau bingung—kamu gak harus selalu kuat sendirian. Pelan-pelan aja, setiap langkah kecilmu tetap sangat berarti! 💪🌸',
  rezeki:
    '🤲 <strong>Doa Rezeki & Kelancaran:</strong> Ya Allah, lapangkanlah rezeki Uniii, mudahkan setiap urusan kuliah/kariernya, berkahi umurnya, dan jauhkan dari segala hal yang menyakiti hatinya. Aamiin! 🌷',
  selfcare:
    '🌸 <strong>Pengingat Lembut:</strong> Jangan lupa jaga kesehatan, cukup istirahat, makan enak, dan jangan terlalu keras sama diri sendiri ya. Kamu sudah berusaha hebat sejauh ini! 🤗💗',
  bahagia:
    '🌟 <strong>Doa Kebahagiaan:</strong> Semoga di usia 20 ini hatimu selalu tenang, senyummu gak pernah pudar, dan selalu dikelilingi orang-orang yang tulus menyayangimu. ✨💖',
  mimpi:
    '🦋 <strong>Untuk Mimpi-Mimpimu:</strong> Jangan pernah takut bermimpi besar! Teruslah bertumbuh jadi versi terbaik dirimu, karena aku yakin masa depanmu bakal cerah banget! 🌈✨',
  peluk:
    '💌 <strong>Peluk Jauh Buat Uni:</strong> Kalau suatu hari kamu lagi capek atau butuh tempat cerita, ingat ya kamu punya sepupu yang selalu ada di barisan paling depan buat dukung kamu! 🫶💖',
  pujian:
    '👑 <strong>Fakta Ilmiah Hari Ini:</strong> Kakak sepupu paling manis, paling sabar, paling kece, dan senyumnya paling bikin adem sedunia adalah... UNIIII! 😊🎀',
};

const giftBoxes = document.querySelectorAll('.gift-box');
const giftReveal = document.getElementById('giftReveal');
const giftsCounter = document.getElementById('giftsCounter');
const openedGifts = new Set();

giftBoxes.forEach((box) => {
  box.addEventListener('click', () => {
    box.classList.add('opened');
    const key = box.dataset.gift;
    openedGifts.add(key);
    giftsCounter.textContent =
      openedGifts.size === giftBoxes.length
        ? '🎉 YEEAY! Semua 9 Kado Sudah Terbuka! 💖'
        : `${openedGifts.size} / ${giftBoxes.length} Kado Terbuka 🎀 (Klik yang lain juga!)`;

    giftReveal.innerHTML = giftMessages[key];
    giftReveal.classList.remove('hidden');
    const rect = box.getBoundingClientRect();
    burstConfetti(rect.left + rect.width / 2, rect.top, 35);
  });
});

// Compliment Generator
const compliments = [
  'MasyaAllah cantik bangettt sih hari ini! ✨💖',
  'Aura bintangnya nyala bangettt! 🌟👸🏻',
  'Gemesnya kelewatan, tolong dikondisikan 😊🎀',
  'Kakak sepupu idaman semua umat! 🤗🌸',
  'Semoga rezekinya seluas samudra & selancar WiFi kenceng! 🌊✨',
  'Senyum terus ya Uni, dunia butuh senyummu! 😊💗',
];
let compIdx = 0;
const complimentBtn = document.getElementById('complimentBtn');
const complimentOutput = document.getElementById('complimentOutput');

complimentBtn.addEventListener('click', () => {
  complimentOutput.textContent = compliments[compIdx];
  compIdx = (compIdx + 1) % compliments.length;
  const rect = complimentBtn.getBoundingClientRect();
  burstConfetti(rect.left + rect.width / 2, rect.top, 25);
});

// Playful Dodging "Biasa aja" Button
const noBtn = document.getElementById('noBtn');
const yesBtn = document.getElementById('yesBtn');
const finalSecret = document.getElementById('finalSecret');
const playfulButtons = document.getElementById('playfulButtons');

function dodgeNoButton() {
  const maxX = 110;
  const maxY = 45;
  const rx = (Math.random() - 0.5) * 2 * maxX;
  const ry = (Math.random() - 0.5) * 2 * maxY;
  noBtn.style.transform = `translate(${rx}px, ${ry}px)`;
}

noBtn.addEventListener('mouseenter', dodgeNoButton);
noBtn.addEventListener('click', (e) => {
  e.preventDefault();
  dodgeNoButton();
});

yesBtn.addEventListener('click', () => {
  playfulButtons.classList.add('hidden');
  finalSecret.classList.remove('hidden');
  burstConfetti(window.innerWidth / 2, window.innerHeight * 0.6, 130);
});

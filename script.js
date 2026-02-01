/* Sounds */
const birthdaySong = new Audio(
  'https://assets.mixkit.co/sfx/preview/mixkit-happy-birthday-to-you-2856.mp3'
);
birthdaySong.loop = true;
birthdaySong.volume = 0.7;

/* Elements */
let started = false;
let intervals = [];

const startBtn = document.getElementById('startBtn');
const entryScreen = document.getElementById('entryScreen');
const content = document.getElementById('content');

function addInterval(fn, time) {
  const id = setInterval(fn, time);
  intervals.push(id);
}

function startShow() {
  if (started) return;
  started = true;

  entryScreen.classList.add('hide');
  content.hidden = false;
  content.offsetHeight; // reflow
  content.classList.add('show');

  // Play music safely (mobile friendly); show music btn if autoplay blocked
  birthdaySong.play().catch(() => {
    const musicBtn = document.getElementById('musicBtn');
    if (musicBtn) musicBtn.classList.remove('hide');
  });

  /* 🎉 Confetti */
  addInterval(() => {
    confetti({
      particleCount: 140,
      spread: 180,
      startVelocity: 45,
      origin: { x: Math.random(), y: Math.random() - 0.1 },
      colors: ['#ec4899', '#a855f7', '#f472b6', '#fbbf24', '#ffffff'],
    });
  }, 3000);

  /* ✨ Sparkles */
  addInterval(() => {
    const s = document.createElement('div');
    s.className = 'sparkle';
    s.style.left = Math.random() * innerWidth + 'px';
    s.style.top = innerHeight + 'px';
    document.body.appendChild(s);
    setTimeout(() => s.remove(), 2000);
  }, 150);

  /* ❤️ Hearts */
  addInterval(() => {
    const h = document.createElement('span');
    h.className = 'heart';
    h.textContent = '❤️';
    h.style.left = Math.random() * innerWidth + 'px';
    h.style.animationDuration = 3 + Math.random() * 4 + 's';
    document.body.appendChild(h);
    setTimeout(() => h.remove(), 7000);
  }, 600);

  /* 🎈 Balloons */
  addInterval(() => {
    const b = document.createElement('div');
    b.className = 'balloon';
    b.textContent = '🎈';
    b.style.left = Math.random() * innerWidth + 'px';
    b.style.animationDuration = 5 + Math.random() * 5 + 's';
    document.body.appendChild(b);
    setTimeout(() => b.remove(), 10000);
  }, 1300);
}

/* Start on button click */
startBtn.addEventListener('click', startShow);

/* Start on first body click (mobile support) */
document.body.addEventListener('click', () => {
  if (!started) startShow();
});

/* Music button – show when content visible, play/pause on click */
const musicBtn = document.getElementById('musicBtn');
if (musicBtn) {
  musicBtn.addEventListener('click', () => {
    if (birthdaySong.paused) {
      birthdaySong.play();
      musicBtn.textContent = '🎵';
    } else {
      birthdaySong.pause();
      musicBtn.textContent = '🔇';
    }
  });
}

/* Replay confetti */
const replayBtn = document.getElementById('replayBtn');
if (replayBtn) {
  replayBtn.addEventListener('click', () => {
    confetti({
      particleCount: 120,
      spread: 160,
      startVelocity: 40,
      origin: { x: 0.5, y: 0.6 },
      colors: ['#ec4899', '#a855f7', '#f472b6', '#fbbf24', '#ffffff'],
    });
  });
}

/* Pause effects when tab not visible */
document.addEventListener('visibilitychange', () => {
  if (document.hidden) {
    birthdaySong.pause();
    intervals.forEach(clearInterval);
    intervals = [];
    started = false;
  }
});

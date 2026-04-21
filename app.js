const API = 'http://localhost:3004/api';

// ── Web Audio ────────────────────────────────────────────────────────────────
function playPopSound(freq = 520, type = 'sine', dur = 0.18) {
  try {
    const ctx  = new (window.AudioContext || window.webkitAudioContext)();
    const osc  = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.connect(gain); gain.connect(ctx.destination);
    osc.type = type;
    osc.frequency.setValueAtTime(freq, ctx.currentTime);
    osc.frequency.exponentialRampToValueAtTime(freq * 1.6, ctx.currentTime + dur);
    gain.gain.setValueAtTime(0.3, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + dur + 0.1);
    osc.start(); osc.stop(ctx.currentTime + dur + 0.1);
  } catch(e) {}
}
function playChime() {
  [440, 550, 660, 880].forEach((f, i) => setTimeout(() => playPopSound(f, 'sine', 0.2), i * 120));
}

// ── Intro ────────────────────────────────────────────────────────────────────
function initIntro() {
  initIntroParticles();

  // STEP 1: letters snake-wave for 2s then reveal subtext + button
  setTimeout(() => {
    document.getElementById('smile-subtext').classList.add('show');
    document.getElementById('click-me-btn').classList.add('show');
  }, 2000);

  const sequence = [
    { emoji: '🙂', text: 'Hmm... are you smiling? 🙂',  delay: 0    },
    { emoji: '😁', text: 'There it is! That smile! 😁',  delay: 900  },
    { emoji: '😍', text: 'You look so amazing! 😍',       delay: 1800 },
    { emoji: '😇', text: 'You are an absolute angel! 😇', delay: 2700 },
  ];

  // STEP 1 → STEP 2
  document.getElementById('click-me-btn').addEventListener('click', () => {
    playPopSound(440);
    document.getElementById('step-smile').style.display   = 'none';
    document.getElementById('step-animate').style.display = 'flex';
    typeSmile('smile-typed-2', '.smile-cursor-2', 'smile-subtext-2', 'click-me-btn-2', 400);
  });

  // STEP 2 → STEP 3
  document.getElementById('click-me-btn-2').addEventListener('click', () => {
    playPopSound(440);
    document.getElementById('step-animate').style.display = 'none';
    document.getElementById('step-emoji').style.display   = 'flex';

    const animEmoji = document.getElementById('anim-emoji');
    const animText  = document.getElementById('anim-text');

    sequence.forEach(({ emoji, text, delay }) => {
      setTimeout(() => {
        playPopSound(380 + Math.random() * 220);
        animEmoji.textContent = emoji;
        animEmoji.classList.remove('pop', 'glow');
        void animEmoji.offsetWidth;
        animEmoji.classList.add('pop');
        animText.style.opacity = '0';
        setTimeout(() => { animText.textContent = text; animText.style.opacity = '1'; }, 200);
      }, delay);
    });

    setTimeout(() => { animEmoji.classList.add('glow'); playChime(); }, 3800);
    setTimeout(() => {
      document.getElementById('step-emoji').style.display = 'none';
      document.getElementById('step-start').style.display = 'flex';
    }, 4600);
  });

  // STEP 4 → main site
  document.getElementById('start-btn').addEventListener('click', () => {
    playChime();
    const audio = document.getElementById('bg-music');
audio.play();
    const intro = document.getElementById('intro-page');
    const main  = document.getElementById('main-site');
    intro.classList.add('slide-out');
    setTimeout(() => {
      intro.style.display = 'none';
      main.classList.add('visible');
      initTyping();
    }, 850);
  });
}

// Type word char by char then reveal subtext + button
function typeSmile(typedId, cursorSel, subtextId, btnId, startDelay) {
  const el     = document.getElementById(typedId);
  const cursor = document.querySelector(cursorSel);
  const word   = 'Smile';
  let i = 0;
  el.textContent = '';
  function typeNext() {
    if (i < word.length) {
      el.textContent += word[i];
      playPopSound(300 + i * 55, 'sine', 0.13);
      i++;
      setTimeout(typeNext, 220);
    } else {
      setTimeout(() => {
        if (cursor) cursor.style.opacity = '0';
        document.getElementById(subtextId).classList.add('show');
        document.getElementById(btnId).classList.add('show');
      }, 500);
    }
  }
  setTimeout(typeNext, startDelay);
}

function initIntroParticles() {
  const container = document.getElementById('intro-particles');
  const emojis = ['💕','🌸','✨','💖','🎈','⭐','🌟','💫','🎀','🌺','🦋','🍀'];
  function create() {
    const p = document.createElement('div');
    p.className = 'intro-particle';
    p.textContent = emojis[Math.floor(Math.random() * emojis.length)];
    p.style.left = Math.random() * 100 + 'vw';
    p.style.fontSize = (0.9 + Math.random() * 1.3) + 'rem';
    const dur = 7 + Math.random() * 10;
    p.style.animationDuration = dur + 's';
    p.style.animationDelay = Math.random() * 3 + 's';
    container.appendChild(p);
    setTimeout(() => p.remove(), (dur + 4) * 1000);
  }
  for (let i = 0; i < 18; i++) create();
  setInterval(create, 1000);
}

// ── Timeline Data ────────────────────────────────────────────────────────────
const TIMELINE = [
  { icon: '🌟', date: 'The Beginning',  title: 'First Meeting',       desc: 'The day our paths crossed and everything changed. A moment I will treasure forever.' },
  { icon: '😂', date: 'Unforgettable',  title: 'Our Funniest Day',    desc: 'That day we laughed until our stomachs hurt. Pure joy, pure friendship.' },
  { icon: '🌊', date: 'Adventure',      title: 'Best Trip Together',  desc: 'Exploring the world side by side, making memories that will last a lifetime.' },
  { icon: '💪', date: 'Hard Times',     title: 'When You Were There', desc: 'You showed up when it mattered most. That is the mark of a true friend.' },
  { icon: '🎉', date: 'Celebration',    title: 'Milestones Together', desc: 'Every achievement felt sweeter because you were there to celebrate with me.' },
  { icon: '🎂', date: 'Today',          title: 'Your Special Day',    desc: 'And now we celebrate YOU — the most wonderful person in my world.' }
];

// ── Init ─────────────────────────────────────────────────────────────────────
window.addEventListener('DOMContentLoaded', () => {
  initLoader();
  initCursor();
  initParticles();
  initTheme();
  initTimeline();
  loadSiteData();
  initGallery();
  initWishes();
  initSurprise();
  initCakePopup();
  initScrollAnimations();
  initNavbar();
  initIntro();
});

// ── Loader ───────────────────────────────────────────────────────────────────
function initLoader() {
  setTimeout(() => document.getElementById('loader').classList.add('hidden'), 2500);
}

// ── Custom Cursor ────────────────────────────────────────────────────────────
function initCursor() {
  const cursor = document.getElementById('cursor');
  const trail  = document.getElementById('cursor-trail');
  let tx = 0, ty = 0, cx = 0, cy = 0;
  document.addEventListener('mousemove', e => {
    tx = e.clientX; ty = e.clientY;
    cursor.style.left = tx + 'px'; cursor.style.top = ty + 'px';
  });
  (function animateTrail() {
    cx += (tx - cx) * 0.12; cy += (ty - cy) * 0.12;
    trail.style.left = cx + 'px'; trail.style.top = cy + 'px';
    requestAnimationFrame(animateTrail);
  })();
  document.querySelectorAll('a, button, .gallery-item, .upload-label').forEach(el => {
    el.addEventListener('mouseenter', () => { cursor.style.transform = 'translate(-50%,-50%) scale(2)'; });
    el.addEventListener('mouseleave', () => { cursor.style.transform = 'translate(-50%,-50%) scale(1)'; });
  });
}

// ── Floating Particles ───────────────────────────────────────────────────────
function initParticles() {
  const container = document.getElementById('particles-container');
  const emojis = ['💕','🌸','✨','💖','🎈','⭐','🌟','💫','🎀','🌺'];
  function createParticle() {
    const p = document.createElement('div');
    p.className = 'particle';
    p.textContent = emojis[Math.floor(Math.random() * emojis.length)];
    p.style.left = Math.random() * 100 + 'vw';
    p.style.fontSize = (0.8 + Math.random() * 1.2) + 'rem';
    const dur = 8 + Math.random() * 12;
    p.style.animationDuration = dur + 's';
    p.style.animationDelay = Math.random() * 5 + 's';
    container.appendChild(p);
    setTimeout(() => p.remove(), (dur + 5) * 1000);
  }
  for (let i = 0; i < 15; i++) createParticle();
  setInterval(createParticle, 1200);
}

// ── Theme ────────────────────────────────────────────────────────────────────
function initTheme() {
  const btn = document.getElementById('theme-toggle');
  setTheme(localStorage.getItem('theme') || 'light');
  btn.addEventListener('click', () => {
    setTheme(document.documentElement.getAttribute('data-theme') === 'dark' ? 'light' : 'dark');
  });
}
function setTheme(theme) {
  document.documentElement.setAttribute('data-theme', theme);
  localStorage.setItem('theme', theme);
  document.querySelector('#theme-toggle i').className = theme === 'dark' ? 'fas fa-sun' : 'fas fa-moon';
}

// ── Typing Effect (hero) ─────────────────────────────────────────────────────
function initTyping() {
  const el = document.getElementById('typed-text');
  const phrases = [
    "You make every day brighter just by being you ✨",
    "The world is better because you're in it 🌸",
    "Wishing you all the joy your heart can hold 💖",
    "Today is YOUR day — celebrate every bit of you! 🎉"
  ];
  let pi = 0, ci = 0, deleting = false;
  function type() {
    const phrase = phrases[pi];
    if (!deleting) {
      el.textContent = phrase.slice(0, ++ci);
      if (ci === phrase.length) { deleting = true; setTimeout(type, 2000); return; }
    } else {
      el.textContent = phrase.slice(0, --ci);
      if (ci === 0) { deleting = false; pi = (pi + 1) % phrases.length; }
    }
    setTimeout(type, deleting ? 40 : 80);
  }
  type();
}

// ── Load Site Data ───────────────────────────────────────────────────────────
async function loadSiteData() {
  try {
    const res = await fetch(`${API}/site-data`);
    const { messages, gallery } = await res.json();
    document.getElementById('hero-friend-name').textContent     = messages.friendName;
    document.getElementById('special-message-text').textContent = messages.specialMessage;
    document.getElementById('your-name-display').textContent    = messages.yourName;
    document.getElementById('footer-name').textContent          = messages.yourName;
    document.getElementById('footer-friend-name').textContent   = messages.friendName;
    document.title = `Happy Birthday ${messages.friendName} 🎂`;
    const msgEl = document.getElementById('special-message-text');
    const obs = new IntersectionObserver(entries => {
      if (entries[0].isIntersecting) { msgEl.classList.add('visible'); obs.disconnect(); }
    }, { threshold: 0.3 });
    obs.observe(msgEl);
    renderGallery(gallery);
  } catch (e) {
    const msgEl = document.getElementById('special-message-text');
    msgEl.textContent = 'Many more happy returns of the day, dear friend 💕✨ You are truly special, and I wish you endless happiness, love, and beautiful moments always 💖 I feel lucky to have you in my life — you mean everything to me 💕 May your life be filled with happiness, love, and endless joy… God bless you ra sumuuuu 💫 Your smile is my favorite happiness, and your presence makes everything brighter 🌸 No matter what happens, I will always stand by your side and cherish our bond forever 💞 May this year bring you closer to all your dreams and fill your heart with pure peace and love 💝';
    msgEl.classList.add('visible');
  }
}

// ── Gallery ──────────────────────────────────────────────────────────────────
function initGallery() {
  const fileInput  = document.getElementById('file-input');
  const uploadArea = document.getElementById('upload-area');
  document.getElementById('upload-btn').addEventListener('click', uploadImage);
  uploadArea.addEventListener('dragover', e => { e.preventDefault(); uploadArea.classList.add('drag-over'); });
  uploadArea.addEventListener('dragleave', () => uploadArea.classList.remove('drag-over'));
  uploadArea.addEventListener('drop', e => { e.preventDefault(); uploadArea.classList.remove('drag-over'); fileInput.files = e.dataTransfer.files; });
  document.getElementById('modal-close').addEventListener('click', closeModal);
  document.getElementById('modal-overlay').addEventListener('click', closeModal);
  document.addEventListener('keydown', e => { if (e.key === 'Escape') closeModal(); });
}

async function uploadImage() {
  const fileInput = document.getElementById('file-input');
  const caption   = document.getElementById('caption-input').value;
  if (!fileInput.files.length) return alert('Please select an image first!');
  const formData = new FormData();
  formData.append('image', fileInput.files[0]);
  formData.append('caption', caption);
  try {
    const res  = await fetch(`${API}/gallery/upload`, { method: 'POST', body: formData });
    const data = await res.json();
    if (data.success) { addGalleryItem(data.image); fileInput.value = ''; document.getElementById('caption-input').value = ''; }
  } catch (e) { alert('Upload failed. Make sure the server is running!'); }
}

function renderGallery(images) {
  const grid = document.getElementById('gallery-grid');
  const empty = document.getElementById('gallery-empty');
  const meta  = document.getElementById('gallery-meta');
  const count = document.getElementById('photo-count');
  grid.innerHTML = '';
  if (images.length === 0) {
    grid.appendChild(createEmptyState());
    if (meta) meta.style.display = 'none';
  } else {
    if (meta) { meta.style.display = 'block'; count.textContent = images.length; }
    images.forEach((img, i) => addGalleryItem(img, i + 1));
  }
}

function createEmptyState() {
  const div = document.createElement('div');
  div.className = 'gallery-empty'; div.id = 'gallery-empty';
  div.innerHTML = '<div class="empty-emoji">🖼️</div><p>No memories yet — upload your first photo! 💕</p>';
  return div;
}

function addGalleryItem(img, num) {
  const grid = document.getElementById('gallery-grid');
  // remove empty state if present
  const empty = document.getElementById('gallery-empty');
  if (empty) empty.remove();
  // update count
  const meta  = document.getElementById('gallery-meta');
  const count = document.getElementById('photo-count');
  if (meta) { meta.style.display = 'block'; count.textContent = grid.querySelectorAll('.gallery-item').length + 1; }

  const item = document.createElement('div');
  item.className = 'gallery-item'; item.dataset.id = img.id;
  item.innerHTML = `
    <img src="${img.url}" alt="${img.caption || 'Memory'}" loading="lazy" />
    <div class="gallery-overlay">
      <span class="gallery-caption">${img.caption || '💕'}</span>
    </div>
    <div class="gallery-expand"><i class="fas fa-expand"></i></div>
    <div class="gallery-num">#${num || grid.querySelectorAll('.gallery-item').length}</div>
    <button class="gallery-delete" title="Delete"><i class="fas fa-trash"></i></button>
  `;
  item.querySelector('img').addEventListener('click', () => openModal(img.url, img.caption));
  item.querySelector('.gallery-expand').addEventListener('click', () => openModal(img.url, img.caption));
  item.querySelector('.gallery-delete').addEventListener('click', e => { e.stopPropagation(); deleteImage(img.id, item); });
  grid.appendChild(item);
}

async function deleteImage(id, el) {
  if (!confirm('Remove this memory?')) return;
  try { await fetch(`${API}/gallery/${id}`, { method: 'DELETE' }); } catch(e) {}
  el.style.transform = 'scale(0)'; el.style.opacity = '0';
  setTimeout(() => el.remove(), 400);
}

function openModal(url, caption) {
  document.getElementById('modal-img').src = url;
  document.getElementById('modal-caption').textContent = caption || '';
  document.getElementById('modal').classList.add('open');
  document.body.style.overflow = 'hidden';
}
function closeModal() {
  document.getElementById('modal').classList.remove('open');
  document.body.style.overflow = '';
}

// ── Timeline ─────────────────────────────────────────────────────────────────
function initTimeline() {
  const container = document.getElementById('timeline-container');
  TIMELINE.forEach(item => {
    const el = document.createElement('div');
    el.className = 'timeline-item';
    el.innerHTML = `
      <div class="timeline-icon">${item.icon}</div>
      <div class="timeline-card">
        <div class="timeline-date">${item.date}</div>
        <div class="timeline-title">${item.title}</div>
        <div class="timeline-desc">${item.desc}</div>
      </div>
    `;
    container.appendChild(el);
  });
  const obs = new IntersectionObserver(entries => {
    entries.forEach(e => { if (e.isIntersecting) e.target.classList.add('visible'); });
  }, { threshold: 0.2 });
  document.querySelectorAll('.timeline-item').forEach(el => obs.observe(el));
}

// ── Cake Cutting ──────────────────────────────────────────────────────────────────
function initCakePopup() {
  const popup     = document.getElementById('cake-popup');
  const closeBtn  = document.getElementById('cake-popup-close');
  const knifeBtn  = document.getElementById('knife-btn');
  const cake3d    = document.getElementById('cake3d');
  const cakeHint  = document.getElementById('cake-hint');
  const blowHint  = document.getElementById('blow-hint');
  const phaseCake = document.getElementById('phase-cake');
  const phaseGift = document.getElementById('phase-gift');
  const gift3d    = document.getElementById('gift3d');
  const giftHint  = document.getElementById('gift-hint');
  const giftMsg   = document.getElementById('gift-msg');
  const candles   = document.querySelectorAll('.candle');
  let cut = false, blown = 0;

  function openPopup() {
    cut = false; blown = 0;
    candles.forEach(c => c.classList.remove('blown'));
    cake3d.classList.remove('cut');
    knifeBtn.classList.remove('cutting');
    cakeHint.classList.remove('hidden');
    blowHint.classList.add('hidden');
    phaseCake.classList.remove('hidden');
    phaseGift.classList.add('hidden');
    gift3d.classList.remove('open');
    giftMsg.classList.add('hidden');
    giftHint.classList.remove('hidden');
    popup.classList.add('open');
  }

  document.getElementById('nav-cake-btn').addEventListener('click', e => { e.preventDefault(); openPopup(); });
  window.showCakePopup = openPopup;

  // Knife click → cut cake
  knifeBtn.addEventListener('click', () => {
    if (cut) return; cut = true;
    knifeBtn.classList.add('cutting');
    setTimeout(() => cake3d.classList.add('cut'), 400);
    playChime(); cakeConfetti(120);
    setTimeout(() => { cakeHint.classList.add('hidden'); blowHint.classList.remove('hidden'); }, 800);
  });

  // Candle click → blow out
  candles.forEach(c => {
    c.addEventListener('click', () => {
      if (!cut || c.classList.contains('blown')) return;
      c.classList.add('blown');
      const s = document.createElement('span');
      s.style.cssText = 'position:absolute;top:-30px;left:50%;transform:translateX(-50%);font-size:1rem;animation:smokeRise 1s ease forwards;pointer-events:none';
      s.textContent = '💨'; c.appendChild(s);
      setTimeout(() => s.remove(), 1100);
      playPopSound(160 + Math.random() * 80, 'sine', 0.3);
      cakeConfetti(25); blown++;
      if (blown === candles.length) {
        blowHint.classList.add('hidden');
        cakeConfetti(220); playChime();
        setTimeout(() => { phaseCake.classList.add('hidden'); phaseGift.classList.remove('hidden'); }, 1400);
      }
    });
  });

  // Gift click → open
  gift3d.addEventListener('click', () => {
    if (gift3d.classList.contains('open')) return;
    gift3d.classList.add('open');
    giftHint.classList.add('hidden');
    playChime(); cakeConfetti(200);
    setTimeout(() => giftMsg.classList.remove('hidden'), 800);
  });

  document.getElementById('cake-done-btn').addEventListener('click', () => popup.classList.remove('open'));
  closeBtn.addEventListener('click', () => popup.classList.remove('open'));
  document.addEventListener('keydown', e => { if (e.key === 'Escape') popup.classList.remove('open'); });
}

function cakeConfetti(count = 120) {
  const canvas = document.getElementById('cake-confetti');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  canvas.width = canvas.offsetWidth || window.innerWidth;
  canvas.height = canvas.offsetHeight || window.innerHeight;
  const colors = ['#f093fb','#f5576c','#ffd200','#a29bfe','#fd79a8','#00cec9','#55efc4','#fdcb6e','#e17055','#74b9ff','#fff'];
  const pieces = Array.from({length: count}, () => ({
    x: Math.random() * canvas.width, y: -20 - Math.random() * 150,
    w: 5 + Math.random() * 10, h: 5 + Math.random() * 10,
    color: colors[Math.floor(Math.random() * colors.length)],
    circle: Math.random() > 0.6,
    vx: (Math.random() - 0.5) * 6, vy: 1.5 + Math.random() * 4,
    rot: Math.random() * 360, rotV: (Math.random() - 0.5) * 12,
    alpha: 1, wobble: Math.random() * Math.PI * 2
  }));
  let frame;
  function draw() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    let alive = false;
    pieces.forEach(p => {
      p.wobble += 0.06; p.x += p.vx + Math.sin(p.wobble); p.y += p.vy;
      p.rot += p.rotV; p.vy += 0.06; p.alpha = Math.max(0, p.alpha - 0.005);
      if (p.y < canvas.height + 20) alive = true;
      ctx.save(); ctx.globalAlpha = p.alpha;
      ctx.translate(p.x, p.y); ctx.rotate(p.rot * Math.PI / 180);
      ctx.fillStyle = p.color;
      if (p.circle) { ctx.beginPath(); ctx.arc(0,0,p.w/2,0,Math.PI*2); ctx.fill(); }
      else ctx.fillRect(-p.w/2, -p.h/2, p.w, p.h);
      ctx.restore();
    });
    if (alive) frame = requestAnimationFrame(draw);
    else ctx.clearRect(0, 0, canvas.width, canvas.height);
  }
  if (frame) cancelAnimationFrame(frame);
  draw();
}

// ── Wishes Overlay (FIXED)
function initWishes() {
  const overlay  = document.getElementById('wishes-overlay');
  const openBtn  = document.getElementById('wish-btn');
  const closeBtn = document.getElementById('wishes-close');

  if (!overlay || !openBtn || !closeBtn) return;

  openBtn.addEventListener('click', () => {
    overlay.classList.add('open');
    document.body.style.overflow = 'hidden';
    launchConfetti();
    playChime();
  });

  closeBtn.addEventListener('click', closeWishes);

  const bg = overlay.querySelector('.wishes-bg');
  if (bg) bg.addEventListener('click', closeWishes);

  document.addEventListener('keydown', e => {
    if (e.key === 'Escape') closeWishes();
  });
}

function closeWishes() {
  const overlay = document.getElementById('wishes-overlay');
  if (overlay) overlay.classList.remove('open');
  document.body.style.overflow = '';
}

// ── Surprise ──────────────────────────────────────────────────────────────────
function initSurprise() {
  document.getElementById('surprise-btn').addEventListener('click', () => {
    document.getElementById('surprise-message').classList.add('show');
    document.getElementById('surprise-btn').style.display = 'none';
    launchConfetti();
  });
}

// ── Confetti ──────────────────────────────────────────────────────────────────
function launchConfetti() {
  const canvas = document.getElementById('confetti-canvas');
  const ctx = canvas.getContext('2d');
  canvas.width = window.innerWidth; canvas.height = window.innerHeight;
  const pieces = [];
  const colors = ['#f093fb','#f5576c','#ffeaa7','#a29bfe','#fd79a8','#fdcb6e','#6c5ce7','#00cec9'];
  const emojis = ['🎉','🎊','💕','✨','🌸','⭐'];
  for (let i = 0; i < 180; i++) {
    pieces.push({
      x: Math.random() * canvas.width, y: -20,
      w: 8 + Math.random() * 12, h: 8 + Math.random() * 12,
      color: colors[Math.floor(Math.random() * colors.length)],
      emoji: Math.random() > 0.7 ? emojis[Math.floor(Math.random() * emojis.length)] : null,
      vx: (Math.random() - 0.5) * 6, vy: 2 + Math.random() * 5,
      rot: Math.random() * 360, rotV: (Math.random() - 0.5) * 8, alpha: 1
    });
  }
  let frame;
  function draw() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    let alive = false;
    pieces.forEach(p => {
      p.x += p.vx; p.y += p.vy; p.rot += p.rotV;
      if (p.y < canvas.height + 50) { alive = true; p.alpha = Math.max(0, p.alpha - 0.005); }
      ctx.save(); ctx.globalAlpha = p.alpha;
      ctx.translate(p.x, p.y); ctx.rotate(p.rot * Math.PI / 180);
      if (p.emoji) { ctx.font = p.w + 'px serif'; ctx.fillText(p.emoji, -p.w/2, p.h/2); }
      else { ctx.fillStyle = p.color; ctx.fillRect(-p.w/2, -p.h/2, p.w, p.h); }
      ctx.restore();
    });
    if (alive) frame = requestAnimationFrame(draw);
    else ctx.clearRect(0, 0, canvas.width, canvas.height);
  }
  if (frame) cancelAnimationFrame(frame);
  draw();
}

// ── Music Player ──────────────────────────────────────────────────────────────
document.getElementById('play-pause-btn').addEventListener('click', toggleMusic);
document.getElementById('music-toggle').addEventListener('click', toggleMusic);
function toggleMusic() {
  const audio = document.getElementById('bg-music');
  const btn   = document.getElementById('play-pause-btn');
  const disc  = document.getElementById('music-disc');
  const icon  = document.querySelector('#music-toggle i');
  if (audio.paused) {
    audio.play().catch(() => {});
    btn.innerHTML = '<i class="fas fa-pause"></i>'; icon.className = 'fas fa-pause';
    disc.classList.add('spinning');
  } else {
    audio.pause();
    btn.innerHTML = '<i class="fas fa-play"></i>'; icon.className = 'fas fa-music';
    disc.classList.remove('spinning');
  }
}
document.getElementById('bg-music').addEventListener('timeupdate', function () {
  if (!this.duration) return;
  document.getElementById('progress-fill').style.width = (this.currentTime / this.duration * 100) + '%';
  const m = Math.floor(this.currentTime / 60);
  const s = Math.floor(this.currentTime % 60).toString().padStart(2, '0');
  document.getElementById('music-time').textContent = `${m}:${s}`;
});

// ── Scroll Animations ─────────────────────────────────────────────────────────
function initScrollAnimations() {
  const obs = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (e.isIntersecting) { e.target.style.opacity = '1'; e.target.style.transform = 'translateY(0)'; }
    });
  }, { threshold: 0.1 });
  document.querySelectorAll('.section-header, .message-container, .surprise-content').forEach(el => {
    el.style.opacity = '0'; el.style.transform = 'translateY(40px)';
    el.style.transition = 'opacity 0.7s ease, transform 0.7s ease';
    obs.observe(el);
  });
}

// ── Navbar ────────────────────────────────────────────────────────────────────
function initNavbar() {
  window.addEventListener('scroll', () => {
    document.getElementById('navbar').style.background = window.scrollY > 50 ? 'var(--surface2)' : 'var(--glass)';
  });
}

// ── Resize ────────────────────────────────────────────────────────────────────
window.addEventListener('resize', () => {
  const c = document.getElementById('confetti-canvas');
  c.width = window.innerWidth; c.height = window.innerHeight;
});

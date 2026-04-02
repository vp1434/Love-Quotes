/* script.js - Global Interactions & Animations */

document.addEventListener('DOMContentLoaded', () => {
  initCursor();
  initMobileMenu();
  initBackgroundAnimation();
  initFloatingElements();
  initFooterHearts();
});

// === Custom Cursor ===
function initCursor() {
  const cursor = document.getElementById('cursor');
  if (!cursor) return;

  // Only show cursor on devices with hover capability
  if (window.matchMedia('(hover: hover)').matches) {
    document.body.classList.add('has-custom-cursor');
    document.addEventListener('mousemove', e => {
      cursor.style.left = e.clientX + 'px';
      cursor.style.top = e.clientY + 'px';
      spawnTrailHeart(e.clientX, e.clientY);
    });
    
    // Show normal cursor on interactive elements
    const interactiveElements = 'input, textarea, button, a, select, [contenteditable]';
    document.addEventListener('mouseover', (e) => {
      if (e.target.matches(interactiveElements)) {
        document.body.style.cursor = 'auto';
      }
    });
    document.addEventListener('mouseout', (e) => {
      if (e.target.matches(interactiveElements)) {
        document.body.style.cursor = 'none';
      }
    });
  }
}

let trailTimer = 0;
function spawnTrailHeart(x, y) {
  if (Date.now() - trailTimer < 80) return;
  trailTimer = Date.now();
  const el = document.createElement('div');
  el.className = 'trail-heart';
  el.textContent = ['💕','💗','💖','💓','✨'][Math.floor(Math.random()*5)];
  el.style.left = (x + (Math.random()-0.5)*20) + 'px';
  el.style.top = (y + (Math.random()-0.5)*20) + 'px';
  document.body.appendChild(el);
  setTimeout(() => el.remove(), 800);
}

// === Mobile Menu ===
function initMobileMenu() {
  const toggle = document.querySelector('.menu-toggle');
  const navLinks = document.querySelector('.nav-links');
  
  if (toggle && navLinks) {
    toggle.addEventListener('click', (e) => {
      e.stopPropagation();
      navLinks.classList.toggle('open');
    });

    // Close menu when clicking outside
    document.addEventListener('click', () => {
      navLinks.classList.remove('open');
    });

    // Close menu when clicking on a link
    navLinks.querySelectorAll('.nav-link').forEach(link => {
      link.addEventListener('click', () => {
        navLinks.classList.remove('open');
      });
    });
  }
}

// === Floating Background Animations ===
function initFloatingElements() {
  // Bubbles
  function createBubble() {
    const b = document.createElement('div');
    b.className = 'bubble';
    const size = 15 + Math.random() * 35;
    b.style.width = size + 'px';
    b.style.height = size + 'px';
    b.style.left = Math.random() * 100 + 'vw';
    b.style.bottom = '-50px';
    b.style.animation = `floatBubble ${6 + Math.random() * 8}s linear infinite`;
    b.style.animationDelay = `${Math.random() * 4}s`;
    document.body.appendChild(b);
    setTimeout(() => b.remove(), 16000);
  }
  setInterval(createBubble, 800);

  // Floating Emojis
  const floatEmojis = ['❤','💕','💗','💖','🌸','🌺','🌷','✿','❀','💐','🌼','💓'];
  function createFloat() {
    const el = document.createElement('div');
    el.className = 'float-el';
    el.textContent = floatEmojis[Math.floor(Math.random() * floatEmojis.length)];
    el.style.left = Math.random() * 100 + 'vw';
    el.style.bottom = '-50px';
    el.style.fontSize = (14 + Math.random() * 18) + 'px';
    const dur = 7 + Math.random() * 8;
    el.style.animation = `floatUp ${dur}s linear infinite`;
    el.style.animationDelay = (Math.random() * 3) + 's';
    document.body.appendChild(el);
    setTimeout(() => el.remove(), (dur + 3) * 1000);
  }
  setInterval(createFloat, 600);
}

// === Canvas Background (rotating hearts + flowers) ===
function initBackgroundAnimation() {
  const canvas = document.getElementById('bg-canvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  let W, H;
  
  function resize() { 
    W = canvas.width = window.innerWidth; 
    H = canvas.height = window.innerHeight; 
  }
  resize();
  window.addEventListener('resize', resize);

  const bgItems = [];
  for (let i = 0; i < 18; i++) {
    bgItems.push({
      x: Math.random() * window.innerWidth,
      y: Math.random() * window.innerHeight,
      size: 20 + Math.random() * 30,
      speed: 0.2 + Math.random() * 0.4,
      angle: Math.random() * Math.PI * 2,
      rotSpeed: (Math.random() - 0.5) * 0.015,
      type: Math.random() > 0.5 ? 'heart' : 'flower',
      emoji: Math.random() > 0.5 ? '❤' : (Math.random() > 0.5 ? '🌸' : '🌺'),
      alpha: 0.06 + Math.random() * 0.1
    });
  }

  function drawHeart(ctx, x, y, size, alpha) {
    ctx.save();
    ctx.globalAlpha = alpha;
    ctx.fillStyle = '#e91e8c';
    ctx.beginPath();
    ctx.moveTo(x, y + size * 0.3);
    ctx.bezierCurveTo(x, y, x - size * 0.5, y, x - size * 0.5, y + size * 0.3);
    ctx.bezierCurveTo(x - size * 0.5, y + size * 0.6, x, y + size * 0.85, x, y + size);
    ctx.bezierCurveTo(x, y + size * 0.85, x + size * 0.5, y + size * 0.6, x + size * 0.5, y + size * 0.3);
    ctx.bezierCurveTo(x + size * 0.5, y, x, y, x, y + size * 0.3);
    ctx.fill();
    ctx.restore();
  }

  function drawFlower(ctx, x, y, size, alpha) {
    ctx.save();
    ctx.globalAlpha = alpha;
    const petals = 6;
    for (let i = 0; i < petals; i++) {
      const angle = (i / petals) * Math.PI * 2;
      ctx.fillStyle = '#f06292';
      ctx.beginPath();
      ctx.ellipse(x + Math.cos(angle) * size * 0.4, y + Math.sin(angle) * size * 0.4, size * 0.28, size * 0.15, angle, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.fillStyle = '#fff176';
    ctx.beginPath();
    ctx.arc(x, y, size * 0.18, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }

  let t = 0;
  function animateBg() {
    ctx.clearRect(0, 0, W, H);
    t += 0.008;
    bgItems.forEach(item => {
      item.angle += item.rotSpeed;
      item.y -= item.speed;
      if (item.y + item.size < -50) item.y = H + 50;
      ctx.save();
      ctx.translate(item.x + Math.sin(t + item.angle) * 15, item.y);
      ctx.rotate(item.angle);
      if (item.type === 'heart') {
        drawHeart(ctx, -item.size / 2, -item.size / 2, item.size, item.alpha);
      } else {
        drawFlower(ctx, 0, 0, item.size, item.alpha);
      }
      ctx.restore();
    });
    requestAnimationFrame(animateBg);
  }
  animateBg();
}

// === Footer Hearts ===
function initFooterHearts() {
  const footerHearts = document.getElementById("footerHearts");
  if (!footerHearts) return;
  const hearts = ["❤","💕","🌸","💗","✨"];
  hearts.forEach(h => {
    const s = document.createElement("span");
    s.textContent = h;
    footerHearts.appendChild(s);
  });
}

// === Helper: Celebration burst ===
function launchCelebration() {
  const celebEmojis = ['💕','❤','💖','🌸','✨','💗','🌺','💐'];
  for (let i = 0; i < 18; i++) {
    setTimeout(() => {
      const el = document.createElement('div');
      el.style.cssText = `position:fixed;font-size:${18+Math.random()*16}px;left:${Math.random()*100}vw;top:${50+Math.random()*40}vh;pointer-events:none;z-index:9997;animation:trailFade 1.2s ease forwards;`;
      el.textContent = celebEmojis[Math.floor(Math.random() * celebEmojis.length)];
      document.body.appendChild(el);
      setTimeout(() => el.remove(), 1300);
    }, i * 70);
  }
}

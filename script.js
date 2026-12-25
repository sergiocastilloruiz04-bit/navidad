/* ==========================================================================
   Lógica e Interacción Navideña - Carta para Ana
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
  // Inicialización de componentes
  initSnowEffect();
  initEnvelopeInteraction();
  initGrinchTracker();
});

/* --------------------------------------------------------------------------
   1. Efecto de Nieve Cayendo (Canvas)
   -------------------------------------------------------------------------- */
function initSnowEffect() {
  const canvas = document.getElementById('snow-canvas');
  if (!canvas) return;

  const ctx = canvas.getContext('2d');
  let width = (canvas.width = window.innerWidth);
  let height = (canvas.height = window.innerHeight);

  const numFlakes = Math.min(Math.floor(width / 10), 100);
  const flakes = [];

  class Snowflake {
    constructor() {
      this.reset();
    }

    reset() {
      this.x = Math.random() * width;
      this.y = Math.random() * -height;
      this.radius = Math.random() * 3 + 1;
      this.speedY = Math.random() * 1.5 + 0.8;
      this.speedX = Math.random() * 0.8 - 0.4;
      this.opacity = Math.random() * 0.7 + 0.3;
    }

    update() {
      this.y += this.speedY;
      this.x += this.speedX;

      if (this.y > height) {
        this.reset();
        this.y = 0;
      }

      if (this.x > width || this.x < 0) {
        this.x = (this.x + width) % width;
      }
    }

    draw() {
      ctx.beginPath();
      ctx.arc(this.x, this.y, this.radius, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(255, 255, 255, ${this.opacity})`;
      ctx.fill();
    }
  }

  for (let i = 0; i < numFlakes; i++) {
    flakes.push(new Snowflake());
  }

  function animate() {
    ctx.clearRect(0, 0, width, height);
    flakes.forEach((flake) => {
      flake.update();
      flake.draw();
    });
    requestAnimationFrame(animate);
  }

  animate();

  window.addEventListener('resize', () => {
    width = canvas.width = window.innerWidth;
    height = canvas.height = window.innerHeight;
  });
}

/* --------------------------------------------------------------------------
   2. Interacción del Sobre y Apertura de la Carta
   -------------------------------------------------------------------------- */
function initEnvelopeInteraction() {
  const wrapper = document.getElementById('envelope-wrapper');
  const btnOpen = document.getElementById('btn-open');
  const waxSeal = document.getElementById('wax-seal');

  if (!wrapper || !btnOpen) return;

  function openLetter() {
    if (wrapper.classList.contains('open')) return;
    
    wrapper.classList.add('open');
    playMagicalChimeSound();
    triggerSparkles();

    // Desplazamiento suave para centrar la carta en dispositivos móviles
    setTimeout(() => {
      const letter = document.getElementById('letter');
      if (letter) {
        letter.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    }, 400);
  }

  btnOpen.addEventListener('click', openLetter);
  if (waxSeal) {
    waxSeal.addEventListener('click', openLetter);
  }
}

/* --------------------------------------------------------------------------
   3. Efecto Sonoro Mágico (Web Audio API - Sin archivos externos)
   -------------------------------------------------------------------------- */
function playMagicalChimeSound() {
  try {
    const AudioContext = window.AudioContext || window.webkitAudioContext;
    if (!AudioContext) return;
    
    const ctx = new AudioContext();
    const notes = [523.25, 659.25, 783.99, 1046.50, 1318.51]; // C5, E5, G5, C6, E6
    
    notes.forEach((freq, index) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      
      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, ctx.currentTime + index * 0.08);
      
      gain.gain.setValueAtTime(0, ctx.currentTime + index * 0.08);
      gain.gain.linearRampToValueAtTime(0.15, ctx.currentTime + index * 0.08 + 0.02);
      gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + index * 0.08 + 0.6);
      
      osc.connect(gain);
      gain.connect(ctx.destination);
      
      osc.start(ctx.currentTime + index * 0.08);
      osc.stop(ctx.currentTime + index * 0.08 + 0.65);
    });
  } catch (e) {
    console.log('Audio no interactuado aún o no soportado:', e);
  }
}

/* --------------------------------------------------------------------------
   4. Ráfaga de Destellos y Partículas al Abrir
   -------------------------------------------------------------------------- */
function triggerSparkles() {
  const container = document.querySelector('.container');
  if (!container) return;

  const icons = ['✨', '❄️', '🎁', '⭐', '🎄'];

  for (let i = 0; i < 25; i++) {
    const particle = document.createElement('div');
    particle.className = 'sparkle-particle';
    particle.textContent = icons[Math.floor(Math.random() * icons.length)];
    
    const startX = window.innerWidth / 2 + (Math.random() * 200 - 100);
    const startY = 300 + (Math.random() * 100 - 50);

    particle.style.cssText = `
      position: fixed;
      left: ${startX}px;
      top: ${startY}px;
      font-size: ${Math.random() * 1.5 + 1}rem;
      pointer-events: none;
      z-index: 99;
      transition: transform 1.2s cubic-bezier(0.1, 0.8, 0.3, 1), opacity 1.2s ease;
      opacity: 1;
    `;

    document.body.appendChild(particle);

    requestAnimationFrame(() => {
      const destX = (Math.random() - 0.5) * 350;
      const destY = -Math.random() * 250 - 50;
      particle.style.transform = `translate(${destX}px, ${destY}px) scale(${Math.random() * 0.5 + 0.8}) rotate(${Math.random() * 360}deg)`;
      particle.style.opacity = '0';
    });

    setTimeout(() => particle.remove(), 1300);
  }
}

/* --------------------------------------------------------------------------
   5. Rastreador de la Misión del Grinch (Estados Graciosos)
   -------------------------------------------------------------------------- */
function initGrinchTracker() {
  const trackerStatus = document.getElementById('tracker-status');
  const btnUpdate = document.getElementById('btn-update-tracker');

  if (!trackerStatus || !btnUpdate) return;

  const statusList = [
    "📍 Papá Noel está tirándole bolas de nieve gigantes al Grinch en los Pirineos...",
    "🛷 ¡Rodolfo acaba de activar el turbo-óxido nitroso del trineo!",
    "🔍 Los duendes han acorralado al Grinch cerca del árbol de Navidad gigante...",
    "🎁 ¡El Grinch ha soltado el primer paquete! Recuperando regalo #1...",
    "🍪 Papá Noel ha hecho una pausa rápida para comerse una galleta de jengibre y tomar impulso...",
    "✨ ¡Victoria inminente! El Grinch está acorralado y pidiendo perdón..."
  ];

  let currentIndex = 0;

  btnUpdate.addEventListener('click', () => {
    currentIndex = (currentIndex + 1) % statusList.length;
    
    trackerStatus.style.opacity = '0';
    setTimeout(() => {
      trackerStatus.innerHTML = `📍 <em>${statusList[currentIndex]}</em>`;
      trackerStatus.style.opacity = '1';
    }, 200);

    playClickChime();
  });
}

function playClickChime() {
  try {
    const AudioContext = window.AudioContext || window.webkitAudioContext;
    if (!AudioContext) return;
    const ctx = new AudioContext();
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();

    osc.type = 'sine';
    osc.frequency.setValueAtTime(880, ctx.currentTime); // A5
    gain.gain.setValueAtTime(0.08, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.15);

    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start();
    osc.stop(ctx.currentTime + 0.15);
  } catch (e) {}
}

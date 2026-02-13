/* © JOTA GIANDEM - Código libre no comercial */

let experienceStarted = false;

/* ===================== */
/* 🚀 INICIO POR USUARIO */
/* ===================== */
function startByUser() {
  if (experienceStarted) return;
  experienceStarted = true;

  const startScreen = document.getElementById('start-screen');
  if (startScreen) startScreen.remove();

  // 🎵 Música
  const audio = document.getElementById('bg-music');
  audio.volume = 0.7;
  audio.loop = true;
  audio.play().catch(() => {});

  // ✍️ Texto
  showDedicationText();

  // 🌸 Pétalos
  startFloatingObjects();

  // ⏱️ Contador
  showCountdown();

  // 🌳 Árbol
  startExperience();
}

document.addEventListener('click', startByUser, { once: true });
document.addEventListener('touchstart', startByUser, { once: true });

/* ===================== */
/* 🌳 ÁRBOL */
/* ===================== */
function startExperience() {
  fetch('Img/treelove.svg')
    .then(res => res.text())
    .then(svgText => {
      const container = document.getElementById('tree-container');
      container.innerHTML = svgText;
      const svg = container.querySelector('svg');

      const paths = [...svg.querySelectorAll('path')];
      paths.forEach(p => {
        const len = p.getTotalLength();
        p.style.strokeDasharray = len;
        p.style.strokeDashoffset = len;
        p.style.fillOpacity = 0;
      });

      setTimeout(() => {
        paths.forEach((p,i) => {
          p.style.transition = `stroke-dashoffset 1.2s ${i*0.08}s, fill-opacity 0.5s`;
          p.style.strokeDashoffset = 0;
          setTimeout(()=>p.style.fillOpacity=1,1200+i*80);
        });

        setTimeout(() => svg.classList.add('move-and-scale'), 1600);
      }, 50);
    });
}

/* ===================== */
/* ✍️ TEXTO */
/* ===================== */
function showDedicationText() {
  const box = document.getElementById('dedication-text');
  box.classList.add('typing');

  const text = "Archivo de prueba de JOTA:\n\nLinea 1\n\nLinea 2\n\nLinea 3";
  let i = 0;

  function type() {
    if (i <= text.length) {
      box.textContent = text.slice(0,i++);
      setTimeout(type, 45);
    } else {
      showSignature();
    }
  }
  type();
}

function showSignature() {
  const box = document.getElementById('dedication-text');
  const sig = document.createElement('div');
  sig.className = 'signature';
  sig.textContent = "Con cariño, JOTA VISUAL";
  box.appendChild(sig);
  setTimeout(()=>sig.classList.add('visible'),300);
}

/* ===================== */
/* 🌸 PÉTALOS */
/* ===================== */
function startFloatingObjects() {
  const c = document.getElementById('floating-objects');
  setInterval(() => {
    const p = document.createElement('div');
    p.className = 'floating-petal';
    p.style.left = Math.random()*100+'%';
    p.style.top = '110%';
    c.appendChild(p);

    const drift = (Math.random()-0.5)*80;
    p.animate([
      { transform:`translate(0,0)` },
      { transform:`translate(${drift}px,-120vh)` }
    ], { duration:8000, easing:'linear' });

    setTimeout(()=>p.remove(),8000);
  }, 600);
}

/* ===================== */
/* ⏱️ CONTADOR */
/* ===================== */
function showCountdown() {
  const c = document.getElementById('countdown');
  c.classList.add('visible');

  setInterval(() => {
    c.innerHTML = "DIAS JUNTOS: ❤️";
  }, 1000);
}


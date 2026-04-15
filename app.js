/* =====================================================
   THERMO FISHER SCIENTIFIC – PORTAL B2B
   MVP v1.0 – app.js
   ===================================================== */

// ─────────────────────────────────────────
//  NAVIGATION
// ─────────────────────────────────────────
function navigate(screenId) {
  document.querySelectorAll('.screen').forEach(s => {
    s.classList.remove('active');
  });
  const target = document.getElementById(screenId);
  if (target) {
    target.classList.add('active');
    window.scrollTo(0, 0);
  }
  // Start timer when entering evaluation screen
  if (screenId === 's-eval') {
    startTimer();
    renderQuestion();
    renderQMap();
  }
}

// ─────────────────────────────────────────
//  MOBILE MENU
// ─────────────────────────────────────────
function toggleMenu(menuId) {
  const drawer = document.getElementById(menuId);
  if (drawer) drawer.classList.toggle('open');
}

function closeMenu(menuId) {
  const drawer = document.getElementById(menuId);
  if (drawer) drawer.classList.remove('open');
}

// Close any open drawer when clicking outside
document.addEventListener('click', (e) => {
  if (!e.target.closest('.navbar')) {
    document.querySelectorAll('.nav-drawer.open').forEach(d => d.classList.remove('open'));
  }
});

// ─────────────────────────────────────────
//  TAB SWITCHING (Screen 5 – Clase)
// ─────────────────────────────────────────
function switchTab(tabEl, contentId) {
  // Update tab active state
  const tabBar = tabEl.closest('.tab-bar');
  tabBar.querySelectorAll('.tab').forEach(t => t.classList.remove('active'));
  tabEl.classList.add('active');
  // Show/hide tab content panels
  const container = tabBar.closest('.tabs-container');
  container.querySelectorAll('.tab-content').forEach(c => c.style.display = 'none');
  const target = document.getElementById(contentId);
  if (target) target.style.display = 'flex';
}

// ─────────────────────────────────────────
//  QUIZ STATE (Screen 6 – Evaluación)
// ─────────────────────────────────────────

const QUESTIONS = [
  {
    tag: 'Fundamentos XRF',
    text: '¿Qué significa el acrónimo XRF en el contexto del análisis de materiales?',
    answers: [
      'X-Ray Fluorescence (Fluorescencia de Rayos X)',
      'X-Ray Frequency (Frecuencia de Rayos X)',
      'X-Ray Formation (Formación de Rayos X)',
      'X-Ray Fusion (Fusión de Rayos X)'
    ],
    correct: 0
  },
  {
    tag: 'Fundamentos XRF',
    text: '¿Cuál es la fuente de excitación primaria utilizada en un equipo XRF convencional?',
    answers: [
      'Un haz de electrones generado por cañón de electrones',
      'Un tubo de rayos X que emite radiación primaria',
      'Un láser de alta potencia sintonizable',
      'Una fuente de luz infrarroja de banda ancha'
    ],
    correct: 1
  },
  {
    tag: 'Fundamentos XRF',
    text: '¿Cuál es el principio físico fundamental en el que se basa la técnica de Fluorescencia de Rayos X (XRF) para la identificación elemental de una muestra?',
    answers: [
      'La excitación de electrones internos del átomo por rayos X primarios, que al relajarse emiten rayos X secundarios característicos de cada elemento.',
      'La difracción de neutrones al interactuar con la red cristalina del material analizado.',
      'La absorción de energía infrarroja por los enlaces moleculares para determinar la composición química.',
      'La medición de la conductividad eléctrica del material ante un campo magnético aplicado.'
    ],
    correct: 0
  },
  {
    tag: 'Calibración',
    text: '¿Con qué frecuencia se recomienda realizar la calibración de rutina del ARL 9900?',
    answers: [
      'Cada 6 meses sin excepción',
      'Al inicio de cada turno de trabajo y tras cambios de muestra significativos',
      'Solo cuando el equipo presenta errores en el software',
      'Una vez al año durante el mantenimiento preventivo anual'
    ],
    correct: 1
  },
  {
    tag: 'Operación',
    text: '¿Qué tipo de detector utiliza el ARL 9900 XRF/XRD para la detección de rayos X?',
    answers: [
      'Detector de ionización gaseosa proporcional',
      'Fotomultiplicador de centelleo NaI(Tl)',
      'SDD (Silicon Drift Detector) de alta resolución energética',
      'Detector CCD enfriado por nitrógeno líquido'
    ],
    correct: 2
  },
  {
    tag: 'Seguridad',
    text: '¿Cuál es la medida de seguridad más importante antes de abrir la cámara de muestras del ARL 9900?',
    answers: [
      'Verificar que el ventilador de refrigeración esté funcionando',
      'Asegurarse de que el tubo de rayos X esté completamente apagado y los interbloqueos activados',
      'Registrar la temperatura ambiente en el libro de operaciones',
      'Ajustar el voltaje de aceleración al mínimo permitido'
    ],
    correct: 1
  },
  {
    tag: 'Fundamentos XRD',
    text: '¿Qué ley física describe la condición necesaria para que ocurra la difracción de rayos X en un cristal?',
    answers: [
      'Ley de Bragg: nλ = 2d·sin(θ)',
      'Ley de Beer-Lambert: A = ε·c·l',
      'Principio de Heisenberg: Δx·Δp ≥ ħ/2',
      'Ley de Coulomb: F = kq₁q₂/r²'
    ],
    correct: 0
  },
  {
    tag: 'Mantenimiento',
    text: '¿Cuál de las siguientes acciones forma parte del mantenimiento preventivo mensual del ARL 9900?',
    answers: [
      'Reemplazo del tubo de rayos X completo',
      'Limpieza del sistema óptico y verificación de la purga de gas Helio',
      'Reinstalación del sistema operativo del equipo',
      'Cambio del material absorbente del colimador primario'
    ],
    correct: 1
  },
  {
    tag: 'Análisis',
    text: '¿Qué ventaja ofrece la capacidad combinada XRF/XRD del ARL 9900 frente a técnicas separadas?',
    answers: [
      'Mayor velocidad de análisis pero menor precisión elemental',
      'Análisis elemental y de fases cristalinas en una sola medición sin preparación adicional',
      'Reducción del costo de reactivos de preparación de muestras líquidas',
      'Compatibilidad exclusiva con muestras metálicas sólidas pulidas'
    ],
    correct: 1
  },
  {
    tag: 'Software',
    text: '¿Cuál es la función principal del módulo "UniQuant" en el software del ARL 9900?',
    answers: [
      'Controlar la temperatura de la cámara de muestras en tiempo real',
      'Realizar análisis cuantitativo sin estándares de referencia previos para muestras desconocidas',
      'Exportar reportes en formato exclusivo de Thermo Fisher',
      'Gestionar el inventario de consumibles del laboratorio'
    ],
    correct: 1
  }
];

const quizState = {
  current: 2,       // 0-indexed (Pencil shows question 3 = index 2)
  answers: { 0: 0, 1: 1, 2: 0 },  // Pre-answered: Q1→A, Q2→B, Q3→A (selected)
  total: 10
};

function renderQuestion() {
  const q = QUESTIONS[quizState.current];
  const idx = quizState.current;
  const num = idx + 1;
  const pct = Math.round((num / quizState.total) * 100);

  // Progress bar
  document.getElementById('prog-label').textContent = `Pregunta ${num} de ${quizState.total}`;
  document.getElementById('prog-fill').style.width = pct + '%';
  document.getElementById('prog-pct').textContent = pct + '%';

  // Card header
  document.getElementById('q-tag').textContent = q.tag;
  document.getElementById('q-num').textContent = `PREGUNTA ${num}`;
  document.getElementById('q-text').textContent = q.text;

  // Answers
  const container = document.getElementById('answers-container');
  container.innerHTML = '';
  const letters = ['A', 'B', 'C', 'D'];
  const selected = quizState.answers[idx];

  q.answers.forEach((ans, i) => {
    const isSelected = selected === i;
    const div = document.createElement('div');
    div.className = 'eval-answer' + (isSelected ? ' selected' : '');
    div.onclick = () => selectAnswer(idx, i);
    div.innerHTML = `
      <div class="eval-radio${isSelected ? ' selected' : ''}">
        ${isSelected ? '<div class="eval-radio-dot"></div>' : ''}
      </div>
      <span class="eval-letter${isSelected ? ' selected' : ''}">${letters[i]}</span>
      <span class="eval-answer-txt">${ans}</span>
    `;
    container.appendChild(div);
  });

  // Sidebar score
  const answered = Object.keys(quizState.answers).length;
  const correct = Object.entries(quizState.answers)
    .filter(([qi, ai]) => QUESTIONS[+qi].correct === ai).length;
  document.getElementById('score-val').textContent = `${correct} de ${answered} correctas`;
}

function selectAnswer(questionIdx, answerIdx) {
  quizState.answers[questionIdx] = answerIdx;
  renderQuestion();
  renderQMap();
}

function nextQuestion() {
  if (quizState.current < quizState.total - 1) {
    quizState.current++;
    renderQuestion();
    renderQMap();
  }
}

function prevQuestion() {
  if (quizState.current > 0) {
    quizState.current--;
    renderQuestion();
    renderQMap();
  }
}

function renderQMap() {
  const grid = document.getElementById('qmap-grid');
  grid.innerHTML = '';

  const answered = Object.keys(quizState.answers).length;
  const pct = Math.round((answered / quizState.total) * 100);

  document.getElementById('qmap-answered').textContent = `${answered} de ${quizState.total} respondidas`;
  document.getElementById('qmap-pct').textContent = pct + '%';
  document.getElementById('qmap-fill').style.width = pct + '%';

  // Build 2 rows of 5
  const row1 = document.createElement('div');
  row1.className = 'qmap-row';
  const row2 = document.createElement('div');
  row2.className = 'qmap-row';

  for (let i = 0; i < quizState.total; i++) {
    const btn = document.createElement('button');
    btn.className = 'qmap-btn';
    btn.textContent = i + 1;

    if (i === quizState.current) {
      btn.classList.add('qmap-btn--active');
    } else if (quizState.answers.hasOwnProperty(i)) {
      btn.classList.add('qmap-btn--done');
    } else {
      btn.classList.add('qmap-btn--empty');
    }
    btn.onclick = () => {
      quizState.current = i;
      renderQuestion();
      renderQMap();
    };

    if (i < 5) row1.appendChild(btn);
    else row2.appendChild(btn);
  }

  grid.appendChild(row1);
  grid.appendChild(row2);
}

// ─────────────────────────────────────────
//  COUNTDOWN TIMER
// ─────────────────────────────────────────
let timerInterval = null;
let timerSeconds = 8 * 60 + 34; // 08:34

function startTimer() {
  if (timerInterval) clearInterval(timerInterval);
  timerSeconds = 8 * 60 + 34;
  updateTimerDisplay();
  timerInterval = setInterval(() => {
    if (timerSeconds > 0) {
      timerSeconds--;
      updateTimerDisplay();
    } else {
      clearInterval(timerInterval);
      document.getElementById('timer-display').textContent = 'Tiempo agotado';
    }
  }, 1000);
}

function updateTimerDisplay() {
  const m = Math.floor(timerSeconds / 60).toString().padStart(2, '0');
  const s = (timerSeconds % 60).toString().padStart(2, '0');
  const el = document.getElementById('timer-display');
  if (el) el.textContent = `Tiempo restante: ${m}:${s}`;
}

// ─────────────────────────────────────────
//  KEYBOARD SHORTCUTS
// ─────────────────────────────────────────
document.addEventListener('keydown', (e) => {
  const active = document.querySelector('.screen.active');
  if (!active) return;

  if (active.id === 's-eval') {
    if (e.key === 'ArrowRight') nextQuestion();
    if (e.key === 'ArrowLeft') prevQuestion();
    const keys = ['1', '2', '3', '4', 'a', 'b', 'c', 'd', 'A', 'B', 'C', 'D'];
    const map = { '1': 0, '2': 1, '3': 2, '4': 3, 'a': 0, 'b': 1, 'c': 2, 'd': 3, 'A': 0, 'B': 1, 'C': 2, 'D': 3 };
    if (keys.includes(e.key)) selectAnswer(quizState.current, map[e.key]);
  }

  // Enter on login
  if (active.id === 's-login' && e.key === 'Enter') navigate('s-dashboard');
});

// Allow pressing Enter in login inputs
document.addEventListener('DOMContentLoaded', () => {
  ['inp-user', 'inp-pass'].forEach(id => {
    const el = document.getElementById(id);
    if (el) el.addEventListener('keydown', e => {
      if (e.key === 'Enter') navigate('s-dashboard');
    });
  });
});

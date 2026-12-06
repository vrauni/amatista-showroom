(() => {
  'use strict';

  const LOGICAL_W = 680;
  const LOGICAL_H = 390;
  const GROUND_Y = 326;
  const KUROMI_X = 122;

  const GRAVITY = 1860;
  const BREEZE_GRAVITY_MULT = 0.66;
  const JUMP_VELOCITY = -645;
  const DOUBLE_JUMP_VELOCITY = -580;
  const BOUNCE_VELOCITY = -755;
  const FAST_FALL_BOOST = 980;
  const COYOTE_TIME = 0.095;
  const JUMP_BUFFER_TIME = 0.115;
  const FIXED_DT = 1 / 120;
  const MAX_SUBSTEPS = 6;

  const BEST_KEY = 'amatista_kuromi_best_v1';
  const MUTE_KEY = 'amatista_kuromi_muted_v1';

  const GAME_FALLBACK_I18N = {
    eyebrow: 'Un secreto de la Maison · Para ti ♡',
    title: 'El Secreto de Kuromi',
    scoreLabel: 'Puntos',
    livesLabel: 'Vidas',
    bestLabel: 'Récord',
    comboPrefix: 'Racha',
    overMsgLow: '¡Estuviste súper linda! Kuromi quiere otra ronda contigo ♡',
    overMsgMid: '¡Qué estilo tan coqueto, reina! Brillas en el Atelier ✨',
    overMsgHigh: '¡Nivel Diosa de la Maison! Eres simplemente increíble ♛💜',
    pauseAria: 'Pausar partida',
    resumeAria: 'Continuar partida',
    soundOnAria: 'Silenciar sonido del juego',
    soundOffAria: 'Activar sonido del juego',
    praises: ['¡Divina!', '¡Coqueta!', '¡Reina!', '¡Icónica!', '¡Brillas!', '¡Preciosa!'],
    healPopup: '+1 ♥',
    eventIncoming: '✨ Algo mágico se acerca…',
    eventStarlight: '★ Lluvia de Estrellas ★',
    eventBreeze: '🎀 Brisa Mágica · Gravedad Suave',
    eventExpress: '✦ Pasarela Express ✦',
    eventMystery: '🎁 Desfile de Sorpresas',
    buffShield: 'Escudo Perla',
    buffMagnet: 'Imán ♡',
    buffFever: 'Fiebre ×2',
    buffPetalClear: '¡Ola de Pétalos! ♡',
    buffJackpot: '¡Lluvia de Coronas! ♛',
    shieldSaved: '¡Escudo te salvó! ✨',
    bouncePopup: '¡Boing! ♡',
    loveNotes: [
      'Para mi persona favorita ♡',
      'Eres mi corona favorita ♛',
      'Hecho con amor solo para ti 💜',
      'Brillas más que las estrellas ✨',
      'Mi lugar favorito es contigo ♡',
      '¡Eres pura magia, reina! ✨',
    ],
  };

  const ATELIER_MOODS = {
    roseDusk: {
      skyTop: [253, 244, 252],
      skyMid: [248, 231, 247],
      skyBot: [238, 212, 243],
      glow: [243, 180, 221],
      floorTop: [233, 206, 238],
      floorMid: [223, 185, 232],
      floorBot: [206, 161, 220],
      starBoost: 1,
      windowGlow: 0.56,
      petals: 0,
      spotlights: 0,
    },
    amethystVelvet: {
      skyTop: [241, 226, 249],
      skyMid: [229, 206, 244],
      skyBot: [215, 182, 236],
      glow: [224, 178, 245],
      floorTop: [218, 188, 234],
      floorMid: [202, 165, 224],
      floorBot: [181, 138, 209],
      starBoost: 1.55,
      windowGlow: 0.88,
      petals: 0,
      spotlights: 0.25,
    },
    sakuraBreeze: {
      skyTop: [255, 243, 247],
      skyMid: [253, 229, 238],
      skyBot: [246, 212, 229],
      glow: [255, 189, 214],
      floorTop: [240, 207, 227],
      floorMid: [230, 186, 214],
      floorBot: [212, 160, 198],
      starBoost: 0.9,
      windowGlow: 0.62,
      petals: 1,
      spotlights: 0,
    },
    champagneGala: {
      skyTop: [254, 248, 238],
      skyMid: [249, 234, 228],
      skyBot: [240, 215, 224],
      glow: [238, 204, 152],
      floorTop: [236, 213, 224],
      floorMid: [224, 192, 213],
      floorBot: [204, 168, 197],
      starBoost: 1.25,
      windowGlow: 0.74,
      petals: 0.3,
      spotlights: 1,
    },
  };

  const MOOD_CYCLE = ['roseDusk', 'sakuraBreeze', 'amethystVelvet', 'champagneGala'];
  const EVENT_DECK_LIST = ['starlightShower', 'ribbonBreeze', 'velvetExpress', 'mysteryParade'];
  const MYSTERY_OUTCOMES = ['shield', 'magnet', 'fever', 'petalClear', 'crownJackpot'];
  const PATTERN_DECK_LIST = [
    'classicArc',
    'bounceSkyway',
    'lowHighChoice',
    'rhythmicHop',
    'bouncySurprise',
    'doubleDive',
    'secretLetterSky',
    'perfumeParade',
    'skyBridge',
    'mysteryDrop',
  ];

  function tr(key) {
    if (typeof window.t === 'function') {
      const val = window.t(`kuromiGame.${key}`);
      if (val !== undefined && val !== `kuromiGame.${key}`) return val;
    }
    return GAME_FALLBACK_I18N[key];
  }

  function loadStoredNumber(key, fallback = 0) {
    try {
      const v = Number(localStorage.getItem(key));
      return Number.isFinite(v) && v >= 0 ? v : fallback;
    } catch {
      return fallback;
    }
  }

  function saveStoredValue(key, val) {
    try {
      localStorage.setItem(key, String(val));
    } catch {
      // Storage unavailable
    }
  }

  function shuffleArray(arr) {
    const copy = arr.slice();
    for (let i = copy.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      const tmp = copy[i];
      copy[i] = copy[j];
      copy[j] = tmp;
    }
    return copy;
  }

  function drawFromBag(bag, source, lastValue) {
    if (!bag.length) {
      const fresh = shuffleArray(source);
      if (fresh.length > 1 && fresh[fresh.length - 1] === lastValue) {
        const swapIdx = 0;
        const tmp = fresh[swapIdx];
        fresh[swapIdx] = fresh[fresh.length - 1];
        fresh[fresh.length - 1] = tmp;
      }
      bag.push(...fresh);
    }
    return bag.pop();
  }

  function lerp(a, b, t) {
    return a + (b - a) * t;
  }

  function lerpRgb(c1, c2, t) {
    const r = Math.round(lerp(c1[0], c2[0], t));
    const g = Math.round(lerp(c1[1], c2[1], t));
    const b = Math.round(lerp(c1[2], c2[2], t));
    return `rgb(${r}, ${g}, ${b})`;
  }

  function clamp(v, min, max) {
    return Math.max(min, Math.min(max, v));
  }

  /* ========================================================================
     Sintetizador Music-Box / Celesta Coquette (Web Audio API)
     ======================================================================== */
  class CoquetteAudio {
    constructor() {
      this.ctx = null;
      this.muted = loadStoredNumber(MUTE_KEY, 0) === 1;
    }

    ensureCtx() {
      if (this.muted) return null;
      const AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return null;
      try {
        if (!this.ctx) this.ctx = new AC();
        if (this.ctx.state === 'suspended') {
          this.ctx.resume().catch(() => {});
        }
        return this.ctx;
      } catch {
        return null;
      }
    }

    playTone(freq, delay = 0, dur = 0.14, gainPeak = 0.055, type = 'triangle', freqEnd = null) {
      const ctx = this.ensureCtx();
      if (!ctx) return;
      try {
        const t0 = ctx.currentTime + delay;
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = type;
        osc.frequency.setValueAtTime(freq, t0);
        if (freqEnd) {
          osc.frequency.exponentialRampToValueAtTime(Math.max(40, freqEnd), t0 + dur);
        }
        gain.gain.setValueAtTime(0.0001, t0);
        gain.gain.linearRampToValueAtTime(gainPeak, t0 + 0.014);
        gain.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(t0);
        osc.stop(t0 + dur + 0.02);
      } catch {
        // Ignore audio errors when context is blocked
      }
    }

    playUnlock() {
      [523.25, 659.25, 783.99, 1046.5].forEach((f, i) => {
        this.playTone(f, i * 0.055, 0.2, 0.048, 'triangle');
      });
    }

    playJump() {
      this.playTone(440, 0, 0.12, 0.05, 'sine', 698.46);
    }

    playDoubleJump() {
      this.playTone(587.33, 0, 0.11, 0.05, 'triangle', 880);
      this.playTone(987.77, 0.05, 0.14, 0.04, 'sine', 1174.66);
    }

    playBounce() {
      [440, 554.37, 659.25, 880, 1174.66].forEach((f, i) => {
        this.playTone(f, i * 0.028, 0.16, 0.042, 'sine');
      });
    }

    playCollect(combo = 0) {
      const pentatonic = [523.25, 587.33, 659.25, 783.99, 880, 1046.5, 1174.66, 1318.5];
      const base = pentatonic[combo % pentatonic.length];
      this.playTone(base, 0, 0.14, 0.048, 'triangle');
      this.playTone(base * 1.5, 0.045, 0.16, 0.03, 'sine');
    }

    playCrown() {
      [659.25, 783.99, 1046.5, 1318.5].forEach((f, i) => {
        this.playTone(f, i * 0.045, 0.18, 0.048, 'triangle');
      });
    }

    playHeal() {
      [587.33, 739.99, 880, 1174.66].forEach((f, i) => {
        this.playTone(f, i * 0.05, 0.2, 0.045, 'sine');
      });
    }

    playMystery() {
      [523.25, 659.25, 783.99, 987.77, 1318.5].forEach((f, i) => {
        this.playTone(f, i * 0.04, 0.22, 0.044, i % 2 === 0 ? 'triangle' : 'sine');
      });
    }

    playShieldBreak() {
      this.playTone(880, 0, 0.15, 0.048, 'sine', 587.33);
      this.playTone(1046.5, 0.04, 0.18, 0.04, 'triangle', 659.25);
    }

    playEventChime() {
      [659.25, 880, 987.77, 1318.5].forEach((f, i) => {
        this.playTone(f, i * 0.06, 0.24, 0.04, 'sine');
      });
    }

    playLoveNote() {
      [523.25, 659.25, 783.99, 1046.5, 1318.5].forEach((f, i) => {
        this.playTone(f, i * 0.05, 0.28, 0.042, 'sine');
      });
    }

    playHit() {
      this.playTone(293.66, 0, 0.18, 0.06, 'triangle', 146.83);
      this.playTone(220, 0.04, 0.2, 0.045, 'sine', 123.47);
    }

    playGameOver() {
      [523.25, 440, 392, 329.63].forEach((f, i) => {
        this.playTone(f, i * 0.1, 0.28, 0.048, 'triangle');
      });
    }
  }

  /* ========================================================================
     Primitivas de Dibujo Coquette (Canvas 2D)
     ======================================================================== */
  function drawHeartPath(ctx, cx, cy, size) {
    const s = size;
    ctx.beginPath();
    ctx.moveTo(cx, cy + s * 0.35);
    ctx.bezierCurveTo(cx - s * 0.65, cy - s * 0.08, cx - s * 0.56, cy - s * 0.65, cx, cy - s * 0.24);
    ctx.bezierCurveTo(cx + s * 0.56, cy - s * 0.65, cx + s * 0.65, cy - s * 0.08, cx, cy + s * 0.35);
    ctx.closePath();
  }

  function drawSparkleStar(ctx, cx, cy, outerR, innerR = outerR * 0.36, rotation = 0) {
    ctx.save();
    ctx.translate(cx, cy);
    ctx.rotate(rotation);
    ctx.beginPath();
    for (let i = 0; i < 8; i++) {
      const r = i % 2 === 0 ? outerR : innerR;
      const ang = (i * Math.PI) / 4;
      const px = Math.cos(ang) * r;
      const py = Math.sin(ang) * r;
      if (i === 0) ctx.moveTo(px, py);
      else ctx.lineTo(px, py);
    }
    ctx.closePath();
    ctx.restore();
  }

  function drawBow(ctx, cx, cy, scale = 1, fill = '#F3A8D2', stroke = '#462154') {
    ctx.save();
    ctx.translate(cx, cy);
    ctx.scale(scale, scale);
    ctx.fillStyle = fill;
    ctx.strokeStyle = stroke;
    ctx.lineWidth = 1.6;
    ctx.lineJoin = 'round';

    ctx.beginPath();
    ctx.moveTo(-2, 2);
    ctx.lineTo(-9, 12);
    ctx.lineTo(-4, 9);
    ctx.lineTo(-1, 13);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    ctx.beginPath();
    ctx.moveTo(2, 2);
    ctx.lineTo(9, 12);
    ctx.lineTo(4, 9);
    ctx.lineTo(1, 13);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.bezierCurveTo(-9, -9, -18, -4, -14, 3);
    ctx.bezierCurveTo(-11, 8, -3, 5, 0, 1);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.bezierCurveTo(9, -9, 18, -4, 14, 3);
    ctx.bezierCurveTo(11, 8, 3, 5, 0, 1);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    ctx.beginPath();
    ctx.ellipse(0, 0.5, 3.3, 2.8, 0, 0, Math.PI * 2);
    ctx.fillStyle = '#FCE6F3';
    ctx.fill();
    ctx.stroke();

    ctx.restore();
  }

  function drawRoundedPill(ctx, x, y, w, h, radius) {
    ctx.beginPath();
    ctx.roundRect(x, y, w, h, radius);
  }

  /* ========================================================================
     Controlador del Juego Secreto de Kuromi
     ======================================================================== */
  const els = {
    dialog: null,
    canvas: null,
    ctx: null,
    startOverlay: null,
    pauseOverlay: null,
    overOverlay: null,
    hudScore: null,
    hudHearts: null,
    hudBest: null,
    overRecord: null,
    overMsg: null,
    overScore: null,
    overTreats: null,
    overBest: null,
    pauseBtn: null,
    soundBtn: null,
    closeBtn: null,
    startBtn: null,
    resumeBtn: null,
    restartBtn: null,
    replayBtn: null,
    exitBtn: null,
    jumpBtn: null,
  };

  const audio = new CoquetteAudio();

  const hudCache = {
    score: -1,
    best: -1,
    lives: -1,
  };

  const gradCache = {
    key: '',
    floorGrad: null,
  };

  const activeJumpPointers = new Map();

  const game = {
    initialized: false,
    mode: 'idle', // 'idle' | 'start' | 'playing' | 'paused' | 'gameover'
    rafId: 0,
    lastTime: 0,
    accumulator: 0,
    elapsed: 0,
    scrollDist: 0,
    speed: 285,
    baseSpeed: 285,
    speedBoostFactor: 1,
    score: 0,
    distance: 0,
    treats: 0,
    combo: 0,
    bestCombo: 0,
    lives: 3,
    bestScore: loadStoredNumber(BEST_KEY, 0),
    persistedBest: loadStoredNumber(BEST_KEY, 0),
    isNewRecord: false,
    spawnDistLeft: 185,
    hitFlashAlpha: 0,
    hitstopTimer: 0,
    jumpPressedHeld: false,
    reducedMotion: false,
    viewW: LOGICAL_W,
    scale: 1,

    // Buffs & romantic whispers
    shieldActive: false,
    magnetTimer: 0,
    feverTimer: 0,
    loveNoteText: '',
    loveNoteTimer: 0,
    loveNoteIndex: 0,
    petalWave: {
      active: false,
      x: 0,
      convertedCount: 0,
    },

    // Smooth cross-fading Salon Moods
    mood: {
      from: 'roseDusk',
      to: 'roseDusk',
      mix: 1,
      cycleTimer: 20,
      cycleIdx: 0,
    },

    // Surprise Event Director
    event: {
      state: 'calm', // 'calm' | 'telegraph' | 'active'
      type: null,
      timer: 0,
      duration: 0,
      nextIn: 8.2,
      spawnTick: 0,
      bag: [],
      lastType: null,
    },

    // Decks (shuffle bags for non-repetitive randomness)
    patternBag: [],
    lastPattern: null,
    mysteryBag: [],
    lastMystery: null,

    kuromi: {
      x: KUROMI_X,
      y: GROUND_Y,
      vy: 0,
      onGround: true,
      jumpsUsed: 0,
      coyoteTimer: 0,
      jumpBuffer: 0,
      scaleX: 1,
      scaleY: 1,
      spin: 0,
      spinning: false,
      invulnTimer: 0,
      expression: 'cheeky', // 'cheeky' | 'wink' | 'star' | 'dizzy'
      expressionTimer: 0,
      runPhase: 0,
    },
    obstacles: [],
    props: [],
    collectibles: [],
    particles: [],
    ambientPetals: [],
    shootingStars: [],
    popups: [],
    stars: [],
    clouds: [],
  };

  function seedAtmosphere() {
    game.stars = Array.from({ length: 24 }, (_, i) => ({
      x: ((i * 89) % (LOGICAL_W - 24)) + 12,
      y: 26 + ((i * 53) % 176),
      size: 2.8 + (i % 4) * 1.1,
      phase: i * 0.75,
    }));
    game.clouds = [
      { x: 96, y: 82, w: 72, speed: 14 },
      { x: 318, y: 58, w: 88, speed: 10 },
      { x: 545, y: 94, w: 66, speed: 17 },
    ];
    game.ambientPetals = Array.from({ length: 16 }, (_, i) => ({
      x: (i * 53) % LOGICAL_W,
      y: (i * 37) % GROUND_Y,
      vx: -38 - (i % 4) * 12,
      vy: 26 + (i % 3) * 10,
      rot: i * 0.6,
      size: 3.6 + (i % 3) * 1.2,
    }));
  }

  function resizeCanvas() {
    if (!els.canvas || !els.ctx) return;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const rect = els.canvas.getBoundingClientRect();
    let targetW = Math.round(LOGICAL_W * dpr);
    let targetH = Math.round(LOGICAL_H * dpr);
    let scale = 1;
    let nextViewW = LOGICAL_W;

    if (rect.width > 20 && rect.height > 20) {
      scale = rect.height / LOGICAL_H;
      nextViewW = Math.max(400, Math.round(rect.width / scale));
      targetW = Math.round(rect.width * dpr);
      targetH = Math.round(rect.height * dpr);
    }

    const sizeUnchanged =
      Math.abs(targetW - els.canvas.width) < 2 &&
      Math.abs(targetH - els.canvas.height) < 2 &&
      Math.abs(nextViewW - game.viewW) < 2;

    if (sizeUnchanged && gradCache.key === `${targetH}`) {
      return;
    }

    game.viewW = nextViewW;
    game.scale = scale;

    if (Math.abs(targetW - els.canvas.width) >= 2 || Math.abs(targetH - els.canvas.height) >= 2) {
      els.canvas.width = targetW;
      els.canvas.height = targetH;
      gradCache.key = '';
    }

    els.ctx.setTransform(dpr * scale, 0, 0, dpr * scale, 0, 0);
    game.kuromi.x = Math.round(Math.min(KUROMI_X, game.viewW * 0.19));

    if (els.dialog?.open) {
      renderScene();
    }
  }

  function getActiveMoodMix() {
    const a = ATELIER_MOODS[game.mood.from] || ATELIER_MOODS.roseDusk;
    const b = ATELIER_MOODS[game.mood.to] || ATELIER_MOODS.roseDusk;
    const t = clamp(game.mood.mix, 0, 1);
    return { a, b, t };
  }

  function setMoodTarget(moodKey, immediate = false) {
    if (!ATELIER_MOODS[moodKey]) return;
    if (immediate) {
      game.mood.from = moodKey;
      game.mood.to = moodKey;
      game.mood.mix = 1;
      return;
    }
    if (game.mood.to === moodKey && game.mood.mix >= 0.99) return;
    game.mood.from = game.mood.mix > 0.5 ? game.mood.to : game.mood.from;
    game.mood.to = moodKey;
    game.mood.mix = 0;
  }

  function resetRunState(toMode = 'playing') {
    game.mode = toMode;
    game.accumulator = 0;
    game.baseSpeed = 285;
    game.speedBoostFactor = 1;
    game.speed = 285;
    game.score = 0;
    game.distance = 0;
    game.treats = 0;
    game.combo = 0;
    game.bestCombo = 0;
    game.lives = 3;
    game.isNewRecord = false;
    game.spawnDistLeft = 185;
    game.hitFlashAlpha = 0;
    game.hitstopTimer = 0;
    game.jumpPressedHeld = false;
    activeJumpPointers.clear();

    game.shieldActive = false;
    game.magnetTimer = 0;
    game.feverTimer = 0;
    game.loveNoteText = '';
    game.loveNoteTimer = 0;
    game.petalWave.active = false;
    game.petalWave.x = 0;
    game.petalWave.convertedCount = 0;

    setMoodTarget('roseDusk', true);
    game.mood.cycleTimer = 20;
    game.mood.cycleIdx = 0;

    game.event.state = 'calm';
    game.event.type = null;
    game.event.timer = 0;
    game.event.duration = 0;
    game.event.nextIn = 7.5 + Math.random() * 2.0;
    game.event.spawnTick = 0;
    game.event.bag = [];
    game.event.lastType = null;

    game.patternBag = [];
    game.lastPattern = null;
    game.mysteryBag = [];
    game.lastMystery = null;

    game.obstacles = [];
    game.props = [];
    game.collectibles = [];
    game.particles = [];
    game.shootingStars = [];
    game.popups = [];

    const k = game.kuromi;
    k.x = Math.round(Math.min(KUROMI_X, game.viewW * 0.19));
    k.y = GROUND_Y;
    k.vy = 0;
    k.onGround = true;
    k.jumpsUsed = 0;
    k.coyoteTimer = 0;
    k.jumpBuffer = 0;
    k.scaleX = 1;
    k.scaleY = 1;
    k.spin = 0;
    k.spinning = false;
    k.invulnTimer = 0;
    k.expression = 'cheeky';
    k.expressionTimer = 0;
    k.runPhase = 0;

    hudCache.score = -1;
    hudCache.best = -1;
    hudCache.lives = -1;
    updateHud(true);
    syncOverlays();
  }

  function persistBestIfNeeded() {
    const floored = Math.floor(game.bestScore);
    if (floored > game.persistedBest) {
      game.persistedBest = floored;
      saveStoredValue(BEST_KEY, floored);
    }
  }

  function syncOverlays() {
    if (els.startOverlay) {
      els.startOverlay.hidden = game.mode !== 'start';
    }
    if (els.pauseOverlay) {
      els.pauseOverlay.hidden = game.mode !== 'paused';
    }
    if (els.overOverlay) {
      els.overOverlay.hidden = game.mode !== 'gameover';
    }
    if (els.jumpBtn) {
      els.jumpBtn.disabled = game.mode !== 'playing';
    }
    updatePauseButtonUi();
  }

  function updatePauseButtonUi() {
    if (!els.pauseBtn) return;
    const visible = game.mode === 'playing' || game.mode === 'paused';
    els.pauseBtn.classList.toggle('is-inactive', !visible);
    els.pauseBtn.disabled = !visible;
    els.pauseBtn.setAttribute('aria-hidden', String(!visible));
    const isPaused = game.mode === 'paused';
    const label = isPaused ? tr('resumeAria') : tr('pauseAria');
    els.pauseBtn.setAttribute('aria-label', label);
    els.pauseBtn.setAttribute('title', label);
    els.pauseBtn.setAttribute('aria-pressed', String(isPaused));
    const icon = els.pauseBtn.querySelector('.kuromi-pause-icon');
    if (icon) icon.textContent = isPaused ? '▶' : '⏸';
  }

  function updateHud(force = false) {
    const s = Math.floor(game.score);
    const b = Math.floor(game.bestScore);
    const l = game.lives;

    if (force || s !== hudCache.score) {
      hudCache.score = s;
      if (els.hudScore) els.hudScore.textContent = String(s);
    }
    if (force || b !== hudCache.best) {
      hudCache.best = b;
      if (els.hudBest) els.hudBest.textContent = String(b);
    }
    if (force || l !== hudCache.lives) {
      hudCache.lives = l;
      if (els.hudHearts) {
        const heartNodes = els.hudHearts.querySelectorAll('.kuromi-hud-heart');
        heartNodes.forEach((node, idx) => {
          const lost = idx >= l;
          node.classList.toggle('is-lost', lost);
          node.textContent = lost ? '♡' : '♥';
        });
      }
    }
  }

  function updateSoundButtonUi() {
    if (!els.soundBtn) return;
    const isMuted = audio.muted;
    els.soundBtn.setAttribute('aria-pressed', String(!isMuted));
    const label = isMuted ? tr('soundOffAria') : tr('soundOnAria');
    els.soundBtn.setAttribute('aria-label', label);
    els.soundBtn.setAttribute('title', label);
    const iconEl = els.soundBtn.querySelector('.kuromi-sound-icon');
    if (iconEl) iconEl.textContent = isMuted ? '♪̸' : '♪';
  }

  function spawnParticles(x, y, count, kind = 'sparkle') {
    const palette =
      kind === 'hit'
        ? ['#B83B6E', '#F3A8D2', '#FFFFFF']
        : kind === 'dust'
          ? ['#FBF7FD', '#E6D0EE', '#F3A8D2']
          : kind === 'gold'
            ? ['#F7E7C8', '#E6CCA6', '#FFF8E6']
            : ['#E6CCA6', '#F4A6D1', '#D8A7EC', '#FFF9FD'];

    if (game.particles.length > 90) {
      game.particles.splice(0, game.particles.length - 70);
    }

    for (let i = 0; i < count; i++) {
      const angle = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.45;
      const spd = kind === 'dust' ? 35 + Math.random() * 55 : 55 + Math.random() * 115;
      game.particles.push({
        x,
        y,
        vx: Math.cos(angle) * spd,
        vy: Math.sin(angle) * spd - (kind === 'dust' ? 18 : 42),
        life: 0,
        maxLife: kind === 'dust' ? 0.34 + Math.random() * 0.16 : 0.48 + Math.random() * 0.24,
        size: kind === 'dust' ? 2.5 + Math.random() * 2.2 : 3.4 + Math.random() * 3.4,
        color: palette[i % palette.length],
        shape:
          kind === 'heart'
            ? 'heart'
            : kind === 'crown' || kind === 'gold'
              ? i % 2 === 0
                ? 'star'
                : 'heart'
              : kind === 'dust'
                ? 'dot'
                : i % 3 === 0
                  ? 'heart'
                  : 'star',
        rot: Math.random() * Math.PI,
      });
    }
  }

  function addPopup(x, y, text, color = '#462154', big = false) {
    if (game.popups.length >= 6) {
      game.popups.shift();
    }
    const clampedX = clamp(x, 66, Math.max(120, game.viewW - 66));
    let spawnY = y;
    for (let i = game.popups.length - 1; i >= 0; i--) {
      const p = game.popups[i];
      if (Math.abs(p.x - clampedX) < 62 && Math.abs(p.y - spawnY) < 22) {
        spawnY = Math.min(spawnY, p.y - 20);
      }
    }
    spawnY = Math.max(76, spawnY);
    game.popups.push({
      x: clampedX,
      y: spawnY,
      text,
      color,
      big,
      life: 0,
      maxLife: big ? 0.95 : 0.68,
    });
  }

  function executeJump() {
    const k = game.kuromi;
    if (game.mode !== 'playing') return false;

    if (k.onGround || k.coyoteTimer > 0) {
      k.vy = JUMP_VELOCITY;
      k.onGround = false;
      k.coyoteTimer = 0;
      k.jumpsUsed = 1;
      k.jumpBuffer = 0;
      k.scaleX = 0.84;
      k.scaleY = 1.18;
      k.expression = 'wink';
      k.expressionTimer = 0.38;
      spawnParticles(k.x, GROUND_Y - 4, 6, 'dust');
      audio.playJump();
      return true;
    }

    if (k.jumpsUsed < 2) {
      k.vy = DOUBLE_JUMP_VELOCITY;
      k.jumpsUsed = 2;
      k.jumpBuffer = 0;
      k.scaleX = 0.86;
      k.scaleY = 1.16;
      k.spinning = true;
      k.spin = 0;
      k.expression = 'wink';
      k.expressionTimer = 0.45;
      spawnParticles(k.x, k.y - 16, 9, 'heart');
      audio.playDoubleJump();
      return true;
    }

    return false;
  }

  function requestJumpInput() {
    if (game.mode !== 'playing') return;
    game.jumpPressedHeld = true;
    if (!executeJump()) {
      game.kuromi.jumpBuffer = JUMP_BUFFER_TIME;
    }
  }

  function releaseJumpInput() {
    game.jumpPressedHeld = false;
    const k = game.kuromi;
    if (game.mode === 'playing' && k.vy < -230) {
      k.vy *= 0.6;
    }
  }

  function triggerFastFall() {
    const k = game.kuromi;
    if (game.mode !== 'playing' || k.onGround) return false;
    k.vy = Math.max(k.vy, FAST_FALL_BOOST);
    spawnParticles(k.x, k.y - 18, 5, 'sparkle');
    return true;
  }

  /* ========================================================================
     Generador Variado & No-Repetitivo de Obstáculos, Cojines y Sorpresas
     ======================================================================== */
  const OBSTACLE_SPECS = {
    hatbox: { w: 40, h: 42, y: GROUND_Y - 42, hbPadX: 7, hbPadY: 7 },
    perfume: { w: 36, h: 52, y: GROUND_Y - 52, hbPadX: 6, hbPadY: 8 },
    doubleBox: { w: 46, h: 58, y: GROUND_Y - 58, hbPadX: 8, hbPadY: 8 },
    cloudPin: { w: 50, h: 30, y: GROUND_Y - 82, hbPadX: 8, hbPadY: 6 },
    bouncyBox: { w: 40, h: 40, y: GROUND_Y - 40, hbPadX: 7, hbPadY: 7 },
    chandelier: { w: 44, h: 38, y: GROUND_Y - 94, hbPadX: 7, hbPadY: 6 },
    swoopCloud: { w: 50, h: 28, y: GROUND_Y - 92, hbPadX: 8, hbPadY: 6 },
    perfumeMist: { w: 38, h: 48, y: GROUND_Y - 48, hbPadX: 6, hbPadY: 6 },
  };

  function pushObstacle(type, x, phaseOffset = 0) {
    const spec = OBSTACLE_SPECS[type];
    if (!spec) return null;
    const obs = {
      type,
      x,
      y: spec.y,
      w: spec.w,
      h: spec.h,
      hbPadX: spec.hbPadX,
      hbPadY: spec.hbPadY,
      phase: phaseOffset || Math.random() * Math.PI * 2,
    };
    game.obstacles.push(obs);
    return obs;
  }

  function pushCollectible(type, x, y, phase = 0) {
    const item = {
      type,
      x,
      y,
      r: type === 'mysteryBox' ? 15 : type === 'loveLetter' || type === 'crown' ? 14 : 12,
      collected: false,
      phase: phase || Math.random() * Math.PI * 2,
      vy: 0,
      vx: 0,
    };
    game.collectibles.push(item);
    return item;
  }

  function pushBounceCushion(x) {
    const prop = {
      type: 'bounceCushion',
      x,
      y: GROUND_Y - 24,
      w: 50,
      h: 24,
      squishTimer: 0,
      cooldown: 0,
    };
    game.props.push(prop);
    return prop;
  }

  function pushArcOver(obs, centerHighType = null) {
    const arcTypes = centerHighType
      ? ['gem', centerHighType, 'gem']
      : game.score >= 95 && Math.random() > 0.48
        ? ['gem', 'crown', 'gem']
        : ['gem', 'heart', 'gem'];
    [-38, 0, 38].forEach((dx, idx) => {
      const lift = idx === 1 ? 50 : 28;
      pushCollectible(arcTypes[idx], obs.x + obs.w * 0.5 + dx, obs.y - lift, idx * 0.7);
    });
  }

  function getMinSafeGap(mult = 1) {
    const reactionSec = game.event.state === 'active' && game.event.type === 'velvetExpress' ? 0.86 : 0.8;
    const base = Math.max(228, game.speed * reactionSec * mult);
    return base + Math.random() * 56;
  }

  function spawnWave() {
    const spawnX = Math.max(LOGICAL_W * 0.75, game.viewW) + 52;
    const ev = game.event.state === 'active' ? game.event.type : null;
    let pattern;

    if (ev === 'starlightShower') {
      pattern = Math.random() > 0.45 ? 'bounceSkyway' : 'lowHighChoice';
    } else if (ev === 'ribbonBreeze') {
      pattern = Math.random() > 0.45 ? 'skyBridge' : 'bounceSkyway';
    } else if (ev === 'velvetExpress') {
      pattern = Math.random() > 0.5 ? 'classicArc' : 'rhythmicHop';
    } else if (ev === 'mysteryParade') {
      pattern = Math.random() > 0.48 ? 'mysteryDrop' : 'bouncySurprise';
    } else {
      pattern = drawFromBag(game.patternBag, PATTERN_DECK_LIST, game.lastPattern);
      // Warm early progression for the very first 2 obstacles
      if (game.score < 55 && (pattern === 'doubleDive' || pattern === 'bouncySurprise')) {
        pattern = 'classicArc';
      }
    }
    game.lastPattern = pattern;

    let patternWidth = 60;

    switch (pattern) {
      case 'bounceSkyway': {
        pushBounceCushion(spawnX);
        // High sky ribbon of crowns + optional love letter or gem
        pushCollectible('heart', spawnX + 86, GROUND_Y - 146, 0.3);
        pushCollectible('crown', spawnX + 148, GROUND_Y - 172, 0.9);
        pushCollectible(
          Math.random() > 0.55 ? 'loveLetter' : 'crown',
          spawnX + 214,
          GROUND_Y - 156,
          1.4
        );
        pushCollectible('gem', spawnX + 276, GROUND_Y - 118, 2.0);
        // Safe downstream ground obstacle after sky descent
        const clearX = spawnX + Math.max(290, game.speed * 0.92);
        const tailObs = pushObstacle(Math.random() > 0.5 ? 'hatbox' : 'perfume', clearX);
        pushArcOver(tailObs, 'heart');
        patternWidth = clearX - spawnX + tailObs.w;
        break;
      }

      case 'lowHighChoice': {
        const highType = Math.random() > 0.5 ? 'chandelier' : 'cloudPin';
        const obs = pushObstacle(highType, spawnX);
        // Low path reward (safe sprint below!)
        pushCollectible('heart', spawnX + obs.w * 0.5 - 20, GROUND_Y - 24, 0.2);
        pushCollectible('gem', spawnX + obs.w * 0.5 + 20, GROUND_Y - 24, 0.8);
        // High risk-reward crown above
        pushCollectible('crown', spawnX + obs.w * 0.5, obs.y - 44, 1.3);
        patternWidth = obs.w;
        break;
      }

      case 'rhythmicHop': {
        const first = pushObstacle('hatbox', spawnX);
        pushArcOver(first);
        const stepGap = Math.max(205, game.speed * 0.72);
        const secondType = game.score >= 120 && Math.random() > 0.55 ? 'doubleBox' : 'perfume';
        const second = pushObstacle(secondType, spawnX + stepGap);
        pushArcOver(second, Math.random() > 0.5 ? 'crown' : 'heart');
        patternWidth = stepGap + second.w;
        break;
      }

      case 'bouncySurprise': {
        const hopper = pushObstacle('bouncyBox', spawnX);
        pushCollectible('gem', spawnX + hopper.w * 0.5 - 32, GROUND_Y - 102, 0.4);
        pushCollectible('crown', spawnX + hopper.w * 0.5, GROUND_Y - 122, 0.9);
        pushCollectible('gem', spawnX + hopper.w * 0.5 + 32, GROUND_Y - 102, 1.4);
        patternWidth = hopper.w;
        break;
      }

      case 'doubleDive': {
        const chan = pushObstacle('chandelier', spawnX);
        pushCollectible('heart', spawnX + chan.w * 0.5, GROUND_Y - 24, 0.5);
        const nextOffset = Math.max(215, game.speed * 0.74);
        const groundObs = pushObstacle(Math.random() > 0.5 ? 'hatbox' : 'perfume', spawnX + nextOffset);
        pushArcOver(groundObs, 'crown');
        patternWidth = nextOffset + groundObs.w;
        break;
      }

      case 'secretLetterSky': {
        pushBounceCushion(spawnX);
        pushCollectible('gem', spawnX + 95, GROUND_Y - 152, 0.3);
        pushCollectible('loveLetter', spawnX + 166, GROUND_Y - 182, 0.9);
        pushCollectible('crown', spawnX + 236, GROUND_Y - 148, 1.5);
        patternWidth = 250;
        break;
      }

      case 'perfumeParade': {
        const mist = pushObstacle('perfumeMist', spawnX);
        pushCollectible('gem', spawnX + mist.w * 0.5 - 38, mist.y - 60, 0.2);
        pushCollectible('crown', spawnX + mist.w * 0.5, mist.y - 84, 0.8);
        pushCollectible('gem', spawnX + mist.w * 0.5 + 38, mist.y - 60, 1.4);
        patternWidth = mist.w;
        break;
      }

      case 'skyBridge': {
        const swooper = pushObstacle('swoopCloud', spawnX);
        pushCollectible('heart', spawnX + swooper.w * 0.5, GROUND_Y - 24, 0.4);
        pushCollectible('crown', spawnX + swooper.w * 0.5 + 64, GROUND_Y - 134, 1.1);
        pushCollectible('gem', spawnX + swooper.w * 0.5 + 104, GROUND_Y - 114, 1.7);
        patternWidth = swooper.w + 90;
        break;
      }

      case 'mysteryDrop': {
        const obs = pushObstacle(Math.random() > 0.5 ? 'hatbox' : 'perfume', spawnX);
        pushArcOver(obs);
        const boxX = spawnX + Math.max(155, game.speed * 0.54);
        pushCollectible('mysteryBox', boxX, GROUND_Y - 68, 0.6);
        patternWidth = Math.max(obs.w, boxX - spawnX + 34);
        break;
      }

      case 'classicArc':
      default: {
        const kind =
          game.score >= 135 && Math.random() > 0.65
            ? 'doubleBox'
            : Math.random() > 0.45
              ? 'perfume'
              : 'hatbox';
        const obs = pushObstacle(kind, spawnX);
        pushArcOver(obs);
        patternWidth = obs.w;
        break;
      }
    }

    const gap = getMinSafeGap(ev === 'velvetExpress' ? 1.08 : 1);

    // Occasional sprint trail or rare mystery/macaron between waves
    if (Math.random() > 0.28) {
      const trailStart = spawnX + patternWidth + gap * 0.3;
      const needHeal = game.lives < 3 && Math.random() > 0.72;
      const rareMystery = !needHeal && ev !== 'mysteryParade' && Math.random() > 0.82;
      for (let i = 0; i < 3; i++) {
        const itemType =
          needHeal && i === 1
            ? 'macaron'
            : rareMystery && i === 1
              ? 'mysteryBox'
              : i % 2 === 0
                ? 'gem'
                : 'heart';
        pushCollectible(itemType, trailStart + i * 32, GROUND_Y - 28 - (i === 1 ? 14 : 0), i * 0.8);
      }
    }

    game.spawnDistLeft = patternWidth + gap;
  }

  /* ========================================================================
     Director de Eventos Mágicos y Cajas Misteriosas
     ======================================================================== */
  function getEventTitle(type) {
    switch (type) {
      case 'starlightShower':
        return tr('eventStarlight');
      case 'ribbonBreeze':
        return tr('eventBreeze');
      case 'velvetExpress':
        return tr('eventExpress');
      case 'mysteryParade':
        return tr('eventMystery');
      default:
        return '';
    }
  }

  function startSurpriseEvent(forcedType = null) {
    const chosen = forcedType || drawFromBag(game.event.bag, EVENT_DECK_LIST, game.event.lastType);
    game.event.lastType = chosen;
    game.event.type = chosen;
    game.event.state = 'active';
    game.event.spawnTick = 0;

    if (chosen === 'starlightShower') {
      game.event.duration = 6.5;
      setMoodTarget('amethystVelvet');
    } else if (chosen === 'ribbonBreeze') {
      game.event.duration = 7.0;
      setMoodTarget('sakuraBreeze');
    } else if (chosen === 'velvetExpress') {
      game.event.duration = 5.5;
      setMoodTarget('champagneGala');
    } else {
      game.event.duration = 6.5;
      setMoodTarget('roseDusk');
      const spawnX = Math.max(game.kuromi.x + 210, game.viewW * 0.62);
      pushCollectible('mysteryBox', spawnX, GROUND_Y - 64, 0.5);
    }

    game.event.timer = game.event.duration;
    audio.playEventChime();
  }

  function endSurpriseEvent() {
    game.event.state = 'calm';
    game.event.type = null;
    game.event.timer = 0;
    game.event.duration = 0;
    game.event.nextIn = 11.0 + Math.random() * 4.5;
    game.mood.cycleIdx = (game.mood.cycleIdx + 1) % MOOD_CYCLE.length;
    setMoodTarget(MOOD_CYCLE[game.mood.cycleIdx]);
  }

  function updateSurpriseDirector(dt) {
    // Smooth mood blend (~2.2s cross-fade)
    if (game.mood.mix < 1) {
      game.mood.mix = Math.min(1, game.mood.mix + dt * 0.45);
    }

    const ev = game.event;
    if (ev.state === 'calm') {
      game.mood.cycleTimer -= dt;
      if (game.mood.cycleTimer <= 0) {
        game.mood.cycleIdx = (game.mood.cycleIdx + 1) % MOOD_CYCLE.length;
        setMoodTarget(MOOD_CYCLE[game.mood.cycleIdx]);
        game.mood.cycleTimer = 20;
      }

      ev.nextIn -= dt;
      if (ev.nextIn <= 0) {
        ev.state = 'telegraph';
        ev.timer = 1.15;
        ev.duration = 1.15;
        audio.playEventChime();
      }
    } else if (ev.state === 'telegraph') {
      ev.timer -= dt;
      if (ev.timer <= 0) {
        startSurpriseEvent();
      }
    } else if (ev.state === 'active') {
      ev.timer -= dt;

      if (ev.type === 'starlightShower') {
        ev.spawnTick -= dt;
        if (ev.spawnTick <= 0) {
          ev.spawnTick = 0.38;
          const dropX = game.viewW * (0.45 + Math.random() * 0.52);
          const itemType = Math.random() > 0.7 ? 'crown' : Math.random() > 0.35 ? 'heart' : 'gem';
          const item = pushCollectible(itemType, dropX, 34, Math.random() * Math.PI);
          item.vx = -(game.speed * 0.25 + 40);
          item.vy = 115 + Math.random() * 55;
        }
      }

      if (ev.timer <= 0) {
        endSurpriseEvent();
      }
    }
  }

  function triggerMysteryOutcome(item) {
    const roll = drawFromBag(game.mysteryBag, MYSTERY_OUTCOMES, game.lastMystery);
    game.lastMystery = roll;
    audio.playMystery();
    spawnParticles(item.x, item.y, 16, 'crown');

    if (roll === 'shield') {
      game.shieldActive = true;
      addPopup(item.x, item.y - 16, tr('buffShield'), '#876335', true);
    } else if (roll === 'magnet') {
      game.magnetTimer = 7.0;
      addPopup(item.x, item.y - 16, tr('buffMagnet'), '#B83B6E', true);
    } else if (roll === 'fever') {
      game.feverTimer = 6.5;
      addPopup(item.x, item.y - 16, tr('buffFever'), '#876335', true);
    } else if (roll === 'petalClear') {
      game.petalWave.active = true;
      game.petalWave.x = 0;
      game.petalWave.convertedCount = 0;
      addPopup(item.x, item.y - 16, tr('buffPetalClear'), '#C93877', true);
    } else if (roll === 'crownJackpot') {
      const baseX = Math.max(game.kuromi.x + 150, game.viewW * 0.48);
      for (let i = 0; i < 4; i++) {
        pushCollectible('crown', baseX + i * 38, GROUND_Y - 54 - Math.sin((i / 3) * Math.PI) * 58, i * 0.6);
      }
      for (let j = 0; j < 3; j++) {
        pushCollectible('heart', baseX + 18 + j * 42, GROUND_Y - 26, j * 0.8);
      }
      addPopup(item.x, item.y - 16, tr('buffJackpot'), '#876335', true);
    }
  }

  /* ========================================================================
     Ciclo de Vida, Pausa y Colisiones
     ======================================================================== */
  function finishGameOver() {
    game.mode = 'gameover';
    if (Math.floor(game.score) > game.bestScore) {
      game.bestScore = Math.floor(game.score);
      game.isNewRecord = true;
    }
    persistBestIfNeeded();

    if (els.overScore) els.overScore.textContent = String(Math.floor(game.score));
    if (els.overTreats) els.overTreats.textContent = String(game.treats);
    if (els.overBest) els.overBest.textContent = String(Math.floor(game.bestScore));
    if (els.overRecord) els.overRecord.hidden = !game.isNewRecord;

    if (els.overMsg) {
      const s = Math.floor(game.score);
      els.overMsg.textContent =
        s >= 420 ? tr('overMsgHigh') : s >= 180 ? tr('overMsgMid') : tr('overMsgLow');
    }

    updateHud(true);
    syncOverlays();
    audio.playGameOver();

    window.setTimeout(() => {
      if (game.mode === 'gameover') {
        els.replayBtn?.focus({ preventScroll: true });
      }
    }, 60);
  }

  function handleObstacleHit(obs) {
    const k = game.kuromi;
    if (k.invulnTimer > 0) return;

    if (game.shieldActive) {
      game.shieldActive = false;
      k.invulnTimer = 1.1;
      k.expression = 'wink';
      k.expressionTimer = 0.5;
      spawnParticles(k.x + 6, k.y - 24, 16, 'heart');
      addPopup(k.x + 8, k.y - 44, tr('shieldSaved'), '#B83B6E', true);
      audio.playShieldBreak();
      return;
    }

    game.lives = Math.max(0, game.lives - 1);
    game.combo = 0;
    k.invulnTimer = 1.35;
    k.expression = 'dizzy';
    k.expressionTimer = 0.75;
    k.vy = Math.min(k.vy, -245);
    k.onGround = false;

    // Smooth rose inner vignette flash + brief tactile hitstop (zero screen shake)
    game.hitFlashAlpha = 0.32;
    game.hitstopTimer = 0.045;

    spawnParticles(k.x + 8, k.y - 24, 12, 'hit');
    audio.playHit();
    updateHud();

    if (game.lives <= 0) {
      finishGameOver();
    }
  }

  function handleCollectiblePickup(item) {
    item.collected = true;
    game.treats += 1;
    game.combo += 1;
    if (game.combo > game.bestCombo) game.bestCombo = game.combo;

    const comboMult = game.combo >= 10 ? 3 : game.combo >= 5 ? 2 : 1;
    const feverMult = game.feverTimer > 0 ? 2 : 1;
    const totalMult = comboMult * feverMult;

    const basePts =
      item.type === 'loveLetter'
        ? 50
        : item.type === 'crown'
          ? 30
          : item.type === 'mysteryBox'
            ? 25
            : item.type === 'macaron'
              ? 20
              : item.type === 'heart'
                ? 15
                : 10;
    const pts = basePts * totalMult;
    game.score += pts;

    if (Math.floor(game.score) > game.bestScore) {
      game.bestScore = Math.floor(game.score);
      game.isNewRecord = true;
    }

    const k = game.kuromi;
    k.expression = 'star';
    k.expressionTimer = 0.45;

    if (item.type === 'mysteryBox') {
      triggerMysteryOutcome(item);
    } else if (item.type === 'loveLetter') {
      const notes = tr('loveNotes');
      const noteArr = Array.isArray(notes) && notes.length ? notes : GAME_FALLBACK_I18N.loveNotes;
      game.loveNoteText = noteArr[game.loveNoteIndex % noteArr.length];
      game.loveNoteIndex += 1;
      game.loveNoteTimer = 3.2;
      spawnParticles(item.x, item.y, 14, 'heart');
      addPopup(item.x, item.y - 14, `+${pts} 💌`, '#B83B6E', true);
      audio.playLoveNote();
    } else if (item.type === 'macaron' && game.lives < 3) {
      game.lives += 1;
      spawnParticles(item.x, item.y, 12, 'heart');
      addPopup(item.x, item.y - 12, `${tr('healPopup')} +${pts}`, '#C93877', true);
      audio.playHeal();
    } else if (item.type === 'crown') {
      const praises = tr('praises');
      const praise = Array.isArray(praises)
        ? praises[(game.treats - 1) % praises.length]
        : '¡Divina!';
      spawnParticles(item.x, item.y, 14, 'crown');
      addPopup(item.x, item.y - 14, `${praise} +${pts}`, '#876335', true);
      audio.playCrown();
    } else {
      spawnParticles(item.x, item.y, 8, item.type === 'heart' ? 'heart' : 'sparkle');
      const label = totalMult > 1 ? `+${pts} ×${totalMult}` : `+${pts}`;
      addPopup(item.x, item.y - 10, label, item.type === 'heart' ? '#B83B6E' : '#462154', false);
      audio.playCollect(game.combo);
    }

    updateHud();
  }

  function computeObstacleBounds(obs) {
    let curY = obs.y;
    let extraTop = 0;

    if (obs.type === 'bouncyBox') {
      const hop = Math.abs(Math.sin(game.elapsed * 4.4 + obs.phase)) * 32;
      curY = obs.y - hop;
    } else if (obs.type === 'swoopCloud') {
      curY = obs.y + Math.sin(game.elapsed * 2.8 + obs.phase) * 24;
    } else if (obs.type === 'perfumeMist') {
      const pulse = 0.5 + 0.5 * Math.sin(game.elapsed * 3.6 + obs.phase);
      extraTop = 14 + pulse * 24;
    }

    return {
      drawY: curY,
      extraTop,
      left: obs.x + obs.hbPadX,
      right: obs.x + obs.w - obs.hbPadX,
      top: curY - extraTop + obs.hbPadY,
      bottom: curY + obs.h - 2,
    };
  }

  function stepFixed(dt) {
    game.elapsed += dt;

    // Clouds & ambient petals always drift smoothly
    game.clouds.forEach((c) => {
      c.x -= c.speed * dt;
      if (c.x + c.w < -20) c.x = game.viewW + 30;
    });

    const moodMix = getActiveMoodMix();
    const petalFactor = lerp(moodMix.a.petals, moodMix.b.petals, moodMix.t);
    if (petalFactor > 0.05) {
      game.ambientPetals.forEach((p) => {
        p.x += p.vx * dt;
        p.y += p.vy * dt;
        p.rot += dt * 1.4;
        if (p.y > GROUND_Y + 8 || p.x < -16) {
          p.x = Math.random() * (game.viewW + 40);
          p.y = -10 - Math.random() * 25;
        }
      });
    }

    if (game.mode === 'start') {
      game.scrollDist += 72 * dt;
      game.kuromi.runPhase += dt * 7;
      return;
    }

    if (game.mode !== 'playing') return;

    if (game.hitFlashAlpha > 0) {
      game.hitFlashAlpha = Math.max(0, game.hitFlashAlpha - dt * 0.9);
    }

    if (game.hitstopTimer > 0) {
      game.hitstopTimer = Math.max(0, game.hitstopTimer - dt);
      return;
    }

    updateSurpriseDirector(dt);

    // Smoothly interpolate speed boost (Velvet Express vs Normal)
    const targetBoost =
      game.event.state === 'active' && game.event.type === 'velvetExpress' ? 1.18 : 1.0;
    game.speedBoostFactor += (targetBoost - game.speedBoostFactor) * Math.min(1, dt * 3.5);
    game.baseSpeed = Math.min(485, 285 + game.score * 0.22);
    game.speed = game.baseSpeed * game.speedBoostFactor;

    const dx = game.speed * dt;
    game.scrollDist += dx;
    game.distance += dx;

    const expressScoreMult =
      game.event.state === 'active' && game.event.type === 'velvetExpress' ? 1.5 : 1.0;
    const feverScoreMult = game.feverTimer > 0 ? 1.5 : 1.0;
    game.score += dx * 0.032 * expressScoreMult * feverScoreMult;

    if (Math.floor(game.score) > game.bestScore) {
      game.bestScore = Math.floor(game.score);
      game.isNewRecord = true;
    }

    // Buff timers
    if (game.magnetTimer > 0) game.magnetTimer = Math.max(0, game.magnetTimer - dt);
    if (game.feverTimer > 0) game.feverTimer = Math.max(0, game.feverTimer - dt);
    if (game.loveNoteTimer > 0) game.loveNoteTimer = Math.max(0, game.loveNoteTimer - dt);

    // Sweeping Petal Wave that turns obstacles into pink hearts!
    if (game.petalWave.active) {
      game.petalWave.x += dt * 1150;
      for (let i = game.obstacles.length - 1; i >= 0; i--) {
        const obs = game.obstacles[i];
        if (obs.x <= game.petalWave.x + 28) {
          game.obstacles.splice(i, 1);
          pushCollectible('heart', obs.x + obs.w * 0.5, Math.min(GROUND_Y - 28, obs.y + obs.h * 0.4), i);
          spawnParticles(obs.x + obs.w * 0.5, obs.y + obs.h * 0.5, 6, 'heart');
          game.petalWave.convertedCount += 1;
        }
      }
      if (game.petalWave.x > game.viewW + 120) {
        game.petalWave.active = false;
      }
    }

    const k = game.kuromi;
    if (k.invulnTimer > 0) k.invulnTimer = Math.max(0, k.invulnTimer - dt);
    if (k.expressionTimer > 0) {
      k.expressionTimer = Math.max(0, k.expressionTimer - dt);
      if (k.expressionTimer === 0) k.expression = 'cheeky';
    }

    const isBreeze = game.event.state === 'active' && game.event.type === 'ribbonBreeze';
    const curGravity = GRAVITY * (isBreeze ? BREEZE_GRAVITY_MULT : 1);

    if (k.onGround) {
      k.coyoteTimer = COYOTE_TIME;
      k.runPhase += dt * (game.speed / 24);
    } else {
      k.coyoteTimer = Math.max(0, k.coyoteTimer - dt);
      k.vy += curGravity * dt;
      k.y += k.vy * dt;

      // Soft top-garland ceiling cushion so double-jumps + breeze never clip off canvas
      if (k.y < 86 && k.vy < 0) {
        k.y = 86;
        k.vy *= 0.25;
      }

      if (k.y >= GROUND_Y) {
        k.y = GROUND_Y;
        k.vy = 0;
        k.onGround = true;
        k.jumpsUsed = 0;
        k.spinning = false;
        k.spin = 0;
        k.scaleX = 1.18;
        k.scaleY = 0.84;
        spawnParticles(k.x, GROUND_Y - 2, 4, 'dust');
      }
    }

    if (k.jumpBuffer > 0) {
      k.jumpBuffer = Math.max(0, k.jumpBuffer - dt);
      executeJump();
    }

    // Spring squash & stretch recovery
    k.scaleX += (1 - k.scaleX) * Math.min(1, dt * 14);
    k.scaleY += (1 - k.scaleY) * Math.min(1, dt * 14);

    if (k.spinning) {
      k.spin += dt * 14.5;
      if (k.spin >= Math.PI * 2) {
        k.spin = 0;
        k.spinning = false;
      }
    }

    if (game.feverTimer > 0 && Math.random() < dt * 14) {
      spawnParticles(k.x - 10, k.y - 20, 1, 'gold');
    }

    // Spawn next varied wave
    game.spawnDistLeft -= dx;
    if (game.spawnDistLeft <= 0) {
      spawnWave();
    }

    const kBox = {
      left: k.x - 15,
      right: k.x + 15,
      top: k.y - 44,
      bottom: k.y - 2,
    };

    // Update interactive bounce cushions (props)
    for (let i = game.props.length - 1; i >= 0; i--) {
      const p = game.props[i];
      p.x -= dx;
      if (p.squishTimer > 0) p.squishTimer = Math.max(0, p.squishTimer - dt);
      if (p.cooldown > 0) p.cooldown = Math.max(0, p.cooldown - dt);

      if (
        p.cooldown <= 0 &&
        k.vy >= -140 &&
        kBox.right > p.x + 4 &&
        kBox.left < p.x + p.w - 4 &&
        kBox.bottom >= p.y - 4 &&
        kBox.top < p.y + p.h
      ) {
        p.squishTimer = 0.28;
        p.cooldown = 0.35;
        k.y = p.y - 2;
        k.vy = BOUNCE_VELOCITY;
        k.onGround = false;
        k.jumpsUsed = 1; // Leaves mid-air double-jump available!
        k.spinning = false;
        k.scaleX = 0.8;
        k.scaleY = 1.24;
        k.expression = 'star';
        k.expressionTimer = 0.55;
        spawnParticles(k.x, p.y, 12, 'heart');
        addPopup(k.x, p.y - 18, tr('bouncePopup'), '#B83B6E', true);
        audio.playBounce();
      }

      if (p.x + p.w < -48) {
        game.props.splice(i, 1);
      }
    }

    // Update obstacles & check collisions
    for (let i = game.obstacles.length - 1; i >= 0; i--) {
      const obs = game.obstacles[i];
      obs.x -= dx;
      const b = computeObstacleBounds(obs);

      if (
        kBox.right > b.left &&
        kBox.left < b.right &&
        kBox.bottom > b.top &&
        kBox.top < b.bottom
      ) {
        handleObstacleHit(obs);
      }

      if (obs.x + obs.w < -48) {
        game.obstacles.splice(i, 1);
      }
    }

    // Update collectibles, starlight rain gravity & heart magnet attraction
    const kCenterX = k.x;
    const kCenterY = k.y - 26;
    const magnetOn = game.magnetTimer > 0;
    const magnetRadiusSq = 165 * 165;

    for (let i = game.collectibles.length - 1; i >= 0; i--) {
      const c = game.collectibles[i];
      if (c.vy !== 0) {
        // Starlight shower falling items
        c.x += c.vx * dt;
        c.y += c.vy * dt;
        if (c.y >= GROUND_Y - 26) {
          c.y = GROUND_Y - 26;
          c.vy = 0;
          c.vx = 0;
        }
      } else {
        c.x -= dx;
      }

      if (!c.collected) {
        const dxToK = kCenterX - c.x;
        const dyToK = kCenterY - c.y;
        const distSq = dxToK * dxToK + dyToK * dyToK;

        if (magnetOn && distSq < magnetRadiusSq && distSq > 1) {
          const dist = Math.sqrt(distSq);
          const pull = 390 * dt;
          c.x += (dxToK / dist) * pull;
          c.y += (dyToK / dist) * pull;
        }

        const newDistSq = (kCenterX - c.x) ** 2 + (kCenterY - c.y) ** 2;
        if (newDistSq <= (c.r + 22) ** 2) {
          handleCollectiblePickup(c);
        }
      }

      if (c.collected || c.x + c.r < -36) {
        game.collectibles.splice(i, 1);
      }
    }

    // Particles
    for (let i = game.particles.length - 1; i >= 0; i--) {
      const p = game.particles[i];
      p.life += dt;
      p.x += p.vx * dt;
      p.y += p.vy * dt;
      p.vy += 220 * dt;
      if (p.life >= p.maxLife) {
        game.particles.splice(i, 1);
      }
    }

    // Floating score popups
    for (let i = game.popups.length - 1; i >= 0; i--) {
      const pop = game.popups[i];
      pop.life += dt;
      pop.y -= 36 * dt;
      if (pop.life >= pop.maxLife) {
        game.popups.splice(i, 1);
      }
    }

    updateHud();
  }

  /* ========================================================================
     Renderizado Vectorial Coquette (Zero Shake · 60fps Suave)
     ======================================================================== */
  function renderScene() {
    const ctx = els.ctx;
    if (!ctx) return;

    const sceneW = Math.max(LOGICAL_W, game.viewW);
    const { a: moodA, b: moodB, t: moodT } = getActiveMoodMix();

    ctx.save();

    // 1. Cross-fading Dreamy Boutique Sky Gradient
    const skyGrad = ctx.createLinearGradient(0, 0, 0, GROUND_Y);
    skyGrad.addColorStop(0, lerpRgb(moodA.skyTop, moodB.skyTop, moodT));
    skyGrad.addColorStop(0.55, lerpRgb(moodA.skyMid, moodB.skyMid, moodT));
    skyGrad.addColorStop(1, lerpRgb(moodA.skyBot, moodB.skyBot, moodT));
    ctx.fillStyle = skyGrad;
    ctx.fillRect(0, 0, sceneW, LOGICAL_H);

    // Soft spotlight / horizon glow
    const glowRgb = `${Math.round(lerp(moodA.glow[0], moodB.glow[0], moodT))}, ${Math.round(
      lerp(moodA.glow[1], moodB.glow[1], moodT)
    )}, ${Math.round(lerp(moodA.glow[2], moodB.glow[2], moodT))}`;
    const glowX = game.viewW * 0.68;
    const glowGrad = ctx.createRadialGradient(glowX, 92, 12, glowX, 92, 220);
    glowGrad.addColorStop(0, 'rgba(255, 240, 249, 0.88)');
    glowGrad.addColorStop(0.6, `rgba(${glowRgb}, 0.24)`);
    glowGrad.addColorStop(1, `rgba(${glowRgb}, 0)`);
    ctx.fillStyle = glowGrad;
    ctx.fillRect(0, 0, sceneW, GROUND_Y);

    // Optional Gala Spotlights during Champagne Gala / Velvet Express
    const spotlightStrength = lerp(moodA.spotlights, moodB.spotlights, moodT);
    if (spotlightStrength > 0.04) {
      ctx.save();
      ctx.fillStyle = `rgba(255, 247, 232, ${(0.18 * spotlightStrength).toFixed(3)})`;
      for (let s = 0; s < 2; s++) {
        const bx = game.viewW * (s === 0 ? 0.28 : 0.72);
        const sway = Math.sin(game.elapsed * 1.4 + s * 2.1) * 58;
        ctx.beginPath();
        ctx.moveTo(bx - 12, 0);
        ctx.lineTo(bx + 12, 0);
        ctx.lineTo(bx + 85 + sway, GROUND_Y);
        ctx.lineTo(bx - 85 + sway, GROUND_Y);
        ctx.closePath();
        ctx.fill();
      }
      ctx.restore();
    }

    // 2. Champagne Crescent Moon with tiny satin bow
    ctx.save();
    ctx.translate(Math.max(260, game.viewW - 92), 68);
    ctx.fillStyle = '#F7E7C8';
    ctx.beginPath();
    ctx.arc(0, 0, 22, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = lerpRgb(moodA.skyMid, moodB.skyMid, moodT);
    ctx.beginPath();
    ctx.arc(9, -5, 19, 0, Math.PI * 2);
    ctx.fill();
    drawBow(ctx, -12, -16, 0.58, '#F29CC9', '#462154');
    ctx.restore();

    // 3. Twinkling 4-point champagne stars
    const starBoost = lerp(moodA.starBoost, moodB.starBoost, moodT);
    game.stars.forEach((s) => {
      if (s.x > game.viewW + 12) return;
      const alpha = clamp((0.34 + 0.48 * Math.sin(game.elapsed * 2.2 + s.phase)) * starBoost, 0.12, 0.96);
      ctx.fillStyle = `rgba(197, 155, 94, ${alpha.toFixed(2)})`;
      drawSparkleStar(ctx, s.x, s.y, s.size, s.size * 0.34, game.elapsed * 0.3 + s.phase);
      ctx.fill();
    });

    // 4. Drifting pearl puff clouds
    game.clouds.forEach((c) => {
      ctx.save();
      ctx.fillStyle = 'rgba(255, 250, 254, 0.72)';
      ctx.beginPath();
      ctx.arc(c.x, c.y, 16, 0, Math.PI * 2);
      ctx.arc(c.x + 18, c.y - 6, 20, 0, Math.PI * 2);
      ctx.arc(c.x + 38, c.y, 15, 0, Math.PI * 2);
      ctx.arc(c.x + 18, c.y + 5, 17, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    });

    // 5. Far parallax: Deterministic tile index so heart balloons never pop on wrap
    const farPeriod = 170;
    const farTravel = game.scrollDist * 0.22;
    const baseTile = Math.floor(farTravel / farPeriod);
    const farOffset = farTravel % farPeriod;
    const winAlpha = lerp(moodA.windowGlow, moodB.windowGlow, moodT).toFixed(2);
    const tilesNeeded = Math.ceil(sceneW / farPeriod) + 2;

    for (let idx = -1; idx < tilesNeeded; idx++) {
      const worldTileIdx = baseTile + idx;
      const x = idx * farPeriod - farOffset;

      ctx.fillStyle = 'rgba(218, 185, 232, 0.34)';
      const bH = 88;
      ctx.fillRect(x + 12, GROUND_Y - bH, 68, bH);
      ctx.beginPath();
      ctx.arc(x + 46, GROUND_Y - bH, 34, Math.PI, 0);
      ctx.fill();

      ctx.fillStyle = `rgba(255, 245, 251, ${winAlpha})`;
      ctx.fillRect(x + 34, GROUND_Y - 58, 24, 34);
      ctx.beginPath();
      ctx.arc(x + 46, GROUND_Y - 58, 12, Math.PI, 0);
      ctx.fill();

      // Continuous phase tied to worldTileIdx
      const bobY = Math.sin(game.elapsed + worldTileIdx * 1.7) * 5;
      ctx.fillStyle = 'rgba(242, 166, 208, 0.3)';
      drawHeartPath(ctx, x + 122, GROUND_Y - 98 + bobY, 16);
      ctx.fill();
    }

    // Gentle Sakura Petals when Sakura Breeze / Gala is active
    const petalAlpha = lerp(moodA.petals, moodB.petals, moodT);
    if (petalAlpha > 0.05) {
      ctx.save();
      ctx.fillStyle = `rgba(244, 158, 204, ${(0.72 * petalAlpha).toFixed(2)})`;
      game.ambientPetals.forEach((p) => {
        if (p.x > game.viewW + 16) return;
        ctx.save();
        ctx.translate(p.x, p.y);
        ctx.rotate(p.rot);
        ctx.beginPath();
        ctx.ellipse(0, 0, p.size, p.size * 0.56, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      });
      ctx.restore();
    }

    // 6. Mid parallax: Scalloped Satin Ribbon Garland & Bows at top edge
    const garPeriod = 136;
    const garTravel = game.scrollDist * 0.48;
    const garOffset = garTravel % garPeriod;
    const garCount = Math.ceil(sceneW / garPeriod) + 2;

    ctx.strokeStyle = 'rgba(197, 155, 94, 0.42)';
    ctx.lineWidth = 1.6;
    ctx.beginPath();
    for (let idx = -1; idx < garCount; idx++) {
      const x = idx * garPeriod - garOffset;
      ctx.moveTo(x, 12);
      ctx.quadraticCurveTo(x + garPeriod * 0.5, 38, x + garPeriod, 12);
    }
    ctx.stroke();

    for (let idx = -1; idx < garCount; idx++) {
      const x = idx * garPeriod - garOffset;
      ctx.fillStyle = 'rgba(251, 247, 253, 0.9)';
      ctx.beginPath();
      ctx.arc(x + garPeriod * 0.5, 26, 2.4, 0, Math.PI * 2);
      ctx.fill();
      drawBow(ctx, x, 13, 0.62, '#F4A6D1', 'rgba(70, 33, 84, 0.65)');
    }

    // 7. Velvet Coquette Catwalk Ground
    const floorGrad = ctx.createLinearGradient(0, GROUND_Y, 0, LOGICAL_H);
    floorGrad.addColorStop(0, lerpRgb(moodA.floorTop, moodB.floorTop, moodT));
    floorGrad.addColorStop(0.28, lerpRgb(moodA.floorMid, moodB.floorMid, moodT));
    floorGrad.addColorStop(1, lerpRgb(moodA.floorBot, moodB.floorBot, moodT));
    ctx.fillStyle = floorGrad;
    ctx.fillRect(0, GROUND_Y, sceneW, LOGICAL_H - GROUND_Y);

    const tileW = 48;
    const tileOff = game.scrollDist % tileW;
    ctx.fillStyle = 'rgba(255, 247, 253, 0.25)';
    for (let x = -tileOff - tileW; x < sceneW + tileW; x += tileW) {
      ctx.beginPath();
      ctx.moveTo(x + tileW * 0.5, GROUND_Y + 18);
      ctx.lineTo(x + tileW * 0.78, GROUND_Y + 34);
      ctx.lineTo(x + tileW * 0.5, GROUND_Y + 50);
      ctx.lineTo(x + tileW * 0.22, GROUND_Y + 34);
      ctx.closePath();
      ctx.fill();
    }

    ctx.fillStyle = '#462154';
    ctx.fillRect(0, GROUND_Y, sceneW, 8);
    ctx.fillStyle = '#E6CCA6';
    ctx.fillRect(0, GROUND_Y, sceneW, 2);
    ctx.fillStyle = '#F3A8D2';
    ctx.fillRect(0, GROUND_Y + 8, sceneW, 3);

    const stitchOff = game.scrollDist % 24;
    ctx.fillStyle = 'rgba(255, 248, 253, 0.85)';
    for (let x = -stitchOff; x < sceneW + 24; x += 24) {
      ctx.beginPath();
      ctx.arc(x, GROUND_Y + 4.5, 1.2, 0, Math.PI * 2);
      ctx.fill();
    }

    // 8. Interactive Props (Velvet Bounce Cushions)
    game.props.forEach((p) => drawBounceCushion(ctx, p));

    // 9. Collectibles
    game.collectibles.forEach((c) => drawCollectible(ctx, c));

    // 10. Boutique Obstacles
    game.obstacles.forEach((o) => drawObstacle(ctx, o));

    // 11. Kuromi Runner + Buff Auras
    drawKuromiRunner(ctx);

    // 12. Sweeping Petal Wave
    if (game.petalWave.active) {
      drawPetalWave(ctx, game.petalWave.x);
    }

    // 13. Particles & Popups
    drawParticles(ctx);
    drawPopups(ctx);

    // 14. Smooth Rose Hit Vignette (replaces screen shake completely)
    if (game.hitFlashAlpha > 0.005) {
      const a = game.hitFlashAlpha;
      const vig = ctx.createRadialGradient(
        game.viewW * 0.5,
        LOGICAL_H * 0.5,
        LOGICAL_H * 0.28,
        game.viewW * 0.5,
        LOGICAL_H * 0.5,
        Math.max(game.viewW, LOGICAL_H) * 0.68
      );
      vig.addColorStop(0, 'rgba(217, 65, 128, 0)');
      vig.addColorStop(1, `rgba(217, 65, 128, ${a.toFixed(3)})`);
      ctx.fillStyle = vig;
      ctx.fillRect(0, 0, sceneW, LOGICAL_H);
    }

    // 15. In-Canvas HUD Overlay (Combo, Surprise Event Banner, Active Buffs, Love Notes — zero DOM layout shift)
    if (game.mode === 'playing' || game.mode === 'paused') {
      drawInCanvasHud(ctx);
    }

    ctx.restore();
  }

  function drawInCanvasHud(ctx) {
    const viewW = game.viewW;
    const barY = 38;

    // Top-left: Combo badge when combo >= 2
    if (game.combo >= 2) {
      const comboMult = game.combo >= 10 ? 3 : game.combo >= 5 ? 2 : 1;
      const feverMult = game.feverTimer > 0 ? 2 : 1;
      const totalMult = comboMult * feverMult;
      const text =
        totalMult > 1 ? `×${totalMult} · ${tr('comboPrefix')} ${game.combo}` : `${tr('comboPrefix')} ${game.combo}`;

      ctx.save();
      ctx.font = '700 11px "Plus Jakarta Sans", system-ui, sans-serif';
      const w = Math.max(76, ctx.measureText(text).width + 22);
      const pillGrad = ctx.createLinearGradient(12, barY, 12 + w, barY + 22);
      pillGrad.addColorStop(0, 'rgba(247, 183, 218, 0.94)');
      pillGrad.addColorStop(1, 'rgba(230, 204, 166, 0.94)');
      ctx.fillStyle = pillGrad;
      ctx.strokeStyle = 'rgba(70, 33, 84, 0.28)';
      ctx.lineWidth = 1;
      drawRoundedPill(ctx, 12, barY, w, 22, 11);
      ctx.fill();
      ctx.stroke();

      ctx.fillStyle = '#361542';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(text, 12 + w * 0.5, barY + 11.5);
      ctx.restore();
    }

    // Top-right: Active Buff chips
    const activeBuffs = [];
    if (game.shieldActive) {
      activeBuffs.push({ label: `◯ ${tr('buffShield')}`, ratio: 1, fill: '#F7C9E4', stroke: '#B83B6E' });
    }
    if (game.magnetTimer > 0) {
      activeBuffs.push({
        label: tr('buffMagnet'),
        ratio: game.magnetTimer / 7.0,
        fill: '#F5B5D8',
        stroke: '#C93877',
      });
    }
    if (game.feverTimer > 0) {
      activeBuffs.push({
        label: tr('buffFever'),
        ratio: game.feverTimer / 6.5,
        fill: '#F2DAB1',
        stroke: '#876335',
      });
    }

    if (activeBuffs.length > 0) {
      ctx.save();
      ctx.font = '700 10.5px "Plus Jakarta Sans", system-ui, sans-serif';
      let cursorX = viewW - 12;
      activeBuffs.forEach((b) => {
        const w = Math.max(66, ctx.measureText(b.label).width + 18);
        const bx = cursorX - w;
        ctx.fillStyle = 'rgba(255, 250, 254, 0.92)';
        ctx.strokeStyle = b.stroke;
        ctx.lineWidth = 1.1;
        drawRoundedPill(ctx, bx, barY, w, 22, 11);
        ctx.fill();
        ctx.stroke();

        // Slim timer bar inside pill bottom
        if (b.ratio < 1) {
          ctx.fillStyle = b.fill;
          ctx.fillRect(bx + 7, barY + 17.5, Math.max(4, (w - 14) * clamp(b.ratio, 0, 1)), 2);
        }

        ctx.fillStyle = '#361542';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(b.label, bx + w * 0.5, barY + 10.5);
        cursorX = bx - 6;
      });
      ctx.restore();
    }

    // Top-center: Event Telegraph / Active Event Banner OR Love Note Ribbon
    const ev = game.event;
    if (ev.state === 'telegraph' || ev.state === 'active') {
      const label = ev.state === 'telegraph' ? tr('eventIncoming') : getEventTitle(ev.type);
      const ratio = ev.duration > 0 ? clamp(ev.timer / ev.duration, 0, 1) : 1;
      const bannerY = viewW < 500 && (game.combo >= 2 || activeBuffs.length > 0) ? barY + 27 : barY;

      ctx.save();
      ctx.font = '700 11px "Plus Jakarta Sans", system-ui, sans-serif';
      const w = Math.min(viewW - 32, Math.max(150, ctx.measureText(label).width + 28));
      const bx = (viewW - w) * 0.5;
      ctx.fillStyle =
        ev.state === 'telegraph' ? 'rgba(255, 244, 250, 0.95)' : 'rgba(70, 33, 84, 0.88)';
      ctx.strokeStyle = ev.state === 'telegraph' ? '#DF4B92' : '#E6CCA6';
      ctx.lineWidth = 1.2;
      drawRoundedPill(ctx, bx, bannerY, w, 24, 12);
      ctx.fill();
      ctx.stroke();

      // Progress bar
      ctx.fillStyle = ev.state === 'telegraph' ? '#DF4B92' : '#F4A6D1';
      ctx.fillRect(bx + 10, bannerY + 19.5, Math.max(6, (w - 20) * ratio), 2);

      ctx.fillStyle = ev.state === 'telegraph' ? '#462154' : '#FFF9FD';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(label, viewW * 0.5, bannerY + 11);
      ctx.restore();
    }

    if (game.loveNoteTimer > 0 && game.loveNoteText) {
      const fade = game.loveNoteTimer < 0.45 ? game.loveNoteTimer / 0.45 : 1;
      const noteY = ev.state === 'active' || ev.state === 'telegraph' ? 72 : barY + 28;
      ctx.save();
      ctx.globalAlpha = clamp(fade, 0, 1);
      ctx.font = 'italic 600 13px "Cormorant Garamond", Georgia, serif';
      const msg = `💌 ${game.loveNoteText}`;
      const w = Math.min(viewW - 36, Math.max(160, ctx.measureText(msg).width + 26));
      const bx = (viewW - w) * 0.5;
      ctx.fillStyle = 'rgba(255, 249, 253, 0.95)';
      ctx.strokeStyle = '#E699C2';
      ctx.lineWidth = 1.3;
      drawRoundedPill(ctx, bx, noteY, w, 24, 12);
      ctx.fill();
      ctx.stroke();

      ctx.fillStyle = '#8F2D62';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(msg, viewW * 0.5, noteY + 12);
      ctx.restore();
    }
  }

  function drawPetalWave(ctx, waveX) {
    ctx.save();
    const grad = ctx.createLinearGradient(waveX - 90, 0, waveX + 20, 0);
    grad.addColorStop(0, 'rgba(244, 166, 209, 0)');
    grad.addColorStop(0.65, 'rgba(244, 166, 209, 0.48)');
    grad.addColorStop(1, 'rgba(255, 248, 253, 0)');
    ctx.fillStyle = grad;
    ctx.fillRect(waveX - 90, 0, 110, GROUND_Y);

    ctx.fillStyle = '#F79ACA';
    for (let i = 0; i < 8; i++) {
      const py = 54 + i * 34 + Math.sin(game.elapsed * 8 + i) * 8;
      const px = waveX - 18 - (i % 3) * 16;
      drawHeartPath(ctx, px, py, 10);
      ctx.fill();
    }
    ctx.restore();
  }

  function drawBounceCushion(ctx, p) {
    const squish = p.squishTimer > 0 ? Math.sin((p.squishTimer / 0.28) * Math.PI) * 0.35 : 0;
    const scaleX = 1 + squish * 0.45;
    const scaleY = 1 - squish;
    const cx = p.x + p.w * 0.5;
    const baseY = GROUND_Y;

    ctx.save();
    ctx.translate(cx, baseY);
    ctx.scale(scaleX, scaleY);

    // Cushion shadow
    ctx.fillStyle = 'rgba(43, 19, 54, 0.2)';
    ctx.beginPath();
    ctx.ellipse(0, 2, p.w * 0.5, 4, 0, 0, Math.PI * 2);
    ctx.fill();

    // Plush velvet pillow
    ctx.fillStyle = '#D96EA9';
    ctx.strokeStyle = '#3B194D';
    ctx.lineWidth = 1.7;
    ctx.beginPath();
    ctx.roundRect(-p.w * 0.5, -p.h + 4, p.w, p.h - 4, 10);
    ctx.fill();
    ctx.stroke();

    // Tufted top cushion sheen + stitched gold piping
    ctx.fillStyle = '#F7B7DA';
    ctx.beginPath();
    ctx.roundRect(-p.w * 0.42, -p.h + 1, p.w * 0.84, 9, 5);
    ctx.fill();
    ctx.stroke();

    // Gold heart emblem + corner tassels
    ctx.fillStyle = '#E6CCA6';
    ctx.beginPath();
    ctx.arc(-p.w * 0.5 + 2, -6, 3.2, 0, Math.PI * 2);
    ctx.arc(p.w * 0.5 - 2, -6, 3.2, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    drawHeartPath(ctx, 0, -p.h * 0.48, 8);
    ctx.fillStyle = '#FFF7FD';
    ctx.fill();

    ctx.restore();
  }

  function drawCollectible(ctx, c) {
    const bob = Math.sin(game.elapsed * 4.8 + c.phase) * 3.5;
    const cx = c.x;
    const cy = c.y + bob;

    ctx.save();
    ctx.translate(cx, cy);

    const aura = ctx.createRadialGradient(0, 0, 2, 0, 0, 20);
    if (c.type === 'crown' || c.type === 'mysteryBox') {
      aura.addColorStop(0, 'rgba(230, 204, 166, 0.72)');
      aura.addColorStop(1, 'rgba(230, 204, 166, 0)');
    } else if (c.type === 'heart' || c.type === 'macaron' || c.type === 'loveLetter') {
      aura.addColorStop(0, 'rgba(244, 166, 209, 0.65)');
      aura.addColorStop(1, 'rgba(244, 166, 209, 0)');
    } else {
      aura.addColorStop(0, 'rgba(181, 126, 212, 0.52)');
      aura.addColorStop(1, 'rgba(181, 126, 212, 0)');
    }
    ctx.fillStyle = aura;
    ctx.beginPath();
    ctx.arc(0, 0, 20, 0, Math.PI * 2);
    ctx.fill();

    if (c.type === 'gem') {
      ctx.fillStyle = '#9D5BB9';
      ctx.strokeStyle = '#331542';
      ctx.lineWidth = 1.6;
      ctx.beginPath();
      ctx.moveTo(0, -11);
      ctx.lineTo(10, 0);
      ctx.lineTo(0, 11);
      ctx.lineTo(-10, 0);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();

      ctx.fillStyle = '#F6DDFB';
      ctx.beginPath();
      ctx.moveTo(0, -7);
      ctx.lineTo(5, -1);
      ctx.lineTo(0, 3);
      ctx.lineTo(-4, -1);
      ctx.closePath();
      ctx.fill();
    } else if (c.type === 'heart') {
      ctx.fillStyle = '#EE76B2';
      ctx.strokeStyle = '#462154';
      ctx.lineWidth = 1.6;
      drawHeartPath(ctx, 0, 2, 22);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = '#FFE8F4';
      ctx.beginPath();
      ctx.ellipse(-4.2, -3.5, 2.5, 1.5, -0.5, 0, Math.PI * 2);
      ctx.fill();
    } else if (c.type === 'crown') {
      ctx.fillStyle = '#E6CCA6';
      ctx.strokeStyle = '#462154';
      ctx.lineWidth = 1.6;
      ctx.lineJoin = 'round';
      ctx.beginPath();
      ctx.moveTo(-11, 7);
      ctx.lineTo(-12, -5);
      ctx.lineTo(-5, 1);
      ctx.lineTo(0, -9);
      ctx.lineTo(5, 1);
      ctx.lineTo(12, -5);
      ctx.lineTo(11, 7);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();

      ctx.fillStyle = '#D95096';
      ctx.beginPath();
      ctx.arc(0, 2, 2.4, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#FFFFFF';
      [-12, 0, 12].forEach((px, idx) => {
        ctx.beginPath();
        ctx.arc(px, idx === 1 ? -9 : -5, 1.8, 0, Math.PI * 2);
        ctx.fill();
      });
    } else if (c.type === 'macaron') {
      ctx.fillStyle = '#F49BC7';
      ctx.strokeStyle = '#462154';
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.ellipse(0, -4, 11, 5, 0, Math.PI, Math.PI * 2);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();

      ctx.fillStyle = '#FFF7FD';
      ctx.fillRect(-10.5, -4, 21, 5);
      ctx.strokeRect(-10.5, -4, 21, 5);

      ctx.fillStyle = '#F49BC7';
      ctx.beginPath();
      ctx.ellipse(0, 1, 11, 5, 0, 0, Math.PI);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();

      ctx.fillStyle = '#D93B80';
      drawHeartPath(ctx, 0, -5, 7);
      ctx.fill();
    } else if (c.type === 'mysteryBox') {
      const tilt = Math.sin(game.elapsed * 5 + c.phase) * 0.08;
      ctx.rotate(tilt);

      // Gift box
      ctx.fillStyle = '#F5B5D8';
      ctx.strokeStyle = '#462154';
      ctx.lineWidth = 1.6;
      ctx.beginPath();
      ctx.roundRect(-12, -10, 24, 22, 5);
      ctx.fill();
      ctx.stroke();

      // Gold satin ribbon
      ctx.fillStyle = '#E6CCA6';
      ctx.fillRect(-3.5, -10, 7, 22);

      // "?" symbol
      ctx.fillStyle = '#462154';
      ctx.font = '800 13px "Plus Jakarta Sans", system-ui, sans-serif';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText('?', 0, 1.5);

      drawBow(ctx, 0, -12, 0.72, '#F7E7C8', '#462154');
    } else if (c.type === 'loveLetter') {
      const tilt = Math.sin(game.elapsed * 3.8 + c.phase) * 0.1;
      ctx.rotate(tilt);

      // Envelope body
      ctx.fillStyle = '#FFF7FD';
      ctx.strokeStyle = '#462154';
      ctx.lineWidth = 1.6;
      ctx.beginPath();
      ctx.roundRect(-13, -9, 26, 18, 3.5);
      ctx.fill();
      ctx.stroke();

      // Flap crease
      ctx.beginPath();
      ctx.moveTo(-13, -8);
      ctx.lineTo(0, 2);
      ctx.lineTo(13, -8);
      ctx.stroke();

      // Wax rose heart seal
      ctx.fillStyle = '#DE4E93';
      drawHeartPath(ctx, 0, 1, 9);
      ctx.fill();
    }

    ctx.restore();
  }

  function drawObstacle(ctx, o) {
    ctx.save();
    const bounds = computeObstacleBounds(o);
    const drawY = bounds.drawY;

    if (o.type === 'hatbox' || o.type === 'bouncyBox') {
      const { x, w, h } = o;
      const isBouncy = o.type === 'bouncyBox';

      // Shadow when bouncyBox hops
      if (isBouncy) {
        const alt = GROUND_Y - (drawY + h);
        const sScale = Math.max(0.45, 1 - alt / 64);
        ctx.fillStyle = `rgba(43, 19, 54, ${(0.2 * sScale).toFixed(2)})`;
        ctx.beginPath();
        ctx.ellipse(x + w * 0.5, GROUND_Y + 2, 16 * sScale, 3.5 * sScale, 0, 0, Math.PI * 2);
        ctx.fill();
      }

      ctx.fillStyle = isBouncy ? '#D96EA9' : '#532568';
      ctx.strokeStyle = '#1B1024';
      ctx.lineWidth = 1.8;
      ctx.beginPath();
      ctx.roundRect(x + 3, drawY + 10, w - 6, h - 10, 5);
      ctx.fill();
      ctx.stroke();

      ctx.fillStyle = isBouncy ? '#F7E7C8' : '#F4A6D1';
      ctx.fillRect(x + w * 0.5 - 4, drawY + 10, 8, h - 10);

      ctx.fillStyle = '#FBF7FD';
      ctx.beginPath();
      ctx.roundRect(x, drawY + 6, w, 10, 4);
      ctx.fill();
      ctx.stroke();

      drawBow(ctx, x + w * 0.5, drawY + 4, 0.92, isBouncy ? '#E6CCA6' : '#F49CC9', '#1B1024');
    } else if (o.type === 'perfume' || o.type === 'perfumeMist') {
      const { x, w, h } = o;

      // Visible pulsing perfume mist puff above perfumeMist
      if (o.type === 'perfumeMist' && bounds.extraTop > 4) {
        const mistCenterX = x + w * 0.5;
        const puffCount = 3;
        for (let m = 0; m < puffCount; m++) {
          const frac = (m + 1) / puffCount;
          const py = drawY - bounds.extraTop * frac + 6;
          const r = 9 + frac * 7;
          ctx.fillStyle = `rgba(244, 152, 204, ${(0.42 - frac * 0.14).toFixed(2)})`;
          ctx.beginPath();
          ctx.arc(mistCenterX + Math.sin(game.elapsed * 5 + m) * 4, py, r, 0, Math.PI * 2);
          ctx.fill();
        }
        ctx.fillStyle = '#FFF9FD';
        drawSparkleStar(ctx, mistCenterX, drawY - bounds.extraTop + 10, 5.5, 2, game.elapsed * 2);
        ctx.fill();
      }

      ctx.fillStyle = o.type === 'perfumeMist' ? '#F3B4DA' : '#F7C9E4';
      ctx.strokeStyle = '#1B1024';
      ctx.lineWidth = 1.8;
      ctx.beginPath();
      ctx.roundRect(x + 2, drawY + 16, w - 4, h - 16, 8);
      ctx.fill();
      ctx.stroke();

      ctx.fillStyle = 'rgba(216, 120, 178, 0.45)';
      ctx.beginPath();
      ctx.roundRect(x + 6, drawY + 24, w - 12, h - 28, 5);
      ctx.fill();

      ctx.fillStyle = '#E6CCA6';
      ctx.beginPath();
      ctx.roundRect(x + w * 0.5 - 5, drawY + 8, 10, 8, 2);
      ctx.fill();
      ctx.stroke();

      ctx.fillStyle = '#FBF7FD';
      ctx.beginPath();
      ctx.arc(x + w * 0.5, drawY + 4, 5, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();

      ctx.fillStyle = '#EB87BA';
      ctx.beginPath();
      ctx.arc(x + w - 2, drawY + 11, 5.5, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();

      ctx.fillStyle = '#462154';
      drawHeartPath(ctx, x + w * 0.5, drawY + 34, 9);
      ctx.fill();
    } else if (o.type === 'doubleBox') {
      const { x, w, h } = o;
      ctx.fillStyle = '#A874C9';
      ctx.strokeStyle = '#1B1024';
      ctx.lineWidth = 1.8;
      ctx.beginPath();
      ctx.roundRect(x, drawY + 24, w, h - 24, 5);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = '#E6CCA6';
      ctx.fillRect(x + w * 0.5 - 4, drawY + 24, 8, h - 24);

      ctx.fillStyle = '#F5B5D8';
      ctx.beginPath();
      ctx.roundRect(x + 7, drawY + 6, w - 14, 20, 4);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = '#462154';
      ctx.fillRect(x + w * 0.5 - 3, drawY + 6, 6, 20);

      drawBow(ctx, x + w * 0.5, drawY + 4, 0.85, '#E6CCA6', '#1B1024');
    } else if (o.type === 'cloudPin' || o.type === 'swoopCloud') {
      const cx = o.x + o.w * 0.5;
      const cy = drawY + o.h * 0.5;
      ctx.translate(cx, cy);
      ctx.fillStyle = o.type === 'swoopCloud' ? '#C79EE3' : '#D9B1EA';
      ctx.strokeStyle = '#1B1024';
      ctx.lineWidth = 1.7;
      ctx.beginPath();
      ctx.arc(-11, 2, 10, 0, Math.PI * 2);
      ctx.arc(0, -4, 13, 0, Math.PI * 2);
      ctx.arc(12, 2, 10, 0, Math.PI * 2);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();

      drawBow(ctx, 0, -14, 0.65, '#F39CC8', '#1B1024');
      ctx.strokeStyle = '#1B1024';
      ctx.lineWidth = 1.6;
      ctx.beginPath();
      ctx.moveTo(-8, 1);
      ctx.lineTo(-3, 3);
      ctx.moveTo(8, 1);
      ctx.lineTo(3, 3);
      ctx.stroke();
    } else if (o.type === 'chandelier') {
      const cx = o.x + o.w * 0.5;
      const cy = drawY + 12;
      const sway = Math.sin(game.elapsed * 3.1 + o.phase) * 0.08;

      // Delicate chain anchored to top garland
      ctx.strokeStyle = '#C59B5E';
      ctx.lineWidth = 1.6;
      ctx.beginPath();
      ctx.moveTo(cx, 12);
      ctx.lineTo(cx, cy);
      ctx.stroke();

      ctx.translate(cx, cy);
      ctx.rotate(sway);

      // Curved gold chandelier arms
      ctx.strokeStyle = '#876335';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(-18, 8);
      ctx.quadraticCurveTo(0, 18, 18, 8);
      ctx.moveTo(-12, 2);
      ctx.quadraticCurveTo(0, 10, 12, 2);
      ctx.stroke();

      // Pearl & crystal teardrops
      [-17, 0, 17].forEach((dx, idx) => {
        const yOff = idx === 1 ? 19 : 11;
        ctx.fillStyle = idx === 1 ? '#F7C5E1' : '#FFF9FD';
        ctx.strokeStyle = '#462154';
        ctx.lineWidth = 1.3;
        ctx.beginPath();
        ctx.moveTo(dx, yOff - 5);
        ctx.lineTo(dx + 4.5, yOff + 2);
        ctx.lineTo(dx, yOff + 9);
        ctx.lineTo(dx - 4.5, yOff + 2);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();
      });

      drawBow(ctx, 0, -2, 0.72, '#F4A6D1', '#462154');
    }

    ctx.restore();
  }

  function drawKuromiRunner(ctx) {
    const k = game.kuromi;

    const alt = Math.max(0, GROUND_Y - k.y);
    const shadowScale = Math.max(0.35, 1 - alt / 190);
    ctx.fillStyle = `rgba(43, 19, 54, ${(0.22 * shadowScale).toFixed(2)})`;
    ctx.beginPath();
    ctx.ellipse(k.x, GROUND_Y + 4, 21 * shadowScale, 4.5 * shadowScale, 0, 0, Math.PI * 2);
    ctx.fill();

    // Soft magnet aura behind Kuromi
    if (game.magnetTimer > 0) {
      const pulse = 1 + Math.sin(game.elapsed * 7) * 0.08;
      ctx.save();
      ctx.strokeStyle = 'rgba(235, 118, 180, 0.55)';
      ctx.lineWidth = 1.8;
      ctx.setLineDash([5, 5]);
      ctx.beginPath();
      ctx.arc(k.x, k.y - 24, 34 * pulse, 0, Math.PI * 2);
      ctx.stroke();
      ctx.restore();
    }

    // Iridescent Pearl Shield bubble around Kuromi
    if (game.shieldActive) {
      ctx.save();
      const shGrad = ctx.createRadialGradient(k.x - 6, k.y - 30, 6, k.x, k.y - 24, 32);
      shGrad.addColorStop(0, 'rgba(255, 255, 255, 0.14)');
      shGrad.addColorStop(0.75, 'rgba(244, 166, 209, 0.25)');
      shGrad.addColorStop(1, 'rgba(230, 204, 166, 0.65)');
      ctx.fillStyle = shGrad;
      ctx.strokeStyle = '#FFF9FD';
      ctx.lineWidth = 1.8;
      ctx.beginPath();
      ctx.arc(k.x, k.y - 24, 31, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      ctx.restore();
    }

    if (k.invulnTimer > 0 && Math.floor(k.invulnTimer * 16) % 2 === 0) {
      return;
    }

    const stride = k.onGround ? Math.sin(k.runPhase) : 0.45;
    const bounceY = k.onGround ? Math.abs(Math.cos(k.runPhase)) * 3.5 : 0;

    ctx.save();
    ctx.translate(k.x, k.y - bounceY);
    ctx.scale(k.scaleX, k.scaleY);

    if (k.spinning && !game.reducedMotion) {
      ctx.translate(0, -24);
      ctx.rotate(k.spin);
      ctx.translate(0, 24);
    }

    const tailWag = Math.sin(game.elapsed * 9) * 0.2;
    ctx.save();
    ctx.translate(-11, -13);
    ctx.rotate(tailWag);
    ctx.strokeStyle = '#180E20';
    ctx.lineWidth = 2.4;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.quadraticCurveTo(-11, -2, -14, -10);
    ctx.stroke();
    ctx.fillStyle = '#180E20';
    ctx.beginPath();
    ctx.moveTo(-14, -14);
    ctx.lineTo(-19, -8);
    ctx.lineTo(-10, -8);
    ctx.closePath();
    ctx.fill();
    ctx.restore();

    ctx.fillStyle = '#FBF7FD';
    ctx.strokeStyle = '#180E20';
    ctx.lineWidth = 1.7;
    ctx.beginPath();
    ctx.ellipse(-6 - stride * 5, -3.5 - Math.max(0, -stride * 3), 5.2, 3.6, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    ctx.beginPath();
    ctx.ellipse(6 + stride * 5, -3.5 - Math.max(0, stride * 3), 5.2, 3.6, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    ctx.fillStyle = '#1B1024';
    ctx.beginPath();
    ctx.moveTo(-10, -18);
    ctx.lineTo(-14, -7);
    ctx.lineTo(14, -7);
    ctx.lineTo(10, -18);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    ctx.fillStyle = '#F5B5D8';
    ctx.fillRect(-13.5, -9, 27, 2.8);
    ctx.fillStyle = '#D8A7EC';
    ctx.beginPath();
    ctx.moveTo(-9, -19);
    ctx.lineTo(-5, -14);
    ctx.lineTo(0, -18.5);
    ctx.lineTo(5, -14);
    ctx.lineTo(9, -19);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    ctx.fillStyle = '#FBF7FD';
    ctx.beginPath();
    ctx.ellipse(-11 + stride * 3, -14, 4, 3, -0.3, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    ctx.beginPath();
    ctx.ellipse(11 - stride * 3, -14, 4, 3, 0.3, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    ctx.save();
    ctx.translate(0, -35);

    ctx.fillStyle = '#180E20';
    ctx.strokeStyle = '#180E20';
    ctx.lineWidth = 1.9;
    ctx.lineJoin = 'round';
    ctx.beginPath();
    ctx.moveTo(-16, 4);
    ctx.lineTo(-20, -19);
    ctx.quadraticCurveTo(-11, -18, -5, -10);
    ctx.lineTo(5, -10);
    ctx.quadraticCurveTo(11, -18, 20, -19);
    ctx.lineTo(16, 4);
    ctx.quadraticCurveTo(16, 15, 0, 15);
    ctx.quadraticCurveTo(-16, 15, -16, 4);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    ctx.fillStyle = '#F4A6D1';
    ctx.beginPath();
    ctx.arc(-20, -19, 3.6, 0, Math.PI * 2);
    ctx.arc(20, -19, 3.6, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    ctx.fillStyle = '#F4A6D1';
    ctx.beginPath();
    ctx.ellipse(1, -6.5, 4.4, 3.5, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#180E20';
    ctx.beginPath();
    ctx.arc(-0.6, -6.8, 0.9, 0, Math.PI * 2);
    ctx.arc(2.6, -6.8, 0.9, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = '#FBF7FD';
    ctx.beginPath();
    ctx.moveTo(-12.5, 3);
    ctx.bezierCurveTo(-12.5, -4, -5, -5.5, 1, -1);
    ctx.bezierCurveTo(7, -5.5, 13.5, -4, 13.5, 3);
    ctx.bezierCurveTo(13.5, 11.5, 7, 14, 0.5, 14);
    ctx.bezierCurveTo(-6.5, 14, -12.5, 11.5, -12.5, 3);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    ctx.fillStyle = 'rgba(244, 152, 200, 0.72)';
    ctx.beginPath();
    ctx.ellipse(-7.5, 7.2, 2.6, 1.5, 0, 0, Math.PI * 2);
    ctx.ellipse(9, 7.2, 2.6, 1.5, 0, 0, Math.PI * 2);
    ctx.fill();

    ctx.strokeStyle = '#180E20';
    ctx.fillStyle = '#180E20';
    ctx.lineWidth = 1.6;
    if (k.expression === 'dizzy') {
      ctx.beginPath();
      ctx.moveTo(-7, 2);
      ctx.lineTo(-3, 4.2);
      ctx.lineTo(-7, 6.4);
      ctx.moveTo(9, 2);
      ctx.lineTo(5, 4.2);
      ctx.lineTo(9, 6.4);
      ctx.stroke();
    } else if (k.expression === 'star') {
      ctx.fillStyle = '#C93877';
      drawSparkleStar(ctx, -4.5, 4.2, 4, 1.5, 0.2);
      ctx.fill();
      drawSparkleStar(ctx, 6.2, 4.2, 4, 1.5, -0.2);
      ctx.fill();
    } else {
      ctx.beginPath();
      ctx.ellipse(-4.5, 4.5, 2, 2.8, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#FFFFFF';
      ctx.beginPath();
      ctx.arc(-4.1, 3.5, 0.75, 0, Math.PI * 2);
      ctx.fill();

      if (k.expression === 'wink') {
        ctx.beginPath();
        ctx.arc(6.5, 5, 2.6, Math.PI, Math.PI * 2);
        ctx.stroke();
      } else {
        ctx.fillStyle = '#180E20';
        ctx.beginPath();
        ctx.ellipse(6.5, 4.5, 2, 2.8, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = '#FFFFFF';
        ctx.beginPath();
        ctx.arc(6.9, 3.5, 0.75, 0, Math.PI * 2);
        ctx.fill();
      }

      ctx.strokeStyle = '#180E20';
      ctx.beginPath();
      ctx.moveTo(-7.2, 1.2);
      ctx.lineTo(-2.5, 2.4);
      ctx.moveTo(9.2, 1.2);
      ctx.lineTo(4.5, 2.4);
      ctx.stroke();
    }

    ctx.fillStyle = '#EB7CB4';
    ctx.beginPath();
    ctx.ellipse(1.2, 6.3, 1.7, 1.1, 0, 0, Math.PI * 2);
    ctx.fill();

    ctx.strokeStyle = '#180E20';
    ctx.lineWidth = 1.4;
    ctx.beginPath();
    ctx.moveTo(-2, 9.8);
    ctx.quadraticCurveTo(1.5, 12.2, 4.8, 9.2);
    ctx.stroke();

    drawBow(ctx, -14, -9, 0.55, '#F5A4CF', '#180E20');
    ctx.restore();

    drawBow(ctx, 1, -13.5, 0.55, '#F4A6D1', '#180E20');
    ctx.restore();
  }

  function drawParticles(ctx) {
    game.particles.forEach((p) => {
      const alpha = Math.max(0, 1 - p.life / p.maxLife);
      ctx.save();
      ctx.globalAlpha = alpha;
      ctx.fillStyle = p.color;
      if (p.shape === 'heart') {
        drawHeartPath(ctx, p.x, p.y, p.size * 2.1);
        ctx.fill();
      } else if (p.shape === 'star') {
        drawSparkleStar(ctx, p.x, p.y, p.size * 1.4, p.size * 0.45, p.rot + p.life * 3);
        ctx.fill();
      } else {
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.restore();
    });
  }

  function drawPopups(ctx) {
    game.popups.forEach((pop) => {
      const progress = pop.life / pop.maxLife;
      const alpha = progress < 0.2 ? progress / 0.2 : Math.max(0, 1 - (progress - 0.2) / 0.8);
      ctx.save();
      ctx.globalAlpha = alpha;
      ctx.font = pop.big
        ? '700 16px "Cormorant Garamond", Georgia, serif'
        : '700 13px "Plus Jakarta Sans", system-ui, sans-serif';
      ctx.textAlign = 'center';
      ctx.lineWidth = 3;
      ctx.strokeStyle = 'rgba(255, 249, 254, 0.94)';
      ctx.strokeText(pop.text, pop.x, pop.y);
      ctx.fillStyle = pop.color;
      ctx.fillText(pop.text, pop.x, pop.y);
      ctx.restore();
    });
  }

  /* ========================================================================
     Bucle Fixed-Timestep & Ciclo de Vida
     ======================================================================== */
  function tick(now) {
    if (!els.dialog?.open) {
      stopLoop();
      return;
    }
    if (!game.lastTime) game.lastTime = now;
    const frameDt = Math.min(0.05, Math.max(0, (now - game.lastTime) / 1000));
    game.lastTime = now;

    if (game.mode !== 'paused') {
      game.accumulator += frameDt;
      let steps = 0;
      while (game.accumulator >= FIXED_DT && steps < MAX_SUBSTEPS) {
        stepFixed(FIXED_DT);
        game.accumulator -= FIXED_DT;
        steps += 1;
      }
      if (steps >= MAX_SUBSTEPS) {
        game.accumulator = 0;
      }
    }

    renderScene();
    game.rafId = window.requestAnimationFrame(tick);
  }

  function startLoop() {
    if (game.rafId) return;
    game.lastTime = 0;
    game.accumulator = 0;
    game.rafId = window.requestAnimationFrame(tick);
  }

  function stopLoop() {
    if (game.rafId) {
      window.cancelAnimationFrame(game.rafId);
      game.rafId = 0;
    }
    game.lastTime = 0;
    game.accumulator = 0;
  }

  function startRun() {
    audio.ensureCtx();
    resetRunState('playing');
    audio.playUnlock();
    renderScene();
    startLoop();
  }

  function pauseGame() {
    if (game.mode !== 'playing') return false;
    game.mode = 'paused';
    activeJumpPointers.clear();
    game.jumpPressedHeld = false;
    persistBestIfNeeded();
    syncOverlays();
    renderScene();
    window.setTimeout(() => {
      if (game.mode === 'paused') {
        els.resumeBtn?.focus({ preventScroll: true });
      }
    }, 40);
    return true;
  }

  function resumeGame() {
    if (game.mode !== 'paused') return false;
    game.mode = 'playing';
    game.lastTime = 0;
    game.accumulator = 0;
    syncOverlays();
    startLoop();
    return true;
  }

  function openGame() {
    if (!game.initialized) initGame();
    if (!els.dialog) return;

    game.reducedMotion = Boolean(window.matchMedia?.('(prefers-reduced-motion: reduce)')?.matches);
    syncLanguage();
    resetRunState('start');
    audio.playUnlock();

    if (typeof window.openTopLayer === 'function') {
      window.openTopLayer(els.dialog);
    } else if (!els.dialog.open) {
      els.dialog.showModal();
    }

    resizeCanvas();
    renderScene();
    startLoop();

    window.setTimeout(() => {
      if (els.dialog.open && game.mode === 'start') {
        els.startBtn?.focus({ preventScroll: true });
      }
    }, 50);
  }

  function closeGame() {
    stopLoop();
    persistBestIfNeeded();
    if (!els.dialog?.open) return;
    if (typeof window.closeTopLayer === 'function') {
      window.closeTopLayer(els.dialog);
    } else {
      els.dialog.close();
    }
  }

  function syncLanguage() {
    updateHud(true);
    updateSoundButtonUi();
    updatePauseButtonUi();
    if (game.mode === 'gameover' && els.overMsg) {
      const s = Math.floor(game.score);
      els.overMsg.textContent =
        s >= 420 ? tr('overMsgHigh') : s >= 180 ? tr('overMsgMid') : tr('overMsgLow');
    }
  }

  function initGame() {
    if (game.initialized) return;
    els.dialog = document.getElementById('kuromi-game-dialog');
    els.canvas = document.getElementById('kuromi-game-canvas');
    if (!els.dialog || !els.canvas) return;
    els.ctx = els.canvas.getContext('2d');

    els.startOverlay = document.getElementById('kuromi-overlay-start');
    els.pauseOverlay = document.getElementById('kuromi-overlay-pause');
    els.overOverlay = document.getElementById('kuromi-overlay-over');
    els.hudScore = document.getElementById('kuromi-hud-score');
    els.hudHearts = document.getElementById('kuromi-hud-hearts');
    els.hudBest = document.getElementById('kuromi-hud-best');
    els.overRecord = document.getElementById('kuromi-over-record');
    els.overMsg = document.getElementById('kuromi-over-msg');
    els.overScore = document.getElementById('kuromi-over-score');
    els.overTreats = document.getElementById('kuromi-over-treats');
    els.overBest = document.getElementById('kuromi-over-best');
    els.pauseBtn = document.getElementById('kuromi-pause-toggle');
    els.soundBtn = document.getElementById('kuromi-sound-toggle');
    els.closeBtn = document.getElementById('kuromi-game-close-btn');
    els.startBtn = document.getElementById('kuromi-game-start-btn');
    els.resumeBtn = document.getElementById('kuromi-game-resume-btn');
    els.restartBtn = document.getElementById('kuromi-game-restart-btn');
    els.replayBtn = document.getElementById('kuromi-game-replay-btn');
    els.exitBtn = document.getElementById('kuromi-game-exit-btn');
    els.jumpBtn = document.getElementById('kuromi-jump-btn');

    seedAtmosphere();

    // Direct modal cancel & backdrop protection (prevents accidental close while playing)
    els.dialog.addEventListener('cancel', (event) => {
      event.preventDefault();
      if (game.mode === 'playing') {
        pauseGame();
      } else {
        closeGame();
      }
    });

    els.dialog.addEventListener('click', (event) => {
      if (event.target !== els.dialog) return;
      if (game.mode === 'playing') return;
      closeGame();
    });

    els.dialog.addEventListener('close', () => {
      stopLoop();
      persistBestIfNeeded();
      activeJumpPointers.clear();
      game.mode = 'idle';
      game.jumpPressedHeld = false;
      syncOverlays();
    });

    els.closeBtn?.addEventListener('click', closeGame);
    els.exitBtn?.addEventListener('click', closeGame);

    els.pauseBtn?.addEventListener('click', () => {
      if (game.mode === 'playing') pauseGame();
      else if (game.mode === 'paused') resumeGame();
    });

    els.resumeBtn?.addEventListener('click', resumeGame);
    els.restartBtn?.addEventListener('click', startRun);

    els.soundBtn?.addEventListener('click', () => {
      audio.muted = !audio.muted;
      saveStoredValue(MUTE_KEY, audio.muted ? 1 : 0);
      updateSoundButtonUi();
      if (!audio.muted) audio.playCollect(2);
    });

    els.startBtn?.addEventListener('click', startRun);
    els.replayBtn?.addEventListener('click', startRun);

    // Canvas & Jump Button pointer tracking with fast-fall swipe-down on canvas
    const bindJumpControl = (target, allowSwipeDown = false) => {
      if (!target) return;

      target.addEventListener('pointerdown', (e) => {
        if (e.button !== undefined && e.button !== 0 && e.pointerType === 'mouse') return;
        e.preventDefault();
        activeJumpPointers.set(e.pointerId, { startY: e.clientY, fastFell: false });
        try {
          target.setPointerCapture?.(e.pointerId);
        } catch {
          // Ignore synthetic PointerEvent capture
        }
        requestJumpInput();
      });

      if (allowSwipeDown) {
        target.addEventListener('pointermove', (e) => {
          const ptr = activeJumpPointers.get(e.pointerId);
          if (!ptr || ptr.fastFell || game.mode !== 'playing') return;
          if (!game.kuromi.onGround && e.clientY - ptr.startY >= 28) {
            ptr.fastFell = true;
            triggerFastFall();
          }
        });
      }

      const endPtr = (e) => {
        if (!activeJumpPointers.has(e.pointerId)) return;
        activeJumpPointers.delete(e.pointerId);
        try {
          target.releasePointerCapture?.(e.pointerId);
        } catch {
          // Ignore release failures
        }
        if (activeJumpPointers.size === 0) {
          releaseJumpInput();
        }
      };

      target.addEventListener('pointerup', endPtr);
      target.addEventListener('pointercancel', endPtr);
      target.addEventListener('contextmenu', (e) => e.preventDefault());
    };

    bindJumpControl(els.canvas, true);
    bindJumpControl(els.jumpBtn, false);

    // Auto-pause when tab is hidden or window loses focus while playing
    document.addEventListener('visibilitychange', () => {
      if (document.visibilityState === 'hidden') {
        persistBestIfNeeded();
        if (els.dialog?.open && game.mode === 'playing') {
          pauseGame();
        }
      }
    });

    window.addEventListener('blur', () => {
      if (els.dialog?.open && game.mode === 'playing') {
        pauseGame();
      }
    });

    window.addEventListener('pagehide', persistBestIfNeeded);

    // Full keyboard controls
    document.addEventListener('keydown', (e) => {
      if (!els.dialog?.open) return;

      if (e.code === 'KeyP') {
        if (game.mode === 'playing') {
          e.preventDefault();
          pauseGame();
          return;
        }
        if (game.mode === 'paused') {
          e.preventDefault();
          resumeGame();
          return;
        }
      }

      const isJumpKey = e.code === 'Space' || e.code === 'ArrowUp' || e.code === 'KeyW';
      const isDownKey = e.code === 'ArrowDown' || e.code === 'KeyS';

      if (game.mode === 'playing') {
        if (isJumpKey) {
          if (e.target?.closest?.('button') && e.target !== els.jumpBtn) return;
          e.preventDefault();
          if (!e.repeat) requestJumpInput();
        } else if (isDownKey) {
          e.preventDefault();
          triggerFastFall();
        }
      } else if (game.mode === 'paused') {
        if (e.code === 'Enter' || isJumpKey) {
          if (e.target?.closest?.('button')) return;
          e.preventDefault();
          resumeGame();
        }
      } else if ((game.mode === 'start' || game.mode === 'gameover') && (isJumpKey || e.code === 'Enter')) {
        if (e.target === els.closeBtn || e.target === els.soundBtn || e.target === els.exitBtn) return;
        if (e.target?.closest?.('button') && e.target !== els.startBtn && e.target !== els.replayBtn) return;
        e.preventDefault();
        startRun();
      }
    });

    document.addEventListener('keyup', (e) => {
      if (!els.dialog?.open || game.mode !== 'playing') return;
      if (e.code === 'Space' || e.code === 'ArrowUp' || e.code === 'KeyW') {
        releaseJumpInput();
      }
    });

    if ('ResizeObserver' in window) {
      const ro = new ResizeObserver(() => resizeCanvas());
      ro.observe(els.canvas);
    }
    window.addEventListener('resize', resizeCanvas, { passive: true });

    updateSoundButtonUi();
    updatePauseButtonUi();
    updateHud(true);
    game.initialized = true;
  }

  window.AmatistaKuromiGame = {
    init: initGame,
    open: openGame,
    close: closeGame,
    start: startRun,
    pause: pauseGame,
    resume: resumeGame,
    jump: requestJumpInput,
    syncLanguage,
    triggerEventForTest(type = 'starlightShower') {
      if (!els.dialog?.open) openGame();
      if (game.mode !== 'playing') startRun();
      startSurpriseEvent(type);
      renderScene();
    },
    spawnMysteryForTest() {
      if (!els.dialog?.open) openGame();
      if (game.mode !== 'playing') startRun();
      const x = game.kuromi.x + 120;
      pushCollectible('mysteryBox', x, GROUND_Y - 40, 0.4);
      renderScene();
    },
    triggerGameOverForTest(score = 240, treats = 12) {
      if (!els.dialog?.open) openGame();
      startRun();
      game.score = score;
      game.treats = treats;
      game.lives = 0;
      finishGameOver();
    },
    getState() {
      return {
        initialized: game.initialized,
        open: Boolean(els.dialog?.open),
        mode: game.mode,
        score: Math.floor(game.score),
        distance: Math.round(game.distance),
        treats: game.treats,
        combo: game.combo,
        lives: game.lives,
        bestScore: Math.floor(game.bestScore),
        obstaclesCount: game.obstacles.length,
        propsCount: game.props.length,
        collectiblesCount: game.collectibles.length,
        rafRunning: Boolean(game.rafId),
        muted: audio.muted,
        shieldActive: game.shieldActive,
        magnetTimer: Number(game.magnetTimer.toFixed(2)),
        feverTimer: Number(game.feverTimer.toFixed(2)),
        eventState: game.event.state,
        eventType: game.event.type,
        moodTo: game.mood.to,
        loveNoteTimer: Number(game.loveNoteTimer.toFixed(2)),
      };
    },
  };
})();

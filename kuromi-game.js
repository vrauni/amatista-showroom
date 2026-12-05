(() => {
  'use strict';

  const LOGICAL_W = 680;
  const LOGICAL_H = 390;
  const GROUND_Y = 326;
  const KUROMI_X = 122;

  const GRAVITY = 1860;
  const JUMP_VELOCITY = -645;
  const DOUBLE_JUMP_VELOCITY = -580;
  const FAST_FALL_BOOST = 980;
  const COYOTE_TIME = 0.095;
  const JUMP_BUFFER_TIME = 0.115;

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
    soundOnAria: 'Silenciar sonido del juego',
    soundOffAria: 'Activar sonido del juego',
    praises: ['¡Divina!', '¡Coqueta!', '¡Reina!', '¡Icónica!', '¡Brillas!', '¡Preciosa!'],
    healPopup: '+1 ♥',
  };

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

    playTone(freq, delay = 0, dur = 0.14, gainPeak = 0.065, type = 'triangle', freqEnd = null) {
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
        this.playTone(f, i * 0.055, 0.22, 0.055, 'triangle');
      });
    }

    playJump() {
      this.playTone(440, 0, 0.12, 0.06, 'sine', 698.46);
    }

    playDoubleJump() {
      this.playTone(587.33, 0, 0.11, 0.06, 'triangle', 880);
      this.playTone(987.77, 0.05, 0.14, 0.045, 'sine', 1174.66);
    }

    playCollect(combo = 0) {
      const pentatonic = [523.25, 587.33, 659.25, 783.99, 880, 1046.5, 1174.66, 1318.5];
      const base = pentatonic[combo % pentatonic.length];
      this.playTone(base, 0, 0.14, 0.055, 'triangle');
      this.playTone(base * 1.5, 0.045, 0.16, 0.035, 'sine');
    }

    playCrown() {
      [659.25, 783.99, 1046.5, 1318.5].forEach((f, i) => {
        this.playTone(f, i * 0.045, 0.2, 0.055, 'triangle');
      });
    }

    playHeal() {
      [587.33, 739.99, 880, 1174.66].forEach((f, i) => {
        this.playTone(f, i * 0.05, 0.22, 0.05, 'sine');
      });
    }

    playHit() {
      this.playTone(293.66, 0, 0.18, 0.075, 'triangle', 146.83);
      this.playTone(220, 0.04, 0.2, 0.055, 'sine', 123.47);
    }

    playGameOver() {
      [523.25, 440, 392, 329.63].forEach((f, i) => {
        this.playTone(f, i * 0.1, 0.28, 0.055, 'triangle');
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

    // Ribbon tails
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

    // Left loop
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.bezierCurveTo(-9, -9, -18, -4, -14, 3);
    ctx.bezierCurveTo(-11, 8, -3, 5, 0, 1);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    // Right loop
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.bezierCurveTo(9, -9, 18, -4, 14, 3);
    ctx.bezierCurveTo(11, 8, 3, 5, 0, 1);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    // Center knot
    ctx.beginPath();
    ctx.ellipse(0, 0.5, 3.3, 2.8, 0, 0, Math.PI * 2);
    ctx.fillStyle = '#FCE6F3';
    ctx.fill();
    ctx.stroke();

    ctx.restore();
  }

  /* ========================================================================
     Controlador del Juego Secreto de Kuromi
     ======================================================================== */
  const els = {
    dialog: null,
    canvas: null,
    ctx: null,
    startOverlay: null,
    overOverlay: null,
    hudScore: null,
    hudCombo: null,
    hudHearts: null,
    hudBest: null,
    overRecord: null,
    overMsg: null,
    overScore: null,
    overTreats: null,
    overBest: null,
    soundBtn: null,
    closeBtn: null,
    startBtn: null,
    replayBtn: null,
    exitBtn: null,
    jumpBtn: null,
  };

  const audio = new CoquetteAudio();

  const game = {
    initialized: false,
    mode: 'idle', // 'idle' | 'start' | 'playing' | 'gameover'
    rafId: 0,
    lastTime: 0,
    elapsed: 0,
    scrollDist: 0,
    speed: 285,
    score: 0,
    distance: 0,
    treats: 0,
    combo: 0,
    bestCombo: 0,
    lives: 3,
    bestScore: loadStoredNumber(BEST_KEY, 0),
    isNewRecord: false,
    spawnDistLeft: 180,
    shakeTime: 0,
    shakeIntensity: 0,
    jumpPressedHeld: false,
    reducedMotion: false,
    viewW: LOGICAL_W,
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
    collectibles: [],
    particles: [],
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
  }

  function resizeCanvas() {
    if (!els.canvas || !els.ctx) return;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const rect = els.canvas.getBoundingClientRect();
    if (rect.width > 20 && rect.height > 20) {
      const scale = rect.height / LOGICAL_H;
      game.viewW = Math.max(400, Math.round(rect.width / scale));
      const targetW = Math.round(rect.width * dpr);
      const targetH = Math.round(rect.height * dpr);
      if (els.canvas.width !== targetW || els.canvas.height !== targetH) {
        els.canvas.width = targetW;
        els.canvas.height = targetH;
      }
      els.ctx.setTransform(dpr * scale, 0, 0, dpr * scale, 0, 0);
    } else {
      game.viewW = LOGICAL_W;
      const targetW = Math.round(LOGICAL_W * dpr);
      const targetH = Math.round(LOGICAL_H * dpr);
      if (els.canvas.width !== targetW || els.canvas.height !== targetH) {
        els.canvas.width = targetW;
        els.canvas.height = targetH;
      }
      els.ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }
    game.kuromi.x = Math.round(Math.min(KUROMI_X, game.viewW * 0.19));
  }

  function resetRunState(toMode = 'playing') {
    game.mode = toMode;
    game.speed = 285;
    game.score = 0;
    game.distance = 0;
    game.treats = 0;
    game.combo = 0;
    game.bestCombo = 0;
    game.lives = 3;
    game.isNewRecord = false;
    game.spawnDistLeft = 190;
    game.shakeTime = 0;
    game.shakeIntensity = 0;
    game.obstacles = [];
    game.collectibles = [];
    game.particles = [];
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

    updateHud();
    syncOverlays();
  }

  function syncOverlays() {
    if (els.startOverlay) {
      els.startOverlay.hidden = game.mode !== 'start';
    }
    if (els.overOverlay) {
      els.overOverlay.hidden = game.mode !== 'gameover';
    }
    if (els.jumpBtn) {
      const disabled = game.mode !== 'playing';
      els.jumpBtn.disabled = disabled;
    }
  }

  function updateHud() {
    if (els.hudScore) els.hudScore.textContent = String(Math.floor(game.score));
    if (els.hudBest) els.hudBest.textContent = String(Math.floor(game.bestScore));

    if (els.hudCombo) {
      const mult = game.combo >= 10 ? 3 : game.combo >= 5 ? 2 : 1;
      if (game.combo >= 2 && game.mode === 'playing') {
        els.hudCombo.hidden = false;
        els.hudCombo.textContent =
          mult > 1 ? `×${mult} · ${tr('comboPrefix')} ${game.combo}` : `${tr('comboPrefix')} ${game.combo}`;
      } else {
        els.hudCombo.hidden = true;
      }
    }

    if (els.hudHearts) {
      const heartNodes = els.hudHearts.querySelectorAll('.kuromi-hud-heart');
      heartNodes.forEach((node, idx) => {
        const lost = idx >= game.lives;
        node.classList.toggle('is-lost', lost);
        node.textContent = lost ? '♡' : '♥';
      });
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
          : ['#E6CCA6', '#F4A6D1', '#D8A7EC', '#FFF9FD'];
    for (let i = 0; i < count; i++) {
      const angle = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.45;
      const spd = kind === 'dust' ? 35 + Math.random() * 55 : 55 + Math.random() * 115;
      game.particles.push({
        x,
        y,
        vx: Math.cos(angle) * spd,
        vy: Math.sin(angle) * spd - (kind === 'dust' ? 18 : 42),
        life: 0,
        maxLife: kind === 'dust' ? 0.36 + Math.random() * 0.16 : 0.48 + Math.random() * 0.25,
        size: kind === 'dust' ? 2.5 + Math.random() * 2.5 : 3.5 + Math.random() * 3.5,
        color: palette[i % palette.length],
        shape:
          kind === 'heart'
            ? 'heart'
            : kind === 'crown'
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
    game.popups.push({
      x,
      y,
      text,
      color,
      big,
      life: 0,
      maxLife: big ? 0.95 : 0.72,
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
      spawnParticles(k.x, k.y - 16, 10, 'heart');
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

  function spawnWave() {
    const spawnX = Math.max(LOGICAL_W * 0.72, game.viewW) + 46;
    const score = game.score;
    const r = Math.random();

    // Decide obstacle type with smooth difficulty ramp
    let type = 'hatbox';
    if (score >= 130 && r > 0.78) {
      type = 'doubleBox';
    } else if (score >= 70 && r > 0.56) {
      type = 'cloudPin';
    } else if (r > 0.34) {
      type = 'perfume';
    }

    const obstacleSpecs = {
      hatbox: { w: 40, h: 42, y: GROUND_Y - 42, hbPadX: 6, hbPadY: 6 },
      perfume: { w: 36, h: 52, y: GROUND_Y - 52, hbPadX: 6, hbPadY: 7 },
      doubleBox: { w: 46, h: 58, y: GROUND_Y - 58, hbPadX: 7, hbPadY: 8 },
      cloudPin: { w: 50, h: 30, y: GROUND_Y - 82, hbPadX: 7, hbPadY: 5 },
    };

    const spec = obstacleSpecs[type];
    game.obstacles.push({
      type,
      x: spawnX,
      y: spec.y,
      w: spec.w,
      h: spec.h,
      hbPadX: spec.hbPadX,
      hbPadY: spec.hbPadY,
      phase: Math.random() * Math.PI * 2,
    });

    // Spawn enticing coquette collectibles in matching arcs/trails
    if (type === 'cloudPin') {
      // Safe low hearts below OR risky high crown above cloud
      game.collectibles.push({
        type: 'heart',
        x: spawnX + spec.w * 0.5,
        y: GROUND_Y - 24,
        r: 13,
        collected: false,
        phase: 0.4,
      });
      game.collectibles.push({
        type: 'crown',
        x: spawnX + spec.w * 0.5,
        y: spec.y - 46,
        r: 14,
        collected: false,
        phase: 1.1,
      });
    } else {
      // Graceful 3-item rainbow arc right over the obstacle
      const arcTypes =
        score >= 90 && Math.random() > 0.48
          ? ['gem', 'crown', 'gem']
          : ['gem', 'heart', 'gem'];
      [-38, 0, 38].forEach((dx, idx) => {
        const apexLift = idx === 1 ? 48 : 26;
        game.collectibles.push({
          type: arcTypes[idx],
          x: spawnX + spec.w * 0.5 + dx,
          y: spec.y - apexLift,
          r: 12,
          collected: false,
          phase: idx * 0.7,
        });
      });
    }

    // Add a bonus flat sprint trail after spacing
    const gap = Math.max(225, 315 - Math.min(85, score * 0.14)) + Math.random() * 85;
    if (Math.random() > 0.25) {
      const trailStart = spawnX + spec.w + gap * 0.36;
      const useHeal = game.lives < 3 && Math.random() > 0.74;
      for (let i = 0; i < 3; i++) {
        game.collectibles.push({
          type: useHeal && i === 1 ? 'macaron' : i % 2 === 0 ? 'gem' : 'heart',
          x: trailStart + i * 32,
          y: GROUND_Y - 26 - (i === 1 ? 10 : 0),
          r: 12,
          collected: false,
          phase: i * 0.9,
        });
      }
    }

    game.spawnDistLeft = gap + spec.w;
  }

  function finishGameOver() {
    game.mode = 'gameover';
    if (Math.floor(game.score) > game.bestScore) {
      game.bestScore = Math.floor(game.score);
      game.isNewRecord = true;
      saveStoredValue(BEST_KEY, game.bestScore);
    }

    if (els.overScore) els.overScore.textContent = String(Math.floor(game.score));
    if (els.overTreats) els.overTreats.textContent = String(game.treats);
    if (els.overBest) els.overBest.textContent = String(Math.floor(game.bestScore));
    if (els.overRecord) els.overRecord.hidden = !game.isNewRecord;

    if (els.overMsg) {
      const s = Math.floor(game.score);
      els.overMsg.textContent =
        s >= 420 ? tr('overMsgHigh') : s >= 180 ? tr('overMsgMid') : tr('overMsgLow');
    }

    updateHud();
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

    game.lives = Math.max(0, game.lives - 1);
    game.combo = 0;
    k.invulnTimer = 1.35;
    k.expression = 'dizzy';
    k.expressionTimer = 0.75;
    k.vy = Math.min(k.vy, -260);
    k.onGround = false;
    game.shakeTime = 0.22;
    game.shakeIntensity = 5;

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

    const mult = game.combo >= 10 ? 3 : game.combo >= 5 ? 2 : 1;
    const basePts =
      item.type === 'crown' ? 30 : item.type === 'macaron' ? 20 : item.type === 'heart' ? 15 : 10;
    const pts = basePts * mult;
    game.score += pts;

    if (Math.floor(game.score) > game.bestScore) {
      game.bestScore = Math.floor(game.score);
      game.isNewRecord = true;
      saveStoredValue(BEST_KEY, game.bestScore);
    }

    const k = game.kuromi;
    k.expression = 'star';
    k.expressionTimer = 0.45;

    if (item.type === 'macaron' && game.lives < 3) {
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
      const label = mult > 1 ? `+${pts} ×${mult}` : `+${pts}`;
      addPopup(item.x, item.y - 10, label, item.type === 'heart' ? '#B83B6E' : '#462154', false);
      audio.playCollect(game.combo);
    }

    updateHud();
  }

  function updatePhysics(dt) {
    game.elapsed += dt;

    // Gentle cloud drift in all visible modes
    game.clouds.forEach((c) => {
      c.x -= c.speed * dt;
      if (c.x + c.w < -20) c.x = game.viewW + 30;
    });

    if (game.mode === 'start') {
      game.scrollDist += 72 * dt;
      game.kuromi.runPhase += dt * 7;
      return;
    }

    if (game.mode !== 'playing') return;

    // Smooth speed escalation
    game.speed = Math.min(505, 285 + game.score * 0.24);
    const dx = game.speed * dt;
    game.scrollDist += dx;
    game.distance += dx;
    game.score += dx * 0.032;

    if (Math.floor(game.score) > game.bestScore) {
      game.bestScore = Math.floor(game.score);
      game.isNewRecord = true;
      saveStoredValue(BEST_KEY, game.bestScore);
    }

    if (game.shakeTime > 0) {
      game.shakeTime = Math.max(0, game.shakeTime - dt);
    }

    const k = game.kuromi;
    if (k.invulnTimer > 0) k.invulnTimer = Math.max(0, k.invulnTimer - dt);
    if (k.expressionTimer > 0) {
      k.expressionTimer = Math.max(0, k.expressionTimer - dt);
      if (k.expressionTimer === 0) k.expression = 'cheeky';
    }

    if (k.onGround) {
      k.coyoteTimer = COYOTE_TIME;
      k.runPhase += dt * (game.speed / 24);
    } else {
      k.coyoteTimer = Math.max(0, k.coyoteTimer - dt);
      k.vy += GRAVITY * dt;
      k.y += k.vy * dt;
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

    // Spawn waves cleanly
    game.spawnDistLeft -= dx;
    if (game.spawnDistLeft <= 0) {
      spawnWave();
    }

    // Hitbox for Kuromi (fair & responsive inner bounds)
    const kBox = {
      left: k.x - 15,
      right: k.x + 15,
      top: k.y - 44,
      bottom: k.y - 2,
    };

    // Update obstacles & check collisions
    for (let i = game.obstacles.length - 1; i >= 0; i--) {
      const obs = game.obstacles[i];
      obs.x -= dx;
      const oLeft = obs.x + obs.hbPadX;
      const oRight = obs.x + obs.w - obs.hbPadX;
      const oTop = obs.y + obs.hbPadY;
      const oBottom = obs.y + obs.h - 2;

      if (
        kBox.right > oLeft &&
        kBox.left < oRight &&
        kBox.bottom > oTop &&
        kBox.top < oBottom
      ) {
        handleObstacleHit(obs);
      }

      if (obs.x + obs.w < -40) {
        game.obstacles.splice(i, 1);
      }
    }

    // Update collectibles & pickups
    const kCenterX = k.x;
    const kCenterY = k.y - 26;
    for (let i = game.collectibles.length - 1; i >= 0; i--) {
      const c = game.collectibles[i];
      c.x -= dx;
      if (!c.collected) {
        const distSq = (c.x - kCenterX) ** 2 + (c.y - kCenterY) ** 2;
        if (distSq <= (c.r + 22) ** 2) {
          handleCollectiblePickup(c);
        }
      }
      if (c.collected || c.x + c.r < -30) {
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
     Renderizado Vectorial Coquette (Canvas 2D)
     ======================================================================== */
  function renderScene() {
    const ctx = els.ctx;
    if (!ctx) return;

    ctx.save();

    if (game.shakeTime > 0 && !game.reducedMotion) {
      const mag = game.shakeIntensity * (game.shakeTime / 0.22);
      ctx.translate((Math.random() - 0.5) * mag * 2, (Math.random() - 0.5) * mag * 2);
    }

    const sceneW = Math.max(LOGICAL_W, game.viewW);

    // 1. Dreamy blush-lavender dusk sky gradient
    const skyGrad = ctx.createLinearGradient(0, 0, 0, GROUND_Y);
    skyGrad.addColorStop(0, '#FDF4FC');
    skyGrad.addColorStop(0.55, '#F8E7F7');
    skyGrad.addColorStop(1, '#EED4F3');
    ctx.fillStyle = skyGrad;
    ctx.fillRect(0, 0, sceneW, LOGICAL_H);

    // Subtle rose spotlight behind horizon
    const glowX = game.viewW * 0.68;
    const glowGrad = ctx.createRadialGradient(glowX, 92, 12, glowX, 92, 220);
    glowGrad.addColorStop(0, 'rgba(255, 240, 249, 0.9)');
    glowGrad.addColorStop(0.6, 'rgba(243, 180, 221, 0.22)');
    glowGrad.addColorStop(1, 'rgba(243, 180, 221, 0)');
    ctx.fillStyle = glowGrad;
    ctx.fillRect(0, 0, sceneW, GROUND_Y);

    // 2. Champagne Crescent Moon with tiny satin bow
    ctx.save();
    ctx.translate(Math.max(260, game.viewW - 92), 68);
    ctx.fillStyle = '#F7E7C8';
    ctx.beginPath();
    ctx.arc(0, 0, 22, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#FBEBF8';
    ctx.beginPath();
    ctx.arc(9, -5, 19, 0, Math.PI * 2);
    ctx.fill();
    drawBow(ctx, -12, -16, 0.58, '#F29CC9', '#462154');
    ctx.restore();

    // 3. Twinkling 4-point champagne stars
    game.stars.forEach((s) => {
      if (s.x > game.viewW + 12) return;
      const alpha = 0.35 + 0.5 * Math.sin(game.elapsed * 2.2 + s.phase);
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

    // 5. Far parallax: Boutique Salon silhouettes & glowing arched windows
    const farPeriod = 170;
    const farOffset = (game.scrollDist * 0.22) % farPeriod;
    for (let x = -farOffset - farPeriod; x < sceneW + farPeriod; x += farPeriod) {
      ctx.fillStyle = 'rgba(218, 185, 232, 0.34)';
      const bH = 88;
      ctx.fillRect(x + 12, GROUND_Y - bH, 68, bH);
      ctx.beginPath();
      ctx.arc(x + 46, GROUND_Y - bH, 34, Math.PI, 0);
      ctx.fill();

      // Warm boutique arch window
      ctx.fillStyle = 'rgba(255, 245, 251, 0.56)';
      ctx.fillRect(x + 34, GROUND_Y - 58, 24, 34);
      ctx.beginPath();
      ctx.arc(x + 46, GROUND_Y - 58, 12, Math.PI, 0);
      ctx.fill();

      // Dainty heart balloon silhouette
      ctx.fillStyle = 'rgba(242, 166, 208, 0.28)';
      drawHeartPath(ctx, x + 122, GROUND_Y - 98 + Math.sin(game.elapsed + x * 0.02) * 5, 16);
      ctx.fill();
    }

    // 6. Mid parallax: Coquette Scalloped Satin Ribbon Garland & Bows at top edge
    const garPeriod = 136;
    const garOffset = (game.scrollDist * 0.48) % garPeriod;
    ctx.strokeStyle = 'rgba(197, 155, 94, 0.42)';
    ctx.lineWidth = 1.6;
    ctx.beginPath();
    for (let x = -garOffset - garPeriod; x < sceneW + garPeriod; x += garPeriod) {
      ctx.moveTo(x, 12);
      ctx.quadraticCurveTo(x + garPeriod * 0.5, 38, x + garPeriod, 12);
    }
    ctx.stroke();

    for (let x = -garOffset - garPeriod; x < sceneW + garPeriod; x += garPeriod) {
      ctx.fillStyle = 'rgba(251, 247, 253, 0.9)';
      ctx.beginPath();
      ctx.arc(x + garPeriod * 0.5, 26, 2.4, 0, Math.PI * 2);
      ctx.fill();
      drawBow(ctx, x, 13, 0.62, '#F4A6D1', 'rgba(70, 33, 84, 0.65)');
    }

    // 7. Velvet Coquette Catwalk Ground
    const floorGrad = ctx.createLinearGradient(0, GROUND_Y, 0, LOGICAL_H);
    floorGrad.addColorStop(0, '#E9CEEE');
    floorGrad.addColorStop(0.28, '#DFB9E8');
    floorGrad.addColorStop(1, '#CEA1DC');
    ctx.fillStyle = floorGrad;
    ctx.fillRect(0, GROUND_Y, sceneW, LOGICAL_H - GROUND_Y);

    // Subtle boudoir floor pattern scrolling in sync with speed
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

    // Top runway satin plum ribbon + champagne gold trim + stitched pearls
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

    // 8. Collectibles ("puntitos")
    game.collectibles.forEach((c) => drawCollectible(ctx, c));

    // 9. Boutique Obstacles
    game.obstacles.forEach((o) => drawObstacle(ctx, o));

    // 10. Ground Shadow & Coquette Kuromi
    drawKuromiRunner(ctx);

    // 11. Particles & Floating Praise Popups
    drawParticles(ctx);
    drawPopups(ctx);

    ctx.restore();
  }

  function drawCollectible(ctx, c) {
    const bob = Math.sin(game.elapsed * 4.8 + c.phase) * 3.5;
    const cx = c.x;
    const cy = c.y + bob;

    ctx.save();
    ctx.translate(cx, cy);

    // Soft pastel aura
    const aura = ctx.createRadialGradient(0, 0, 2, 0, 0, 18);
    if (c.type === 'crown') {
      aura.addColorStop(0, 'rgba(230, 204, 166, 0.62)');
      aura.addColorStop(1, 'rgba(230, 204, 166, 0)');
    } else if (c.type === 'heart' || c.type === 'macaron') {
      aura.addColorStop(0, 'rgba(244, 166, 209, 0.55)');
      aura.addColorStop(1, 'rgba(244, 166, 209, 0)');
    } else {
      aura.addColorStop(0, 'rgba(181, 126, 212, 0.5)');
      aura.addColorStop(1, 'rgba(181, 126, 212, 0)');
    }
    ctx.fillStyle = aura;
    ctx.beginPath();
    ctx.arc(0, 0, 18, 0, Math.PI * 2);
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

      // Sparkling facet highlight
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

      // Jewel in crown center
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
      // Cute rose-vanilla macaron (+1 heart!)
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
    }

    ctx.restore();
  }

  function drawObstacle(ctx, o) {
    ctx.save();

    if (o.type === 'hatbox') {
      const { x, y, w, h } = o;
      // Box body
      ctx.fillStyle = '#532568';
      ctx.strokeStyle = '#1B1024';
      ctx.lineWidth = 1.8;
      ctx.beginPath();
      ctx.roundRect(x + 3, y + 10, w - 6, h - 10, 5);
      ctx.fill();
      ctx.stroke();

      // Satin vertical stripe
      ctx.fillStyle = '#F4A6D1';
      ctx.fillRect(x + w * 0.5 - 4, y + 10, 8, h - 10);

      // Cream/pearl hatbox lid
      ctx.fillStyle = '#FBF7FD';
      ctx.beginPath();
      ctx.roundRect(x, y + 6, w, 10, 4);
      ctx.fill();
      ctx.stroke();

      // Top pink bow
      drawBow(ctx, x + w * 0.5, y + 4, 0.95, '#F49CC9', '#1B1024');
    } else if (o.type === 'perfume') {
      const { x, y, w, h } = o;
      // Faceted blush crystal body
      ctx.fillStyle = '#F7C9E4';
      ctx.strokeStyle = '#1B1024';
      ctx.lineWidth = 1.8;
      ctx.beginPath();
      ctx.roundRect(x + 2, y + 16, w - 4, h - 16, 8);
      ctx.fill();
      ctx.stroke();

      // Inner jewel liquid
      ctx.fillStyle = 'rgba(216, 120, 178, 0.45)';
      ctx.beginPath();
      ctx.roundRect(x + 6, y + 24, w - 12, h - 28, 5);
      ctx.fill();

      // Gold collar & cap
      ctx.fillStyle = '#E6CCA6';
      ctx.beginPath();
      ctx.roundRect(x + w * 0.5 - 5, y + 8, 10, 8, 2);
      ctx.fill();
      ctx.stroke();

      // Pearl stopper + heart label
      ctx.fillStyle = '#FBF7FD';
      ctx.beginPath();
      ctx.arc(x + w * 0.5, y + 4, 5, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();

      // Cute atomizer puff bulb
      ctx.fillStyle = '#EB87BA';
      ctx.beginPath();
      ctx.arc(x + w - 2, y + 11, 5.5, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();

      ctx.fillStyle = '#462154';
      drawHeartPath(ctx, x + w * 0.5, y + 36, 9);
      ctx.fill();
    } else if (o.type === 'doubleBox') {
      const { x, y, w, h } = o;
      // Bottom larger lavender box
      ctx.fillStyle = '#A874C9';
      ctx.strokeStyle = '#1B1024';
      ctx.lineWidth = 1.8;
      ctx.beginPath();
      ctx.roundRect(x, y + 24, w, h - 24, 5);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = '#E6CCA6';
      ctx.fillRect(x + w * 0.5 - 4, y + 24, 8, h - 24);

      // Top smaller blush box
      ctx.fillStyle = '#F5B5D8';
      ctx.beginPath();
      ctx.roundRect(x + 7, y + 6, w - 14, 20, 4);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = '#462154';
      ctx.fillRect(x + w * 0.5 - 3, y + 6, 6, 20);

      drawBow(ctx, x + w * 0.5, y + 4, 0.85, '#E6CCA6', '#1B1024');
    } else if (o.type === 'cloudPin') {
      const floatY = Math.sin(game.elapsed * 4.2 + o.phase) * 3;
      const cx = o.x + o.w * 0.5;
      const cy = o.y + o.h * 0.5 + floatY;
      ctx.save();
      ctx.translate(cx, cy);
      ctx.fillStyle = '#D9B1EA';
      ctx.strokeStyle = '#1B1024';
      ctx.lineWidth = 1.7;
      ctx.beginPath();
      ctx.arc(-11, 2, 10, 0, Math.PI * 2);
      ctx.arc(0, -4, 13, 0, Math.PI * 2);
      ctx.arc(12, 2, 10, 0, Math.PI * 2);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();

      // Mischievous bow & sleepy eyes on cloud
      drawBow(ctx, 0, -14, 0.65, '#F39CC8', '#1B1024');
      ctx.strokeStyle = '#1B1024';
      ctx.lineWidth = 1.6;
      ctx.beginPath();
      ctx.moveTo(-8, 1);
      ctx.lineTo(-3, 3);
      ctx.moveTo(8, 1);
      ctx.lineTo(3, 3);
      ctx.stroke();
      ctx.restore();
    }

    ctx.restore();
  }

  function drawKuromiRunner(ctx) {
    const k = game.kuromi;

    // Soft runway shadow scaled by height above ground
    const alt = Math.max(0, GROUND_Y - k.y);
    const shadowScale = Math.max(0.35, 1 - alt / 190);
    ctx.fillStyle = `rgba(43, 19, 54, ${(0.22 * shadowScale).toFixed(2)})`;
    ctx.beginPath();
    ctx.ellipse(k.x, GROUND_Y + 4, 21 * shadowScale, 4.5 * shadowScale, 0, 0, Math.PI * 2);
    ctx.fill();

    // Blink gently during hit invulnerability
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

    // Pointed devil tail wagging behind her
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

    // Running paws (2-frame stride)
    ctx.fillStyle = '#FBF7FD';
    ctx.strokeStyle = '#180E20';
    ctx.lineWidth = 1.7;
    // Back paw
    ctx.beginPath();
    ctx.ellipse(-6 - stride * 5, -3.5 - Math.max(0, -stride * 3), 5.2, 3.6, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    // Front paw
    ctx.beginPath();
    ctx.ellipse(6 + stride * 5, -3.5 - Math.max(0, stride * 3), 5.2, 3.6, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    // Coquette scalloped dress + pastel pink waist bow
    ctx.fillStyle = '#1B1024';
    ctx.beginPath();
    ctx.moveTo(-10, -18);
    ctx.lineTo(-14, -7);
    ctx.lineTo(14, -7);
    ctx.lineTo(10, -18);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    // Soft pink hem ruffle & lilac scalloped collar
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

    // Little arms swinging playfully
    ctx.fillStyle = '#FBF7FD';
    ctx.beginPath();
    ctx.ellipse(-11 + stride * 3, -14, 4, 3, -0.3, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    ctx.beginPath();
    ctx.ellipse(11 - stride * 3, -14, 4, 3, 0.3, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    // Head with jester hood & ears
    ctx.save();
    ctx.translate(0, -35);

    // Charcoal hood + pointed jester ears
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

    // Lilac pompoms at ear tips
    ctx.fillStyle = '#F4A6D1';
    ctx.beginPath();
    ctx.arc(-20, -19, 3.6, 0, Math.PI * 2);
    ctx.arc(20, -19, 3.6, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    // Cute lilac forehead skull
    ctx.fillStyle = '#F4A6D1';
    ctx.beginPath();
    ctx.ellipse(1, -6.5, 4.4, 3.5, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#180E20';
    ctx.beginPath();
    ctx.arc(-0.6, -6.8, 0.9, 0, Math.PI * 2);
    ctx.arc(2.6, -6.8, 0.9, 0, Math.PI * 2);
    ctx.fill();

    // Pearl face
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

    // Rosy coquette blush cheeks
    ctx.fillStyle = 'rgba(244, 152, 200, 0.72)';
    ctx.beginPath();
    ctx.ellipse(-7.5, 7.2, 2.6, 1.5, 0, 0, Math.PI * 2);
    ctx.ellipse(9, 7.2, 2.6, 1.5, 0, 0, Math.PI * 2);
    ctx.fill();

    // Expressive eyes!
    ctx.strokeStyle = '#180E20';
    ctx.fillStyle = '#180E20';
    ctx.lineWidth = 1.6;
    if (k.expression === 'dizzy') {
      // > < eyes
      ctx.beginPath();
      ctx.moveTo(-7, 2);
      ctx.lineTo(-3, 4.2);
      ctx.lineTo(-7, 6.4);
      ctx.moveTo(9, 2);
      ctx.lineTo(5, 4.2);
      ctx.lineTo(9, 6.4);
      ctx.stroke();
    } else if (k.expression === 'star') {
      // Sparkle star eyes
      ctx.fillStyle = '#C93877';
      drawSparkleStar(ctx, -4.5, 4.2, 4, 1.5, 0.2);
      ctx.fill();
      drawSparkleStar(ctx, 6.2, 4.2, 4, 1.5, -0.2);
      ctx.fill();
    } else {
      // Left eye
      ctx.beginPath();
      ctx.ellipse(-4.5, 4.5, 2, 2.8, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#FFFFFF';
      ctx.beginPath();
      ctx.arc(-4.1, 3.5, 0.75, 0, Math.PI * 2);
      ctx.fill();

      // Right eye (cute wink on jump!)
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

      // Eyelashes
      ctx.strokeStyle = '#180E20';
      ctx.beginPath();
      ctx.moveTo(-7.2, 1.2);
      ctx.lineTo(-2.5, 2.4);
      ctx.moveTo(9.2, 1.2);
      ctx.lineTo(4.5, 2.4);
      ctx.stroke();
    }

    // Pink button nose & cheeky smile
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

    // Cute side bow tucked on her hood!
    drawBow(ctx, -14, -9, 0.55, '#F5A4CF', '#180E20');

    ctx.restore(); // end head

    // Pink waist bow on skirt
    drawBow(ctx, 1, -13.5, 0.55, '#F4A6D1', '#180E20');

    ctx.restore(); // end Kuromi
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
     Bucle de Animación & Ciclo de Vida
     ======================================================================== */
  function tick(now) {
    if (!els.dialog?.open) {
      stopLoop();
      return;
    }
    if (!game.lastTime) game.lastTime = now;
    const dt = Math.min(0.05, Math.max(0, (now - game.lastTime) / 1000));
    game.lastTime = now;

    updatePhysics(dt);
    renderScene();

    game.rafId = window.requestAnimationFrame(tick);
  }

  function startLoop() {
    if (game.rafId) return;
    game.lastTime = 0;
    game.rafId = window.requestAnimationFrame(tick);
  }

  function stopLoop() {
    if (game.rafId) {
      window.cancelAnimationFrame(game.rafId);
      game.rafId = 0;
    }
    game.lastTime = 0;
  }

  function startRun() {
    audio.ensureCtx();
    resetRunState('playing');
    audio.playUnlock();
    renderScene();
    startLoop();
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
    if (!els.dialog?.open) return;
    if (typeof window.closeTopLayer === 'function') {
      window.closeTopLayer(els.dialog);
    } else {
      els.dialog.close();
    }
  }

  function syncLanguage() {
    updateHud();
    updateSoundButtonUi();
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
    els.overOverlay = document.getElementById('kuromi-overlay-over');
    els.hudScore = document.getElementById('kuromi-hud-score');
    els.hudCombo = document.getElementById('kuromi-hud-combo');
    els.hudHearts = document.getElementById('kuromi-hud-hearts');
    els.hudBest = document.getElementById('kuromi-hud-best');
    els.overRecord = document.getElementById('kuromi-over-record');
    els.overMsg = document.getElementById('kuromi-over-msg');
    els.overScore = document.getElementById('kuromi-over-score');
    els.overTreats = document.getElementById('kuromi-over-treats');
    els.overBest = document.getElementById('kuromi-over-best');
    els.soundBtn = document.getElementById('kuromi-sound-toggle');
    els.closeBtn = document.getElementById('kuromi-game-close-btn');
    els.startBtn = document.getElementById('kuromi-game-start-btn');
    els.replayBtn = document.getElementById('kuromi-game-replay-btn');
    els.exitBtn = document.getElementById('kuromi-game-exit-btn');
    els.jumpBtn = document.getElementById('kuromi-jump-btn');

    seedAtmosphere();

    if (typeof window.wireDialogBehavior === 'function') {
      window.wireDialogBehavior(els.dialog);
    }

    els.dialog.addEventListener('close', () => {
      stopLoop();
      game.mode = 'idle';
      game.jumpPressedHeld = false;
    });

    els.closeBtn?.addEventListener('click', closeGame);
    els.exitBtn?.addEventListener('click', closeGame);

    els.soundBtn?.addEventListener('click', () => {
      audio.muted = !audio.muted;
      saveStoredValue(MUTE_KEY, audio.muted ? 1 : 0);
      updateSoundButtonUi();
      if (!audio.muted) audio.playCollect(2);
    });

    els.startBtn?.addEventListener('click', startRun);
    els.replayBtn?.addEventListener('click', startRun);

    // Canvas & Jump Button immediate pointerdown jump (zero mobile lag)
    const bindJumpControl = (target) => {
      if (!target) return;
      target.addEventListener('pointerdown', (e) => {
        if (e.button !== undefined && e.button !== 0 && e.pointerType === 'mouse') return;
        e.preventDefault();
        requestJumpInput();
      });
      target.addEventListener('pointerup', releaseJumpInput);
      target.addEventListener('pointercancel', releaseJumpInput);
    };

    bindJumpControl(els.canvas);
    bindJumpControl(els.jumpBtn);

    // Prevent Enter/Space on buttons from bubbling ambiguously while keeping full keyboard play
    document.addEventListener('keydown', (e) => {
      if (!els.dialog?.open) return;

      const isJumpKey = e.code === 'Space' || e.code === 'ArrowUp' || e.code === 'KeyW';
      const isDownKey = e.code === 'ArrowDown' || e.code === 'KeyS';

      if (game.mode === 'playing') {
        if (isJumpKey) {
          if (e.target?.closest?.('button') && e.target !== els.jumpBtn) return;
          e.preventDefault();
          if (!e.repeat) requestJumpInput();
        } else if (isDownKey) {
          e.preventDefault();
          if (!game.kuromi.onGround) {
            game.kuromi.vy = Math.max(game.kuromi.vy, FAST_FALL_BOOST);
          }
        }
      } else if ((game.mode === 'start' || game.mode === 'gameover') && (isJumpKey || e.code === 'Enter')) {
        if (e.target === els.closeBtn || e.target === els.soundBtn || e.target === els.exitBtn) return;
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
    updateHud();
    game.initialized = true;
  }

  window.AmatistaKuromiGame = {
    init: initGame,
    open: openGame,
    close: closeGame,
    start: startRun,
    jump: requestJumpInput,
    syncLanguage,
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
        lives: game.lives,
        bestScore: Math.floor(game.bestScore),
        obstaclesCount: game.obstacles.length,
        collectiblesCount: game.collectibles.length,
        rafRunning: Boolean(game.rafId),
        muted: audio.muted,
      };
    },
  };
})();

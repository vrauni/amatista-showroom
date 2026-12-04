/* ==========================================================================
   Maison Amatista · By Alexa — Lógica del Showroom, Experiencias Guiadas y Cofre
   ========================================================================== */

/**
 * Configuración rápida de la Maison (fácil de editar):
 * - whatsappPhone: número de WhatsApp con código de país, sin "+" ni espacios (ej. "18095550199").
 * - currencyPrefix: moneda base en dólares.
 * - dopPrefix / dopRate: equivalente en Pesos Dominicanos (fácil de ajustar según tasa del día).
 * - depositRate: porcentaje de abono para reservar (0.30 = 30%).
 */
const AMATISTA_CONFIG = {
  brandName: 'Maison Amatista · By Alexa',
  whatsappPhone: '',
  instagramHandle: '@amatista.premiumhair',
  currencyPrefix: 'US$',
  dopPrefix: 'RD$',
  dopRate: 61.5,
  depositRate: 0.3,
};

/**
 * Catálogo curado de pelucas HD Lace y extensiones 100% cabello humano.
 */
const PRODUCTS = [
  {
    id: 'imperial-bodywave',
    name: 'Peluca Imperial Body Wave 13×6 HD',
    category: 'pelucas-hd',
    categoryLabel: 'Pelucas HD Lace',
    texture: 'Body Wave',
    availability: 'inmediata',
    badge: 'Entrega Inmediata',
    image: 'assets/prod-bodywave.jpg',
    alt: 'Peluca Imperial Body Wave 13x6 HD de cabello humano negro natural con ondas suaves',
    basePrice: 265,
    description:
      'Nuestra firma insignia en ondas suaves con movimiento natural. Encaje HD ultra fino 13×6 que se funde con cualquier tono de piel sin dejar bordes visibles.',
    laceSpec: 'Encaje HD 13×6 Transparente',
    capSpec: 'Gorro Glueless Ajustable (S-M-L)',
    hairGrade: '100% Cabello Humano Virgen',
    lifespan: '2 a 3 años con buen cuidado',
    lengths: [
      { label: '18"', delta: 0 },
      { label: '20"', delta: 25 },
      { label: '22"', delta: 45 },
      { label: '24"', delta: 70 },
      { label: '26"', delta: 95 },
    ],
    densities: [
      { label: '180% Natural', delta: 0 },
      { label: '200% Lujo', delta: 35 },
      { label: '250% Extra Volumen', delta: 65 },
    ],
    shades: [
      { name: 'Negro Natural #1B', hex: '#1B1618' },
      { name: 'Espresso Oscuro #2', hex: '#34231D' },
      { name: 'Castaño Chocolate #4', hex: '#4E3327' },
    ],
  },
  {
    id: 'seda-straight',
    name: 'Peluca Seda Lacia Bone Straight 13×4',
    category: 'pelucas-hd',
    categoryLabel: 'Pelucas HD Lace',
    texture: 'Lacio',
    availability: 'inmediata',
    badge: 'Entrega Inmediata',
    image: 'assets/prod-straight.jpg',
    alt: 'Peluca Seda Lacia Bone Straight 13x4 de cabello humano lacio con brillo espejo',
    basePrice: 245,
    description:
      'Lacio efecto cristal de raíz a puntas con caída sedosa y cero frizz. Pre-depilada con línea frontal natural para lucir raya al medio o lateral al instante.',
    laceSpec: 'Encaje HD 13×4 Pre-depilado',
    capSpec: 'Banda Elástica Amatista Incluida',
    hairGrade: '100% Cabello Humano Virgen',
    lifespan: '2 a 3 años con buen cuidado',
    lengths: [
      { label: '18"', delta: 0 },
      { label: '20"', delta: 20 },
      { label: '22"', delta: 45 },
      { label: '24"', delta: 65 },
      { label: '28"', delta: 105 },
    ],
    densities: [
      { label: '180% Natural', delta: 0 },
      { label: '200% Lujo', delta: 30 },
    ],
    shades: [
      { name: 'Negro Azabache #1', hex: '#121012' },
      { name: 'Negro Natural #1B', hex: '#1E181A' },
    ],
  },
  {
    id: 'miel-balayage',
    name: 'Peluca Miel Champagne Balayage HD',
    category: 'pelucas-hd',
    categoryLabel: 'Pelucas HD Lace',
    texture: 'Balayage',
    availability: 'reserva',
    badge: 'Disponible para Reserva',
    image: 'assets/prod-balayage.jpg',
    alt: 'Peluca Miel Champagne Balayage HD con raíz oscura y ondas rubias cálidas',
    basePrice: 295,
    description:
      'Iluminación balayage personalizada a mano: raíz espresso natural difuminada hacia reflejos miel y rubio champán luminoso sobre ondas sueltas.',
    laceSpec: 'Encaje HD 13×6 Melt Invisible',
    capSpec: 'Gorro Transpirable Glueless',
    hairGrade: '100% Cabello Humano Remy',
    lifespan: '2+ años con hidratación sin sulfatos',
    lengths: [
      { label: '18"', delta: 0 },
      { label: '20"', delta: 30 },
      { label: '22"', delta: 55 },
      { label: '24"', delta: 80 },
    ],
    densities: [
      { label: '180% Natural', delta: 0 },
      { label: '200% Lujo', delta: 40 },
    ],
    shades: [
      { name: 'Miel Champagne', hex: '#B98C5A' },
      { name: 'Caramelo Dorado', hex: '#8F5E38' },
    ],
  },
  {
    id: 'bob-parisina',
    name: 'Peluca Bob Parisina 5×5 Glueless',
    category: 'bob',
    categoryLabel: 'Bob & Cortas',
    texture: 'Lacio',
    availability: 'inmediata',
    badge: 'Entrega Inmediata',
    image: 'assets/prod-bob.jpg',
    alt: 'Peluca Bob Parisina 5x5 corte recto elegante en tono chocolate espresso',
    basePrice: 195,
    description:
      'Corte bob recto de alta costura pensado para colocarse en 30 segundos sin pegamento. Puntas densas y pulidas que enmarcan el rostro con elegancia.',
    laceSpec: 'Closure HD 5×5 Sin Pegamento',
    capSpec: 'Colocación Rápida Glueless',
    hairGrade: '100% Cabello Humano Virgen',
    lifespan: '2 a 3 años con buen cuidado',
    lengths: [
      { label: '10"', delta: -15 },
      { label: '12"', delta: 0 },
      { label: '14"', delta: 20 },
    ],
    densities: [
      { label: '150% Ligera', delta: 0 },
      { label: '180% Completa', delta: 25 },
    ],
    shades: [
      { name: 'Negro Natural #1B', hex: '#1B1618' },
      { name: 'Chocolate Profundo #2', hex: '#3B261E' },
    ],
  },
  {
    id: 'rizos-amatista',
    name: 'Peluca Rizos Amatista Deep Wave',
    category: 'pelucas-hd',
    categoryLabel: 'Pelucas HD Lace',
    texture: 'Deep Wave',
    availability: 'inmediata',
    badge: 'Entrega Inmediata',
    image: 'assets/prod-deepwave.jpg',
    alt: 'Peluca Rizos Amatista Deep Wave de rizos definidos e hidratados',
    basePrice: 275,
    description:
      'Rizos profundos definidos y llenos de vida que mantienen su elasticidad en seco o con acabado húmedo. Baby hairs delicados listos para peinar.',
    laceSpec: 'Encaje HD 13×4',
    capSpec: 'Gorro Ajustable + Banda Satinada',
    hairGrade: '100% Cabello Humano Virgen',
    lifespan: '2 años con rutina hidratante',
    lengths: [
      { label: '18"', delta: 0 },
      { label: '20"', delta: 25 },
      { label: '22"', delta: 50 },
      { label: '24"', delta: 75 },
    ],
    densities: [
      { label: '180% Natural', delta: 0 },
      { label: '220% Volumen Rizado', delta: 45 },
    ],
    shades: [
      { name: 'Negro Natural #1B', hex: '#1B1618' },
      { name: 'Castaño Oscuro #2', hex: '#34231D' },
    ],
  },
  {
    id: 'bundles-frontal',
    name: 'Set 3 Bundles + Frontal HD 13×4',
    category: 'extensiones',
    categoryLabel: 'Extensiones',
    texture: 'Body Wave',
    availability: 'inmediata',
    badge: 'Entrega Inmediata',
    image: 'assets/prod-bundles.jpg',
    alt: 'Tres paquetes de extensiones vírgenes Amatista atados con lazo lila y dorado',
    basePrice: 220,
    description:
      'Paquete completo de 3 cortinas gruesas (100g c/u) + frontal HD 13×4 de cabello virgen sin procesar. Permite teñir, decolorar y estilizar con calor.',
    laceSpec: 'Incluye Frontal HD 13×4',
    capSpec: '3 Bundles × 100g Doble Costura',
    hairGrade: '100% Cabello Humano Virgen',
    lifespan: 'Reutilizable hasta 3+ años',
    lengths: [
      { label: '16/18/20"', delta: 0 },
      { label: '18/20/22"', delta: 30 },
      { label: '20/22/24"', delta: 60 },
      { label: '22/24/26"', delta: 90 },
    ],
    densities: [
      { label: 'Set Estándar (3 Bundles)', delta: 0 },
      { label: 'Set Full (4 Bundles)', delta: 75 },
    ],
    shades: [
      { name: 'Negro Natural #1B', hex: '#1B1618' },
      { name: 'Castaño Espresso #2', hex: '#34231D' },
    ],
  },
  {
    id: 'clipins-seda',
    name: 'Extensiones Clip-In Sedosas Sin Costura',
    category: 'extensiones',
    categoryLabel: 'Extensiones',
    texture: 'Balayage',
    availability: 'reserva',
    badge: 'Disponible para Reserva',
    image: 'assets/prod-clipins.jpg',
    alt: 'Extensiones clip-in de cabello humano en tonos miel caramelo y castaño sobre seda',
    basePrice: 155,
    description:
      'Juego de 7 piezas con base invisible de silicona ultra plana y clips con protección antideslizante. Aporta largo y volumen en 5 minutos desde casa.',
    laceSpec: 'Base Invisible Sin Costura',
    capSpec: 'Set de 7 Piezas (160g totales)',
    hairGrade: '100% Cabello Humano Remy',
    lifespan: '1.5 a 2 años con cuidado suave',
    lengths: [
      { label: '18"', delta: 0 },
      { label: '20"', delta: 25 },
      { label: '22"', delta: 45 },
    ],
    densities: [
      { label: '160g Volumen Natural', delta: 0 },
      { label: '220g Extra Largo', delta: 40 },
    ],
    shades: [
      { name: 'Miel Caramelo Balayage', hex: '#B98C5A' },
      { name: 'Castaño Cálido #4', hex: '#583A2C' },
      { name: 'Negro Natural #1B', hex: '#1B1618' },
    ],
  },
];

/* ==========================================================================
   Utilidades de moneda, fechas, WhatsApp y almacenamiento local
   ========================================================================== */
const STORAGE_KEYS = {
  bag: 'amatista_bag_v1',
  orders: 'amatista_orders_v1',
  guest: 'amatista_guest_v1',
  prefs: 'amatista_prefs_v1',
};

function t(path, vars = {}) {
  const dictRoot = typeof I18N_UI !== 'undefined' ? I18N_UI : {};
  const lang = typeof state !== 'undefined' && state.lang ? state.lang : 'es';
  const resolve = (obj) =>
    path.split('.').reduce((acc, part) => (acc && acc[part] !== undefined ? acc[part] : undefined), obj);
  let value = resolve(dictRoot[lang]);
  if (value === undefined) value = resolve(dictRoot.es);
  if (typeof value === 'string') {
    return value.replace(/\{(\w+)\}/g, (_, k) => (vars[k] !== undefined ? String(vars[k]) : `{${k}}`));
  }
  return value !== undefined ? value : path;
}

function getLocalizedProduct(product) {
  if (!product) return null;
  const lang = typeof state !== 'undefined' && state.lang ? state.lang : 'es';
  const trMap = typeof PRODUCT_TRANSLATIONS_EN !== 'undefined' ? PRODUCT_TRANSLATIONS_EN : {};
  if (lang === 'en' && trMap[product.id]) {
    const tr = trMap[product.id];
    return {
      ...product,
      name: tr.name || product.name,
      categoryLabel: tr.categoryLabel || product.categoryLabel,
      textureLabel: tr.textureLabel || product.texture,
      badge: tr.badge || product.badge,
      alt: tr.alt || product.alt,
      description: tr.description || product.description,
      laceSpec: tr.laceSpec || product.laceSpec,
      capSpec: tr.capSpec || product.capSpec,
      hairGrade: tr.hairGrade || product.hairGrade,
      lifespan: tr.lifespan || product.lifespan,
      densities: product.densities.map((d, idx) => ({ ...d, label: tr.densities?.[idx] || d.label })),
      shades: product.shades.map((s, idx) => ({ ...s, name: tr.shades?.[idx] || s.name })),
    };
  }
  return { ...product, textureLabel: product.texture };
}

function getLocalizedBagItemDisplay(item) {
  const baseProduct = PRODUCTS.find((p) => p.id === item.productId);
  const loc = getLocalizedProduct(baseProduct);
  if (!loc) return item;
  const densityLabel =
    typeof item.densityIndex === 'number' && loc.densities[item.densityIndex]
      ? loc.densities[item.densityIndex].label
      : item.density;
  const shadeLabel =
    typeof item.shadeIndex === 'number' && loc.shades[item.shadeIndex]
      ? loc.shades[item.shadeIndex].name
      : item.shade;
  return {
    ...item,
    name: loc.name,
    density: densityLabel,
    shade: shadeLabel,
  };
}

function toDop(usdAmount) {
  return Math.round((Number(usdAmount) || 0) * AMATISTA_CONFIG.dopRate);
}

function formatUsd(amount) {
  const num = Math.round(Number(amount) || 0);
  return `${AMATISTA_CONFIG.currencyPrefix}${num.toLocaleString('en-US')}`;
}

function formatDop(amount) {
  return `${AMATISTA_CONFIG.dopPrefix}${toDop(amount).toLocaleString('en-US')}`;
}

function formatPrice(amount) {
  const u = formatUsd(amount);
  const d = formatDop(amount);
  const primary = typeof state !== 'undefined' ? state.currencyPrimary : 'USD';
  return primary === 'DOP' ? `${d} · ${u}` : `${u} · ${d}`;
}

function formatDeltaPrice(delta) {
  const sign = delta < 0 ? '−' : '+';
  const absUsd = Math.abs(delta);
  const u = formatUsd(absUsd);
  const d = formatDop(absUsd);
  const primary = typeof state !== 'undefined' ? state.currencyPrimary : 'USD';
  return primary === 'DOP' ? `${sign}${d} / ${u}` : `${sign}${u} / ${d}`;
}

function formatDualPriceHtml(amount, variant = 'inline') {
  const u = formatUsd(amount);
  const d = formatDop(amount);
  const primaryCurr = typeof state !== 'undefined' ? state.currencyPrimary : 'USD';
  const primary = primaryCurr === 'DOP' ? d : u;
  const secondary = primaryCurr === 'DOP' ? u : d;

  if (variant === 'stack') {
    return `<span class="dual-price dual-price--stack"><strong class="dual-price__primary">${escapeHtml(primary)}</strong><span class="dual-price__secondary">${escapeHtml(secondary)}</span></span>`;
  }
  return `<span class="dual-price dual-price--inline"><span class="dual-price__primary">${escapeHtml(primary)}</span><span class="dual-price__sep" aria-hidden="true">·</span><span class="dual-price__secondary">${escapeHtml(secondary)}</span></span>`;
}

function calcDeposit(total) {
  return Math.round(total * AMATISTA_CONFIG.depositRate);
}

function buildWhatsAppUrl(message) {
  const base = AMATISTA_CONFIG.whatsappPhone
    ? `https://wa.me/${AMATISTA_CONFIG.whatsappPhone.replace(/\D/g, '')}`
    : 'https://wa.me/';
  return `${base}?text=${encodeURIComponent(message)}`;
}

function loadJson(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
}

function saveJson(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // Continúa en memoria si el almacenamiento está restringido
  }
}

function saveGuestProfile(partial) {
  const current = loadJson(STORAGE_KEYS.guest, {});
  const updated = {
    name: partial.name || current.name || '',
    phone: partial.phone || current.phone || '',
    email: partial.email || current.email || '',
    address: partial.address || current.address || '',
  };
  saveJson(STORAGE_KEYS.guest, updated);
  return updated;
}

function getGuestProfile() {
  return loadJson(STORAGE_KEYS.guest, {});
}

function escapeHtml(text) {
  return String(text)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function getUpcomingOpenDates(count = 5) {
  const results = [];
  const cursor = new Date();
  const days = t('dates.days');
  const months = t('dates.months');
  const daysArr = Array.isArray(days) ? days : ['Dom', 'Lun', 'Mar', 'Mié', 'Jue', 'Vie', 'Sáb'];
  const monthsArr = Array.isArray(months)
    ? months
    : ['Ene', 'Feb', 'Mar', 'Abr', 'May', 'Jun', 'Jul', 'Ago', 'Sep', 'Oct', 'Nov', 'Dic'];

  while (results.length < count) {
    cursor.setDate(cursor.getDate() + 1);
    if (cursor.getDay() === 0) continue; // Domingos cerrado
    const yyyy = cursor.getFullYear();
    const mm = String(cursor.getMonth() + 1).padStart(2, '0');
    const dd = String(cursor.getDate()).padStart(2, '0');
    results.push({
      iso: `${yyyy}-${mm}-${dd}`,
      label: `${daysArr[cursor.getDay()]} ${dd} ${monthsArr[cursor.getMonth()]}`,
    });
  }
  return results;
}

/* ==========================================================================
   Modern Web Guidance: Top-Layer Dialog & Drawer Exit Animation Helper
   ========================================================================== */
let supportsDisplayTransition;
function canTransitionDisplay() {
  if (supportsDisplayTransition !== undefined) return supportsDisplayTransition;
  if (!window.CSS?.supports?.('transition-behavior', 'allow-discrete') || !document.body) {
    return false;
  }
  const probe = document.createElement('div');
  probe.style.cssText = 'transition: display 1s allow-discrete !important; display: block;';
  document.body.appendChild(probe);
  getComputedStyle(probe).display;
  probe.style.display = 'none';
  supportsDisplayTransition = getComputedStyle(probe).display === 'block';
  probe.remove();
  return supportsDisplayTransition;
}

function supportsTopLayerExit() {
  return Boolean(window.CSS?.supports?.('overlay', 'auto')) && canTransitionDisplay();
}

function openTopLayer(dialog) {
  if (!dialog) return;
  dialog.removeAttribute('data-closing');
  if (!dialog.open) {
    dialog.showModal();
  }
}

async function closeTopLayer(dialog) {
  if (!dialog || !dialog.open) return;
  if (!supportsTopLayerExit()) {
    dialog.setAttribute('data-closing', '');
    const animations = dialog.getAnimations({ subtree: true });
    if (animations.length > 0) {
      await Promise.race([
        Promise.allSettled(animations.map((a) => a.finished)),
        new Promise((r) => setTimeout(r, 1500)),
      ]);
    }
    if (!dialog.hasAttribute('data-closing')) return;
    dialog.removeAttribute('data-closing');
  }
  if (dialog.open) {
    dialog.close();
  }
}

function wireDialogBehavior(dialog) {
  if (!dialog) return;
  dialog.addEventListener('cancel', (event) => {
    event.preventDefault();
    closeTopLayer(dialog);
  });
  dialog.addEventListener('click', (event) => {
    if (event.target === dialog) {
      closeTopLayer(dialog);
    }
  });
}

/* ==========================================================================
   Modern Web Guidance: Validación Accesible (:user-invalid + ARIA + Fallback)
   ========================================================================== */
const linkError = (el, shown) => {
  const errorId = el.dataset.error;
  if (!errorId) return;
  const ids = (el.getAttribute('aria-describedby') || '')
    .split(/\s+/)
    .filter((id) => id && id !== errorId);
  if (shown) ids.push(errorId);
  if (ids.length) el.setAttribute('aria-describedby', ids.join(' '));
  else el.removeAttribute('aria-describedby');
};

let announcerEl;
let announceTimer;
let announcedField;

function getAnnouncer() {
  if (announcerEl) return announcerEl;
  announcerEl = document.createElement('div');
  announcerEl.setAttribute('aria-live', 'polite');
  announcerEl.classList.add('visually-hidden');
  document.body.append(announcerEl);
  return announcerEl;
}

const spokenText = (node) => {
  const copy = node.cloneNode(true);
  copy.querySelectorAll('[aria-hidden="true"]').forEach((n) => n.remove());
  copy.querySelectorAll('[role="img"][aria-label]').forEach((n) => {
    n.replaceWith(`${n.getAttribute('aria-label')}: `);
  });
  return copy.textContent.replace(/\s+/g, ' ').trim();
};

const announceError = (el) => {
  const error = document.getElementById(el.dataset.error);
  if (!error) return;
  const label = el.labels?.[0] ? `${spokenText(el.labels[0])}: ` : '';
  const announcer = getAnnouncer();
  clearTimeout(announceTimer);
  announcer.textContent = '';
  announcedField = el;
  announceTimer = setTimeout(() => {
    announcer.textContent = label + spokenText(error);
  }, 500);
};

const flagged = new WeakSet();
const announced = new WeakSet();
const supportsNativeUserInvalid = Boolean(window.CSS?.supports?.('selector(:user-invalid)'));

const syncAria = (el, announce = false) => {
  if (!el?.matches?.('input, select, textarea')) return;
  if (el.type === 'radio' || el.type === 'checkbox') return;

  const isInvalid = el.matches(':user-invalid') || el.classList.contains('user-invalid-fallback');
  if (isInvalid) {
    if (announce && !announced.has(el)) {
      announceError(el);
      announced.add(el);
    }
    el.setAttribute('aria-invalid', 'true');
    linkError(el, true);
    flagged.add(el);
  } else if (flagged.has(el) || el.getAttribute('aria-invalid') !== 'true') {
    el.setAttribute('aria-invalid', 'false');
    linkError(el, false);
    flagged.delete(el);
    announced.delete(el);
    if (announcedField === el) {
      clearTimeout(announceTimer);
      getAnnouncer().textContent = '';
    }
  }
};

function initAccessibleValidation() {
  getAnnouncer();
  document.querySelectorAll('input, select, textarea').forEach((el) => syncAria(el));

  const dirtyFallback = new WeakMap();

  document.addEventListener(
    'blur',
    (e) => {
      const el = e.target;
      if (!el?.matches?.('input, select, textarea')) return;
      if (!supportsNativeUserInvalid) {
        const stateObj = dirtyFallback.get(el) || { hasInteracted: false, hasBlurred: false };
        stateObj.hasBlurred = true;
        dirtyFallback.set(el, stateObj);
        if (stateObj.hasInteracted) {
          el.classList.toggle('user-invalid-fallback', !el.validity.valid);
        }
      }
      syncAria(el, true);
    },
    true
  );

  document.addEventListener('input', (e) => {
    const el = e.target;
    if (!el?.matches?.('input, select, textarea')) return;
    if (el.classList.contains('user-invalid-fallback') && el.validity.valid) {
      el.classList.remove('user-invalid-fallback');
    } else if (!supportsNativeUserInvalid) {
      const stateObj = dirtyFallback.get(el) || { hasInteracted: false, hasBlurred: false };
      stateObj.hasInteracted = true;
      dirtyFallback.set(el, stateObj);
      if (stateObj.hasBlurred) {
        el.classList.toggle('user-invalid-fallback', !el.validity.valid);
      }
    }
    if (el.hasAttribute('aria-invalid')) syncAria(el);
  });

  document.addEventListener(
    'change',
    (e) => {
      const el = e.target;
      if (!el?.matches?.('input, select, textarea')) return;
      if (el.classList.contains('user-invalid-fallback') && el.validity.valid) {
        el.classList.remove('user-invalid-fallback');
      } else if (!supportsNativeUserInvalid) {
        const stateObj = dirtyFallback.get(el) || { hasInteracted: false, hasBlurred: false };
        stateObj.hasInteracted = true;
        dirtyFallback.set(el, stateObj);
        if (stateObj.hasBlurred) {
          el.classList.toggle('user-invalid-fallback', !el.validity.valid);
        }
      }
      syncAria(el, true);
    },
    true
  );

  document.addEventListener(
    'invalid',
    (e) => {
      const el = e.target;
      if (!el?.matches?.('input, select, textarea')) return;
      announced.add(el);
      if (!el.matches(':user-invalid')) {
        el.classList.add('user-invalid-fallback');
      }
      syncAria(el);
    },
    true
  );

  document.addEventListener(
    'reset',
    (e) => {
      setTimeout(() => {
        [...(e.target?.elements || [])].forEach((el) => {
          el.classList?.remove('user-invalid-fallback');
          dirtyFallback.delete(el);
          syncAria(el);
        });
      });
    },
    true
  );
}

/**
 * Valida únicamente los controles visibles y activos dentro de un paso o contenedor.
 */
function validateStepControls(containerEl) {
  if (!containerEl) return true;
  const controls = [...containerEl.querySelectorAll('input, select, textarea')].filter(
    (el) => !el.disabled && el.type !== 'radio' && el.type !== 'checkbox' && el.offsetParent !== null
  );
  let firstInvalid = null;

  for (const el of controls) {
    if (!el.checkValidity()) {
      el.classList.add('user-invalid-fallback');
      syncAria(el, false);
      if (!firstInvalid) firstInvalid = el;
    } else {
      el.classList.remove('user-invalid-fallback');
      syncAria(el, false);
    }
  }

  if (firstInvalid) {
    firstInvalid.focus();
    announceError(firstInvalid);
    return false;
  }
  return true;
}

/* ==========================================================================
   Estado Global de la Maison
   ========================================================================== */
const initialPrefs = loadJson(STORAGE_KEYS.prefs, {});
const state = {
  lang: initialPrefs.lang === 'en' ? 'en' : 'es',
  currencyPrimary: initialPrefs.currencyPrimary === 'DOP' ? 'DOP' : 'USD',
  category: 'all',
  texture: 'all',
  search: '',
  sort: 'featured',
  journalCategory: 'all',
  activeArticleId: null,
  bag: loadJson(STORAGE_KEYS.bag, []),
  orders: loadJson(STORAGE_KEYS.orders, []),
  quickView: {
    productId: null,
    mode: 'compra',
    lengthIndex: 0,
    densityIndex: 0,
    shadeIndex: 0,
  },
  concierge: {
    step: 1,
    maxReached: 1,
    intentKey: '',
    intent: '',
    productId: '',
    product: '',
    date: '',
    dateLabel: '',
    time: '',
    timeSlotKey: '',
  },
  checkoutStep: 1,
};

let toastTimer;
function showToast(message) {
  const toast = document.getElementById('toast');
  if (!toast) return;
  toast.textContent = message;
  toast.classList.add('is-visible');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => {
    toast.classList.remove('is-visible');
  }, 3200);
}

/* ==========================================================================
   Capítulo II — Catálogo Editorial (.lookbook-grid)
   ========================================================================== */
function getFilteredProducts() {
  const q = state.search.trim().toLowerCase();
  const list = PRODUCTS.filter((p) => {
    if (state.category === 'inmediata') {
      if (p.availability !== 'inmediata') return false;
    } else if (state.category !== 'all' && p.category !== state.category) {
      return false;
    }

    if (state.texture !== 'all' && p.texture !== state.texture) {
      return false;
    }

    if (q) {
      const lp = getLocalizedProduct(p);
      const hay = [
        p.name,
        p.categoryLabel,
        p.texture,
        p.description,
        ...p.shades.map((s) => s.name),
        lp.name,
        lp.categoryLabel,
        lp.textureLabel,
        lp.description,
        ...lp.shades.map((s) => s.name),
      ]
        .join(' ')
        .toLowerCase();
      if (!hay.includes(q)) return false;
    }
    return true;
  });

  if (state.sort === 'price-asc') {
    list.sort((a, b) => a.basePrice - b.basePrice);
  } else if (state.sort === 'price-desc') {
    list.sort((a, b) => b.basePrice - a.basePrice);
  }
  return list;
}

function updateCategoryCounts() {
  const counts = {
    all: PRODUCTS.length,
    'pelucas-hd': PRODUCTS.filter((p) => p.category === 'pelucas-hd').length,
    bob: PRODUCTS.filter((p) => p.category === 'bob').length,
    extensiones: PRODUCTS.filter((p) => p.category === 'extensiones').length,
    inmediata: PRODUCTS.filter((p) => p.availability === 'inmediata').length,
  };
  Object.entries(counts).forEach(([key, count]) => {
    const el = document.querySelector(`[data-count-for="${key}"]`);
    if (el) el.textContent = String(count);
  });
}

function syncFilterButtons() {
  document.querySelectorAll('#category-tabs .silk-tab').forEach((btn) => {
    btn.setAttribute('aria-pressed', String(btn.dataset.category === state.category));
  });
  document.querySelectorAll('#texture-pills .texture-link').forEach((btn) => {
    btn.setAttribute('aria-pressed', String(btn.dataset.texture === state.texture));
  });
}

function renderCatalog() {
  const grid = document.getElementById('product-grid');
  const statusEl = document.getElementById('catalog-status');
  if (!grid || !statusEl) return;

  const items = getFilteredProducts();
  statusEl.textContent =
    items.length === 1
      ? t('catalog.statusSingular')
      : t('catalog.statusPlural', { count: items.length });

  if (items.length === 0) {
    grid.innerHTML = `
      <div class="empty-catalog">
        <h3 style="margin-bottom:0.45rem;">${escapeHtml(t('catalog.emptyTitle'))}</h3>
        <p style="margin:0 0 1.25rem; color:var(--ink-secondary);">${escapeHtml(t('catalog.emptySub'))}</p>
        <button id="reset-filters-btn" type="button" class="editorial-action">
          <span>${escapeHtml(t('catalog.emptyBtn'))}</span>
          <span class="editorial-action__diamond" aria-hidden="true">◇</span>
        </button>
      </div>
    `;
    document.getElementById('reset-filters-btn')?.addEventListener('click', () => {
      state.category = 'all';
      state.texture = 'all';
      state.search = '';
      state.sort = 'featured';
      document.getElementById('catalog-search').value = '';
      document.getElementById('catalog-sort').value = 'featured';
      syncFilterButtons();
      renderCatalog();
    });
    return;
  }

  const showAtelierCard =
    state.category === 'all' && state.texture === 'all' && !state.search.trim();

  const atelierCardHtml = showAtelierCard
    ? `
        <article class="lookbook-plate lookbook-plate--atelier">
          <div class="lookbook-plate__media lookbook-plate__media--atelier">
            <span class="lookbook-plate__tag lookbook-plate__tag--atelier">${escapeHtml(t('catalog.atelierTag'))}</span>
            <div class="atelier-crest-stage">
              <img src="assets/logo-medallion.jpg" alt="${escapeHtml(t('catalog.atelierSealAlt'))}" loading="lazy" width="1024" height="1024">
              <span class="atelier-crest-stage__script" aria-hidden="true">By Alexa</span>
            </div>
          </div>
          <span class="lookbook-plate__cat">${escapeHtml(t('catalog.atelierEyebrow'))}</span>
          <h3 class="lookbook-plate__title">${escapeHtml(t('catalog.atelierTitle'))}</h3>
          <p class="lookbook-plate__specs lookbook-plate__specs--atelier">${escapeHtml(t('catalog.atelierDesc'))}</p>
          <div class="lookbook-plate__footer lookbook-plate__footer--atelier">
            <a href="#experiencia" class="editorial-action">
              <span>${escapeHtml(t('catalog.atelierCta'))}</span>
              <span class="editorial-action__diamond" aria-hidden="true">◇</span>
            </a>
          </div>
        </article>
      `
    : '';

  grid.innerHTML =
    items
      .map((raw) => {
        const p = getLocalizedProduct(raw);
        const deposit = calcDeposit(p.basePrice);
        const tagClass =
          p.availability === 'reserva' ? 'lookbook-plate__tag lookbook-plate__tag--reserve' : 'lookbook-plate__tag';
        const shadeJewels = p.shades
          .map(
            (s) =>
              `<span class="shade-jewel" style="background-color:${escapeHtml(s.hex)}" title="${escapeHtml(s.name)}"></span>`
          )
          .join('');
        const shadeText =
          p.shades.length === 1 ? t('catalog.shadeSingular') : t('catalog.shadePlural', { count: p.shades.length });

        return `
        <article class="lookbook-plate" data-product-id="${escapeHtml(p.id)}">
          <div class="lookbook-plate__media" data-open-qv="${escapeHtml(p.id)}" data-mode="compra" role="button" tabindex="0" aria-label="${escapeHtml(t('catalog.openAriaPrefix', { name: p.name }))}">
            <img src="${escapeHtml(p.image)}" alt="${escapeHtml(p.alt)}" loading="lazy" width="896" height="1200">
            <span class="${tagClass}">${escapeHtml(p.badge)}</span>
            <span class="lookbook-plate__veil">${escapeHtml(t('catalog.cardVeil'))}</span>
          </div>
          <span class="lookbook-plate__cat">${escapeHtml(p.categoryLabel)} · ${escapeHtml(p.textureLabel)}</span>
          <h3 class="lookbook-plate__title">${escapeHtml(p.name)}</h3>
          <p class="lookbook-plate__specs">${escapeHtml(p.laceSpec)} · ${escapeHtml(p.lengths[0].label)} ${escapeHtml(t('catalog.rangePrep'))} ${escapeHtml(p.lengths[p.lengths.length - 1].label)}</p>
          <div class="lookbook-plate__shades">
            ${shadeJewels}
            <span class="lookbook-plate__shades-label">${escapeHtml(shadeText)}</span>
          </div>
          <div class="lookbook-plate__footer">
            <div class="lookbook-plate__price-row">
              <span class="lookbook-plate__price"><span>${escapeHtml(t('catalog.fromPrefix'))}</span> ${formatDualPriceHtml(p.basePrice, 'inline')}</span>
              <span class="lookbook-plate__deposit">${escapeHtml(t('catalog.depositPrefix'))} ${escapeHtml(formatPrice(deposit))}</span>
            </div>
            <div class="lookbook-plate__actions">
              <button type="button" class="editorial-action" data-open-qv="${escapeHtml(p.id)}" data-mode="compra">
                <span>${escapeHtml(t('catalog.btnCustomize'))}</span>
                <span class="editorial-action__diamond" aria-hidden="true">◇</span>
              </button>
              <button type="button" class="editorial-action" data-open-qv="${escapeHtml(p.id)}" data-mode="reserva">
                <span>${escapeHtml(t('catalog.btnReserve'))}</span>
              </button>
            </div>
          </div>
        </article>
      `;
      })
      .join('') + atelierCardHtml;
}

/* ==========================================================================
   El Probador Privado (#product-dialog)
   ========================================================================== */
function getQuickViewComputed() {
  const baseProduct = PRODUCTS.find((p) => p.id === state.quickView.productId);
  const product = getLocalizedProduct(baseProduct);
  if (!product) return null;
  const lengthObj = product.lengths[state.quickView.lengthIndex] || product.lengths[0];
  const densityObj = product.densities[state.quickView.densityIndex] || product.densities[0];
  const shadeObj = product.shades[state.quickView.shadeIndex] || product.shades[0];
  const unitPrice = product.basePrice + lengthObj.delta + densityObj.delta;
  const dueToday = state.quickView.mode === 'reserva' ? calcDeposit(unitPrice) : unitPrice;
  const balance = unitPrice - dueToday;
  return { product, lengthObj, densityObj, shadeObj, unitPrice, dueToday, balance };
}

function renderQuickView() {
  const data = getQuickViewComputed();
  if (!data) return;
  const { product, lengthObj, densityObj, shadeObj, unitPrice, dueToday, balance } = data;

  document.getElementById('qv-category').textContent = `${product.categoryLabel} · ${product.textureLabel}`;
  document.getElementById('qv-title').textContent = product.name;
  document.getElementById('qv-desc').textContent = product.description;

  const img = document.getElementById('qv-image');
  img.src = product.image;
  img.alt = product.alt;

  document.getElementById('qv-mode-buy').setAttribute('aria-pressed', String(state.quickView.mode === 'compra'));
  document.getElementById('qv-mode-reserve').setAttribute('aria-pressed', String(state.quickView.mode === 'reserva'));

  document.getElementById('qv-length-note').textContent = lengthObj.label;
  document.getElementById('qv-lengths').innerHTML = product.lengths
    .map(
      (len, idx) => `
      <button type="button" class="opt-tile" data-qv-length="${idx}" aria-pressed="${idx === state.quickView.lengthIndex}">
        ${escapeHtml(len.label)}${len.delta > 0 ? ` (${escapeHtml(formatDeltaPrice(len.delta))})` : ''}
      </button>
    `
    )
    .join('');

  document.getElementById('qv-density-note').textContent = densityObj.label;
  document.getElementById('qv-densities').innerHTML = product.densities
    .map(
      (den, idx) => `
      <button type="button" class="opt-tile" data-qv-density="${idx}" aria-pressed="${idx === state.quickView.densityIndex}">
        ${escapeHtml(den.label)}${den.delta > 0 ? ` (${escapeHtml(formatDeltaPrice(den.delta))})` : ''}
      </button>
    `
    )
    .join('');

  document.getElementById('qv-shade-note').textContent = shadeObj.name;
  document.getElementById('qv-shades').innerHTML = product.shades
    .map(
      (sh, idx) => `
      <button type="button" class="opt-tile" data-qv-shade="${idx}" aria-pressed="${idx === state.quickView.shadeIndex}">
        <span class="shade-jewel" style="background-color:${escapeHtml(sh.hex)}"></span>
        ${escapeHtml(sh.name)}
      </button>
    `
    )
    .join('');

  document.getElementById('qv-total-price').innerHTML = formatDualPriceHtml(unitPrice, 'stack');
  const balanceRow = document.getElementById('qv-balance-row');
  const buyNowLabel = document.getElementById('qv-buy-now-label');
  if (state.quickView.mode === 'reserva') {
    balanceRow.hidden = false;
    document.getElementById('qv-balance-due').innerHTML = formatDualPriceHtml(balance, 'stack');
    document.getElementById('qv-due-label').textContent = t('qv.dueTodayReserve');
    if (buyNowLabel) buyNowLabel.textContent = t('qv.reserveNow');
  } else {
    balanceRow.hidden = true;
    document.getElementById('qv-due-label').textContent = t('qv.dueTodayBuy');
    if (buyNowLabel) buyNowLabel.textContent = t('qv.buyNow');
  }
  document.getElementById('qv-due-today').innerHTML = formatDualPriceHtml(dueToday, 'stack');

  document.getElementById('qv-specs-list').innerHTML = `
    <div><strong>${escapeHtml(t('qv.specLace'))}</strong>${escapeHtml(product.laceSpec)}</div>
    <div><strong>${escapeHtml(t('qv.specCap'))}</strong>${escapeHtml(product.capSpec)}</div>
    <div><strong>${escapeHtml(t('qv.specGrade'))}</strong>${escapeHtml(product.hairGrade)}</div>
    <div><strong>${escapeHtml(t('qv.specLifespan'))}</strong>${escapeHtml(product.lifespan)}</div>
  `;
}

function openQuickView(productId, initialMode = 'compra') {
  const product = PRODUCTS.find((p) => p.id === productId);
  if (!product) return;
  state.quickView = {
    productId: product.id,
    mode: initialMode === 'reserva' ? 'reserva' : 'compra',
    lengthIndex: 0,
    densityIndex: 0,
    shadeIndex: 0,
  };
  renderQuickView();
  openTopLayer(document.getElementById('product-dialog'));
}

function addCurrentQuickViewToBag() {
  const data = getQuickViewComputed();
  if (!data) return;
  const { product, lengthObj, densityObj, shadeObj, unitPrice } = data;
  const mode = state.quickView.mode;
  const densityIdx = state.quickView.densityIndex;
  const shadeIdx = state.quickView.shadeIndex;
  const variantKey = `${product.id}|${lengthObj.label}|${densityIdx}|${shadeIdx}|${mode}`;

  const existing = state.bag.find((item) => item.key === variantKey);
  if (existing) {
    existing.qty += 1;
  } else {
    state.bag.push({
      key: variantKey,
      productId: product.id,
      name: product.name,
      image: product.image,
      length: lengthObj.label,
      density: densityObj.label,
      shade: shadeObj.name,
      densityIndex: densityIdx,
      shadeIndex: shadeIdx,
      mode,
      unitPrice,
      qty: 1,
    });
  }
  persistBag();
  renderBag();
  showToast(
    mode === 'reserva'
      ? t('toast.addedReserve', { name: product.name })
      : t('toast.addedBuy', { name: product.name })
  );
}

/* ==========================================================================
   Mi Cofre Amatista (#bag-dialog)
   ========================================================================== */
function getBagTotals() {
  let itemCount = 0;
  let totalValue = 0;
  let dueToday = 0;

  for (const item of state.bag) {
    const qty = item.qty || 1;
    const lineTotal = item.unitPrice * qty;
    const lineDue = item.mode === 'reserva' ? calcDeposit(item.unitPrice) * qty : lineTotal;
    itemCount += qty;
    totalValue += lineTotal;
    dueToday += lineDue;
  }

  return {
    itemCount,
    totalValue,
    dueToday,
    balanceDue: Math.max(0, totalValue - dueToday),
  };
}

function persistBag() {
  saveJson(STORAGE_KEYS.bag, state.bag);
}

function renderBag() {
  const totals = getBagTotals();
  document.getElementById('bag-count').textContent = String(totals.itemCount);
  document.getElementById('bag-subtitle').textContent =
    totals.itemCount === 1
      ? t('bag.subSingular')
      : t('bag.subPlural', { count: totals.itemCount });

  const bagBody = document.getElementById('bag-body');
  const bagFooter = document.getElementById('bag-footer');

  if (state.bag.length === 0) {
    bagFooter.hidden = true;
    bagBody.innerHTML = `
      <div class="bag-empty">
        <span class="brand-medallion brand-medallion--lg" style="margin:0 auto 1rem;">
          <img src="assets/logo-medallion.jpg" alt="" width="1024" height="1024">
        </span>
        <h3>${escapeHtml(t('bag.emptyTitle'))}</h3>
        <p style="color:var(--ink-secondary); margin:0 0 1.4rem;">${escapeHtml(t('bag.emptyDesc'))}</p>
        <button id="bag-browse-btn" type="button" class="royal-plaque royal-plaque--sm">
          <span>${escapeHtml(t('bag.emptyBtn'))}</span>
          <span class="royal-plaque__ornament" aria-hidden="true">◆</span>
        </button>
      </div>
    `;
    document.getElementById('bag-browse-btn')?.addEventListener('click', () => {
      closeTopLayer(document.getElementById('bag-dialog'));
      document.getElementById('coleccion')?.scrollIntoView({ behavior: 'smooth' });
    });
    return;
  }

  bagFooter.hidden = false;
  bagBody.innerHTML = `
    <div class="bag-list">
      ${state.bag
        .map((rawItem, idx) => {
          const item = getLocalizedBagItemDisplay(rawItem);
          const lineTotal = item.unitPrice * item.qty;
          const lineDue = item.mode === 'reserva' ? calcDeposit(item.unitPrice) * item.qty : lineTotal;
          return `
            <article class="bag-item">
              <img class="bag-item__img" src="${escapeHtml(item.image)}" alt="${escapeHtml(item.name)}" fetchpriority="low" width="74" height="98">
              <div>
                <h3 class="bag-item__title">${escapeHtml(item.name)}</h3>
                <p class="bag-item__meta">${escapeHtml(item.length)} · ${escapeHtml(item.density)} · ${escapeHtml(item.shade)}</p>
                <div class="bag-item__mode-toggle" role="group" aria-label="${escapeHtml(t('aria.bagModeGroup'))}">
                  <button type="button" class="mini-mode-btn" data-bag-mode="compra" data-bag-idx="${idx}" aria-pressed="${item.mode === 'compra'}">${escapeHtml(t('bag.modeBuy'))}</button>
                  <button type="button" class="mini-mode-btn" data-bag-mode="reserva" data-bag-idx="${idx}" aria-pressed="${item.mode === 'reserva'}">${escapeHtml(t('bag.modeReserve'))}</button>
                </div>
                <div class="bag-item__controls">
                  <div class="qty-stepper">
                    <button type="button" data-bag-qty="-1" data-bag-idx="${idx}" aria-label="${escapeHtml(t('aria.decQty'))}">−</button>
                    <span>${item.qty}</span>
                    <button type="button" data-bag-qty="1" data-bag-idx="${idx}" aria-label="${escapeHtml(t('aria.incQty'))}">+</button>
                  </div>
                  <div class="bag-item__price">
                    <strong>${escapeHtml(t('bag.todayPrefix'))} ${escapeHtml(formatPrice(lineDue))}</strong>
                    ${
                      item.mode === 'reserva'
                        ? `<small>${escapeHtml(t('bag.totalPrefix'))} ${escapeHtml(formatPrice(lineTotal))}</small>`
                        : `<small>${escapeHtml(t('bag.fullPayLabel'))}</small>`
                    }
                  </div>
                </div>
                <div style="margin-top:0.45rem;">
                  <button type="button" class="remove-link" data-bag-remove="${idx}">${escapeHtml(t('bag.removeBtn'))}</button>
                </div>
              </div>
            </article>
          `;
        })
        .join('')}
    </div>
  `;

  document.getElementById('bag-total-value').innerHTML = formatDualPriceHtml(totals.totalValue, 'stack');
  const balanceRow = document.getElementById('bag-balance-row');
  if (totals.balanceDue > 0) {
    balanceRow.hidden = false;
    document.getElementById('bag-balance-value').innerHTML = formatDualPriceHtml(totals.balanceDue, 'stack');
  } else {
    balanceRow.hidden = true;
  }
  document.getElementById('bag-due-value').innerHTML = formatDualPriceHtml(totals.dueToday, 'stack');
}

/* ==========================================================================
   Capítulo III — Experiencia Privada Guiada en 4 Pasos (#concierge-wizard)
   ========================================================================== */
function getConciergeIntentLabel() {
  if (state.concierge.intentKey === 'fitting') return t('concierge.intent1Canonical');
  if (state.concierge.intentKey === 'reserve') return t('concierge.intent2Canonical');
  if (state.concierge.intentKey === 'styling') return t('concierge.intent3Canonical');
  return state.concierge.intent || t('concierge.intent1Canonical');
}

function getConciergeProductLabel() {
  if (state.concierge.productId === '__open__') {
    return t('concierge.openConsultValue');
  }
  if (state.concierge.productId) {
    const p = PRODUCTS.find((pr) => pr.id === state.concierge.productId);
    if (p) return getLocalizedProduct(p).name;
  }
  return state.concierge.product || t('concierge.openConsultValue');
}

function getConciergeDateDisplay() {
  if (!state.concierge.date) return '';
  const upcoming = getUpcomingOpenDates(10);
  const match = upcoming.find((d) => d.iso === state.concierge.date);
  if (match) return match.label;
  try {
    const [y, m, d] = state.concierge.date.split('-').map(Number);
    if (y && m && d) {
      return new Date(y, m - 1, d).toLocaleDateString(t('dates.locale'), {
        weekday: 'short',
        day: '2-digit',
        month: 'short',
      });
    }
  } catch {
    // fallback below
  }
  return state.concierge.dateLabel || state.concierge.date;
}

function renderConciergePieces() {
  const grid = document.getElementById('concierge-piece-grid');
  if (!grid) return;
  const piecesHtml = PRODUCTS.map((raw) => {
    const p = getLocalizedProduct(raw);
    const isSelected = state.concierge.productId === p.id;
    return `
      <button type="button" class="piece-tile" data-concierge-piece="${escapeHtml(p.name)}" data-concierge-pid="${escapeHtml(p.id)}" aria-pressed="${isSelected}">
        <img src="${escapeHtml(p.image)}" alt="${escapeHtml(p.alt)}" loading="lazy" width="896" height="1200">
        <div class="piece-tile__info">
          <strong>${escapeHtml(p.name)}</strong>
          <span>${escapeHtml(t('concierge.fromPrefix'))} ${escapeHtml(formatPrice(p.basePrice))}</span>
        </div>
      </button>
    `;
  }).join('');

  const openSelected = state.concierge.productId === '__open__';
  grid.innerHTML = `
    ${piecesHtml}
    <button type="button" class="piece-tile piece-tile--open" data-concierge-piece="${escapeHtml(t('concierge.openConsultValue'))}" data-concierge-pid="__open__" aria-pressed="${openSelected}">
      <div class="piece-tile__info">
        <span style="display:block; margin-bottom:0.4rem;">◇</span>
        <strong>${escapeHtml(t('concierge.openConsultTitle'))}</strong>
        <span>${escapeHtml(t('concierge.openConsultSub'))}</span>
      </div>
    </button>
  `;
}

function renderConciergeDateSlots() {
  const container = document.getElementById('concierge-date-slots');
  const customInput = document.getElementById('concierge-custom-date');
  if (!container) return;

  const dates = getUpcomingOpenDates(5);
  if (customInput) {
    customInput.min = new Date().toISOString().split('T')[0];
  }

  container.innerHTML = dates
    .map((d) => {
      if (state.concierge.date === d.iso) {
        state.concierge.dateLabel = d.label;
      }
      return `
      <button type="button" class="slot-tile" data-date-slot="${escapeHtml(d.iso)}" data-date-label="${escapeHtml(d.label)}" aria-pressed="${state.concierge.date === d.iso}">
        ${escapeHtml(d.label)}
      </button>
    `;
    })
    .join('');
}

function refreshConciergeAutofillBanner() {
  const bar = document.getElementById('concierge-autofill-bar');
  const label = document.getElementById('concierge-autofill-label');
  if (!bar || !label) return;
  const guest = getGuestProfile();
  if (guest.name || guest.phone) {
    bar.hidden = false;
    label.textContent = guest.name
      ? t('concierge.autofillWelcomeNamed', { name: guest.name })
      : t('concierge.autofillWelcome');
  } else {
    bar.hidden = true;
  }
}

function goToConciergeStep(stepNum) {
  state.concierge.step = stepNum;
  if (stepNum > state.concierge.maxReached) {
    state.concierge.maxReached = stepNum;
  }

  const label = document.getElementById('concierge-step-label');
  const fill = document.getElementById('concierge-progress-fill');
  if (label) label.textContent = t('concierge.stepLabel', { step: stepNum });
  if (fill) fill.style.width = `${stepNum * 25}%`;

  for (let i = 1; i <= 4; i++) {
    const pane = document.getElementById(`concierge-step-${i}`);
    if (pane) pane.hidden = i !== stepNum;
  }
  document.getElementById('concierge-confirmation').hidden = true;

  document.querySelectorAll('#concierge-breadcrumbs .wizard-crumb').forEach((btn) => {
    const target = Number(btn.dataset.conciergeJump);
    btn.classList.toggle('is-current', target === stepNum);
    btn.classList.toggle('is-completed', target < stepNum || (target <= state.concierge.maxReached && target !== stepNum));
  });

  if (stepNum === 4) {
    const ribbon = document.getElementById('concierge-summary-ribbon');
    if (ribbon) {
      ribbon.innerHTML = `
        <strong>${escapeHtml(t('concierge.ribbonExp'))}</strong> ${escapeHtml(getConciergeIntentLabel())} ·
        <strong>${escapeHtml(t('concierge.ribbonPiece'))}</strong> ${escapeHtml(getConciergeProductLabel())} ·
        <strong>${escapeHtml(t('concierge.ribbonDate'))}</strong> ${escapeHtml(getConciergeDateDisplay())} (${escapeHtml(state.concierge.time)})
      `;
    }
    refreshConciergeAutofillBanner();
  }
}

function handleConciergeSubmit(event) {
  event.preventDefault();
  const step4El = document.getElementById('concierge-step-4');
  if (!validateStepControls(step4El)) return;

  const name = document.getElementById('concierge-name').value.trim();
  const phone = document.getElementById('concierge-phone').value.trim();
  const notes = document.getElementById('concierge-notes').value.trim();

  saveGuestProfile({ name, phone });

  const code = `CITA-AMT-${Math.floor(1000 + Math.random() * 9000)}`;
  const dateDisplay = getConciergeDateDisplay();
  const intentLabel = getConciergeIntentLabel();
  const productLabel = getConciergeProductLabel();

  const record = {
    id: code,
    kind: 'appointment',
    typeLabel: intentLabel,
    intentKey: state.concierge.intentKey,
    productId: state.concierge.productId,
    createdAt: new Date().toLocaleDateString(t('dates.locale'), { day: '2-digit', month: 'short', year: 'numeric' }),
    product: productLabel,
    date: dateDisplay,
    time: state.concierge.time,
    customerName: name,
    customerPhone: phone,
    notes,
  };

  state.orders.unshift(record);
  saveJson(STORAGE_KEYS.orders, state.orders);
  updateOrdersBadge();

  const waMessage = [
    t('concierge.waHeader'),
    `${t('concierge.waCode')} ${code}`,
    `${t('concierge.waExp')} ${intentLabel}`,
    `${t('concierge.waPiece')} ${productLabel}`,
    `${t('concierge.waDateTime')} ${dateDisplay} · ${state.concierge.time}`,
    `${t('concierge.waGuest')} ${name} (${phone})`,
    notes ? `${t('concierge.waNotes')} ${notes}` : '',
  ]
    .filter(Boolean)
    .join('\n');

  document.getElementById('appt-code-display').textContent = code;
  document.getElementById('appt-summary-text').textContent = t('concierge.confSummary', {
    name,
    date: dateDisplay,
    time: state.concierge.time,
    product: productLabel,
  });
  document.getElementById('appt-whatsapp-link').href = buildWhatsAppUrl(waMessage);

  document.getElementById('concierge-step-4').hidden = true;
  document.getElementById('concierge-confirmation').hidden = false;
  showToast(t('toast.invitationConfirmed', { code }));
}

/* ==========================================================================
   Cierre Guiado en 3 Pasos & Certificado Oficial (#checkout-dialog)
   ========================================================================== */
function renderCheckoutPickupQuickDates() {
  const container = document.getElementById('chk-pickup-quick-dates');
  const input = document.getElementById('chk-pickup-date');
  if (!container) return;

  const dates = getUpcomingOpenDates(4);
  if (input) input.min = new Date().toISOString().split('T')[0];

  const selectedDate = input ? input.value : '';
  container.innerHTML = dates
    .map(
      (d) => `
      <button type="button" class="slot-tile" data-chk-date="${escapeHtml(d.iso)}" aria-pressed="${selectedDate === d.iso}">
        ${escapeHtml(d.label)}
      </button>
    `
    )
    .join('');
}

function syncDeliveryFields() {
  const selected = document.querySelector('input[name="deliveryType"]:checked')?.value || 'envio';
  const addressWrap = document.getElementById('chk-address-wrap');
  const addressInput = document.getElementById('chk-address');
  const pickupWrap = document.getElementById('chk-pickup-wrap');
  const pickupInput = document.getElementById('chk-pickup-date');

  if (selected === 'envio') {
    addressWrap.hidden = false;
    addressInput.disabled = false;
    addressInput.required = true;

    pickupWrap.hidden = true;
    pickupInput.disabled = true;
    pickupInput.required = false;
    pickupInput.classList.remove('user-invalid-fallback');
  } else {
    addressWrap.hidden = true;
    addressInput.disabled = true;
    addressInput.required = false;
    addressInput.classList.remove('user-invalid-fallback');

    pickupWrap.hidden = false;
    pickupInput.disabled = false;
    pickupInput.required = true;
  }
  syncAria(addressInput);
  syncAria(pickupInput);
}

function refreshCheckoutAutofillBanner() {
  const bar = document.getElementById('chk-autofill-bar');
  const label = document.getElementById('chk-autofill-label');
  if (!bar || !label) return;
  const guest = getGuestProfile();
  if (guest.name || guest.phone || guest.email) {
    bar.hidden = false;
    label.textContent = guest.name
      ? t('checkout.autofillNamed', { name: guest.name })
      : t('checkout.autofillDefault');
  } else {
    bar.hidden = true;
  }
}

function refreshCheckoutSummaryStrip() {
  const strip = document.getElementById('checkout-summary-strip');
  if (!strip) return;
  const totals = getBagTotals();
  const hasReservation = state.bag.some((i) => i.mode === 'reserva');
  const countText =
    totals.itemCount === 1
      ? t('checkout.stripCountSingular')
      : t('checkout.stripCountPlural', { count: totals.itemCount });

  strip.innerHTML = `
    <div class="price-summary-row">
      <span>${escapeHtml(countText)}</span>
      <strong>${escapeHtml(t('checkout.stripTotalValue'))} ${escapeHtml(formatPrice(totals.totalValue))}</strong>
    </div>
    ${
      totals.balanceDue > 0
        ? `<div class="price-summary-row"><span>${escapeHtml(t('checkout.stripBalance'))}</span><span>${escapeHtml(formatPrice(totals.balanceDue))}</span></div>`
        : ''
    }
    <div class="price-summary-row price-summary-row--main">
      <span>${escapeHtml(hasReservation ? t('checkout.stripDueReserve') : t('checkout.stripDueBuy'))}</span>
      <span>${escapeHtml(formatPrice(totals.dueToday))}</span>
    </div>
  `;
}

function goToCheckoutStep(stepNum) {
  state.checkoutStep = stepNum;
  const label = document.getElementById('chk-step-label');
  const fill = document.getElementById('chk-progress-fill');
  if (label) label.textContent = t('checkout.stepLabel', { step: stepNum });
  if (fill) fill.style.width = `${(stepNum / 3) * 100}%`;

  for (let i = 1; i <= 3; i++) {
    const pane = document.getElementById(`chk-step-${i}`);
    if (pane) pane.hidden = i !== stepNum;
  }

  document.querySelectorAll('#chk-breadcrumbs .wizard-crumb').forEach((btn) => {
    const target = Number(btn.dataset.chkJump);
    btn.classList.toggle('is-current', target === stepNum);
    btn.classList.toggle('is-completed', target < stepNum);
  });

  if (stepNum === 2) {
    refreshCheckoutAutofillBanner();
  }

  if (stepNum === 3) {
    const deliveryType = document.querySelector('input[name="deliveryType"]:checked')?.value || 'envio';
    const deliveryText =
      deliveryType === 'envio'
        ? t('checkout.recapEnvio', { addr: document.getElementById('chk-address').value.trim() })
        : t('checkout.recapPickup', { date: document.getElementById('chk-pickup-date').value });
    const name = document.getElementById('chk-name').value.trim();
    const phone = document.getElementById('chk-phone').value.trim();
    document.getElementById('chk-recap-box').innerHTML = `
      <strong>${escapeHtml(t('checkout.recapOwner'))}</strong> ${escapeHtml(name)} (${escapeHtml(phone)})<br>
      <strong>${escapeHtml(t('checkout.recapDelivery'))}</strong> ${escapeHtml(deliveryText)}
    `;
  }
}

function openCheckoutDialog() {
  if (state.bag.length === 0) {
    showToast(t('toast.emptyBagCheckout'));
    return;
  }
  refreshCheckoutSummaryStrip();

  document.getElementById('checkout-wizard').hidden = false;
  document.getElementById('checkout-receipt').hidden = true;

  // Pre-rellena dirección si ya se usó anteriormente y está vacía
  const guest = getGuestProfile();
  const addrEl = document.getElementById('chk-address');
  if (guest.address && addrEl && !addrEl.value.trim()) {
    addrEl.value = guest.address;
  }

  renderCheckoutPickupQuickDates();
  syncDeliveryFields();
  goToCheckoutStep(1);
  openTopLayer(document.getElementById('checkout-dialog'));
}

function handleCheckoutSubmit(event) {
  event.preventDefault();
  if (!validateStepControls(document.getElementById('chk-step-3'))) return;
  if (state.bag.length === 0) return;

  const form = event.currentTarget;
  const formData = new FormData(form);
  const deliveryType = formData.get('deliveryType') || 'envio';
  const checkedPay = form.querySelector('input[name="paymentMethod"]:checked');
  const payKey = checkedPay?.dataset.paymentKey;
  const paymentMethod =
    payKey === 'card'
      ? t('checkout.pay2Title')
      : payKey === 'whatsapp'
        ? `WhatsApp (${t('checkout.pay3Desc')})`
        : t('checkout.pay1Title');

  const customerName = String(formData.get('name') || '').trim();
  const customerPhone = String(formData.get('phone') || '').trim();
  const customerEmail = String(formData.get('email') || '').trim();
  const rawAddress = String(formData.get('address') || '').trim();
  const deliveryInfo =
    deliveryType === 'envio'
      ? t('checkout.recapEnvio', { addr: rawAddress })
      : t('checkout.recapPickup', { date: String(formData.get('pickupDate') || '').trim() });

  saveGuestProfile({
    name: customerName,
    phone: customerPhone,
    email: customerEmail,
    address: rawAddress,
  });

  const totals = getBagTotals();
  const code = `AMT-2026-${Math.floor(1000 + Math.random() * 9000)}`;
  const itemsSnapshot = state.bag.map((i) => ({ ...getLocalizedBagItemDisplay(i) }));
  const hasReserve = itemsSnapshot.some((i) => i.mode === 'reserva');
  const orderTypeLabel = hasReserve ? t('checkout.orderTypeReserve') : t('checkout.orderTypeBuy');

  const record = {
    id: code,
    kind: 'order',
    typeLabel: orderTypeLabel,
    hasReserve,
    createdAt: new Date().toLocaleDateString(t('dates.locale'), { day: '2-digit', month: 'short', year: 'numeric' }),
    customerName,
    customerPhone,
    customerEmail,
    deliveryInfo,
    paymentMethod,
    totals,
    items: itemsSnapshot,
  };

  state.orders.unshift(record);
  saveJson(STORAGE_KEYS.orders, state.orders);

  const linesText = itemsSnapshot
    .map(
      (i) =>
        `• ${i.qty}× ${i.name} (${i.length}, ${i.density}, ${i.shade}) — ${
          i.mode === 'reserva'
            ? `${t('checkout.itemModeReserve')} (${formatPrice(calcDeposit(i.unitPrice) * i.qty)})`
            : `${t('checkout.itemModeBuy')} (${formatPrice(i.unitPrice * i.qty)})`
        }`
    )
    .join('\n');

  const waMessage = [
    t('checkout.waOrderIntro'),
    `${t('checkout.waOrderCert')} ${code}`,
    `${t('checkout.waOrderClient')} ${customerName} (${customerPhone})`,
    `${deliveryInfo}`,
    `${t('checkout.waOrderMethod')} ${paymentMethod}`,
    `${t('checkout.waOrderPieces')}\n${linesText}`,
    `${t('checkout.waOrderTotal')} ${formatPrice(totals.totalValue)} | ${t('checkout.waOrderDue')} ${formatPrice(totals.dueToday)}${
      totals.balanceDue > 0 ? ` | ${t('checkout.waOrderBal')} ${formatPrice(totals.balanceDue)}` : ''
    }`,
  ].join('\n');

  document.getElementById('receipt-code').textContent = code;
  document.getElementById('receipt-details').innerHTML = `
    <ul class="receipt-list">
      ${itemsSnapshot
        .map(
          (i) =>
            `<li><strong>${i.qty}× ${escapeHtml(i.name)}</strong> (${escapeHtml(i.length)}, ${escapeHtml(i.shade)}) — <em>${escapeHtml(
              i.mode === 'reserva' ? t('checkout.itemModeReserve') : t('checkout.itemModeBuy')
            )}</em></li>`
        )
        .join('')}
    </ul>
    <p style="margin:0 0 0.35rem; font-size:0.88rem;"><strong>${escapeHtml(t('checkout.receiptMode'))}</strong> ${escapeHtml(deliveryInfo)}</p>
    <p style="margin:0 0 0.35rem; font-size:0.88rem;"><strong>${escapeHtml(t('checkout.receiptPay'))}</strong> ${escapeHtml(paymentMethod)}</p>
    <p style="margin:0; font-size:0.95rem; color:var(--amethyst-imperial);"><strong>${escapeHtml(t('checkout.receiptDueToday'))} ${escapeHtml(formatPrice(totals.dueToday))}</strong>${
      totals.balanceDue > 0 ? ` · ${escapeHtml(t('checkout.receiptRemaining'))} ${escapeHtml(formatPrice(totals.balanceDue))}` : ''
    }</p>
  `;

  document.getElementById('receipt-whatsapp-link').href = buildWhatsAppUrl(waMessage);

  state.bag = [];
  persistBag();
  renderBag();
  updateOrdersBadge();

  form.reset();
  document.getElementById('checkout-wizard').hidden = true;
  document.getElementById('checkout-receipt').hidden = false;
  showToast(t('toast.certificateIssued', { code }));
}

/* ==========================================================================
   Mi Historial (#orders-dialog)
   ========================================================================== */
function updateOrdersBadge() {
  const pill = document.getElementById('orders-count');
  const salonNote = document.getElementById('salon-orders-note');
  if (pill) {
    pill.textContent = String(state.orders.length);
    pill.hidden = state.orders.length === 0;
  }
  if (salonNote) {
    salonNote.textContent = `(${state.orders.length})`;
  }
}

function renderOrdersHistory() {
  const container = document.getElementById('orders-body');
  if (!container) return;

  if (state.orders.length === 0) {
    container.innerHTML = `
      <div class="bag-empty">
        <h3>${escapeHtml(t('orders.emptyTitle'))}</h3>
        <p style="color:var(--ink-secondary); margin:0;">${escapeHtml(t('orders.emptyDesc'))}</p>
      </div>
    `;
    return;
  }

  container.innerHTML = `
    <div class="orders-list">
      ${state.orders
        .map((entry) => {
          if (entry.kind === 'appointment') {
            const pObj = entry.productId ? PRODUCTS.find((pr) => pr.id === entry.productId) : null;
            const prodTitle =
              entry.productId === '__open__'
                ? t('concierge.openConsultValue')
                : pObj
                  ? getLocalizedProduct(pObj).name
                  : entry.product;
            const typeTxt =
              entry.intentKey === 'fitting'
                ? t('concierge.intent1Canonical')
                : entry.intentKey === 'reserve'
                  ? t('concierge.intent2Canonical')
                  : entry.intentKey === 'styling'
                    ? t('concierge.intent3Canonical')
                    : entry.typeLabel;

            return `
              <article class="order-history-card">
                <div class="order-history-card__top">
                  <strong>${escapeHtml(entry.id)}</strong>
                  <span class="status-tag">${escapeHtml(typeTxt)}</span>
                </div>
                <p style="margin:0 0 0.25rem; font-size:0.9rem;"><strong>${escapeHtml(t('orders.pieceLabel'))}</strong> ${escapeHtml(prodTitle)}</p>
                <p style="margin:0; font-size:0.84rem; color:var(--ink-secondary);">
                  ${escapeHtml(entry.date)} · ${escapeHtml(entry.time)} · ${escapeHtml(entry.customerName)}
                </p>
              </article>
            `;
          }

          const orderTag =
            typeof entry.hasReserve === 'boolean'
              ? entry.hasReserve
                ? t('checkout.orderTypeReserve')
                : t('checkout.orderTypeBuy')
              : entry.typeLabel;

          return `
            <article class="order-history-card">
              <div class="order-history-card__top">
                <strong>${escapeHtml(entry.id)}</strong>
                <span class="status-tag">${escapeHtml(orderTag)}</span>
              </div>
              <p style="margin:0 0 0.35rem; font-size:0.86rem; color:var(--ink-secondary);">
                ${entry.items
                  .map((i) => {
                    const disp = getLocalizedBagItemDisplay(i);
                    return `${i.qty}× ${escapeHtml(disp.name)} (${escapeHtml(disp.length)})`;
                  })
                  .join(', ')}
              </p>
              <p style="margin:0; font-size:0.88rem;">
                <strong>${escapeHtml(t('orders.paidToday'))} ${escapeHtml(formatPrice(entry.totals.dueToday))}</strong>
                ${
                  entry.totals.balanceDue > 0
                    ? ` · ${escapeHtml(t('orders.remainingBalance'))} ${escapeHtml(formatPrice(entry.totals.balanceDue))}`
                    : ''
                }
              </p>
            </article>
          `;
        })
        .join('')}
    </div>
  `;
}

/* ==========================================================================
   Capítulo IV — El Diario de Alexa (Editorial Blog & Lector de Lujo)
   ========================================================================== */
function getJournalArticles() {
  if (state.lang === 'en' && typeof JOURNAL_ARTICLES_EN !== 'undefined' && Array.isArray(JOURNAL_ARTICLES_EN)) {
    return JOURNAL_ARTICLES_EN;
  }
  return typeof JOURNAL_ARTICLES !== 'undefined' && Array.isArray(JOURNAL_ARTICLES) ? JOURNAL_ARTICLES : [];
}

function updateJournalCounts() {
  const articles = getJournalArticles();
  const counts = {
    all: articles.length,
    guias: articles.filter((a) => a.category === 'guias').length,
    encaje: articles.filter((a) => a.category === 'encaje').length,
    personalizacion: articles.filter((a) => a.category === 'personalizacion').length,
    cuidados: articles.filter((a) => a.category === 'cuidados').length,
  };
  Object.entries(counts).forEach(([key, count]) => {
    const el = document.querySelector(`[data-jcount-for="${key}"]`);
    if (el) el.textContent = String(count);
  });
}

function syncJournalFilterButtons() {
  document.querySelectorAll('#journal-tabs .silk-tab').forEach((btn) => {
    btn.setAttribute('aria-pressed', String(btn.dataset.journalCat === state.journalCategory));
  });
}

function renderJournal() {
  const featuredEl = document.getElementById('journal-featured');
  const gridEl = document.getElementById('journal-grid');
  if (!featuredEl || !gridEl) return;

  const articles = getJournalArticles();
  if (articles.length === 0) {
    featuredEl.innerHTML = '';
    gridEl.innerHTML = '';
    return;
  }

  let gridArticles = articles;

  gridEl.dataset.count = String(gridArticles.length);

  if (state.journalCategory === 'all') {
    const cover = articles.find((a) => a.featured) || articles[0];
    gridArticles = articles.filter((a) => a.id !== cover.id);
    gridEl.dataset.count = String(gridArticles.length);
    featuredEl.innerHTML = `
      <article class="journal-feature">
        <div class="journal-feature__media" data-open-article="${escapeHtml(cover.id)}" role="button" tabindex="0" aria-label="${escapeHtml(t('journal.readAriaPrefix', { title: cover.title }))}">
          <img src="${escapeHtml(cover.image)}" alt="${escapeHtml(cover.imageAlt)}" loading="lazy" decoding="async" width="1080" height="806" style="object-position:${escapeHtml(cover.imagePosition || 'center center')}">
        </div>
        <div class="journal-feature__body">
          <div class="journal-feature__meta">
            <span>${escapeHtml(t('journal.coverTag'))}</span>
            <span aria-hidden="true">·</span>
            <span>${escapeHtml(cover.categoryLabel)}</span>
            <span aria-hidden="true">·</span>
            <span>${escapeHtml(cover.readTime)}</span>
          </div>
          <h3 class="journal-feature__title">${escapeHtml(cover.title)}</h3>
          <p class="journal-feature__excerpt">${escapeHtml(cover.subtitle)}</p>
          <div class="journal-author-line">
            <span class="journal-author-script">${escapeHtml(t('journal.byAlexa'))}</span>
            <span style="font-size:0.78rem; color:var(--ink-muted);">${escapeHtml(cover.dateLabel)}</span>
          </div>
          <div>
            <button type="button" class="royal-plaque royal-plaque--gold" data-open-article="${escapeHtml(cover.id)}">
              <span>${escapeHtml(t('journal.readFull'))}</span>
              <span class="royal-plaque__gem" aria-hidden="true">◆</span>
            </button>
          </div>
        </div>
      </article>
    `;
  } else {
    featuredEl.innerHTML = '';
    gridArticles = articles.filter((a) => a.category === state.journalCategory);
    gridEl.dataset.count = String(gridArticles.length);
  }

  gridEl.innerHTML = gridArticles
    .map(
      (art) => `
      <article class="journal-card">
        <div class="journal-card__media" data-open-article="${escapeHtml(art.id)}" role="button" tabindex="0" aria-label="${escapeHtml(t('journal.readAriaPrefix', { title: art.title }))}">
          <img src="${escapeHtml(art.image)}" alt="${escapeHtml(art.imageAlt)}" loading="lazy" decoding="async" width="1080" height="806" style="object-position:${escapeHtml(art.imagePosition || 'center center')}">
        </div>
        <div class="journal-card__body">
          <div class="journal-card__meta">${escapeHtml(art.categoryLabel)} · ${escapeHtml(art.readTime)}</div>
          <h3 class="journal-card__title">${escapeHtml(art.title)}</h3>
          <p class="journal-card__excerpt">${escapeHtml(art.subtitle)}</p>
          <div class="journal-card__footer">
            <span class="journal-card__by">${escapeHtml(t('journal.byAlexa'))}</span>
            <button type="button" class="editorial-action" data-open-article="${escapeHtml(art.id)}">
              <span>${escapeHtml(t('journal.readGuide'))}</span>
              <span class="editorial-action__diamond" aria-hidden="true">◇</span>
            </button>
          </div>
        </div>
      </article>
    `
    )
    .join('');
}

function renderArticleBlocks(blocks = []) {
  return blocks
    .map((block) => {
      switch (block.type) {
        case 'paragraph':
          return `<p>${escapeHtml(block.text)}</p>`;

        case 'heading':
          return `<h3>${escapeHtml(block.text)}</h3>`;

        case 'quote':
          return `
            <blockquote class="reader-quote">
              <p>“${escapeHtml(block.text)}”</p>
              <footer>— ${escapeHtml(block.author || 'Alexa · Maison Amatista')}</footer>
            </blockquote>
          `;

        case 'checklist':
          return `
            <div class="reader-checklist">
              ${block.title ? `<h4>${escapeHtml(block.title)}</h4>` : ''}
              <ul>
                ${(block.items || [])
                  .map(
                    (it) => `
                    <li>
                      <strong>◇ ${escapeHtml(it.label)}</strong>
                      <span>${escapeHtml(it.text)}</span>
                    </li>
                  `
                  )
                  .join('')}
              </ul>
            </div>
          `;

        case 'steps':
          return `
            <div class="reader-steps">
              ${block.title ? `<h4 class="reader-steps__heading">${escapeHtml(block.title)}</h4>` : ''}
              ${(block.items || [])
                .map(
                  (it) => `
                  <div class="reader-step-card">
                    <span class="reader-step-num">${escapeHtml(it.step)}</span>
                    <div>
                      <h5>${escapeHtml(it.title)}</h5>
                      <p>${escapeHtml(it.text)}</p>
                    </div>
                  </div>
                `
                )
                .join('')}
            </div>
          `;

        case 'dosDonts':
          return `
            <div class="reader-dos-donts">
              <div class="dos-box">
                <h4>${escapeHtml(block.dosTitle || '')}</h4>
                <ul>
                  ${(block.dos || [])
                    .map(
                      (d) => `
                      <li>
                        <strong>✦ ${escapeHtml(d.title)}</strong>
                        <span>${escapeHtml(d.text)}</span>
                      </li>
                    `
                    )
                    .join('')}
                </ul>
              </div>
              <div class="donts-box">
                <h4>${escapeHtml(block.dontsTitle || '')}</h4>
                <ul>
                  ${(block.donts || [])
                    .map(
                      (d) => `
                      <li>
                        <strong>✕ ${escapeHtml(d.title)}</strong>
                        <span>${escapeHtml(d.text)}</span>
                      </li>
                    `
                    )
                    .join('')}
                </ul>
              </div>
            </div>
          `;

        case 'table': {
          const headers = Array.isArray(block.headers) ? block.headers : [];
          const rows = Array.isArray(block.rows) ? block.rows : [];
          const captionId = `${block.id || 'journal-tbl'}-caption`;
          const colVars = headers
            .slice(1, 6)
            .map((hdr, idx) => `--col-${idx + 2}:${escapeHtml(JSON.stringify(hdr))}`)
            .join(';');

          return `
            <div class="journal-table-wrapper" tabindex="0" role="region" aria-labelledby="${escapeHtml(captionId)}">
              <table class="journal-table" style="${colVars}">
                <caption id="${escapeHtml(captionId)}">${escapeHtml(block.caption)}</caption>
                <thead>
                  <tr>
                    ${headers.map((h) => `<th scope="col">${escapeHtml(h)}</th>`).join('')}
                  </tr>
                </thead>
                <tbody>
                  ${rows
                    .map(
                      (row) => `
                      <tr>
                        <th scope="row">${escapeHtml(row[0] ?? '')}</th>
                        ${row
                          .slice(1)
                          .map((cell) => `<td>${escapeHtml(cell ?? '')}</td>`)
                          .join('')}
                      </tr>
                    `
                    )
                    .join('')}
                </tbody>
              </table>
            </div>
          `;
        }

        default:
          return '';
      }
    })
    .join('');
}

function updateReaderProgress() {
  const body = document.getElementById('reader-body');
  const fill = document.getElementById('reader-progress-fill');
  if (!body || !fill) return;
  const maxScroll = body.scrollHeight - body.clientHeight;
  const pct = maxScroll > 2 ? Math.min(100, Math.max(0, (body.scrollTop / maxScroll) * 100)) : 100;
  fill.style.width = `${pct.toFixed(1)}%`;
}

function openArticle(articleId, preserveScroll = false) {
  const articles = getJournalArticles();
  const idx = articles.findIndex((a) => a.id === articleId);
  if (idx === -1) return;

  state.activeArticleId = articleId;
  const art = articles[idx];
  const nextArt = articles[(idx + 1) % articles.length];
  const recBase = art.recommendedProductId ? PRODUCTS.find((p) => p.id === art.recommendedProductId) : null;
  const recProduct = getLocalizedProduct(recBase);

  const catEl = document.getElementById('reader-category');
  const headerTitleEl = document.getElementById('reader-header-title');
  const bodyEl = document.getElementById('reader-body');
  const dialog = document.getElementById('article-dialog');
  if (!bodyEl || !dialog) return;

  const prevScrollTop = preserveScroll ? bodyEl.scrollTop : 0;

  if (catEl) catEl.textContent = t('journal.readerEyebrowPrefix', { cat: art.categoryLabel });
  if (headerTitleEl) headerTitleEl.textContent = art.dateLabel || t('journal.readerFallbackTitle');

  bodyEl.innerHTML = `
    <article class="reader-article">
      <header>
        <h2 id="reader-title" class="reader-title">${escapeHtml(art.title)}</h2>
        <p class="reader-subtitle">${escapeHtml(art.subtitle)}</p>
        <div class="reader-byline">
          <div class="reader-byline__author">
            <span class="journal-author-script">${escapeHtml(t('journal.byAlexa'))}</span>
            <span>${escapeHtml(t('journal.readerAuthorRole'))}</span>
          </div>
          <span>${escapeHtml(art.readTime)}</span>
        </div>
        <img class="reader-hero-img" src="${escapeHtml(art.image)}" alt="${escapeHtml(art.imageAlt)}" decoding="async" width="1080" height="806" style="object-position:${escapeHtml(art.imagePosition || 'center center')}">
      </header>

      <div class="reader-prose">
        ${renderArticleBlocks(art.blocks)}
      </div>

      ${
        recProduct
          ? `
        <aside class="reader-bridge" aria-label="${escapeHtml(t('aria.recommendedPiece'))}">
          <div class="reader-bridge__info">
            <img class="reader-bridge__img" src="${escapeHtml(recProduct.image)}" alt="${escapeHtml(recProduct.alt)}" loading="lazy" width="72" height="96">
            <div>
              <span class="lookbook-plate__cat" style="margin-bottom:0.2rem;">${escapeHtml(t('journal.recommendedTag'))}</span>
              <h3 style="font-size:1.25rem; margin:0 0 0.25rem; color:var(--amethyst-imperial);">${escapeHtml(recProduct.name)}</h3>
              <p style="margin:0; font-size:0.86rem; color:var(--ink-secondary);">
                ${escapeHtml(recProduct.laceSpec)} · ${escapeHtml(t('journal.fromLabel'))} <strong>${escapeHtml(formatPrice(recProduct.basePrice))}</strong> (${escapeHtml(t('journal.depositLabel'))} ${escapeHtml(formatPrice(calcDeposit(recProduct.basePrice)))})
              </p>
            </div>
          </div>
          <button type="button" class="royal-plaque royal-plaque--amethyst" data-reader-product="${escapeHtml(recProduct.id)}">
            <span>${escapeHtml(t('journal.tryInShowroom'))}</span>
            <span class="royal-plaque__gem" aria-hidden="true">◆</span>
          </button>
        </aside>
      `
          : ''
      }

      <nav class="reader-footer-nav" aria-label="${escapeHtml(t('aria.articleNav'))}">
        <button type="button" class="editorial-action" data-reader-close-bottom>
          <span>${escapeHtml(t('journal.backToJournal'))}</span>
        </button>
        ${
          nextArt && nextArt.id !== art.id
            ? `
          <button type="button" class="editorial-action" data-open-article="${escapeHtml(nextArt.id)}">
            <span>${escapeHtml(t('journal.nextLabel'))} ${escapeHtml(nextArt.categoryLabel)}</span>
            <span class="editorial-action__diamond" aria-hidden="true">◇</span>
          </button>
        `
            : ''
        }
      </nav>
    </article>
  `;

  if (!dialog.open) {
    openTopLayer(dialog);
  }
  bodyEl.scrollTop = prevScrollTop;
  updateReaderProgress();
  requestAnimationFrame(updateReaderProgress);
}

/* ==========================================================================
   Controlador de Idioma (ES / EN) y Moneda Dual (US$ / RD$)
   ========================================================================== */
function savePrefs() {
  saveJson(STORAGE_KEYS.prefs, {
    lang: state.lang,
    currencyPrimary: state.currencyPrimary,
  });
}

function syncPrefButtons() {
  document.querySelectorAll('[data-set-lang]').forEach((btn) => {
    btn.setAttribute('aria-pressed', String(btn.dataset.setLang === state.lang));
  });
  document.querySelectorAll('[data-set-currency]').forEach((btn) => {
    btn.setAttribute('aria-pressed', String(btn.dataset.setCurrency === state.currencyPrimary));
  });
}

function updateRateNotes() {
  const rateText = t('prefs.rateNote', { rate: AMATISTA_CONFIG.dopRate.toFixed(2) });
  const catNote = document.getElementById('catalog-rate-note');
  const footNote = document.getElementById('footer-rate-note');
  if (catNote) catNote.textContent = rateText;
  if (footNote) footNote.textContent = rateText;
}

function updateHeroPlacardPrice() {
  const rawHero = PRODUCTS.find((p) => p.id === 'imperial-bodywave') || PRODUCTS[0];
  const heroProd = getLocalizedProduct(rawHero);
  const titleEl = document.getElementById('hero-featured-title');
  const priceEl = document.getElementById('hero-featured-price');
  if (titleEl && heroProd) titleEl.textContent = heroProd.name;
  if (priceEl && heroProd) {
    priceEl.textContent = `${t('hero.placardFrom')} ${formatPrice(heroProd.basePrice)}`;
  }
}

function updateFooterWhatsAppLink() {
  const footerWa = document.getElementById('footer-whatsapp-link');
  if (footerWa) {
    footerWa.href = buildWhatsAppUrl(t('footer.waPrefill'));
  }
}

function applyStaticTranslations() {
  document.documentElement.lang = state.lang;
  document.title = t('meta.title');
  const metaDesc = document.querySelector('meta[name="description"]');
  if (metaDesc) metaDesc.setAttribute('content', t('meta.description'));

  document.querySelectorAll('[data-i18n]').forEach((el) => {
    el.textContent = t(el.dataset.i18n);
  });
  document.querySelectorAll('[data-i18n-html]').forEach((el) => {
    el.innerHTML = t(el.dataset.i18nHtml);
  });
  document.querySelectorAll('[data-i18n-placeholder]').forEach((el) => {
    el.setAttribute('placeholder', t(el.dataset.i18nPlaceholder));
  });
  document.querySelectorAll('[data-i18n-aria]').forEach((el) => {
    el.setAttribute('aria-label', t(el.dataset.i18nAria));
  });
  document.querySelectorAll('[data-i18n-title]').forEach((el) => {
    el.setAttribute('title', t(el.dataset.i18nTitle));
  });
  document.querySelectorAll('[data-i18n-alt]').forEach((el) => {
    el.setAttribute('alt', t(el.dataset.i18nAlt));
  });
}

function reRenderDynamicViews() {
  renderCatalog();
  renderBag();
  renderConciergePieces();
  renderConciergeDateSlots();
  updateJournalCounts();
  renderJournal();
  updateHeroPlacardPrice();
  updateRateNotes();
  updateFooterWhatsAppLink();
  updateOrdersBadge();

  const confEl = document.getElementById('concierge-confirmation');
  if (confEl && confEl.hidden) {
    goToConciergeStep(state.concierge.step);
  }

  if (document.getElementById('product-dialog')?.open) {
    renderQuickView();
  }
  if (document.getElementById('orders-dialog')?.open) {
    renderOrdersHistory();
  }
  if (document.getElementById('checkout-dialog')?.open) {
    refreshCheckoutSummaryStrip();
    renderCheckoutPickupQuickDates();
    const receiptEl = document.getElementById('checkout-receipt');
    if (receiptEl && receiptEl.hidden) {
      goToCheckoutStep(state.checkoutStep);
    }
  }
  if (document.getElementById('article-dialog')?.open && state.activeArticleId) {
    openArticle(state.activeArticleId, true);
  }
}

function applyLanguage(lang, announce = false) {
  const nextLang = lang === 'en' ? 'en' : 'es';
  state.lang = nextLang;
  savePrefs();
  syncPrefButtons();
  applyStaticTranslations();
  reRenderDynamicViews();
  if (announce) {
    showToast(nextLang === 'en' ? t('prefs.toastLangEn') : t('prefs.toastLangEs'));
  }
}

function applyCurrencyPrimary(currency, announce = false) {
  const nextCurr = currency === 'DOP' ? 'DOP' : 'USD';
  state.currencyPrimary = nextCurr;
  savePrefs();
  syncPrefButtons();
  reRenderDynamicViews();
  if (announce) {
    showToast(nextCurr === 'DOP' ? t('prefs.toastCurrDop') : t('prefs.toastCurrUsd'));
  }
}

/* ==========================================================================
   Encabezado flotante y Hilo de Capítulos
   ========================================================================== */
function initScrollNavigation() {
  const header = document.getElementById('maison-header');
  const updateHeaderScroll = () => {
    if (!header) return;
    header.classList.toggle('is-scrolled', window.scrollY > 24);
  };
  updateHeaderScroll();
  window.addEventListener('scroll', updateHeaderScroll, { passive: true });

  const railLinks = [...document.querySelectorAll('.chapter-rail__link')];
  const sections = ['top', 'coleccion', 'experiencia', 'diario', 'empaque', 'cuidados']
    .map((id) => document.getElementById(id))
    .filter(Boolean);

  if ('IntersectionObserver' in window && sections.length && railLinks.length) {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            railLinks.forEach((link) => {
              link.setAttribute('aria-current', String(link.dataset.chapter === entry.target.id));
            });
          }
        }
      },
      { rootMargin: '-40% 0px -45% 0px', threshold: 0 }
    );
    sections.forEach((sec) => observer.observe(sec));
  }
}

/* ==========================================================================
   Inicialización y Eventos
   ========================================================================== */
document.addEventListener('DOMContentLoaded', () => {
  initAccessibleValidation();
  initScrollNavigation();
  updateCategoryCounts();
  applyLanguage(state.lang, false);
  applyCurrencyPrimary(state.currencyPrimary, false);

  // Selectores globales de Idioma (ES/EN) y Moneda (US$/RD$)
  document.addEventListener('click', (e) => {
    const langBtn = e.target.closest('[data-set-lang]');
    if (langBtn) {
      applyLanguage(langBtn.dataset.setLang, true);
      return;
    }
    const currBtn = e.target.closest('[data-set-currency]');
    if (currBtn) {
      applyCurrencyPrimary(currBtn.dataset.setCurrency, true);
    }
  });

  // Registrar diálogos en Top Layer
  const salonMenuDialog = document.getElementById('salon-menu-dialog');
  const productDialog = document.getElementById('product-dialog');
  const bagDialog = document.getElementById('bag-dialog');
  const checkoutDialog = document.getElementById('checkout-dialog');
  const ordersDialog = document.getElementById('orders-dialog');
  const articleDialog = document.getElementById('article-dialog');

  [salonMenuDialog, productDialog, bagDialog, checkoutDialog, ordersDialog, articleDialog].forEach(wireDialogBehavior);

  articleDialog?.addEventListener('close', () => {
    state.activeArticleId = null;
  });

  // Velo Real del Salón (#salon-menu-dialog)
  document.getElementById('open-salon-menu-btn')?.addEventListener('click', () => openTopLayer(salonMenuDialog));
  document.getElementById('salon-menu-close-btn')?.addEventListener('click', () => closeTopLayer(salonMenuDialog));
  document.querySelectorAll('#salon-veil-links a').forEach((link) => {
    link.addEventListener('click', () => closeTopLayer(salonMenuDialog));
  });
  document.getElementById('salon-open-orders-btn')?.addEventListener('click', async () => {
    await closeTopLayer(salonMenuDialog);
    renderOrdersHistory();
    openTopLayer(ordersDialog);
  });

  // Botones generales de encabezado y pie
  document.getElementById('qv-close-btn')?.addEventListener('click', () => closeTopLayer(productDialog));
  document.getElementById('bag-close-btn')?.addEventListener('click', () => closeTopLayer(bagDialog));
  document.getElementById('checkout-close-btn')?.addEventListener('click', () => closeTopLayer(checkoutDialog));
  document.getElementById('orders-close-btn')?.addEventListener('click', () => closeTopLayer(ordersDialog));
  document.getElementById('reader-close-btn')?.addEventListener('click', () => closeTopLayer(articleDialog));

  // El Diario de Alexa (Filtros, tarjetas y lector editorial)
  document.getElementById('journal-tabs')?.addEventListener('click', (e) => {
    const btn = e.target.closest('[data-journal-cat]');
    if (!btn) return;
    state.journalCategory = btn.dataset.journalCat;
    syncJournalFilterButtons();
    renderJournal();
  });

  const handleJournalTrigger = (e) => {
    const trigger = e.target.closest('[data-open-article]');
    if (!trigger) return;
    openArticle(trigger.dataset.openArticle);
  };
  const handleJournalKeydown = (e) => {
    if (e.key !== 'Enter' && e.key !== ' ') return;
    const trigger = e.target.closest('[data-open-article]');
    if (!trigger) return;
    e.preventDefault();
    openArticle(trigger.dataset.openArticle);
  };

  ['journal-featured', 'journal-grid'].forEach((id) => {
    const container = document.getElementById(id);
    container?.addEventListener('click', handleJournalTrigger);
    container?.addEventListener('keydown', handleJournalKeydown);
  });

  const readerBody = document.getElementById('reader-body');
  readerBody?.addEventListener('scroll', updateReaderProgress, { passive: true });
  readerBody?.addEventListener('click', async (e) => {
    const prodBtn = e.target.closest('[data-reader-product]');
    if (prodBtn) {
      const pid = prodBtn.dataset.readerProduct;
      await closeTopLayer(articleDialog);
      openQuickView(pid, 'compra');
      return;
    }

    const nextBtn = e.target.closest('[data-open-article]');
    if (nextBtn) {
      openArticle(nextBtn.dataset.openArticle);
      return;
    }

    const closeBtn = e.target.closest('[data-reader-close-bottom]');
    if (closeBtn) {
      closeTopLayer(articleDialog);
    }
  });

  document.getElementById('open-bag-btn')?.addEventListener('click', () => {
    renderBag();
    openTopLayer(bagDialog);
  });

  const openOrdersModal = () => {
    renderOrdersHistory();
    openTopLayer(ordersDialog);
  };
  document.getElementById('open-orders-btn')?.addEventListener('click', openOrdersModal);
  document.getElementById('footer-orders-btn')?.addEventListener('click', openOrdersModal);

  document.getElementById('hero-featured-btn')?.addEventListener('click', () => {
    openQuickView('imperial-bodywave', 'compra');
  });

  // Filtros de Colección
  document.getElementById('category-tabs')?.addEventListener('click', (e) => {
    const btn = e.target.closest('[data-category]');
    if (!btn) return;
    state.category = btn.dataset.category;
    syncFilterButtons();
    renderCatalog();
  });

  document.getElementById('texture-pills')?.addEventListener('click', (e) => {
    const btn = e.target.closest('[data-texture]');
    if (!btn) return;
    state.texture = btn.dataset.texture;
    syncFilterButtons();
    renderCatalog();
  });

  document.getElementById('catalog-search')?.addEventListener('input', (e) => {
    state.search = e.target.value;
    renderCatalog();
  });

  document.getElementById('catalog-sort')?.addEventListener('change', (e) => {
    state.sort = e.target.value;
    renderCatalog();
  });

  // Apertura del Probador Privado
  const grid = document.getElementById('product-grid');
  grid?.addEventListener('click', (e) => {
    const trigger = e.target.closest('[data-open-qv]');
    if (!trigger) return;
    openQuickView(trigger.dataset.openQv, trigger.dataset.mode || 'compra');
  });
  grid?.addEventListener('keydown', (e) => {
    if (e.key !== 'Enter' && e.key !== ' ') return;
    const trigger = e.target.closest('[data-open-qv]');
    if (!trigger) return;
    e.preventDefault();
    openQuickView(trigger.dataset.openQv, trigger.dataset.mode || 'compra');
  });

  // El Probador Privado
  document.getElementById('qv-mode-buy')?.addEventListener('click', () => {
    state.quickView.mode = 'compra';
    renderQuickView();
  });
  document.getElementById('qv-mode-reserve')?.addEventListener('click', () => {
    state.quickView.mode = 'reserva';
    renderQuickView();
  });

  productDialog?.addEventListener('click', (e) => {
    const lenBtn = e.target.closest('[data-qv-length]');
    if (lenBtn) {
      state.quickView.lengthIndex = Number(lenBtn.dataset.qvLength);
      renderQuickView();
      return;
    }
    const denBtn = e.target.closest('[data-qv-density]');
    if (denBtn) {
      state.quickView.densityIndex = Number(denBtn.dataset.qvDensity);
      renderQuickView();
      return;
    }
    const shadeBtn = e.target.closest('[data-qv-shade]');
    if (shadeBtn) {
      state.quickView.shadeIndex = Number(shadeBtn.dataset.qvShade);
      renderQuickView();
    }
  });

  document.getElementById('qv-add-bag-btn')?.addEventListener('click', async () => {
    addCurrentQuickViewToBag();
    await closeTopLayer(productDialog);
    openTopLayer(bagDialog);
  });

  document.getElementById('qv-buy-now-btn')?.addEventListener('click', async () => {
    addCurrentQuickViewToBag();
    await closeTopLayer(productDialog);
    openCheckoutDialog();
  });

  // Mi Cofre Amatista
  document.getElementById('bag-body')?.addEventListener('click', (e) => {
    const modeBtn = e.target.closest('[data-bag-mode]');
    if (modeBtn) {
      const idx = Number(modeBtn.dataset.bagIdx);
      const item = state.bag[idx];
      if (!item) return;
      item.mode = modeBtn.dataset.bagMode;
      item.key = `${item.productId}|${item.length}|${item.densityIndex ?? item.density}|${item.shadeIndex ?? item.shade}|${item.mode}`;
      persistBag();
      renderBag();
      return;
    }

    const qtyBtn = e.target.closest('[data-bag-qty]');
    if (qtyBtn) {
      const idx = Number(qtyBtn.dataset.bagIdx);
      const delta = Number(qtyBtn.dataset.bagQty);
      const item = state.bag[idx];
      if (!item) return;
      item.qty += delta;
      if (item.qty <= 0) {
        state.bag.splice(idx, 1);
      }
      persistBag();
      renderBag();
      return;
    }

    const remBtn = e.target.closest('[data-bag-remove]');
    if (remBtn) {
      const idx = Number(remBtn.dataset.bagRemove);
      state.bag.splice(idx, 1);
      persistBag();
      renderBag();
    }
  });

  document.getElementById('bag-checkout-btn')?.addEventListener('click', async () => {
    await closeTopLayer(bagDialog);
    openCheckoutDialog();
  });

  // 4-Step Concierge Wizard
  const wizard = document.getElementById('concierge-wizard');
  wizard?.addEventListener('click', (e) => {
    const intentBtn = e.target.closest('[data-intent]');
    if (intentBtn) {
      state.concierge.intent = intentBtn.dataset.intent;
      state.concierge.intentKey = intentBtn.dataset.intentKey || '';
      document.querySelectorAll('#concierge-step-1 [data-intent]').forEach((b) => {
        b.setAttribute('aria-pressed', String(b === intentBtn));
      });
      goToConciergeStep(2);
      return;
    }

    const pieceBtn = e.target.closest('[data-concierge-piece]');
    if (pieceBtn) {
      state.concierge.product = pieceBtn.dataset.conciergePiece;
      state.concierge.productId = pieceBtn.dataset.conciergePid || '';
      document.querySelectorAll('[data-concierge-piece]').forEach((b) => {
        b.setAttribute('aria-pressed', String(b === pieceBtn));
      });
      goToConciergeStep(3);
      return;
    }

    const dateBtn = e.target.closest('[data-date-slot]');
    if (dateBtn) {
      state.concierge.date = dateBtn.dataset.dateSlot;
      state.concierge.dateLabel = dateBtn.dataset.dateLabel;
      document.getElementById('concierge-custom-date').value = state.concierge.date;
      document.querySelectorAll('[data-date-slot]').forEach((b) => {
        b.setAttribute('aria-pressed', String(b === dateBtn));
      });
      if (state.concierge.date && state.concierge.time) {
        goToConciergeStep(4);
      }
      return;
    }

    const timeBtn = e.target.closest('[data-time-slot]');
    if (timeBtn) {
      state.concierge.time = timeBtn.dataset.timeSlot;
      state.concierge.timeSlotKey = timeBtn.dataset.slotKey || '';
      document.querySelectorAll('[data-time-slot]').forEach((b) => {
        b.setAttribute('aria-pressed', String(b === timeBtn));
      });
      if (state.concierge.date && state.concierge.time) {
        goToConciergeStep(4);
      } else {
        showToast(t('toast.selectBothTime'));
      }
      return;
    }

    const backBtn = e.target.closest('[data-concierge-back]');
    if (backBtn) {
      goToConciergeStep(Number(backBtn.dataset.conciergeBack));
      return;
    }

    const jumpBtn = e.target.closest('[data-concierge-jump]');
    if (jumpBtn) {
      const target = Number(jumpBtn.dataset.conciergeJump);
      if (target <= state.concierge.maxReached) {
        goToConciergeStep(target);
      }
    }
  });

  document.getElementById('concierge-custom-date')?.addEventListener('change', (e) => {
    const val = e.target.value;
    if (!val) return;
    state.concierge.date = val;
    state.concierge.dateLabel = val;
    document.querySelectorAll('[data-date-slot]').forEach((b) => {
      b.setAttribute('aria-pressed', String(b.dataset.dateSlot === val));
    });
    if (state.concierge.time) {
      goToConciergeStep(4);
    }
  });

  document.getElementById('concierge-to-step4-btn')?.addEventListener('click', () => {
    if (!state.concierge.date) {
      showToast(t('toast.selectDay'));
      return;
    }
    if (!state.concierge.time) {
      showToast(t('toast.selectTime'));
      return;
    }
    goToConciergeStep(4);
  });

  document.getElementById('concierge-autofill-btn')?.addEventListener('click', () => {
    const guest = getGuestProfile();
    const nameEl = document.getElementById('concierge-name');
    const phoneEl = document.getElementById('concierge-phone');
    if (guest.name && nameEl) {
      nameEl.value = guest.name;
      nameEl.classList.remove('user-invalid-fallback');
      syncAria(nameEl);
    }
    if (guest.phone && phoneEl) {
      phoneEl.value = guest.phone;
      phoneEl.classList.remove('user-invalid-fallback');
      syncAria(phoneEl);
    }
    showToast(t('toast.autofilled'));
  });

  document.getElementById('concierge-form')?.addEventListener('submit', handleConciergeSubmit);

  document.getElementById('appt-new-btn')?.addEventListener('click', () => {
    document.getElementById('concierge-form').reset();
    state.concierge = {
      step: 1,
      maxReached: 1,
      intentKey: '',
      intent: '',
      productId: '',
      product: '',
      date: '',
      dateLabel: '',
      time: '',
      timeSlotKey: '',
    };
    document.querySelectorAll('#concierge-step-1 [data-intent]').forEach((b) => b.setAttribute('aria-pressed', 'false'));
    renderConciergePieces();
    renderConciergeDateSlots();
    document.querySelectorAll('[data-time-slot]').forEach((b) => b.setAttribute('aria-pressed', 'false'));
    goToConciergeStep(1);
  });

  // 3-Step Guided Checkout
  document.querySelectorAll('input[name="deliveryType"]').forEach((radio) => {
    radio.addEventListener('change', syncDeliveryFields);
  });

  document.getElementById('chk-city-chips')?.addEventListener('click', (e) => {
    const chip = e.target.closest('[data-city]');
    if (!chip) return;
    const addrEl = document.getElementById('chk-address');
    const city = chip.dataset.city;
    const current = addrEl.value.trim();
    if (!current) {
      addrEl.value = `${city}, `;
    } else if (!current.toLowerCase().includes(city.toLowerCase())) {
      addrEl.value = `${current.replace(/,\s*$/, '')}, ${city}`;
    }
    addrEl.focus();
    syncAria(addrEl);
  });

  document.getElementById('chk-pickup-quick-dates')?.addEventListener('click', (e) => {
    const btn = e.target.closest('[data-chk-date]');
    if (!btn) return;
    const input = document.getElementById('chk-pickup-date');
    input.value = btn.dataset.chkDate;
    document.querySelectorAll('[data-chk-date]').forEach((b) => {
      b.setAttribute('aria-pressed', String(b === btn));
    });
    input.classList.remove('user-invalid-fallback');
    syncAria(input);
  });

  document.getElementById('chk-next-1')?.addEventListener('click', () => {
    if (!validateStepControls(document.getElementById('chk-step-1'))) return;
    goToCheckoutStep(2);
  });

  document.getElementById('chk-next-2')?.addEventListener('click', () => {
    if (!validateStepControls(document.getElementById('chk-step-2'))) return;
    goToCheckoutStep(3);
  });

  document.querySelectorAll('[data-chk-back]').forEach((btn) => {
    btn.addEventListener('click', () => goToCheckoutStep(Number(btn.dataset.chkBack)));
  });

  document.querySelectorAll('#chk-breadcrumbs .wizard-crumb').forEach((btn) => {
    btn.addEventListener('click', () => {
      const target = Number(btn.dataset.chkJump);
      if (target < state.checkoutStep) {
        goToCheckoutStep(target);
      }
    });
  });

  document.getElementById('chk-autofill-btn')?.addEventListener('click', () => {
    const guest = getGuestProfile();
    const fields = [
      ['chk-name', guest.name],
      ['chk-phone', guest.phone],
      ['chk-email', guest.email],
    ];
    fields.forEach(([id, val]) => {
      const el = document.getElementById(id);
      if (el && val) {
        el.value = val;
        el.classList.remove('user-invalid-fallback');
        syncAria(el);
      }
    });
    showToast(t('toast.chkAutofilled'));
  });

  document.getElementById('checkout-form')?.addEventListener('submit', handleCheckoutSubmit);

  document.getElementById('receipt-copy-btn')?.addEventListener('click', async () => {
    const code = document.getElementById('receipt-code').textContent;
    try {
      await navigator.clipboard.writeText(code);
      showToast(t('toast.codeCopied', { code }));
    } catch {
      showToast(t('toast.codeFallback', { code }));
    }
  });

  document.getElementById('receipt-done-btn')?.addEventListener('click', () => {
    closeTopLayer(checkoutDialog);
  });
});

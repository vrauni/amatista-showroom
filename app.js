/* ==========================================================================
   Amatista Premium Hair · By Alexa — Lógica del Showroom, Bolsa y Reservas
   ========================================================================== */

/**
 * Configuración rápida de la marca (fácil de editar):
 * - whatsappPhone: coloca aquí el número de WhatsApp con código de país, sin "+" ni espacios (ej. "18095550199").
 *   Mientras esté vacío, los enlaces abren WhatsApp con el mensaje prellenado listo para enviar.
 * - currencyPrefix: prefijo de moneda mostrado en todo el showroom.
 * - depositRate: porcentaje de abono para reservar (0.30 = 30%).
 */
const AMATISTA_CONFIG = {
  brandName: 'Amatista Premium Hair · By Alexa',
  whatsappPhone: '',
  instagramHandle: '@amatista.premiumhair',
  currencyPrefix: 'US$',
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
      'Nuestra firma estrella en ondas suaves con movimiento natural. Encaje HD ultra fino 13×6 que se funde con cualquier tono de piel sin dejar bordes visibles.',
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
   Utilidades de moneda, WhatsApp y almacenamiento local
   ========================================================================== */
const STORAGE_KEYS = {
  bag: 'amatista_bag_v1',
  orders: 'amatista_orders_v1',
};

function formatPrice(amount) {
  const num = Math.round(Number(amount) || 0);
  return `${AMATISTA_CONFIG.currencyPrefix}${num.toLocaleString('en-US')}`;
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
    // Si localStorage está bloqueado, el estado sigue funcionando en memoria
  }
}

function escapeHtml(text) {
  return String(text)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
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
        const state = dirtyFallback.get(el) || { hasInteracted: false, hasBlurred: false };
        state.hasBlurred = true;
        dirtyFallback.set(el, state);
        if (state.hasInteracted) {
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
      const state = dirtyFallback.get(el) || { hasInteracted: false, hasBlurred: false };
      state.hasInteracted = true;
      dirtyFallback.set(el, state);
      if (state.hasBlurred) {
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
        const state = dirtyFallback.get(el) || { hasInteracted: false, hasBlurred: false };
        state.hasInteracted = true;
        dirtyFallback.set(el, state);
        if (state.hasBlurred) {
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
 * Valida un formulario novalidate al hacer submit, disparando estados de error
 * y enfocando el primer campo inválido para lectores de pantalla y teclado.
 */
function validateFormOnSubmit(form) {
  const controls = [...form.elements].filter(
    (el) => el.matches?.('input, select, textarea') && !el.disabled && el.type !== 'radio' && el.type !== 'checkbox'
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
   Estado Global de la Aplicación
   ========================================================================== */
const state = {
  category: 'all',
  texture: 'all',
  search: '',
  sort: 'featured',
  bag: loadJson(STORAGE_KEYS.bag, []),
  orders: loadJson(STORAGE_KEYS.orders, []),
  quickView: {
    productId: null,
    mode: 'compra',
    lengthIndex: 0,
    densityIndex: 0,
    shadeIndex: 0,
  },
};

/* ==========================================================================
   Toast
   ========================================================================== */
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
   Renderizado del Catálogo y Filtros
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
      const hay = `${p.name} ${p.categoryLabel} ${p.texture} ${p.description} ${p.shades.map((s) => s.name).join(' ')}`.toLowerCase();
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

function renderCatalog() {
  const grid = document.getElementById('product-grid');
  const statusEl = document.getElementById('catalog-status');
  if (!grid || !statusEl) return;

  const items = getFilteredProducts();
  statusEl.textContent =
    items.length === 1
      ? 'Mostrando 1 pieza de colección'
      : `Mostrando ${items.length} piezas de colección`;

  if (items.length === 0) {
    grid.innerHTML = `
      <div class="empty-catalog">
        <h3 style="margin-bottom:0.4rem;">No encontramos piezas con ese filtro</h3>
        <p style="margin:0 0 1rem; color:var(--ink-secondary);">Prueba limpiar la búsqueda o ver toda la colección de Amatista.</p>
        <button id="reset-filters-btn" type="button" class="btn btn--secondary btn--sm">Ver todo el showroom</button>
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

  grid.innerHTML = items
    .map((p) => {
      const deposit = calcDeposit(p.basePrice);
      const badgeClass = p.availability === 'reserva' ? 'product-card__badge product-card__badge--reserve' : 'product-card__badge';
      const shadeDots = p.shades
        .map((s) => `<span class="shade-dot" style="background-color:${escapeHtml(s.hex)}" title="${escapeHtml(s.name)}"></span>`)
        .join('');
      const shadeText = p.shades.length === 1 ? '1 tono' : `${p.shades.length} tonos`;

      return `
        <article class="product-card" data-product-id="${escapeHtml(p.id)}">
          <div class="product-card__media" data-open-qv="${escapeHtml(p.id)}" data-mode="compra" role="button" tabindex="0" aria-label="Ver detalles de ${escapeHtml(p.name)}">
            <img src="${escapeHtml(p.image)}" alt="${escapeHtml(p.alt)}" loading="lazy" width="896" height="1200">
            <span class="${badgeClass}">${escapeHtml(p.badge)}</span>
            <span class="product-card__quickview-pill">Vista rápida</span>
          </div>
          <div class="product-card__body">
            <span class="product-card__cat">${escapeHtml(p.categoryLabel)} · ${escapeHtml(p.texture)}</span>
            <h3 class="product-card__title">${escapeHtml(p.name)}</h3>
            <p class="product-card__specs">${escapeHtml(p.laceSpec)} · ${escapeHtml(p.lengths[0].label)} a ${escapeHtml(p.lengths[p.lengths.length - 1].label)}</p>
            <div class="product-card__shades">
              ${shadeDots}
              <span class="product-card__shades-label">${escapeHtml(shadeText)}</span>
            </div>
            <div class="product-card__pricing">
              <div class="product-card__price-row">
                <span class="product-card__price">Desde ${formatPrice(p.basePrice)}</span>
                <span class="product-card__deposit">Reserva 30%: ${formatPrice(deposit)}</span>
              </div>
            </div>
            <div class="product-card__actions">
              <button type="button" class="btn btn--primary btn--sm" data-open-qv="${escapeHtml(p.id)}" data-mode="compra">Elegir y Comprar</button>
              <button type="button" class="btn btn--secondary btn--sm" data-open-qv="${escapeHtml(p.id)}" data-mode="reserva">Reservar 30%</button>
            </div>
          </div>
        </article>
      `;
    })
    .join('');
}

function syncFilterButtons() {
  document.querySelectorAll('#category-tabs .filter-chip').forEach((btn) => {
    btn.setAttribute('aria-pressed', String(btn.dataset.category === state.category));
  });
  document.querySelectorAll('#texture-pills .texture-pill').forEach((btn) => {
    btn.setAttribute('aria-pressed', String(btn.dataset.texture === state.texture));
  });
}

/* ==========================================================================
   Configurador Vista Rápida (#product-dialog)
   ========================================================================== */
function getQuickViewComputed() {
  const product = PRODUCTS.find((p) => p.id === state.quickView.productId);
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

  document.getElementById('qv-category').textContent = `${product.categoryLabel} · ${product.texture}`;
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
      <button type="button" class="opt-pill" data-qv-length="${idx}" aria-pressed="${idx === state.quickView.lengthIndex}">
        ${escapeHtml(len.label)}${len.delta > 0 ? ` (+${formatPrice(len.delta)})` : ''}
      </button>
    `
    )
    .join('');

  document.getElementById('qv-density-note').textContent = densityObj.label;
  document.getElementById('qv-densities').innerHTML = product.densities
    .map(
      (den, idx) => `
      <button type="button" class="opt-pill" data-qv-density="${idx}" aria-pressed="${idx === state.quickView.densityIndex}">
        ${escapeHtml(den.label)}${den.delta > 0 ? ` (+${formatPrice(den.delta)})` : ''}
      </button>
    `
    )
    .join('');

  document.getElementById('qv-shade-note').textContent = shadeObj.name;
  document.getElementById('qv-shades').innerHTML = product.shades
    .map(
      (sh, idx) => `
      <button type="button" class="opt-pill" data-qv-shade="${idx}" aria-pressed="${idx === state.quickView.shadeIndex}">
        <span class="opt-pill__swatch" style="background-color:${escapeHtml(sh.hex)}"></span>
        ${escapeHtml(sh.name)}
      </button>
    `
    )
    .join('');

  document.getElementById('qv-total-price').textContent = formatPrice(unitPrice);
  const balanceRow = document.getElementById('qv-balance-row');
  if (state.quickView.mode === 'reserva') {
    balanceRow.hidden = false;
    document.getElementById('qv-balance-due').textContent = formatPrice(balance);
    document.getElementById('qv-due-label').textContent = 'Abono para reservar hoy (30%)';
    document.getElementById('qv-buy-now-btn').textContent = 'Reservar Ahora';
  } else {
    balanceRow.hidden = true;
    document.getElementById('qv-due-label').textContent = 'Total a pagar hoy';
    document.getElementById('qv-buy-now-btn').textContent = 'Comprar Ahora';
  }
  document.getElementById('qv-due-today').textContent = formatPrice(dueToday);

  document.getElementById('qv-specs-list').innerHTML = `
    <div><strong>Encaje / Base</strong>${escapeHtml(product.laceSpec)}</div>
    <div><strong>Gorro / Piezas</strong>${escapeHtml(product.capSpec)}</div>
    <div><strong>Calidad</strong>${escapeHtml(product.hairGrade)}</div>
    <div><strong>Durabilidad</strong>${escapeHtml(product.lifespan)}</div>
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
  const variantKey = `${product.id}|${lengthObj.label}|${densityObj.label}|${shadeObj.name}|${mode}`;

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
      mode,
      unitPrice,
      qty: 1,
    });
  }
  persistBag();
  renderBag();
  showToast(
    mode === 'reserva'
      ? `Reserva (30%) añadida a tu bolsa: ${product.name}`
      : `Añadido a tu bolsa: ${product.name}`
  );
}

/* ==========================================================================
   Bolsa de Compra y Reserva (#bag-dialog)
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
  document.getElementById('bag-subtotal').textContent = formatPrice(totals.dueToday);
  document.getElementById('bag-subtitle').textContent =
    totals.itemCount === 1 ? '1 pieza seleccionada' : `${totals.itemCount} piezas seleccionadas`;

  const bagBody = document.getElementById('bag-body');
  const bagFooter = document.getElementById('bag-footer');

  if (state.bag.length === 0) {
    bagFooter.hidden = true;
    bagBody.innerHTML = `
      <div class="bag-empty">
        <span class="brand-medallion brand-medallion--lg" style="margin:0 auto 1rem;">
          <img src="assets/logo-medallion.jpg" alt="" width="1024" height="1024">
        </span>
        <h3>Tu bolsa Amatista está vacía</h3>
        <p style="color:var(--ink-secondary); margin:0 0 1.25rem;">Explora nuestras pelucas HD Lace y extensiones para comprar al instante o apartar con el 30%.</p>
        <button id="bag-browse-btn" type="button" class="btn btn--primary btn--sm">Explorar Showroom</button>
      </div>
    `;
    document.getElementById('bag-browse-btn')?.addEventListener('click', () => {
      closeTopLayer(document.getElementById('bag-dialog'));
      document.getElementById('showroom')?.scrollIntoView({ behavior: 'smooth' });
    });
    return;
  }

  bagFooter.hidden = false;
  bagBody.innerHTML = `
    <div class="bag-list">
      ${state.bag
        .map((item, idx) => {
          const lineTotal = item.unitPrice * item.qty;
          const lineDue = item.mode === 'reserva' ? calcDeposit(item.unitPrice) * item.qty : lineTotal;
          return `
            <article class="bag-item">
              <img class="bag-item__img" src="${escapeHtml(item.image)}" alt="${escapeHtml(item.name)}" fetchpriority="low" width="74" height="98">
              <div>
                <h3 class="bag-item__title">${escapeHtml(item.name)}</h3>
                <p class="bag-item__meta">${escapeHtml(item.length)} · ${escapeHtml(item.density)} · ${escapeHtml(item.shade)}</p>
                <div class="bag-item__mode-toggle" role="group" aria-label="Cambiar entre compra o reserva">
                  <button type="button" class="mini-mode-btn" data-bag-mode="compra" data-bag-idx="${idx}" aria-pressed="${item.mode === 'compra'}">Compra 100%</button>
                  <button type="button" class="mini-mode-btn" data-bag-mode="reserva" data-bag-idx="${idx}" aria-pressed="${item.mode === 'reserva'}">Reserva 30%</button>
                </div>
                <div class="bag-item__controls">
                  <div class="qty-stepper">
                    <button type="button" data-bag-qty="-1" data-bag-idx="${idx}" aria-label="Disminuir cantidad">−</button>
                    <span>${item.qty}</span>
                    <button type="button" data-bag-qty="1" data-bag-idx="${idx}" aria-label="Aumentar cantidad">+</button>
                  </div>
                  <div class="bag-item__price">
                    <strong>Hoy: ${formatPrice(lineDue)}</strong>
                    ${
                      item.mode === 'reserva'
                        ? `<small>Total: ${formatPrice(lineTotal)}</small>`
                        : `<small>Pago completo</small>`
                    }
                  </div>
                </div>
                <div style="margin-top:0.45rem;">
                  <button type="button" class="remove-link" data-bag-remove="${idx}">Eliminar</button>
                </div>
              </div>
            </article>
          `;
        })
        .join('')}
    </div>
  `;

  document.getElementById('bag-total-value').textContent = formatPrice(totals.totalValue);
  const balanceRow = document.getElementById('bag-balance-row');
  if (totals.balanceDue > 0) {
    balanceRow.hidden = false;
    document.getElementById('bag-balance-value').textContent = formatPrice(totals.balanceDue);
  } else {
    balanceRow.hidden = true;
  }
  document.getElementById('bag-due-value').textContent = formatPrice(totals.dueToday);
}

/* ==========================================================================
   Checkout y Comprobante Oficial (#checkout-dialog)
   ========================================================================== */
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

function openCheckoutDialog() {
  if (state.bag.length === 0) {
    showToast('Agrega primero una peluca o extensión a tu bolsa.');
    return;
  }
  const totals = getBagTotals();
  const hasReservation = state.bag.some((i) => i.mode === 'reserva');
  const strip = document.getElementById('checkout-summary-strip');

  strip.innerHTML = `
    <div class="price-summary-row">
      <span>${totals.itemCount} ${totals.itemCount === 1 ? 'pieza seleccionada' : 'piezas seleccionadas'}</span>
      <strong>Total: ${formatPrice(totals.totalValue)}</strong>
    </div>
    ${
      totals.balanceDue > 0
        ? `<div class="price-summary-row"><span>Saldo restante al entregar / probar</span><span>${formatPrice(totals.balanceDue)}</span></div>`
        : ''
    }
    <div class="price-summary-row price-summary-row--main">
      <span>${hasReservation ? 'Total a pagar / abonar hoy' : 'Total a pagar hoy'}</span>
      <span>${formatPrice(totals.dueToday)}</span>
    </div>
  `;

  document.getElementById('checkout-form').hidden = false;
  document.getElementById('checkout-receipt').hidden = true;
  syncDeliveryFields();
  openTopLayer(document.getElementById('checkout-dialog'));
}

function handleCheckoutSubmit(event) {
  event.preventDefault();
  const form = event.currentTarget;
  if (!validateFormOnSubmit(form)) return;
  if (state.bag.length === 0) return;

  const formData = new FormData(form);
  const deliveryType = formData.get('deliveryType') || 'envio';
  const paymentMethod = formData.get('paymentMethod') || 'Transferencia Bancaria';
  const customerName = String(formData.get('name') || '').trim();
  const customerPhone = String(formData.get('phone') || '').trim();
  const customerEmail = String(formData.get('email') || '').trim();
  const deliveryInfo =
    deliveryType === 'envio'
      ? `Envío a: ${String(formData.get('address') || '').trim()}`
      : `Retiro / Prueba en Showroom el ${String(formData.get('pickupDate') || '').trim()}`;

  const totals = getBagTotals();
  const code = `AMT-2026-${Math.floor(1000 + Math.random() * 9000)}`;
  const itemsSnapshot = state.bag.map((i) => ({ ...i }));
  const hasReserve = itemsSnapshot.some((i) => i.mode === 'reserva');
  const orderTypeLabel = hasReserve ? 'Reserva 30% / Pedido' : 'Compra Directa';

  const record = {
    id: code,
    kind: 'order',
    typeLabel: orderTypeLabel,
    createdAt: new Date().toLocaleDateString('es-ES', { day: '2-digit', month: 'short', year: 'numeric' }),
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
          i.mode === 'reserva' ? `Reserva 30% (${formatPrice(calcDeposit(i.unitPrice) * i.qty)})` : `Compra (${formatPrice(i.unitPrice * i.qty)})`
        }`
    )
    .join('\n');

  const waMessage = [
    `Hola Alexa! Acabo de generar mi solicitud en el Showroom Amatista:`,
    `Código: ${code}`,
    `Cliente: ${customerName} (${customerPhone})`,
    `${deliveryInfo}`,
    `Método: ${paymentMethod}`,
    `Piezas:\n${linesText}`,
    `Total valor: ${formatPrice(totals.totalValue)} | A pagar hoy: ${formatPrice(totals.dueToday)}${
      totals.balanceDue > 0 ? ` | Saldo al recibir: ${formatPrice(totals.balanceDue)}` : ''
    }`,
  ].join('\n');

  document.getElementById('receipt-code').textContent = code;
  document.getElementById('receipt-details').innerHTML = `
    <ul class="receipt-list">
      ${itemsSnapshot
        .map(
          (i) =>
            `<li><strong>${i.qty}× ${escapeHtml(i.name)}</strong> (${escapeHtml(i.length)}, ${escapeHtml(i.shade)}) — <em>${
              i.mode === 'reserva' ? 'Reserva 30%' : 'Compra completa'
            }</em></li>`
        )
        .join('')}
    </ul>
    <p style="margin:0 0 0.35rem; font-size:0.88rem;"><strong>Modalidad:</strong> ${escapeHtml(deliveryInfo)}</p>
    <p style="margin:0 0 0.35rem; font-size:0.88rem;"><strong>Pago:</strong> ${escapeHtml(paymentMethod)}</p>
    <p style="margin:0; font-size:0.95rem; color:var(--amethyst-deep);"><strong>A pagar hoy: ${formatPrice(totals.dueToday)}</strong>${
      totals.balanceDue > 0 ? ` · Saldo restante: ${formatPrice(totals.balanceDue)}` : ''
    }</p>
  `;

  document.getElementById('receipt-whatsapp-link').href = buildWhatsAppUrl(waMessage);

  state.bag = [];
  persistBag();
  renderBag();
  updateOrdersBadge();

  form.reset();
  form.hidden = true;
  document.getElementById('checkout-receipt').hidden = false;
  showToast(`Pedido ${code} confirmado con éxito`);
}

/* ==========================================================================
   Cita Privada en Showroom (#reservar)
   ========================================================================== */
function populateAppointmentOptions() {
  const select = document.getElementById('appt-product');
  if (!select) return;
  const optionsHtml = PRODUCTS.map(
    (p) => `<option value="${escapeHtml(p.name)}">${escapeHtml(p.name)} (Desde ${formatPrice(p.basePrice)})</option>`
  ).join('');
  select.innerHTML = `
    <option value="">Selecciona una opción...</option>
    ${optionsHtml}
    <option value="Asesoría abierta de pelucas y extensiones">Asesoría abierta — Quiero ver varias opciones</option>
  `;

  const todayStr = new Date().toISOString().split('T')[0];
  const apptDate = document.getElementById('appt-date');
  const chkPickupDate = document.getElementById('chk-pickup-date');
  if (apptDate) apptDate.min = todayStr;
  if (chkPickupDate) chkPickupDate.min = todayStr;
}

function handleAppointmentSubmit(event) {
  event.preventDefault();
  const form = event.currentTarget;
  if (!validateFormOnSubmit(form)) return;

  const data = new FormData(form);
  const product = String(data.get('product') || '').trim();
  const date = String(data.get('date') || '').trim();
  const time = String(data.get('time') || '').trim();
  const name = String(data.get('name') || '').trim();
  const phone = String(data.get('phone') || '').trim();
  const notes = String(data.get('notes') || '').trim();

  const code = `CITA-AMT-${Math.floor(1000 + Math.random() * 9000)}`;
  const record = {
    id: code,
    kind: 'appointment',
    typeLabel: 'Cita Showroom',
    createdAt: new Date().toLocaleDateString('es-ES', { day: '2-digit', month: 'short', year: 'numeric' }),
    product,
    date,
    time,
    customerName: name,
    customerPhone: phone,
    notes,
  };

  state.orders.unshift(record);
  saveJson(STORAGE_KEYS.orders, state.orders);
  updateOrdersBadge();

  const waMessage = [
    `Hola Alexa! Agendé una cita privada en el Showroom Amatista:`,
    `Código de cita: ${code}`,
    `Pieza de interés: ${product}`,
    `Fecha y hora: ${date} a las ${time}`,
    `Nombre: ${name} (${phone})`,
    notes ? `Detalles: ${notes}` : '',
  ]
    .filter(Boolean)
    .join('\n');

  document.getElementById('appt-code-display').textContent = code;
  document.getElementById('appt-summary-text').textContent = `${name}, te esperamos el ${date} (${time}) para ver: ${product}.`;
  document.getElementById('appt-whatsapp-link').href = buildWhatsAppUrl(waMessage);

  form.hidden = true;
  document.getElementById('appointment-confirmation').hidden = false;
  showToast(`Cita ${code} reservada en showroom`);
}

/* ==========================================================================
   Historial de Pedidos, Reservas y Citas (#orders-dialog)
   ========================================================================== */
function updateOrdersBadge() {
  const pill = document.getElementById('orders-count');
  if (!pill) return;
  pill.textContent = String(state.orders.length);
  pill.hidden = state.orders.length === 0;
}

function renderOrdersHistory() {
  const container = document.getElementById('orders-body');
  if (!container) return;

  if (state.orders.length === 0) {
    container.innerHTML = `
      <div class="bag-empty">
        <h3>Aún no tienes pedidos ni citas</h3>
        <p style="color:var(--ink-secondary); margin:0;">Cuando compres, reserves una peluca con el 30% o agendes cita en showroom, aparecerá aquí con su código oficial.</p>
      </div>
    `;
    return;
  }

  container.innerHTML = `
    <div class="orders-list">
      ${state.orders
        .map((entry) => {
          if (entry.kind === 'appointment') {
            return `
              <article class="order-history-card">
                <div class="order-history-card__top">
                  <strong>${escapeHtml(entry.id)}</strong>
                  <span class="status-tag">${escapeHtml(entry.typeLabel)}</span>
                </div>
                <p style="margin:0 0 0.25rem; font-size:0.9rem;"><strong>Pieza:</strong> ${escapeHtml(entry.product)}</p>
                <p style="margin:0; font-size:0.84rem; color:var(--ink-secondary);">
                  ${escapeHtml(entry.date)} · ${escapeHtml(entry.time)} · ${escapeHtml(entry.customerName)}
                </p>
              </article>
            `;
          }

          return `
            <article class="order-history-card">
              <div class="order-history-card__top">
                <strong>${escapeHtml(entry.id)}</strong>
                <span class="status-tag">${escapeHtml(entry.typeLabel)}</span>
              </div>
              <p style="margin:0 0 0.35rem; font-size:0.86rem; color:var(--ink-secondary);">
                ${entry.items
                  .map((i) => `${i.qty}× ${escapeHtml(i.name)} (${escapeHtml(i.length)})`)
                  .join(', ')}
              </p>
              <p style="margin:0; font-size:0.88rem;">
                <strong>Pagado / Abonado hoy: ${formatPrice(entry.totals.dueToday)}</strong>
                ${
                  entry.totals.balanceDue > 0
                    ? ` · Saldo restante: ${formatPrice(entry.totals.balanceDue)}`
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
   Inicialización y Eventos
   ========================================================================== */
document.addEventListener('DOMContentLoaded', () => {
  initAccessibleValidation();
  updateCategoryCounts();
  renderCatalog();
  renderBag();
  updateOrdersBadge();
  populateAppointmentOptions();

  const footerWa = document.getElementById('footer-whatsapp-link');
  if (footerWa) {
    footerWa.href = buildWhatsAppUrl('Hola Alexa, me gustaría asesoría sobre las pelucas y extensiones de Amatista.');
  }

  // Registrar diálogos y drawers con comportamiento Modern Web Guidance
  const productDialog = document.getElementById('product-dialog');
  const bagDialog = document.getElementById('bag-dialog');
  const checkoutDialog = document.getElementById('checkout-dialog');
  const ordersDialog = document.getElementById('orders-dialog');
  const mobileNavDialog = document.getElementById('mobile-nav-dialog');

  [productDialog, bagDialog, checkoutDialog, ordersDialog, mobileNavDialog].forEach(wireDialogBehavior);

  // Botones de apertura / cierre
  document.getElementById('qv-close-btn')?.addEventListener('click', () => closeTopLayer(productDialog));
  document.getElementById('bag-close-btn')?.addEventListener('click', () => closeTopLayer(bagDialog));
  document.getElementById('checkout-close-btn')?.addEventListener('click', () => closeTopLayer(checkoutDialog));
  document.getElementById('orders-close-btn')?.addEventListener('click', () => closeTopLayer(ordersDialog));
  document.getElementById('mobile-nav-close-btn')?.addEventListener('click', () => closeTopLayer(mobileNavDialog));

  document.getElementById('open-bag-btn')?.addEventListener('click', () => {
    renderBag();
    openTopLayer(bagDialog);
  });

  document.getElementById('open-orders-btn')?.addEventListener('click', () => {
    renderOrdersHistory();
    openTopLayer(ordersDialog);
  });

  document.getElementById('open-mobile-nav-btn')?.addEventListener('click', () => {
    openTopLayer(mobileNavDialog);
  });

  document.querySelectorAll('#mobile-nav-links a').forEach((link) => {
    link.addEventListener('click', () => closeTopLayer(mobileNavDialog));
  });

  document.getElementById('hero-featured-btn')?.addEventListener('click', () => {
    openQuickView('imperial-bodywave', 'compra');
  });

  // Filtros de categoría, textura, búsqueda y orden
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

  // Apertura de Vista Rápida desde las tarjetas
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

  // Interacciones dentro del Configurador Vista Rápida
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

  // Interacciones dentro de Mi Bolsa
  document.getElementById('bag-body')?.addEventListener('click', (e) => {
    const modeBtn = e.target.closest('[data-bag-mode]');
    if (modeBtn) {
      const idx = Number(modeBtn.dataset.bagIdx);
      const item = state.bag[idx];
      if (!item) return;
      item.mode = modeBtn.dataset.bagMode;
      item.key = `${item.productId}|${item.length}|${item.density}|${item.shade}|${item.mode}`;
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

  // Checkout
  document.querySelectorAll('input[name="deliveryType"]').forEach((radio) => {
    radio.addEventListener('change', syncDeliveryFields);
  });

  document.getElementById('checkout-form')?.addEventListener('submit', handleCheckoutSubmit);

  document.getElementById('receipt-copy-btn')?.addEventListener('click', async () => {
    const code = document.getElementById('receipt-code').textContent;
    try {
      await navigator.clipboard.writeText(code);
      showToast(`Código ${code} copiado`);
    } catch {
      showToast(`Código: ${code}`);
    }
  });

  document.getElementById('receipt-done-btn')?.addEventListener('click', () => {
    closeTopLayer(checkoutDialog);
  });

  // Formulario de Cita Showroom
  document.getElementById('appointment-form')?.addEventListener('submit', handleAppointmentSubmit);
  document.getElementById('appt-new-btn')?.addEventListener('click', () => {
    const form = document.getElementById('appointment-form');
    form.reset();
    form.hidden = false;
    document.getElementById('appointment-confirmation').hidden = true;
  });
});

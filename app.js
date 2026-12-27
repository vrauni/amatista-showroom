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
  instagramUrl: 'https://instagram.com/amatista.premiumhair',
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
    badge: 'Disponible',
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
    badge: 'Disponible',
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
    badge: 'Bajo reserva',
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
    badge: 'Disponible',
    image: 'assets/prod-bob.jpg',
    alt: 'Peluca Bob Parisina 5x5 corte recto elegante en tono chocolate espresso',
    basePrice: 180,
    description:
      'Corte bob recto de alta costura pensado para colocarse en 30 segundos sin pegamento. Puntas densas y pulidas que enmarcan el rostro con elegancia.',
    laceSpec: 'Closure HD 5×5 Sin Pegamento',
    capSpec: 'Colocación Rápida Glueless',
    hairGrade: '100% Cabello Humano Virgen',
    lifespan: '2 a 3 años con buen cuidado',
    lengths: [
      { label: '10"', delta: 0 },
      { label: '12"', delta: 15 },
      { label: '14"', delta: 35 },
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
    badge: 'Disponible',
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
    badge: 'Disponible',
    image: 'assets/prod-bundles.jpg',
    alt: 'Tres paquetes de extensiones vírgenes Amatista atados con lazo lila y dorado',
    basePrice: 220,
    description:
      'Paquete completo de 3 cortinas gruesas (100g c/u) + frontal HD 13×4 de cabello virgen sin procesar. Permite teñir, decolorar y estilizar con calor.',
    laceSpec: 'Incluye Frontal HD 13×4',
    capSpec: '3 Bundles × 100g Doble Costura',
    capSpecs: ['3 Bundles × 100g Doble Costura', '4 Bundles × 100g Doble Costura'],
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
    name: 'Extensiones Clip-In Sedosas Base Encaje',
    category: 'extensiones',
    categoryLabel: 'Extensiones',
    texture: 'Balayage',
    availability: 'reserva',
    badge: 'Bajo reserva',
    image: 'assets/prod-clipins.jpg',
    alt: 'Extensiones clip-in de cabello humano ondulado en tonos miel caramelo y castaño con banda de encaje cosida sobre seda',
    basePrice: 155,
    description:
      'Juego de 7 cortinas con banda plana de encaje transpirable, costura fina reforzada y clips metálicos de sujeción suave. Aporta largo y volumen en 5 minutos desde casa.',
    laceSpec: 'Banda Plana de Encaje Cosido',
    capSpec: 'Set de 7 Piezas (160g totales)',
    capSpecs: ['Set de 7 Piezas (160g totales)', 'Set de 7 Piezas (220g totales)'],
    hairGrade: '100% Cabello Humano Remy',
    lifespan: '1.5 a 2 años con cuidado suave',
    lengths: [
      { label: '18"', delta: 0 },
      { label: '20"', delta: 25 },
      { label: '22"', delta: 45 },
    ],
    densities: [
      { label: '160g Volumen Natural', delta: 0 },
      { label: '220g Extra Volumen', delta: 40 },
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

function getCurrentYear() {
  return new Date().getFullYear();
}

function generateMaisonCode(prefix = 'AMT') {
  const year = getCurrentYear();
  const rand = Math.floor(1000 + Math.random() * 9000);
  return `${prefix}-${year}-${rand}`;
}

function t(path, vars = {}) {
  const dictRoot = typeof I18N_UI !== 'undefined' ? I18N_UI : {};
  const lang = typeof state !== 'undefined' && state.lang ? state.lang : 'es';
  const mergedVars = {
    year: getCurrentYear(),
    rate: AMATISTA_CONFIG.dopRate.toFixed(2),
    ...vars,
  };
  const resolve = (obj) =>
    path.split('.').reduce((acc, part) => (acc && acc[part] !== undefined ? acc[part] : undefined), obj);
  let value = resolve(dictRoot[lang]);
  if (value === undefined) value = resolve(dictRoot.es);
  if (typeof value === 'string') {
    return value.replace(/\{(\w+)\}/g, (_, k) => (mergedVars[k] !== undefined ? String(mergedVars[k]) : `{${k}}`));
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
      capSpecs: tr.capSpecs || product.capSpecs,
      hairGrade: tr.hairGrade || product.hairGrade,
      lifespan: tr.lifespan || product.lifespan,
      densities: product.densities.map((d, idx) => ({ ...d, label: tr.densities?.[idx] || d.label })),
      shades: product.shades.map((s, idx) => ({ ...s, name: tr.shades?.[idx] || s.name })),
    };
  }
  return { ...product, textureLabel: product.texture };
}

function getLocalizedBagItemDisplay(item) {
  if (!item) return item;
  const catalog = window.MaisonCatalog;

  if (item.kind === 'appointment') {
    const svc = catalog?.getServiceById?.(item.serviceId);
    const zoneObj = catalog?.getZoneById?.(item.zoneId);
    const svcName = svc ? catalog.getLocalized(svc.name, state.lang) : item.name || item.serviceName || '';
    const zoneLabel = zoneObj ? zoneObj.label : item.zoneLabel || item.zoneId || '';
    const timeLabel =
      typeof item.startMin === 'number' && window.MaisonBooking
        ? window.MaisonBooking.formatMinutes(item.startMin)
        : item.timeLabel || '';
    return {
      ...item,
      kind: 'appointment',
      house: item.house || svc?.house || 'massage',
      name: svcName,
      zoneLabel,
      timeLabel,
      dateDisplay: item.dateIso ? formatDisplayDateFromIso(item.dateIso) : item.dateDisplay || '',
      image:
        item.image ||
        svc?.image ||
        (item.house === 'nails'
          ? 'assets/house-nails.jpg'
          : item.house === 'lashes'
            ? 'assets/house-lashes.jpg'
          : item.house === 'brows'
            ? 'assets/house-brows.jpg'
            : item.house === 'makeup'
              ? 'assets/house-makeup.jpg'
              : 'assets/house-massage.jpg'),
    };
  }

  if (item.house === 'cosmetics') {
    const prod = catalog?.getCosmeticById?.(item.productId);
    const variantObj = prod?.variants?.find((v) => v.id === item.variantId) || prod?.variants?.[0];
    return {
      ...item,
      kind: 'product',
      house: 'cosmetics',
      name: prod ? catalog.getLocalized(prod.name, state.lang) : item.name || '',
      variantLabel: variantObj ? catalog.getLocalized(variantObj.label, state.lang) : item.variantLabel || '',
      image: item.image || prod?.image || 'assets/house-cosmetics.jpg',
    };
  }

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
    kind: 'product',
    house: item.house || 'hair',
    name: loc.name,
    density: densityLabel,
    shade: shadeLabel,
  };
}

function getProductMinPrice(product) {
  if (!product) return 0;
  const minLen =
    Array.isArray(product.lengths) && product.lengths.length
      ? Math.min(...product.lengths.map((l) => Number(l.delta) || 0))
      : 0;
  const minDen =
    Array.isArray(product.densities) && product.densities.length
      ? Math.min(...product.densities.map((d) => Number(d.delta) || 0))
      : 0;
  return (Number(product.basePrice) || 0) + minLen + minDen;
}

function toDop(usdAmount) {
  return Math.round((Number(usdAmount) || 0) * AMATISTA_CONFIG.dopRate);
}

function formatUsd(amount) {
  const num = Math.round(Number(amount) || 0);
  return `${AMATISTA_CONFIG.currencyPrefix}${num.toLocaleString('en-US')}`;
}

function formatDop(amount, dopOverride = null) {
  const dopVal =
    dopOverride !== null && dopOverride !== undefined ? Math.round(Number(dopOverride) || 0) : toDop(amount);
  return `${AMATISTA_CONFIG.dopPrefix}${dopVal.toLocaleString('en-US')}`;
}

function formatPrice(amount, dopOverride = null) {
  const u = formatUsd(amount);
  const d = formatDop(amount, dopOverride);
  const primary = typeof state !== 'undefined' ? state.currencyPrimary : 'USD';
  return primary === 'DOP' ? `${d} · ${u}` : `${u} · ${d}`;
}

function formatDualShort(amount, dopOverride = null) {
  return formatPrice(amount, dopOverride);
}

function formatDeltaPrice(delta) {
  const sign = delta < 0 ? '−' : '+';
  const absUsd = Math.abs(delta);
  const u = formatUsd(absUsd);
  const d = formatDop(absUsd);
  const primary = typeof state !== 'undefined' ? state.currencyPrimary : 'USD';
  return primary === 'DOP' ? `${sign}${d} / ${u}` : `${sign}${u} / ${d}`;
}

function formatDeltaPriceShort(delta) {
  const sign = delta < 0 ? '−' : '+';
  const absUsd = Math.abs(delta);
  const primary = typeof state !== 'undefined' ? state.currencyPrimary : 'USD';
  return primary === 'DOP' ? `${sign}${formatDop(absUsd)}` : `${sign}${formatUsd(absUsd)}`;
}

function formatDualPriceHtml(amount, variant = 'inline', dopOverride = null) {
  const u = formatUsd(amount);
  const d = formatDop(amount, dopOverride);
  const primaryCurr = typeof state !== 'undefined' ? state.currencyPrimary : 'USD';
  const primary = primaryCurr === 'DOP' ? d : u;
  const secondary = primaryCurr === 'DOP' ? u : d;

  if (variant === 'stack') {
    return `<span class="dual-price dual-price--stack"><strong class="dual-price__primary">${escapeHtml(primary)}</strong><span class="dual-price__secondary">${escapeHtml(secondary)}</span></span>`;
  }
  if (variant === 'hero') {
    return `<span class="dual-price dual-price--hero"><strong class="dual-price__primary">${escapeHtml(primary)}</strong><span class="dual-price__secondary">${escapeHtml(secondary)}</span></span>`;
  }
  return `<span class="dual-price dual-price--inline"><span class="dual-price__primary">${escapeHtml(primary)}</span><span class="dual-price__sep" aria-hidden="true">·</span><span class="dual-price__secondary">${escapeHtml(secondary)}</span></span>`;
}

function calcDeposit(total) {
  return Math.round((Number(total) || 0) * AMATISTA_CONFIG.depositRate);
}

function calcBalance(total, dueToday = calcDeposit(total)) {
  return Math.max(0, (Number(total) || 0) - (Number(dueToday) || 0));
}

function calcDopBalance(totalUsd, dueUsd) {
  return Math.max(0, toDop(totalUsd) - toDop(dueUsd));
}

function hasDirectWhatsApp() {
  return Boolean(String(AMATISTA_CONFIG.whatsappPhone || '').replace(/\D/g, ''));
}

function buildWhatsAppUrl(message) {
  const base = hasDirectWhatsApp()
    ? `https://wa.me/${AMATISTA_CONFIG.whatsappPhone.replace(/\D/g, '')}`
    : 'https://wa.me/';
  return `${base}?text=${encodeURIComponent(message)}`;
}

function legacyCopy(text) {
  const previousFocus = document.activeElement;
  const host = previousFocus?.closest?.('dialog[open]') || document.querySelector('dialog[open]') || document.body;
  const field = Object.assign(document.createElement('textarea'), { value: text });
  field.setAttribute('readonly', '');
  field.style.cssText = 'position:fixed;inset-block-start:0;opacity:0';
  host.append(field);
  field.select();
  try {
    return document.execCommand('copy');
  } catch {
    return false;
  } finally {
    field.remove();
    previousFocus?.focus({ preventScroll: true });
  }
}

async function copyTextSafe(text) {
  if (!text) return false;
  try {
    if (navigator.clipboard?.writeText) {
      await navigator.clipboard.writeText(text);
      return true;
    }
  } catch {
    // Fallback below
  }
  return legacyCopy(text);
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
    return true;
  } catch {
    return false;
  }
}

function saveOrdersSafe(ordersList) {
  if (saveJson(STORAGE_KEYS.orders, ordersList)) return true;
  // QuotaExceededError fallback: strip older embedded proof data URLs first
  const clone = ordersList.map((order, idx) => {
    if (idx === 0 || !order?.receiptProof?.dataUrl) return order;
    return {
      ...order,
      receiptProof: {
        name: order.receiptProof.name,
        size: order.receiptProof.size,
        type: order.receiptProof.type,
        dataUrl: '',
        strippedForQuota: true,
      },
    };
  });
  if (saveJson(STORAGE_KEYS.orders, clone)) return true;
  // Last resort: store metadata for the newest order too so order is never lost
  const minimal = clone.map((order) => {
    if (!order?.receiptProof?.dataUrl) return order;
    return {
      ...order,
      receiptProof: {
        name: order.receiptProof.name,
        size: order.receiptProof.size,
        type: order.receiptProof.type,
        dataUrl: '',
        strippedForQuota: true,
      },
    };
  });
  return saveJson(STORAGE_KEYS.orders, minimal);
}

function formatFileSizeLabel(bytes) {
  const n = Number(bytes) || 0;
  if (n < 1024) return `${n} B`;
  if (n < 1024 * 1024) return `${Math.round(n / 1024)} KB`;
  return `${(n / (1024 * 1024)).toFixed(1)} MB`;
}

function readFileAsDataUrl(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(String(reader.result || ''));
    reader.onerror = () => reject(new Error('READ_FAILED'));
    reader.readAsDataURL(file);
  });
}

async function compressReceiptImage(file) {
  if (!file || !String(file.type || '').startsWith('image/')) {
    throw new Error('INVALID_TYPE');
  }
  const MAX_BYTES = 10 * 1024 * 1024;
  if (file.size > MAX_BYTES) {
    throw new Error('TOO_LARGE');
  }

  const rawDataUrl = await readFileAsDataUrl(file);
  const maxWidth = 640;

  try {
    const img = await new Promise((resolve, reject) => {
      const el = new Image();
      el.onload = () => resolve(el);
      el.onerror = () => reject(new Error('IMG_LOAD_FAILED'));
      el.src = rawDataUrl;
    });

    const scale = img.naturalWidth > maxWidth ? maxWidth / img.naturalWidth : 1;
    const width = Math.max(1, Math.round(img.naturalWidth * scale));
    const height = Math.max(1, Math.round(img.naturalHeight * scale));
    const canvas = document.createElement('canvas');
    canvas.width = width;
    canvas.height = height;
    const ctx = canvas.getContext('2d');
    if (ctx) {
      ctx.fillStyle = '#FFFFFF';
      ctx.fillRect(0, 0, width, height);
      ctx.drawImage(img, 0, 0, width, height);
      const compressed = canvas.toDataURL('image/jpeg', 0.72);
      if (compressed && compressed.startsWith('data:image/')) {
        return {
          name: file.name || 'comprobante.jpg',
          size: file.size,
          type: 'image/jpeg',
          dataUrl: compressed,
        };
      }
    }
  } catch {
    // Fallback below if canvas decoding fails
  }

  return {
    name: file.name || 'comprobante.png',
    size: file.size,
    type: file.type || 'image/png',
    dataUrl: file.size <= 350 * 1024 ? rawDataUrl : rawDataUrl.slice(0, 0),
  };
}

const copyResetTimers = new WeakMap();

async function handleCopyCommand(button, target) {
  if (!button || !target) return;
  const text = (target.value ?? target.textContent ?? '').trim();
  if (!text) return;
  const tip = button.nextElementSibling?.classList?.contains('copy-tip') ? button.nextElementSibling : null;
  const ok = await copyTextSafe(text);

  delete button.dataset.copied;
  delete button.dataset.failed;
  const stateAttr = ok ? 'copied' : 'failed';
  button.dataset[stateAttr] = '';

  const baseMsg = ok ? t('checkout.transferCopied') : t('checkout.transferCopyFailed');
  if (tip) {
    // Alternate trailing NBSP so screen readers announce repeated copies
    const nextMsg = tip.textContent === baseMsg ? `${baseMsg}\u00A0` : baseMsg;
    tip.textContent = nextMsg;
  }

  const prevTimer = copyResetTimers.get(button);
  if (prevTimer) clearTimeout(prevTimer);
  const timer = setTimeout(() => {
    delete button.dataset.copied;
    delete button.dataset.failed;
    if (tip) tip.textContent = '';
  }, 2000);
  copyResetTimers.set(button, timer);
}

function initCopyCommandDelegation() {
  if ('CommandEvent' in window) {
    document.addEventListener(
      'command',
      (e) => {
        if (e.command !== '--copy') return;
        const btn = e.source;
        if (!btn) return;
        handleCopyCommand(btn, e.target);
      },
      true
    );
  } else {
    document.addEventListener('click', (e) => {
      const btn = e.target.closest?.('button[command="--copy"][commandfor]');
      if (!btn) return;
      const target = document.getElementById(btn.getAttribute('commandfor'));
      if (target) handleCopyCommand(btn, target);
    });
  }
}

function saveGuestProfile(partial) {
  const current = loadJson(STORAGE_KEYS.guest, {});
  const updated = {
    name: partial.name || current.name || '',
    phone: partial.phone || current.phone || '',
    email: partial.email || current.email || '',
    address: partial.address || current.address || '',
    zone: partial.zone || current.zone || '',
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

function formatLocalIsoDate(date = new Date()) {
  const yyyy = date.getFullYear();
  const mm = String(date.getMonth() + 1).padStart(2, '0');
  const dd = String(date.getDate()).padStart(2, '0');
  return `${yyyy}-${mm}-${dd}`;
}

function parseLocalIsoDate(isoStr) {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(String(isoStr || ''))) return null;
  const [y, m, d] = isoStr.split('-').map(Number);
  const dt = new Date(y, m - 1, d);
  if (dt.getFullYear() !== y || dt.getMonth() !== m - 1 || dt.getDate() !== d) return null;
  return dt;
}

function formatDisplayDateFromIso(isoStr) {
  const dt = parseLocalIsoDate(isoStr);
  if (!dt) return isoStr || '';
  const days = t('dates.days');
  const months = t('dates.months');
  const daysArr = Array.isArray(days) ? days : ['Dom', 'Lun', 'Mar', 'Mié', 'Jue', 'Vie', 'Sáb'];
  const monthsArr = Array.isArray(months)
    ? months
    : ['Ene', 'Feb', 'Mar', 'Abr', 'May', 'Jun', 'Jul', 'Ago', 'Sep', 'Oct', 'Nov', 'Dic'];
  const dd = String(dt.getDate()).padStart(2, '0');
  return `${daysArr[dt.getDay()]} ${dd} ${monthsArr[dt.getMonth()]}`;
}

function formatCreatedDateFromIso(isoStr) {
  if (!isoStr) return '';
  const dt = new Date(isoStr);
  if (Number.isNaN(dt.getTime())) return isoStr;
  return dt.toLocaleDateString(t('dates.locale'), { day: '2-digit', month: 'short', year: 'numeric' });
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
    const iso = formatLocalIsoDate(cursor);
    if (window.MaisonBooking?.isClosedDate?.(iso)) continue;
    const dd = String(cursor.getDate()).padStart(2, '0');
    results.push({
      iso,
      label: `${daysArr[cursor.getDay()]} ${dd} ${monthsArr[cursor.getMonth()]}`,
      dayShort: daysArr[cursor.getDay()],
      dayNum: dd,
      monthShort: monthsArr[cursor.getMonth()],
    });
  }
  return results;
}

function formatFullDisplayDateFromIso(isoStr) {
  const dt = parseLocalIsoDate(isoStr);
  if (!dt) return isoStr || '';
  const days = t('dates.days');
  const months = t('dates.months');
  const daysArr = Array.isArray(days) ? days : ['Dom', 'Lun', 'Mar', 'Mié', 'Jue', 'Vie', 'Sáb'];
  const monthsArr = Array.isArray(months)
    ? months
    : ['Ene', 'Feb', 'Mar', 'Abr', 'May', 'Jun', 'Jul', 'Ago', 'Sep', 'Oct', 'Nov', 'Dic'];
  const dd = String(dt.getDate()).padStart(2, '0');
  const dayName = daysArr[dt.getDay()];
  const monthName = monthsArr[dt.getMonth()];
  const year = dt.getFullYear();
  return state.lang === 'en' ? `${dayName}, ${monthName} ${dd}, ${year}` : `${dayName}, ${dd} ${monthName} ${year}`;
}

/* ==========================================================================
   Royal Calendar Picker — Selector Editorial de Fechas (.royal-dp-*)
   ========================================================================== */
const royalDatePickers = new Map();

function supportsPopoverNativeOrPolyfill(popover) {
  return Boolean(popover && (Object.hasOwn(HTMLElement.prototype, 'popover') || typeof popover.showPopover === 'function'));
}

function supportsCssAnchorPos() {
  return Boolean(window.CSS?.supports?.('(position-area: block-end) and (anchor-name: --a)'));
}

function positionRoyalPopoverFallback(picker) {
  const { popover, trigger } = picker;
  if (!popover || !trigger) return;
  if (window.innerWidth <= 520 || supportsCssAnchorPos()) {
    popover.style.top = '';
    popover.style.left = '';
    return;
  }
  const rect = trigger.getBoundingClientRect();
  const popW = Math.min(356, window.innerWidth - 24);
  const popH = popover.offsetHeight || 396;
  const left = Math.min(Math.max(12, rect.left), window.innerWidth - popW - 12);
  let top = rect.bottom + 8;
  if (top + popH > window.innerHeight - 12 && rect.top - popH - 8 >= 12) {
    top = rect.top - popH - 8;
  } else {
    top = Math.max(12, Math.min(top, window.innerHeight - popH - 12));
  }
  popover.style.left = `${Math.round(left)}px`;
  popover.style.top = `${Math.round(top)}px`;
}

function syncRoyalPickerViewFromValue(picker) {
  const todayDt = parseLocalIsoDate(formatLocalIsoDate()) || new Date();
  const selectedDt = parseLocalIsoDate(picker.input?.value);
  const minYear = todayDt.getFullYear();
  const minMonth = todayDt.getMonth();

  let target = selectedDt && selectedDt >= todayDt ? selectedDt : todayDt;
  let y = target.getFullYear();
  let m = target.getMonth();
  if (y < minYear || (y === minYear && m < minMonth)) {
    y = minYear;
    m = minMonth;
  }
  picker.year = y;
  picker.month = m;
  picker.yearViewYear = y;
  picker.mode = 'days';
}

function closeRoyalDatePicker(inputId, { returnFocus = false } = {}) {
  const picker = royalDatePickers.get(inputId);
  if (!picker) return;
  const { popover, trigger } = picker;
  const isCurrentlyOpen =
    popover.matches?.(':popover-open') || popover.classList.contains('is-open') || picker.isOpen;
  if (!isCurrentlyOpen) return;

  if (supportsPopoverNativeOrPolyfill(popover)) {
    try {
      popover.hidePopover();
    } catch {
      popover.classList.remove('is-open');
    }
  } else {
    popover.classList.remove('is-open');
  }
  picker.isOpen = false;
  trigger.setAttribute('aria-expanded', 'false');
  if (returnFocus) {
    trigger.focus();
  }
}

function closeAllRoyalDatePickers() {
  royalDatePickers.forEach((_, id) => closeRoyalDatePicker(id));
}

function commitRoyalDate(inputId, iso) {
  const picker = royalDatePickers.get(inputId);
  if (!picker) return;
  const { input } = picker;
  input.value = iso;
  input.setCustomValidity('');
  applyCustomFieldValidity(input);
  input.classList.remove('user-invalid-fallback');
  syncAria(input);
  input.dispatchEvent(new Event('input', { bubbles: true }));
  input.dispatchEvent(new Event('change', { bubbles: true }));
  syncRoyalDatePicker(inputId);
  closeRoyalDatePicker(inputId, { returnFocus: true });
}

function clearRoyalDate(inputId) {
  const picker = royalDatePickers.get(inputId);
  if (!picker) return;
  const { input } = picker;
  input.value = '';
  input.setCustomValidity('');
  applyCustomFieldValidity(input);
  input.classList.remove('user-invalid-fallback');
  syncAria(input);
  input.dispatchEvent(new Event('input', { bubbles: true }));
  input.dispatchEvent(new Event('change', { bubbles: true }));
  syncRoyalDatePicker(inputId);
  closeRoyalDatePicker(inputId, { returnFocus: true });
}

function syncRoyalDatePicker(inputId) {
  const picker = royalDatePickers.get(inputId);
  if (!picker) return;
  const { input, trigger, labelEl } = picker;
  const val = (input.value || '').trim();
  if (val && parseLocalIsoDate(val)) {
    const formatted = formatFullDisplayDateFromIso(val);
    if (labelEl) labelEl.textContent = formatted;
    trigger.classList.add('is-has-value');
    trigger.setAttribute('aria-label', `${t('datepicker.openAria')} (${formatted})`);
  } else {
    if (labelEl) labelEl.textContent = t('datepicker.placeholder');
    trigger.classList.remove('is-has-value');
    trigger.setAttribute('aria-label', t('datepicker.openAria'));
  }
  if (picker.isOpen) {
    renderRoyalDatePicker(inputId);
    positionRoyalPopoverFallback(picker);
  }
}

function syncAllRoyalDatePickers() {
  royalDatePickers.forEach((_, id) => syncRoyalDatePicker(id));
}

function focusRoyalPickerInitial(picker) {
  const { popover, input, mode } = picker;
  if (mode === 'months') {
    const activeMonth =
      popover.querySelector('.royal-dp-month-pill.is-active:not(:disabled)') ||
      popover.querySelector('.royal-dp-month-pill:not(:disabled)');
    activeMonth?.focus();
    return;
  }
  const selectedBtn = input.value
    ? popover.querySelector(`.royal-dp-day[data-dp-date="${CSS.escape(input.value)}"]:not(:disabled)`)
    : null;
  const todayBtn = popover.querySelector('.royal-dp-day.is-today:not(:disabled)');
  const firstEnabled = popover.querySelector('.royal-dp-day:not(:disabled)');
  (selectedBtn || todayBtn || firstEnabled)?.focus();
}

function renderRoyalDatePicker(inputId) {
  const picker = royalDatePickers.get(inputId);
  if (!picker) return;

  const { popover, input } = picker;
  const todayIso = formatLocalIsoDate();
  const todayDt = parseLocalIsoDate(todayIso) || new Date();
  const minYear = todayDt.getFullYear();
  const minMonth = todayDt.getMonth();

  if (picker.year < minYear || (picker.year === minYear && picker.month < minMonth)) {
    picker.year = minYear;
    picker.month = minMonth;
  }
  if (picker.yearViewYear < minYear) {
    picker.yearViewYear = minYear;
  }

  const monthsFull = t('datepicker.monthsFull');
  const monthsArr = Array.isArray(monthsFull) ? monthsFull : t('dates.months');
  const weekdaysShort = t('datepicker.weekdaysShort');
  const weekdaysArr = Array.isArray(weekdaysShort)
    ? weekdaysShort
    : ['Lun', 'Mar', 'Mié', 'Jue', 'Vie', 'Sáb', 'Dom'];

  const monthName = monthsArr[picker.month] || '';
  const isAtMinMonth = picker.year === minYear && picker.month === minMonth;
  const isMonthMode = picker.mode === 'months';

  const headerHtml = `
    <div class="royal-dp-header">
      <button type="button" class="royal-dp-nav-btn" data-dp-act="prev-month" aria-label="${escapeHtml(t('datepicker.prevMonth'))}" ${isAtMinMonth || isMonthMode ? 'disabled' : ''}>
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><path d="M15 6l-6 6 6 6"/></svg>
      </button>
      <button type="button" class="royal-dp-title-btn" data-dp-act="toggle-mode" aria-expanded="${isMonthMode}" aria-label="${escapeHtml(isMonthMode ? t('datepicker.backToDays') : t('datepicker.chooseMonthYear'))}">
        <span>${escapeHtml(monthName)} ${picker.year}</span>
        <svg class="royal-dp-title-btn__caret" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M6 9l6 6 6-6"/></svg>
      </button>
      <button type="button" class="royal-dp-nav-btn" data-dp-act="next-month" aria-label="${escapeHtml(t('datepicker.nextMonth'))}" ${isMonthMode ? 'disabled' : ''}>
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><path d="M9 6l6 6-6 6"/></svg>
      </button>
    </div>
  `;

  let bodyHtml = '';
  if (isMonthMode) {
    const isAtMinYear = picker.yearViewYear <= minYear;
    const monthsCells = monthsArr
      .map((label, idx) => {
        const disabled = picker.yearViewYear === minYear && idx < minMonth;
        const active = picker.yearViewYear === picker.year && idx === picker.month;
        return `<button type="button" class="royal-dp-month-pill${active ? ' is-active' : ''}" data-dp-month="${idx}" aria-pressed="${active}" ${disabled ? 'disabled' : ''}>${escapeHtml(label)}</button>`;
      })
      .join('');
    bodyHtml = `
      <div class="royal-dp-month-view">
        <div class="royal-dp-year-bar">
          <button type="button" class="royal-dp-nav-btn" data-dp-act="prev-year" aria-label="${escapeHtml(t('datepicker.prevYear'))}" ${isAtMinYear ? 'disabled' : ''}>
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><path d="M15 6l-6 6 6 6"/></svg>
          </button>
          <span class="royal-dp-year-label">${picker.yearViewYear}</span>
          <button type="button" class="royal-dp-nav-btn" data-dp-act="next-year" aria-label="${escapeHtml(t('datepicker.nextYear'))}">
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><path d="M9 6l6 6-6 6"/></svg>
          </button>
        </div>
        <div class="royal-dp-months-grid">${monthsCells}</div>
      </div>
    `;
  } else {
    const weekdaysHtml = weekdaysArr
      .map((wd, idx) => `<div class="royal-dp-weekday${idx === 6 ? ' royal-dp-weekday--sun' : ''}">${escapeHtml(wd)}</div>`)
      .join('');

    const firstOfMonth = new Date(picker.year, picker.month, 1);
    const startOffset = (firstOfMonth.getDay() + 6) % 7; // Lunes = 0 .. Domingo = 6
    const daysInMonth = new Date(picker.year, picker.month + 1, 0).getDate();
    const totalCells = Math.ceil((startOffset + daysInMonth) / 7) * 7;
    const daysCells = [];

    for (let i = 0; i < totalCells; i++) {
      const cellDate = new Date(picker.year, picker.month, 1 - startOffset + i);
      const iso = formatLocalIsoDate(cellDate);
      const isOutside = cellDate.getMonth() !== picker.month;
      const isClosed = Boolean(window.MaisonBooking?.isClosedDate?.(iso));
      const isPast = iso < todayIso;
      const isDisabled = isPast || isClosed;
      const isToday = iso === todayIso;
      const isSelected = Boolean(input.value && iso === input.value);

      const fullLabel = formatFullDisplayDateFromIso(iso);
      const ariaParts = [fullLabel];
      if (isToday) ariaParts.push(t('datepicker.todayLabel'));
      if (isClosed) ariaParts.push(t('datepicker.closedDay'));

      daysCells.push(
        `<button type="button" class="royal-dp-day${isOutside ? ' is-outside' : ''}${isToday ? ' is-today' : ''}${isSelected ? ' is-selected' : ''}${isClosed ? ' is-sunday' : ''}" data-dp-date="${iso}" aria-label="${escapeHtml(ariaParts.join(' · '))}" aria-pressed="${isSelected}" ${isDisabled ? 'disabled' : ''}>${cellDate.getDate()}</button>`
      );
    }

    bodyHtml = `
      <div class="royal-dp-weekdays" aria-hidden="true">${weekdaysHtml}</div>
      <div class="royal-dp-grid" role="grid" aria-label="${escapeHtml(`${monthName} ${picker.year}`)}">${daysCells.join('')}</div>
    `;
  }

  const footerHtml = `
    <div class="royal-dp-footer">
      <div class="royal-dp-legend">
        <span class="royal-dp-legend__diamond" aria-hidden="true">◇</span>
        <span>${escapeHtml(t('datepicker.closedNote'))}</span>
      </div>
      <div class="royal-dp-footer-actions">
        <button type="button" class="royal-dp-action" data-dp-act="next-open">${escapeHtml(t('datepicker.nextAvailable'))}</button>
        <button type="button" class="royal-dp-action royal-dp-action--muted" data-dp-act="clear">${escapeHtml(t('datepicker.clear'))}</button>
      </div>
    </div>
  `;

  popover.innerHTML = `${headerHtml}${bodyHtml}${footerHtml}`;
}

function handleRoyalCalendarKeydown(e, picker) {
  const activeDay = e.target.closest?.('.royal-dp-day');
  if (!activeDay) {
    if (e.key === 'Escape') {
      e.preventDefault();
      e.stopPropagation();
      closeRoyalDatePicker(picker.input.id, { returnFocus: true });
    }
    return;
  }

  const stepMap = {
    ArrowLeft: -1,
    ArrowRight: 1,
    ArrowUp: -7,
    ArrowDown: 7,
  };

  if (e.key === 'Escape') {
    e.preventDefault();
    e.stopPropagation();
    closeRoyalDatePicker(picker.input.id, { returnFocus: true });
    return;
  }

  let targetDate = parseLocalIsoDate(activeDay.dataset.dpDate);
  if (!targetDate) return;

  const isClosed = (d) => Boolean(window.MaisonBooking?.isClosedDate?.(formatLocalIsoDate(d)));

  if (stepMap[e.key] !== undefined) {
    e.preventDefault();
    const delta = stepMap[e.key];
    const unitSign = delta < 0 ? -1 : 1;
    targetDate.setDate(targetDate.getDate() + delta);
    if (isClosed(targetDate)) {
      targetDate.setDate(targetDate.getDate() + unitSign);
    }
  } else if (e.key === 'PageUp') {
    e.preventDefault();
    targetDate.setMonth(targetDate.getMonth() - 1);
    if (isClosed(targetDate)) targetDate.setDate(targetDate.getDate() + 1);
  } else if (e.key === 'PageDown') {
    e.preventDefault();
    targetDate.setMonth(targetDate.getMonth() + 1);
    if (isClosed(targetDate)) targetDate.setDate(targetDate.getDate() + 1);
  } else if (e.key === 'Home') {
    e.preventDefault();
    const dow = (targetDate.getDay() + 6) % 7;
    targetDate.setDate(targetDate.getDate() - dow);
    if (isClosed(targetDate)) targetDate.setDate(targetDate.getDate() + 1);
  } else if (e.key === 'End') {
    e.preventDefault();
    const dow = (targetDate.getDay() + 6) % 7;
    targetDate.setDate(targetDate.getDate() + Math.max(0, 6 - dow));
    if (isClosed(targetDate)) targetDate.setDate(targetDate.getDate() - 1);
  } else {
    return;
  }

  const todayIso = formatLocalIsoDate();
  let nextIso = formatLocalIsoDate(targetDate);
  if (nextIso < todayIso) {
    const firstValid = getUpcomingOpenDates(1)[0]?.iso || todayIso;
    nextIso = firstValid;
    targetDate = parseLocalIsoDate(nextIso) || targetDate;
  }

  picker.year = targetDate.getFullYear();
  picker.month = targetDate.getMonth();
  picker.yearViewYear = picker.year;
  renderRoyalDatePicker(picker.input.id);

  const nextBtn = picker.popover.querySelector(`.royal-dp-day[data-dp-date="${nextIso}"]:not(:disabled)`);
  nextBtn?.focus();
}

function initRoyalDatePickers() {
  document.querySelectorAll('.royal-dp-field').forEach((field) => {
    const input = field.querySelector('.royal-dp-value');
    const trigger = field.querySelector('.royal-dp-trigger');
    const labelEl = trigger?.querySelector('[data-dp-label]');
    const popover = field.querySelector('.royal-dp-popover');
    if (!input || !trigger || !popover || !input.id) return;

    const todayDt = parseLocalIsoDate(formatLocalIsoDate()) || new Date();
    const picker = {
      input,
      trigger,
      labelEl,
      popover,
      year: todayDt.getFullYear(),
      month: todayDt.getMonth(),
      yearViewYear: todayDt.getFullYear(),
      mode: 'days',
      isOpen: false,
    };
    royalDatePickers.set(input.id, picker);

    let openedViaPointer = false;
    trigger.addEventListener('pointerdown', () => {
      openedViaPointer = true;
    });
    trigger.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        openedViaPointer = false;
        return;
      }
      if (e.key === 'ArrowDown' && !picker.isOpen && !trigger.disabled) {
        e.preventDefault();
        openedViaPointer = false;
        if (supportsPopoverNativeOrPolyfill(popover)) {
          try {
            popover.showPopover();
          } catch {
            trigger.click();
          }
        } else {
          trigger.click();
        }
      }
    });

    popover.addEventListener('toggle', (event) => {
      const isOpen = event.newState === 'open';
      picker.isOpen = isOpen;
      trigger.setAttribute('aria-expanded', String(isOpen));
      if (isOpen) {
        const skipAutoFocus = openedViaPointer;
        openedViaPointer = false;
        syncRoyalPickerViewFromValue(picker);
        renderRoyalDatePicker(input.id);
        requestAnimationFrame(() => {
          positionRoyalPopoverFallback(picker);
          if (!skipAutoFocus) {
            focusRoyalPickerInitial(picker);
          }
        });
      }
    });

    // Fallback toggle only if native Popover AND polyfill are not attached
    trigger.addEventListener('click', () => {
      if (supportsPopoverNativeOrPolyfill(popover)) return;
      const willOpen = !picker.isOpen;
      closeAllRoyalDatePickers();
      if (willOpen) {
        const skipAutoFocus = openedViaPointer;
        openedViaPointer = false;
        picker.isOpen = true;
        trigger.setAttribute('aria-expanded', 'true');
        syncRoyalPickerViewFromValue(picker);
        renderRoyalDatePicker(input.id);
        popover.classList.add('is-open');
        requestAnimationFrame(() => {
          positionRoyalPopoverFallback(picker);
          if (!skipAutoFocus) {
            focusRoyalPickerInitial(picker);
          }
        });
      }
    });

    popover.addEventListener('click', (e) => {
      const dayBtn = e.target.closest('[data-dp-date]');
      if (dayBtn && !dayBtn.disabled) {
        commitRoyalDate(input.id, dayBtn.dataset.dpDate);
        return;
      }

      const monthBtn = e.target.closest('[data-dp-month]');
      if (monthBtn && !monthBtn.disabled) {
        picker.year = picker.yearViewYear;
        picker.month = Number(monthBtn.dataset.dpMonth);
        picker.mode = 'days';
        renderRoyalDatePicker(input.id);
        requestAnimationFrame(() => focusRoyalPickerInitial(picker));
        return;
      }

      const actBtn = e.target.closest('[data-dp-act]');
      if (!actBtn || actBtn.disabled) return;
      const act = actBtn.dataset.dpAct;
      const todayNow = parseLocalIsoDate(formatLocalIsoDate()) || new Date();
      const minY = todayNow.getFullYear();
      const minM = todayNow.getMonth();

      if (act === 'prev-month') {
        if (picker.month === 0) {
          picker.year -= 1;
          picker.month = 11;
        } else {
          picker.month -= 1;
        }
        if (picker.year < minY || (picker.year === minY && picker.month < minM)) {
          picker.year = minY;
          picker.month = minM;
        }
        renderRoyalDatePicker(input.id);
        const btn = popover.querySelector('[data-dp-act="prev-month"]');
        (btn && !btn.disabled ? btn : popover.querySelector('[data-dp-act="toggle-mode"]'))?.focus();
      } else if (act === 'next-month') {
        if (picker.month === 11) {
          picker.year += 1;
          picker.month = 0;
        } else {
          picker.month += 1;
        }
        renderRoyalDatePicker(input.id);
        popover.querySelector('[data-dp-act="next-month"]')?.focus();
      } else if (act === 'toggle-mode') {
        picker.mode = picker.mode === 'days' ? 'months' : 'days';
        picker.yearViewYear = picker.year;
        renderRoyalDatePicker(input.id);
        requestAnimationFrame(() => {
          if (picker.mode === 'months') {
            focusRoyalPickerInitial(picker);
          } else {
            popover.querySelector('[data-dp-act="toggle-mode"]')?.focus();
          }
        });
      } else if (act === 'prev-year') {
        picker.yearViewYear = Math.max(minY, picker.yearViewYear - 1);
        renderRoyalDatePicker(input.id);
        const btn = popover.querySelector('[data-dp-act="prev-year"]');
        (btn && !btn.disabled ? btn : popover.querySelector('[data-dp-act="next-year"]'))?.focus();
      } else if (act === 'next-year') {
        picker.yearViewYear += 1;
        renderRoyalDatePicker(input.id);
        popover.querySelector('[data-dp-act="next-year"]')?.focus();
      } else if (act === 'next-open') {
        const nextOpen = getUpcomingOpenDates(1)[0];
        if (nextOpen) commitRoyalDate(input.id, nextOpen.iso);
      } else if (act === 'clear') {
        clearRoyalDate(input.id);
      }
    });

    popover.addEventListener('keydown', (e) => handleRoyalCalendarKeydown(e, picker));
    syncRoyalDatePicker(input.id);
  });

  window.addEventListener('resize', () => {
    royalDatePickers.forEach((picker) => {
      if (picker.isOpen) positionRoyalPopoverFallback(picker);
    });
  });

  window.addEventListener(
    'scroll',
    () => {
      royalDatePickers.forEach((picker) => {
        if (picker.isOpen) positionRoyalPopoverFallback(picker);
      });
    },
    { passive: true }
  );

  // Outside click / Escape fallback when native popover is unsupported
  document.addEventListener('click', (e) => {
    royalDatePickers.forEach((picker, id) => {
      if (supportsPopoverNativeOrPolyfill(picker.popover) || !picker.isOpen) return;
      if (!picker.popover.contains(e.target) && !picker.trigger.contains(e.target)) {
        closeRoyalDatePicker(id);
      }
    });
  });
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
  ['atelier-prefs-popover', 'rate-info-popover'].forEach((id) => {
    const pop = document.getElementById(id);
    if (pop?.matches?.(':popover-open')) {
      pop.hidePopover?.();
    }
  });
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
  let hadOpenPopoverOnPointerDown = false;
  dialog.addEventListener(
    'pointerdown',
    () => {
      hadOpenPopoverOnPointerDown = Boolean(
        dialog.querySelector('.royal-dp-popover:is(:popover-open, .\\:popover-open, .is-open)')
      );
    },
    true
  );
  dialog.addEventListener('cancel', (event) => {
    if (dialog.querySelector('.royal-dp-popover:is(:popover-open, .\\:popover-open, .is-open)')) {
      event.preventDefault();
      if (typeof closeAllRoyalDatePickers === 'function') closeAllRoyalDatePickers();
      return;
    }
    event.preventDefault();
    closeTopLayer(dialog);
  });
  dialog.addEventListener('click', (event) => {
    if (hadOpenPopoverOnPointerDown) {
      hadOpenPopoverOnPointerDown = false;
      return;
    }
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
  const triggerEl = el.dataset?.dpTrigger ? document.getElementById(el.dataset.dpTrigger) : null;
  const labelNode = el.labels?.[0] || triggerEl?.labels?.[0];
  const label = labelNode ? `${spokenText(labelNode)}: ` : '';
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
  const triggerEl = el.dataset?.dpTrigger ? document.getElementById(el.dataset.dpTrigger) : null;
  const dpField = el.closest?.('.royal-dp-field');
  if (triggerEl) triggerEl.setAttribute('aria-invalid', String(isInvalid));
  if (dpField) dpField.classList.toggle('is-invalid', isInvalid);
};

function applyCustomFieldValidity(el) {
  if (!el?.matches?.('input, select, textarea')) return;

  if (el.id === 'concierge-custom-date' || el.id === 'chk-pickup-date') {
    const todayIso = formatLocalIsoDate();
    el.dataset.minDate = todayIso;
    const errTextEl = document.getElementById(
      el.id === 'chk-pickup-date' ? 'chk-pickup-error-text' : 'concierge-custom-date-error-text'
    );
    const defaultMsg = t(el.id === 'chk-pickup-date' ? 'checkout.pickupError' : 'concierge.dateRequiredError');

    if (el.value) {
      const dt = parseLocalIsoDate(el.value);
      if (!dt || el.value < todayIso) {
        const msg = t('concierge.datePastError');
        el.setCustomValidity(msg);
        if (errTextEl) errTextEl.textContent = msg;
      } else if (window.MaisonBooking?.isClosedDate?.(el.value)) {
        const msg = t('concierge.dateSundayError');
        el.setCustomValidity(msg);
        if (errTextEl) errTextEl.textContent = msg;
      } else {
        el.setCustomValidity('');
        if (errTextEl) errTextEl.textContent = defaultMsg;
      }
    } else {
      el.setCustomValidity('');
      if (errTextEl) errTextEl.textContent = defaultMsg;
    }
    return;
  }

  if (el.id === 'concierge-phone' || el.id === 'chk-phone') {
    const digits = el.value.replace(/\D/g, '');
    if (el.value.length > 0 && digits.length < 7) {
      el.setCustomValidity(t(el.id === 'chk-phone' ? 'checkout.phoneError' : 'concierge.phoneError'));
    } else {
      el.setCustomValidity('');
    }
    return;
  }

  if (el.id === 'concierge-name' || el.id === 'chk-name' || el.id === 'chk-address') {
    const minLen = Number(el.getAttribute('minlength') || 1);
    if (el.value.length > 0 && el.value.trim().length < minLen) {
      const key =
        el.id === 'concierge-name'
          ? 'concierge.nameError'
          : el.id === 'chk-name'
            ? 'checkout.nameError'
            : 'checkout.addressError';
      el.setCustomValidity(t(key));
    } else {
      el.setCustomValidity('');
    }
  }
}

function initAccessibleValidation() {
  getAnnouncer();
  document.querySelectorAll('input, select, textarea').forEach((el) => {
    applyCustomFieldValidity(el);
    syncAria(el);
  });

  const dirtyFallback = new WeakMap();

  document.addEventListener(
    'blur',
    (e) => {
      const el = e.target;
      if (!el?.matches?.('input, select, textarea')) return;
      applyCustomFieldValidity(el);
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
    applyCustomFieldValidity(el);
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
      applyCustomFieldValidity(el);
      if ((el.type === 'date' || el.classList.contains('royal-dp-value')) && el.value && !el.validity.valid) {
        el.classList.add('user-invalid-fallback');
      } else if (el.classList.contains('user-invalid-fallback') && el.validity.valid) {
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
      applyCustomFieldValidity(el);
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
          el.setCustomValidity?.('');
          applyCustomFieldValidity(el);
          el.classList?.remove('user-invalid-fallback');
          dirtyFallback.delete(el);
          syncAria(el);
        });
        if (typeof syncAllRoyalDatePickers === 'function') {
          syncAllRoyalDatePickers();
        }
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
    applyCustomFieldValidity(el);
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
    const focusTarget = firstInvalid.dataset?.dpTrigger
      ? document.getElementById(firstInvalid.dataset.dpTrigger) || firstInvalid
      : firstInvalid;
    focusTarget.focus();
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
  activeHouse: 'maison',
  category: 'all',
  onlyReady: false,
  texture: 'all',
  search: '',
  sort: 'featured',
  cosmeticsFilter: 'all',
  deliverWithAppointment: true,
  selectedDurations: {},
  selectedSwatches: {},
  journalCategory: 'all',
  journalHouse: 'all',
  articleReaderScope: 'all',
  activeArticleId: null,
  activeAppointmentRecord: null,
  activeReceiptRecord: null,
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
    presetNote: null,
    notesEdited: false,
  },
  booking: {
    serviceId: 'massage-relax',
    durationMin: 60,
    zoneId: 'uvero-alto',
    dateIso: '',
    startMin: null,
    slotPeriod: '',
    address: '',
    intakePressure: 'medium',
    intakeNotes: '',
  },
  checkoutStep: 1,
  checkoutBankId: 'popular',
  checkoutProof: null,
  checkoutTransferRef: '',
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
   Helpers de Animaciones, Skeletons Semánticos y Carga Progresiva de Imágenes
   ========================================================================== */
const _skeletonLastStatus = new WeakMap();
const _MEDIA_FRAME_SELECTOR = [
  '.hub-service-card__media',
  '.hub-boutique-card__media',
  '.service-card__media',
  '.cosmetic-card__media',
  '.lookbook-plate__media',
  '.journal-card__media',
  '.journal-feature__media',
  '.house-hero__media',
  '.alexa-editorial-band__media',
  '.qv-gallery__main',
  '.reader-hero',
  '.seo-hero__media',
].join(',');

function setContainerSkeletonState(container, statusEl, isLoading, message = '') {
  if (!container) return;
  if (isLoading) {
    container.classList.add('skeleton');
    container.setAttribute('aria-busy', 'true');
    container.setAttribute('inert', '');
    container.setAttribute('aria-hidden', 'true');
    if (statusEl && message) {
      window.setTimeout(() => {
        if (!container.hasAttribute('aria-busy')) return;
        const prev = _skeletonLastStatus.get(statusEl) || '';
        const next = message === prev ? `${message}\u00A0` : message;
        _skeletonLastStatus.set(statusEl, next);
        statusEl.textContent = next;
      }, 100);
    }
  } else {
    container.classList.remove('skeleton');
    container.removeAttribute('aria-busy');
    container.removeAttribute('inert');
    container.removeAttribute('aria-hidden');
    if (statusEl) {
      statusEl.textContent = '';
    }
  }
}

function hydrateProgressiveMedia(root = document) {
  if (!root || !root.querySelectorAll) return;
  const frames = root.matches?.(_MEDIA_FRAME_SELECTOR)
    ? [root, ...root.querySelectorAll(_MEDIA_FRAME_SELECTOR)]
    : [...root.querySelectorAll(_MEDIA_FRAME_SELECTOR)];

  frames.forEach((frame) => {
    const img = frame.querySelector('img');
    if (!img) return;
    if (img.dataset.mediaBound === '1' && frame.dataset.mediaState === 'loaded') return;

    const markLoaded = () => {
      if (frame.dataset.mediaState === 'loaded') return;
      frame.dataset.mediaState = 'loaded';
    };

    if (img.complete && img.naturalWidth > 0) {
      markLoaded();
      return;
    }

    frame.dataset.mediaState = 'loading';
    if (img.dataset.mediaBound === '1') return;
    img.dataset.mediaBound = '1';

    const finish = () => {
      if (typeof img.decode === 'function' && img.naturalWidth > 0) {
        img.decode().catch(() => {}).finally(markLoaded);
      } else {
        markLoaded();
      }
    };

    img.addEventListener('load', finish, { once: true });
    img.addEventListener('error', markLoaded, { once: true });
    window.setTimeout(markLoaded, 2500);
  });
}

function stampStagger(container, selector) {
  if (!container) return;
  if (!window.matchMedia?.('(prefers-reduced-motion: no-preference)')?.matches) return;
  const items = [...container.querySelectorAll(selector)];
  items.forEach((el, idx) => {
    el.style.setProperty('--stagger-i', String(Math.min(idx, 9)));
    el.classList.remove('motion-stagger-item');
    // Restart animation cleanly for newly filtered grids
    void el.offsetWidth;
    el.classList.add('motion-stagger-item');
  });
}

function runGridTransition(updateFn) {
  const canVt =
    typeof document.startViewTransition === 'function' &&
    window.matchMedia?.('(prefers-reduced-motion: no-preference)')?.matches;
  if (!canVt) {
    updateFn();
    return;
  }
  try {
    document.startViewTransition({ update: updateFn, types: ['grid'] });
  } catch {
    updateFn();
  }
}

let _lastRenderedBagCount = null;
function triggerBagBadgePop(nextCount) {
  const prev = _lastRenderedBagCount;
  _lastRenderedBagCount = nextCount;
  if (prev === null || nextCount <= prev) return;
  if (!window.matchMedia?.('(prefers-reduced-motion: no-preference)')?.matches) return;
  const badge = document.getElementById('bag-count');
  if (!badge) return;
  badge.classList.remove('is-badge-pop');
  void badge.offsetWidth;
  badge.classList.add('is-badge-pop');
}

let _scrollRevealObserver = null;
function observeScrollReveals(root = document) {
  if (typeof CSS !== 'undefined' && CSS.supports?.('(animation-timeline: view()) and (animation-range: entry)')) {
    return;
  }
  if (!window.matchMedia?.('(prefers-reduced-motion: no-preference)')?.matches) return;
  if (!('IntersectionObserver' in window)) return;

  if (!_scrollRevealObserver) {
    _scrollRevealObserver = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-revealed');
            obs.unobserve(entry.target);
          }
        });
      },
      { rootMargin: '0px 0px -8% 0px', threshold: 0.05 }
    );
  }

  root.querySelectorAll('.reveal-on-scroll').forEach((el) => {
    if (el.classList.contains('is-revealed')) return;
    el.classList.add('is-reveal-pending');
    _scrollRevealObserver.observe(el);
  });
}

let _lastPulsedSlotKey = '';
function pulseBookingSelectionBar(key) {
  if (!key || key === _lastPulsedSlotKey) return;
  _lastPulsedSlotKey = key;
  const bar = document.getElementById('booking-selection-bar');
  if (!bar) return;
  if (!window.matchMedia?.('(prefers-reduced-motion: no-preference)')?.matches) return;
  bar.classList.remove('is-slot-pulse');
  void bar.offsetWidth;
  bar.classList.add('is-slot-pulse');
}

/* ==========================================================================
   Capítulo II — Catálogo Editorial (.lookbook-grid)
   ========================================================================== */
const CATEGORY_LABEL_KEYS = {
  all: 'catalog.tabAll',
  'pelucas-hd': 'catalog.tabWigs',
  bob: 'catalog.tabBob',
  extensiones: 'catalog.tabExtensions',
};

const TEXTURE_LABEL_KEYS = {
  all: 'catalog.texAll',
  'Body Wave': 'catalog.texBodyWave',
  Lacio: 'catalog.texStraight',
  'Deep Wave': 'catalog.texDeepWave',
  Balayage: 'catalog.texBalayage',
};

function getCategoryLabel(cat = state.category) {
  return t(CATEGORY_LABEL_KEYS[cat] || 'catalog.tabAll');
}

function getTextureLabel(tex = state.texture) {
  return t(TEXTURE_LABEL_KEYS[tex] || 'catalog.texAll');
}

function productMatchesSearch(p, q) {
  if (!q) return true;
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
  return hay.includes(q);
}

function matchesProduct(p, overrides = {}) {
  const category = overrides.category !== undefined ? overrides.category : state.category;
  const onlyReady = overrides.onlyReady !== undefined ? overrides.onlyReady : state.onlyReady;
  const texture = overrides.texture !== undefined ? overrides.texture : state.texture;
  const searchRaw = overrides.search !== undefined ? overrides.search : state.search;
  const q = searchRaw.trim().toLowerCase();

  if (category !== 'all' && p.category !== category) return false;
  if (onlyReady && p.availability !== 'inmediata') return false;
  if (texture !== 'all' && p.texture !== texture) return false;
  if (q && !productMatchesSearch(p, q)) return false;
  return true;
}

function countMatching(overrides = {}) {
  return PRODUCTS.reduce((acc, p) => acc + (matchesProduct(p, overrides) ? 1 : 0), 0);
}

function getFilteredProducts() {
  const list = PRODUCTS.filter((p) => matchesProduct(p));

  if (state.sort === 'price-asc') {
    list.sort((a, b) => getProductMinPrice(a) - getProductMinPrice(b));
  } else if (state.sort === 'price-desc') {
    list.sort((a, b) => getProductMinPrice(b) - getProductMinPrice(a));
  }
  return list;
}

function reconcileFiltersAfterCategoryChange() {
  if (countMatching() > 0) return;

  const catLabel = getCategoryLabel(state.category);
  if (state.texture !== 'all' && countMatching({ texture: 'all' }) > 0) {
    state.texture = 'all';
    showToast(t('catalog.autoAdjustedTexture', { category: catLabel }));
    return;
  }

  if (state.onlyReady && countMatching({ onlyReady: false }) > 0) {
    state.onlyReady = false;
    showToast(t('catalog.autoAdjustedReady', { category: catLabel }));
    return;
  }

  if ((state.texture !== 'all' || state.onlyReady) && countMatching({ texture: 'all', onlyReady: false }) > 0) {
    state.texture = 'all';
    state.onlyReady = false;
    showToast(t('catalog.autoAdjustedTexture', { category: catLabel }));
  }
}

function renderActiveFilterCombo() {
  const comboEl = document.getElementById('active-filter-combo');
  if (!comboEl) return;

  const chips = [];
  if (state.category !== 'all') {
    chips.push({ type: 'category', label: getCategoryLabel(state.category) });
  }
  if (state.onlyReady) {
    chips.push({ type: 'onlyReady', label: t('catalog.readyToggle') });
  }
  if (state.texture !== 'all') {
    chips.push({ type: 'texture', label: getTextureLabel(state.texture) });
  }
  const qTrim = state.search.trim();
  if (qTrim) {
    chips.push({ type: 'search', label: t('catalog.searchChipPrefix', { q: qTrim }) });
  }

  if (chips.length === 0) {
    comboEl.hidden = true;
    comboEl.innerHTML = '';
    return;
  }

  comboEl.hidden = false;
  comboEl.innerHTML =
    chips
      .map(
        (c) => `
          <button
            type="button"
            class="filter-combo__chip"
            data-clear-filter="${escapeHtml(c.type)}"
            aria-label="${escapeHtml(t('catalog.removeFilterAria', { label: c.label }))}"
          >
            <span>${escapeHtml(c.label)}</span>
            <span class="filter-combo__x" aria-hidden="true">&times;</span>
          </button>
        `
      )
      .join('<span class="filter-combo__plus" aria-hidden="true">+</span>') +
    `<button type="button" class="filter-combo__clear" data-clear-filter="all">${escapeHtml(t('catalog.clearAllFilters'))}</button>`;
}

function syncFacetedFilters() {
  const categoryCounts = {
    all: PRODUCTS.length,
    'pelucas-hd': PRODUCTS.filter((p) => p.category === 'pelucas-hd').length,
    bob: PRODUCTS.filter((p) => p.category === 'bob').length,
    extensiones: PRODUCTS.filter((p) => p.category === 'extensiones').length,
  };
  Object.entries(categoryCounts).forEach(([key, count]) => {
    const el = document.querySelector(`[data-count-for="${key}"]`);
    if (el) el.textContent = String(count);
  });

  document.querySelectorAll('#category-tabs .silk-tab').forEach((btn) => {
    btn.setAttribute('aria-pressed', String(btn.dataset.category === state.category));
  });

  const readyBtn = document.getElementById('ready-only-toggle');
  const readyCount = countMatching({ onlyReady: true });
  const readyCountEl = document.querySelector('[data-ready-count]');
  if (readyCountEl) readyCountEl.textContent = String(readyCount);
  if (readyBtn) {
    const readyDisabled = readyCount === 0 && !state.onlyReady;
    readyBtn.disabled = readyDisabled;
    readyBtn.setAttribute('aria-checked', String(Boolean(state.onlyReady)));
    if (readyDisabled) {
      readyBtn.setAttribute('title', t('catalog.readyUnavailable'));
    } else {
      readyBtn.removeAttribute('title');
    }
  }

  document.querySelectorAll('#texture-pills .texture-link').forEach((btn) => {
    const tex = btn.dataset.texture;
    const active = tex === state.texture;
    const count = countMatching({ texture: tex });
    const countEl = btn.querySelector('[data-tex-count]');
    if (countEl) countEl.textContent = String(count);

    const disabled = tex !== 'all' && count === 0 && !active;
    btn.disabled = disabled;
    btn.setAttribute('aria-pressed', String(active));
    if (disabled) {
      btn.setAttribute('title', t('catalog.unavailableCombo'));
    } else {
      btn.removeAttribute('title');
    }
  });

  const searchClearBtn = document.getElementById('catalog-search-clear');
  if (searchClearBtn) {
    searchClearBtn.hidden = !state.search.trim();
  }

  renderActiveFilterCombo();
}

function updateCategoryCounts() {
  syncFacetedFilters();
}

function syncFilterButtons() {
  syncFacetedFilters();
}

function renderCatalog() {
  const grid = document.getElementById('product-grid');
  const statusEl = document.getElementById('catalog-status');
  if (!grid || !statusEl) return;

  syncFacetedFilters();

  const items = getFilteredProducts();
  statusEl.textContent =
    items.length === 1
      ? t('catalog.statusSingular')
      : t('catalog.statusPlural', { count: items.length });

  setContainerSkeletonState(grid, document.getElementById('maison-loading-status'), false);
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
      state.onlyReady = false;
      state.texture = 'all';
      state.search = '';
      state.sort = 'featured';
      const searchEl = document.getElementById('catalog-search');
      const sortEl = document.getElementById('catalog-sort');
      if (searchEl) searchEl.value = '';
      if (sortEl) sortEl.value = 'featured';
      renderCatalog();
    });
    return;
  }

  const showAtelierCard =
    state.category === 'all' && !state.onlyReady && state.texture === 'all' && !state.search.trim();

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
            <button type="button" class="editorial-action" data-concierge-preset="atelier">
              <span>${escapeHtml(t('catalog.atelierCta'))}</span>
              <span class="editorial-action__diamond" aria-hidden="true">◇</span>
            </button>
          </div>
        </article>
      `
    : '';

  grid.innerHTML =
    items
      .map((raw) => {
        const p = getLocalizedProduct(raw);
        const minPrice = getProductMinPrice(p);
        const deposit = calcDeposit(minPrice);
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
          <h3 class="lookbook-plate__title">${escapeHtml(p.name)}</h3>
          <p class="lookbook-plate__specs">${escapeHtml(p.laceSpec)} · ${escapeHtml(p.lengths[0].label)} ${escapeHtml(t('catalog.rangePrep'))} ${escapeHtml(p.lengths[p.lengths.length - 1].label)}</p>
          <div class="lookbook-plate__shades">
            ${shadeJewels}
            <span class="lookbook-plate__shades-label">${escapeHtml(shadeText)}</span>
          </div>
          <div class="lookbook-plate__footer">
            <div class="lookbook-plate__price-row">
              <span class="lookbook-plate__price"><span>${escapeHtml(t('catalog.fromPrefix'))}</span> ${formatDualPriceHtml(minPrice, 'inline')}</span>
              <span class="lookbook-plate__deposit">${escapeHtml(t('catalog.depositPrefix'))} ${escapeHtml(formatPrice(deposit))}</span>
            </div>
            <div class="lookbook-plate__actions">
              <button type="button" class="lookbook-plate__link" data-open-qv="${escapeHtml(p.id)}" data-mode="compra">${escapeHtml(t('catalog.btnCustomize'))}</button>
              <span class="lookbook-plate__action-sep" aria-hidden="true">·</span>
              <button type="button" class="lookbook-plate__link" data-open-qv="${escapeHtml(p.id)}" data-mode="reserva">${escapeHtml(t('catalog.btnReserve'))}</button>
            </div>
          </div>
        </article>
      `;
      })
      .join('') + atelierCardHtml;
  hydrateProgressiveMedia(grid);
  stampStagger(grid, '.lookbook-plate');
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
  const balance = calcBalance(unitPrice, dueToday);
  const balanceDop = state.quickView.mode === 'reserva' ? calcDopBalance(unitPrice, dueToday) : 0;
  return { product, lengthObj, densityObj, shadeObj, unitPrice, dueToday, balance, balanceDop };
}

function renderQuickView() {
  const data = getQuickViewComputed();
  if (!data) return;
  const { product, lengthObj, densityObj, shadeObj, unitPrice, dueToday, balance, balanceDop } = data;

  const dialog = document.getElementById('product-dialog');
  const activeEl = document.activeElement;
  let focusSelector = null;
  if (dialog && activeEl && dialog.contains(activeEl)) {
    if (activeEl.dataset.qvLength !== undefined) {
      focusSelector = `[data-qv-length="${CSS.escape(activeEl.dataset.qvLength)}"]`;
    } else if (activeEl.dataset.qvDensity !== undefined) {
      focusSelector = `[data-qv-density="${CSS.escape(activeEl.dataset.qvDensity)}"]`;
    } else if (activeEl.dataset.qvShade !== undefined) {
      focusSelector = `[data-qv-shade="${CSS.escape(activeEl.dataset.qvShade)}"]`;
    }
  }

  document.getElementById('qv-category').textContent = `${product.categoryLabel} · ${product.textureLabel}`;
  document.getElementById('qv-title').textContent = product.name;
  document.getElementById('qv-desc').textContent = product.description;

  const img = document.getElementById('qv-image');
  img.src = product.image;
  img.alt = product.alt;

  const isReserve = state.quickView.mode === 'reserva';
  document.getElementById('qv-mode-buy').setAttribute('aria-pressed', String(!isReserve));
  document.getElementById('qv-mode-reserve').setAttribute('aria-pressed', String(isReserve));
  const payNoteEl = document.getElementById('qv-payment-note');
  if (payNoteEl) {
    payNoteEl.textContent = isReserve ? t('qv.paymentNoteReserve') : t('qv.paymentNoteBuy');
  }

  const lengthsEl = document.getElementById('qv-lengths');
  const lengthHasLongLabels = product.lengths.some((l) => l.label.length > 5);
  const lengthCols = lengthHasLongLabels ? 2 : Math.min(product.lengths.length, 5);
  lengthsEl.style.setProperty('--opt-cols', String(lengthCols));
  lengthsEl.dataset.chipCount = String(product.lengths.length);
  document.getElementById('qv-length-note').textContent =
    lengthObj.delta === 0
      ? `${lengthObj.label} · ${t('qv.baseLabel')}`
      : `${lengthObj.label} · ${formatDeltaPriceShort(lengthObj.delta)}`;
  lengthsEl.innerHTML = product.lengths
    .map(
      (len, idx) => `
      <button type="button" class="opt-tile" data-qv-length="${idx}" aria-pressed="${idx === state.quickView.lengthIndex}">
        <span>${escapeHtml(len.label)}</span>
      </button>
    `
    )
    .join('');

  const splitEl = document.getElementById('qv-split-options');
  if (splitEl) {
    splitEl.classList.toggle(
      'qv-split-options--dual',
      product.densities.length <= 2 && product.shades.length <= 2
    );
  }

  const densitiesEl = document.getElementById('qv-densities');
  densitiesEl.style.setProperty('--opt-cols', String(Math.min(product.densities.length, 3)));
  densitiesEl.dataset.chipCount = String(product.densities.length);
  document.getElementById('qv-density-note').textContent =
    densityObj.delta === 0 ? t('qv.baseLabel') : formatDeltaPriceShort(densityObj.delta);
  densitiesEl.innerHTML = product.densities
    .map(
      (den, idx) => `
      <button type="button" class="opt-tile" data-qv-density="${idx}" aria-pressed="${idx === state.quickView.densityIndex}">
        <span>${escapeHtml(den.label)}</span>
      </button>
    `
    )
    .join('');

  const shadesEl = document.getElementById('qv-shades');
  shadesEl.style.setProperty('--opt-cols', String(Math.min(product.shades.length, 3)));
  shadesEl.dataset.chipCount = String(product.shades.length);
  document.getElementById('qv-shade-note').textContent = shadeObj.name;
  shadesEl.innerHTML = product.shades
    .map(
      (sh, idx) => `
      <button type="button" class="opt-tile opt-tile--tone" data-qv-shade="${idx}" aria-pressed="${idx === state.quickView.shadeIndex}">
        <span class="shade-jewel shade-jewel--sq" style="background-color:${escapeHtml(sh.hex)}" aria-hidden="true"></span>
        <span>${escapeHtml(sh.name)}</span>
      </button>
    `
    )
    .join('');

  document.getElementById('qv-total-price').innerHTML = formatDualPriceHtml(unitPrice, 'inline');
  const balanceRow = document.getElementById('qv-balance-row');
  const buyNowLabel = document.getElementById('qv-buy-now-label');
  if (isReserve) {
    balanceRow.hidden = false;
    document.getElementById('qv-balance-due').innerHTML = formatDualPriceHtml(balance, 'inline', balanceDop);
    document.getElementById('qv-due-label').textContent = t('qv.dueTodayReserve');
    if (buyNowLabel) buyNowLabel.textContent = t('qv.reserveNow');
  } else {
    balanceRow.hidden = true;
    document.getElementById('qv-due-label').textContent = t('qv.dueTodayBuy');
    if (buyNowLabel) buyNowLabel.textContent = t('qv.buyNow');
  }
  document.getElementById('qv-due-today').innerHTML = formatDualPriceHtml(dueToday, 'hero');

  const activeCapSpec =
    Array.isArray(product.capSpecs) && product.capSpecs[state.quickView.densityIndex]
      ? product.capSpecs[state.quickView.densityIndex]
      : product.capSpec;

  document.getElementById('qv-specs-list').innerHTML = `
    <div><strong>${escapeHtml(t('qv.specLace'))}</strong>${escapeHtml(product.laceSpec)}</div>
    <div><strong>${escapeHtml(t('qv.specCap'))}</strong>${escapeHtml(activeCapSpec)}</div>
    <div><strong>${escapeHtml(t('qv.specGrade'))}</strong>${escapeHtml(product.hairGrade)}</div>
    <div><strong>${escapeHtml(t('qv.specLifespan'))}</strong>${escapeHtml(product.lifespan)}</div>
  `;

  if (focusSelector && dialog) {
    dialog.querySelector(focusSelector)?.focus({ preventScroll: true });
  }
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
  const qvDlg = document.getElementById('product-dialog');
  hydrateProgressiveMedia(qvDlg);
  openTopLayer(qvDlg);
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
  let productCount = 0;
  let appointmentCount = 0;
  let travelFeeTotal = 0;
  const seenTravelKeys = new Set();

  for (const item of state.bag) {
    const kind = item.kind || 'product';
    if (kind === 'appointment') {
      const unitPrice = Number(item.unitPrice) || 0;
      const lineDue = calcDeposit(unitPrice);
      const travelKey = `${item.dateIso || ''}|${item.zoneId || ''}`;
      if (!seenTravelKeys.has(travelKey)) {
        seenTravelKeys.add(travelKey);
        travelFeeTotal += Number(item.travelFeeUsd) || 0;
      }
      appointmentCount += 1;
      itemCount += 1;
      totalValue += unitPrice;
      dueToday += lineDue;
    } else {
      const house = item.house || 'hair';
      const qty = item.qty || 1;
      const unitPrice = Number(item.unitPrice) || 0;
      const lineTotal = unitPrice * qty;
      const isReserve = house === 'hair' && item.mode === 'reserva';
      const lineDue = isReserve ? calcDeposit(unitPrice) * qty : lineTotal;
      productCount += qty;
      itemCount += qty;
      totalValue += lineTotal;
      dueToday += lineDue;
    }
  }

  if (travelFeeTotal > 0) {
    totalValue += travelFeeTotal;
    dueToday += calcDeposit(travelFeeTotal);
  }

  const balanceDue = calcBalance(totalValue, dueToday);
  const balanceDop = dueToday < totalValue ? calcDopBalance(totalValue, dueToday) : 0;
  const hasProducts = productCount > 0;
  const hasAppointments = appointmentCount > 0;

  return {
    itemCount,
    productCount,
    appointmentCount,
    hasProducts,
    hasAppointments,
    travelFeeTotal,
    totalValue,
    dueToday,
    balanceDue,
    balanceDop,
  };
}

function persistBag() {
  saveJson(STORAGE_KEYS.bag, state.bag);
}

function renderBagItemCard(rawItem, idx) {
  const item = getLocalizedBagItemDisplay(rawItem);
  const kind = item.kind || 'product';

  if (kind === 'appointment') {
    const unitPrice = Number(item.unitPrice) || 0;
    const deposit = calcDeposit(unitPrice);
    const metaParts = [
      item.dateDisplay,
      item.timeLabel,
      item.durationMin ? `${item.durationMin} ${t('bag.durationUnit')}` : '',
      item.zoneLabel ? `${t('bag.zonePrefix')} ${item.zoneLabel}` : '',
    ].filter(Boolean);
    const travelText =
      Number(item.travelFeeUsd) > 0
        ? `${t('bag.travelFeeLabel')}: ${formatPrice(item.travelFeeUsd)}`
        : t('bag.travelIncluded');
    const nightPillHtml =
      Number(item.nightSurchargeUsd) > 0
        ? `<span class="bag-pill bag-pill--night">🌙 ${escapeHtml(t('bag.nightBadge', { fee: formatPrice(item.nightSurchargeUsd) }))}</span>`
        : '';

    return `
      <article class="bag-item bag-item--appointment">
        <img class="bag-item__img" src="${escapeHtml(item.image)}" alt="${escapeHtml(item.name)}" fetchpriority="low" width="74" height="98">
        <div>
          <h3 class="bag-item__title">${escapeHtml(item.name)}</h3>
          <p class="bag-item__meta">${escapeHtml(metaParts.join(' · '))}</p>
          <div style="display:flex; flex-wrap:wrap; gap:0.35rem; margin-bottom:0.55rem;">
            <span class="bag-pill">${escapeHtml(t('bag.depositBadge'))}</span>
            <span class="bag-pill">${escapeHtml(travelText)}</span>
            ${nightPillHtml}
          </div>
          ${item.address ? `<p class="bag-item__meta" style="margin-bottom:0.5rem;">${escapeHtml(item.address)}</p>` : ''}
          <div class="bag-item__controls">
            <button type="button" class="remove-link" data-bag-remove="${idx}">${escapeHtml(t('bag.removeApptBtn'))}</button>
            <div class="bag-item__price">
              <strong>${escapeHtml(t('bag.todayPrefix'))} ${escapeHtml(formatPrice(deposit))}</strong>
              <small>${escapeHtml(t('bag.totalPrefix'))} ${escapeHtml(formatPrice(unitPrice))}</small>
            </div>
          </div>
        </div>
      </article>
    `;
  }

  const house = item.house || 'hair';
  const qty = item.qty || 1;
  const lineTotal = item.unitPrice * qty;

  if (house === 'cosmetics') {
    return `
      <article class="bag-item">
        <img class="bag-item__img" src="${escapeHtml(item.image)}" alt="${escapeHtml(item.name)}" fetchpriority="low" width="74" height="98">
        <div>
          <h3 class="bag-item__title">${escapeHtml(item.name)}</h3>
          ${item.variantLabel ? `<p class="bag-item__meta">${escapeHtml(item.variantLabel)}</p>` : ''}
          <div style="margin-bottom:0.55rem;">
            <span class="bag-pill">${escapeHtml(t('bag.fullPayCosmetic'))}</span>
          </div>
          <div class="bag-item__controls">
            <div class="qty-stepper">
              <button type="button" data-bag-qty="-1" data-bag-idx="${idx}" aria-label="${escapeHtml(t('aria.decQty'))}">−</button>
              <span>${qty}</span>
              <button type="button" data-bag-qty="1" data-bag-idx="${idx}" aria-label="${escapeHtml(t('aria.incQty'))}">+</button>
            </div>
            <div class="bag-item__price">
              <strong>${escapeHtml(t('bag.todayPrefix'))} ${escapeHtml(formatPrice(lineTotal))}</strong>
              <small>${escapeHtml(t('bag.fullPayLabel'))}</small>
            </div>
          </div>
          <div style="margin-top:0.45rem;">
            <button type="button" class="remove-link" data-bag-remove="${idx}">${escapeHtml(t('bag.removeBtn'))}</button>
          </div>
        </div>
      </article>
    `;
  }

  const lineDue = item.mode === 'reserva' ? calcDeposit(item.unitPrice) * qty : lineTotal;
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
            <span>${qty}</span>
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
}

function renderBag() {
  const totals = getBagTotals();
  const bagCountEl = document.getElementById('bag-count');
  const bagSubEl = document.getElementById('bag-subtitle');
  if (bagCountEl) bagCountEl.textContent = String(totals.itemCount);
  triggerBagBadgePop(totals.itemCount);
  if (bagSubEl) {
    bagSubEl.textContent =
      totals.itemCount === 1
        ? t('bag.subUnifiedSingular')
        : t('bag.subUnifiedPlural', { count: totals.itemCount });
  }

  const bagDialog = document.getElementById('bag-dialog');
  const bagBody = document.getElementById('bag-body');
  const bagFooter = document.getElementById('bag-footer');
  const synergyWrap = document.getElementById('bag-synergy-wrap');
  const bundleCheckbox = document.getElementById('bag-bundle-checkbox');

  const activeEl = document.activeElement;
  let focusCtx = null;
  if (bagDialog?.open && bagBody && activeEl && bagBody.contains(activeEl)) {
    if (activeEl.dataset.bagMode !== undefined) {
      focusCtx = { type: 'mode', val: activeEl.dataset.bagMode, idx: Number(activeEl.dataset.bagIdx) };
    } else if (activeEl.dataset.bagQty !== undefined) {
      focusCtx = { type: 'qty', val: activeEl.dataset.bagQty, idx: Number(activeEl.dataset.bagIdx) };
    } else if (activeEl.dataset.bagRemove !== undefined) {
      focusCtx = { type: 'remove', idx: Number(activeEl.dataset.bagRemove) };
    }
  }

  if (state.bag.length === 0) {
    if (bagFooter) bagFooter.hidden = true;
    if (synergyWrap) synergyWrap.hidden = true;
    bagBody.innerHTML = `
      <div class="bag-empty">
        <span class="brand-medallion brand-medallion--lg" style="margin:0 auto 1rem;">
          <img src="assets/logo-medallion.jpg" alt="" width="1024" height="1024">
        </span>
        <h3>${escapeHtml(t('bag.emptyTitle'))}</h3>
        <p style="color:var(--ink-secondary); margin:0 0 1.4rem;">${escapeHtml(t('bag.emptyUnifiedDesc'))}</p>
        <button id="bag-browse-btn" type="button" class="royal-plaque royal-plaque--sm">
          <span>${escapeHtml(t('bag.emptyUnifiedBtn'))}</span>
          <span class="royal-plaque__ornament" aria-hidden="true">◆</span>
        </button>
      </div>
    `;
    document.getElementById('bag-browse-btn')?.addEventListener('click', () => {
      closeTopLayer(bagDialog);
      navigateToHouse('maison');
    });
    if (focusCtx && bagDialog?.open) {
      document.getElementById('bag-browse-btn')?.focus({ preventScroll: true });
    }
    return;
  }

  if (bagFooter) bagFooter.hidden = false;
  if (synergyWrap) {
    synergyWrap.hidden = !(totals.hasProducts && totals.hasAppointments);
  }
  if (bundleCheckbox) {
    bundleCheckbox.checked = Boolean(state.deliverWithAppointment);
  }

  const productEntries = [];
  const apptEntries = [];
  state.bag.forEach((rawItem, idx) => {
    if ((rawItem.kind || 'product') === 'appointment') {
      apptEntries.push({ rawItem, idx });
    } else {
      productEntries.push({ rawItem, idx });
    }
  });

  const showGroupHeaders = productEntries.length > 0 && apptEntries.length > 0;
  let bodyHtml = '';
  if (productEntries.length > 0) {
    if (showGroupHeaders) {
      bodyHtml += `<h4 class="bag-section-heading">${escapeHtml(t('bag.productsHeading'))}</h4>`;
    }
    bodyHtml += `<div class="bag-list">${productEntries
      .map(({ rawItem, idx }) => renderBagItemCard(rawItem, idx))
      .join('')}</div>`;
  }
  if (apptEntries.length > 0) {
    if (showGroupHeaders) {
      bodyHtml += `<h4 class="bag-section-heading">${escapeHtml(t('bag.appointmentsHeading'))}</h4>`;
    }
    bodyHtml += `<div class="bag-list">${apptEntries
      .map(({ rawItem, idx }) => renderBagItemCard(rawItem, idx))
      .join('')}</div>`;
  }
  bagBody.innerHTML = bodyHtml;

  const totalsCard = bagFooter?.querySelector('.bag-totals');
  const balanceRow = document.getElementById('bag-balance-row');
  let travelRow = document.getElementById('bag-travel-row');
  if (totals.travelFeeTotal > 0) {
    if (!travelRow && totalsCard && balanceRow) {
      travelRow = document.createElement('div');
      travelRow.id = 'bag-travel-row';
      travelRow.className = 'atelier-summary-row';
      totalsCard.insertBefore(travelRow, balanceRow);
    }
    if (travelRow) {
      travelRow.hidden = false;
      travelRow.innerHTML = `<span>${escapeHtml(t('checkout.travelFeeLine'))}</span><span class="qv-summary-val">${escapeHtml(formatPrice(totals.travelFeeTotal))}</span>`;
    }
  } else if (travelRow) {
    travelRow.hidden = true;
  }

  document.getElementById('bag-total-value').innerHTML = formatDualPriceHtml(totals.totalValue, 'inline');
  if (totals.balanceDue > 0) {
    balanceRow.hidden = false;
    document.getElementById('bag-balance-value').innerHTML = formatDualPriceHtml(
      totals.balanceDue,
      'inline',
      totals.balanceDop
    );
  } else {
    balanceRow.hidden = true;
  }
  document.getElementById('bag-due-value').innerHTML = formatDualPriceHtml(totals.dueToday, 'hero');

  if (focusCtx && bagDialog?.open) {
    const safeIdx = Math.min(focusCtx.idx, state.bag.length - 1);
    let targetEl = null;
    if (focusCtx.type === 'mode') {
      targetEl = bagBody.querySelector(
        `[data-bag-mode="${CSS.escape(focusCtx.val)}"][data-bag-idx="${safeIdx}"]`
      );
    } else if (focusCtx.type === 'qty') {
      targetEl = bagBody.querySelector(
        `[data-bag-qty="${CSS.escape(focusCtx.val)}"][data-bag-idx="${safeIdx}"]`
      );
    }
    if (!targetEl) {
      targetEl =
        bagBody.querySelector(`[data-bag-remove="${safeIdx}"]`) ||
        bagBody.querySelector(`[data-bag-qty="-1"][data-bag-idx="${safeIdx}"]`) ||
        bagBody.querySelector(`[data-bag-mode][data-bag-idx="${safeIdx}"]`);
    }
    targetEl?.focus({ preventScroll: true });
  }
}

/* ==========================================================================
   Capítulo III — Experiencia Privada Guiada en 4 Pasos (#concierge-wizard)
   ========================================================================== */
function getConciergeIntentLabel(intentKey = state.concierge.intentKey, fallback = state.concierge.intent) {
  if (intentKey === 'fitting') return t('concierge.intent1Canonical');
  if (intentKey === 'reserve') return t('concierge.intent2Canonical');
  if (intentKey === 'styling') return t('concierge.intent3Canonical');
  return fallback || t('concierge.intent1Canonical');
}

function getConciergeProductLabel(productId = state.concierge.productId, fallback = state.concierge.product) {
  if (productId === '__open__') {
    return t('concierge.openConsultValue');
  }
  if (productId) {
    const p = PRODUCTS.find((pr) => pr.id === productId);
    if (p) return getLocalizedProduct(p).name;
  }
  return fallback || t('concierge.openConsultValue');
}

function getConciergeDateDisplay(isoDate = state.concierge.date, fallbackLabel = state.concierge.dateLabel) {
  if (!isoDate) return fallbackLabel || '';
  const upcoming = getUpcomingOpenDates(10);
  const match = upcoming.find((d) => d.iso === isoDate);
  if (match) return match.label;
  return formatDisplayDateFromIso(isoDate) || fallbackLabel || isoDate;
}

function getConciergeTimeDisplay(slotKey = state.concierge.timeSlotKey, fallbackTime = state.concierge.time) {
  if (slotKey && /^slot[1-6]$/.test(slotKey)) {
    return t(`concierge.${slotKey}`);
  }
  return fallbackTime || '';
}

function resolveConciergePresetNote(preset) {
  if (!preset?.key) return '';
  if (preset.key === 'concierge.qvPresetNote' && preset.vars?.productId) {
    const raw = PRODUCTS.find((p) => p.id === preset.vars.productId);
    const loc = getLocalizedProduct(raw);
    if (!loc) return '';
    const length = loc.lengths[preset.vars.lengthIndex]?.label || loc.lengths[0]?.label || '';
    const density = loc.densities[preset.vars.densityIndex]?.label || loc.densities[0]?.label || '';
    const shade = loc.shades[preset.vars.shadeIndex]?.name || loc.shades[0]?.name || '';
    return t('concierge.qvPresetNote', {
      name: loc.name,
      length,
      density,
      shade,
    });
  }
  return t(preset.key, preset.vars || {});
}

function syncConciergeSelectionStates() {
  document.querySelectorAll('#concierge-step-1 [data-intent]').forEach((b) => {
    b.setAttribute('aria-pressed', String((b.dataset.intentKey || '') === state.concierge.intentKey && state.concierge.intentKey !== ''));
  });
  document.querySelectorAll('[data-concierge-piece]').forEach((b) => {
    b.setAttribute('aria-pressed', String((b.dataset.conciergePid || '') === state.concierge.productId && state.concierge.productId !== ''));
  });
  document.querySelectorAll('[data-date-slot]').forEach((b) => {
    b.setAttribute('aria-pressed', String(b.dataset.dateSlot === state.concierge.date && state.concierge.date !== ''));
  });
  const customInput = document.getElementById('concierge-custom-date');
  const nextConciergeDate = state.concierge.date || '';
  if (customInput && customInput.value !== nextConciergeDate) {
    customInput.value = nextConciergeDate;
  }
  syncRoyalDatePicker('concierge-custom-date');
  document.querySelectorAll('[data-time-slot]').forEach((b) => {
    const match = state.concierge.timeSlotKey
      ? b.dataset.slotKey === state.concierge.timeSlotKey
      : b.dataset.timeSlot === state.concierge.time && state.concierge.time !== '';
    b.setAttribute('aria-pressed', String(Boolean(match)));
  });
}

function renderConciergeSummaryRibbon() {
  const ribbon = document.getElementById('concierge-summary-ribbon');
  const confEl = document.getElementById('concierge-confirmation');
  if (!ribbon) return;

  if (state.concierge.step < 2 || (confEl && !confEl.hidden)) {
    ribbon.hidden = true;
    ribbon.innerHTML = '';
    return;
  }

  const parts = [
    `<strong>${escapeHtml(t('concierge.ribbonExp'))}</strong> ${escapeHtml(getConciergeIntentLabel())}`,
  ];
  if (state.concierge.step >= 3 || state.concierge.productId) {
    parts.push(`<strong>${escapeHtml(t('concierge.ribbonPiece'))}</strong> ${escapeHtml(getConciergeProductLabel())}`);
  }
  const dateDisplay = getConciergeDateDisplay();
  const timeDisplay = getConciergeTimeDisplay();
  if (dateDisplay || timeDisplay) {
    const dateTimeStr = dateDisplay && timeDisplay ? `${dateDisplay} (${timeDisplay})` : dateDisplay || timeDisplay;
    parts.push(`<strong>${escapeHtml(t('concierge.ribbonDate'))}</strong> ${escapeHtml(dateTimeStr)}`);
  }

  ribbon.hidden = false;
  ribbon.innerHTML = parts.join(' · ');
}

function renderConciergePieces() {
  const grid = document.getElementById('concierge-piece-grid');
  if (!grid) return;
  const piecesHtml = PRODUCTS.map((raw) => {
    const p = getLocalizedProduct(raw);
    const minPrice = getProductMinPrice(p);
    const isSelected = state.concierge.productId === p.id;
    return `
      <button type="button" class="piece-tile" data-concierge-piece="${escapeHtml(p.name)}" data-concierge-pid="${escapeHtml(p.id)}" aria-pressed="${isSelected}">
        <img src="${escapeHtml(p.image)}" alt="${escapeHtml(p.alt)}" loading="lazy" width="896" height="1200">
        <div class="piece-tile__info">
          <strong>${escapeHtml(p.name)}</strong>
          <span>${escapeHtml(t('concierge.fromPrefix'))} ${escapeHtml(formatPrice(minPrice))}</span>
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
    customInput.dataset.minDate = formatLocalIsoDate();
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

function syncConciergeBreadcrumbs(stepNum = state.concierge.step) {
  const customInput = document.getElementById('concierge-custom-date');
  if (customInput && customInput.value) {
    applyCustomFieldValidity(customInput);
  }
  const inputValid = !customInput || !customInput.value || customInput.checkValidity();
  if (!state.concierge.date || !state.concierge.time || !inputValid) {
    state.concierge.maxReached = Math.min(state.concierge.maxReached, 3);
  }

  document.querySelectorAll('#concierge-breadcrumbs .wizard-crumb').forEach((btn) => {
    const target = Number(btn.dataset.conciergeJump);
    const isCurrent = target === stepNum;
    const isUnreached = target > state.concierge.maxReached;
    btn.classList.toggle('is-current', isCurrent);
    btn.classList.toggle('is-completed', target < stepNum || (target <= state.concierge.maxReached && !isCurrent));
    btn.disabled = isUnreached;
    if (isUnreached) {
      btn.setAttribute('aria-disabled', 'true');
    } else {
      btn.removeAttribute('aria-disabled');
    }
    if (isCurrent) {
      btn.setAttribute('aria-current', 'step');
    } else {
      btn.removeAttribute('aria-current');
    }
  });
}

function validateConciergeStep3() {
  const customInput = document.getElementById('concierge-custom-date');
  const triggerBtn = document.getElementById('concierge-date-trigger');
  if (customInput) applyCustomFieldValidity(customInput);
  if (customInput && !customInput.checkValidity()) {
    state.concierge.maxReached = Math.min(state.concierge.maxReached, 3);
    if (state.concierge.step !== 3) {
      goToConciergeStep(3, { scroll: true, focus: false });
    } else {
      syncConciergeBreadcrumbs(3);
    }
    customInput.classList.add('user-invalid-fallback');
    syncAria(customInput, false);
    (triggerBtn || customInput).focus();
    announceError(customInput);
    return false;
  }
  if (!state.concierge.date) {
    state.concierge.maxReached = Math.min(state.concierge.maxReached, 3);
    if (state.concierge.step !== 3) {
      goToConciergeStep(3, { scroll: true, focus: false });
    } else {
      syncConciergeBreadcrumbs(3);
    }
    showToast(t('toast.selectDay'));
    if (customInput) {
      const msg = t('concierge.dateRequiredError');
      const errTextEl = document.getElementById('concierge-custom-date-error-text');
      if (errTextEl) errTextEl.textContent = msg;
      customInput.setCustomValidity(msg);
      customInput.classList.add('user-invalid-fallback');
      syncAria(customInput, false);
      (triggerBtn || customInput).focus();
      announceError(customInput);
    }
    return false;
  }
  if (!state.concierge.time) {
    state.concierge.maxReached = Math.min(state.concierge.maxReached, 3);
    if (state.concierge.step !== 3) {
      goToConciergeStep(3, { scroll: true, focus: false });
    } else {
      syncConciergeBreadcrumbs(3);
    }
    showToast(t('toast.selectTime'));
    document.querySelector('#concierge-time-slots [data-time-slot]')?.focus();
    return false;
  }
  return true;
}

function goToConciergeStep(stepNum, { scroll = false, focus = false } = {}) {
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
  const confEl = document.getElementById('concierge-confirmation');
  if (confEl) confEl.hidden = true;

  syncConciergeBreadcrumbs(stepNum);

  renderConciergeSummaryRibbon();
  if (stepNum === 4) {
    refreshConciergeAutofillBanner();
  }

  if (scroll) {
    const wizard = document.getElementById('concierge-wizard');
    const reduced = window.matchMedia?.('(prefers-reduced-motion: reduce)')?.matches;
    wizard?.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth', block: 'start' });
  }
  if (focus) {
    const h3 = document.querySelector(`#concierge-step-${stepNum} h3`);
    if (h3) {
      h3.setAttribute('tabindex', '-1');
      h3.focus({ preventScroll: true });
    }
  }
}

async function preselectConcierge({
  intentKey = 'fitting',
  productId = '__open__',
  noteKey = '',
  noteVars = null,
  step = 3,
} = {}) {
  const confEl = document.getElementById('concierge-confirmation');
  const customInput = document.getElementById('concierge-custom-date');
  if (confEl && !confEl.hidden) {
    state.concierge.date = '';
    state.concierge.dateLabel = '';
    state.concierge.time = '';
    state.concierge.timeSlotKey = '';
    state.concierge.maxReached = 1;
    state.activeAppointmentRecord = null;
    if (customInput) {
      customInput.value = '';
      customInput.setCustomValidity('');
      applyCustomFieldValidity(customInput);
      customInput.classList.remove('user-invalid-fallback');
      syncAria(customInput);
    }
  }

  state.concierge.intentKey = intentKey;
  state.concierge.intent = getConciergeIntentLabel(intentKey);
  state.concierge.productId = productId;
  state.concierge.product = getConciergeProductLabel(productId);
  state.concierge.maxReached = Math.max(state.concierge.maxReached, step);

  renderConciergePieces();
  syncConciergeSelectionStates();

  if (noteKey) {
    state.concierge.presetNote = { key: noteKey, vars: noteVars };
    state.concierge.notesEdited = false;
    const notesEl = document.getElementById('concierge-notes');
    if (notesEl) {
      notesEl.value = resolveConciergePresetNote(state.concierge.presetNote);
    }
  }

  const productDialog = document.getElementById('product-dialog');
  if (productDialog?.open) {
    await closeTopLayer(productDialog);
  }

  if (state.activeHouse !== 'hair') {
    await navigateToHouse('hair', { scrollToId: 'experiencia', updateHash: true, focusHeading: false });
  }

  goToConciergeStep(step, { scroll: true, focus: true });
}

function resolveAppointmentFields(record) {
  const intentLabel = getConciergeIntentLabel(record.intentKey, record.typeLabel);
  const productLabel = getConciergeProductLabel(record.productId, record.product);
  const dateDisplay = record.isoDate ? getConciergeDateDisplay(record.isoDate, record.date) : record.date || '';
  const timeDisplay = getConciergeTimeDisplay(record.slotKey, record.time);
  const createdDisplay = record.createdAtIso ? formatCreatedDateFromIso(record.createdAtIso) : record.createdAt || '';
  return { intentLabel, productLabel, dateDisplay, timeDisplay, createdDisplay };
}

function buildAppointmentSummaryText(record) {
  if (!record) return '';
  const { intentLabel, productLabel, dateDisplay, timeDisplay } = resolveAppointmentFields(record);
  return [
    t('concierge.waHeader'),
    `${t('concierge.waCode')} ${record.id}`,
    `${t('concierge.waExp')} ${intentLabel}`,
    `${t('concierge.waPiece')} ${productLabel}`,
    `${t('concierge.waDateTime')} ${dateDisplay} · ${timeDisplay}`,
    record.zone ? `${t('concierge.waZone')} ${record.zone}` : '',
    `${t('concierge.waGuest')} ${record.customerName} (${record.customerPhone})`,
    record.notes ? `${t('concierge.waNotes')} ${record.notes}` : '',
    `Instagram DM: ${AMATISTA_CONFIG.instagramHandle}`,
  ]
    .filter(Boolean)
    .join('\n');
}

function renderConciergeConfirmation(record = state.activeAppointmentRecord) {
  if (!record) return '';
  const { productLabel, dateDisplay, timeDisplay } = resolveAppointmentFields(record);
  const summary = buildAppointmentSummaryText(record);

  const codeEl = document.getElementById('appt-code-display');
  const summaryEl = document.getElementById('appt-summary-text');
  const waLinkEl = document.getElementById('appt-whatsapp-link');
  const copyBtn = document.getElementById('appt-copy-btn');

  if (codeEl) codeEl.textContent = record.id;
  if (summaryEl) {
    summaryEl.textContent = record.zone
      ? t('concierge.confSummaryZone', {
          name: record.customerName,
          date: dateDisplay,
          time: timeDisplay,
          zone: record.zone,
          product: productLabel,
        })
      : t('concierge.confSummary', {
          name: record.customerName,
          date: dateDisplay,
          time: timeDisplay,
          product: productLabel,
        });
  }
  if (waLinkEl) waLinkEl.href = buildWhatsAppUrl(summary);
  if (copyBtn) {
    copyBtn.dataset.copySummary = summary;
    copyBtn.dataset.copyCode = record.id;
  }

  return summary;
}

function handleConciergeSubmit(event) {
  event.preventDefault();
  if (!validateConciergeStep3()) return;
  const step4El = document.getElementById('concierge-step-4');
  if (!validateStepControls(step4El)) return;

  const name = document.getElementById('concierge-name').value.trim();
  const phone = document.getElementById('concierge-phone').value.trim();
  const zone = (document.getElementById('concierge-zone')?.value || '').trim();
  const notes = document.getElementById('concierge-notes').value.trim();

  saveGuestProfile({ name, phone, zone });

  const code = `CITA-AMT-${Math.floor(1000 + Math.random() * 9000)}`;
  const nowIso = new Date().toISOString();
  const dateDisplay = getConciergeDateDisplay();
  const timeDisplay = getConciergeTimeDisplay();
  const intentLabel = getConciergeIntentLabel();
  const productLabel = getConciergeProductLabel();

  const record = {
    id: code,
    kind: 'appointment',
    typeLabel: intentLabel,
    intentKey: state.concierge.intentKey,
    productId: state.concierge.productId,
    createdAtIso: nowIso,
    createdAt: formatCreatedDateFromIso(nowIso),
    product: productLabel,
    isoDate: state.concierge.date,
    date: dateDisplay,
    slotKey: state.concierge.timeSlotKey,
    time: timeDisplay,
    customerName: name,
    customerPhone: phone,
    zone,
    notes,
  };

  state.activeAppointmentRecord = record;
  state.orders.unshift(record);
  saveJson(STORAGE_KEYS.orders, state.orders);
  updateOrdersBadge();

  renderConciergeConfirmation(record);

  document.getElementById('concierge-step-4').hidden = true;
  document.getElementById('concierge-confirmation').hidden = false;
  renderConciergeSummaryRibbon();

  const wizard = document.getElementById('concierge-wizard');
  const reduced = window.matchMedia?.('(prefers-reduced-motion: reduce)')?.matches;
  wizard?.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth', block: 'start' });
  const confH3 = document.querySelector('#concierge-confirmation h3');
  if (confH3) {
    confH3.setAttribute('tabindex', '-1');
    confH3.focus({ preventScroll: true });
  }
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
  if (input) input.dataset.minDate = formatLocalIsoDate();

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

function syncCheckoutPickupQuickDates() {
  const input = document.getElementById('chk-pickup-date');
  const selectedDate = input ? input.value : '';
  document.querySelectorAll('#chk-pickup-quick-dates [data-chk-date]').forEach((b) => {
    b.setAttribute('aria-pressed', String(b.dataset.chkDate === selectedDate && selectedDate !== ''));
  });
  syncRoyalDatePicker('chk-pickup-date');
}

function isCheckoutApptOnlyOrBundled() {
  const totals = getBagTotals();
  return totals.hasAppointments && (!totals.hasProducts || state.deliverWithAppointment);
}

function getCheckoutApptSummaryText() {
  const appts = state.bag.filter((i) => i?.kind === 'appointment').map((i) => getLocalizedBagItemDisplay(i));
  if (!appts.length) return '';
  const first = appts[0];
  const base = `${first.name} · ${first.dateDisplay} ${first.timeLabel}${first.zoneLabel ? ` · ${first.zoneLabel}` : ''}`;
  return appts.length > 1 ? `${base} (+${appts.length - 1})` : base;
}

function setProofError(message = '') {
  const errBox = document.getElementById('chk-proof-error');
  const errText = document.getElementById('chk-proof-error-text');
  const dropzone = document.getElementById('chk-proof-dropzone');
  const fileInput = document.getElementById('chk-receipt-file');
  if (message) {
    if (errText) errText.textContent = message;
    if (errBox) errBox.hidden = false;
    dropzone?.classList.add('is-invalid');
    fileInput?.setAttribute('aria-invalid', 'true');
  } else {
    if (errBox) errBox.hidden = true;
    dropzone?.classList.remove('is-invalid');
    fileInput?.removeAttribute('aria-invalid');
  }
}

function renderCheckoutAmountBox() {
  const box = document.getElementById('chk-transfer-amount-box');
  if (!box) return;
  const totals = getBagTotals();
  const dueDisplay = formatPrice(totals.dueToday);
  const balanceText =
    totals.balanceDue > 0
      ? `${t('checkout.receiptRemaining')} ${formatPrice(totals.balanceDue, totals.balanceDop)}`
      : '';
  const copyPlain = `US$${totals.dueToday} / RD$${toDop(totals.dueToday).toLocaleString('en-US')}`;

  box.innerHTML = `
    <div class="chk-transfer-amount">
      <div class="chk-transfer-amount__meta">
        <span class="chk-transfer-amount__eyebrow">${escapeHtml(t('checkout.transferAmountLabel'))}</span>
        <strong class="chk-transfer-amount__value">${escapeHtml(dueDisplay)}</strong>
        ${balanceText ? `<span class="chk-transfer-amount__sub">${escapeHtml(balanceText)}</span>` : ''}
      </div>
      <span id="chk-transfer-amount-copy-val" class="visually-hidden">${escapeHtml(copyPlain)}</span>
      <span class="copy-wrap">
        <button type="button" class="copy-btn" command="--copy" commandfor="chk-transfer-amount-copy-val">
          <span>${escapeHtml(t('checkout.transferCopyAmount'))}</span>
        </button>
        <span class="copy-tip" role="status"></span>
      </span>
    </div>
  `;
}

function renderBankDetailsCard() {
  const card = document.getElementById('chk-bank-details-card');
  if (!card) return;
  const bank = window.MaisonPayments?.getBankById?.(state.checkoutBankId);
  if (!bank) {
    card.innerHTML = '';
    return;
  }
  const typeText = typeof bank.accountType === 'string' ? bank.accountType : bank.accountType?.[state.lang] || bank.accountType?.es || '';
  const noteText = typeof bank.note === 'string' ? bank.note : bank.note?.[state.lang] || bank.note?.es || '';
  const hasAccount = Boolean(String(bank.accountNumber || '').trim());
  const hasId = Boolean(String(bank.idDocument || '').trim());
  const askWaMsg =
    state.lang === 'en'
      ? `Hi Alexa, please share your ${bank.name} account number to complete my transfer.`
      : `Hola Alexa, por favor compárteme el número de cuenta de ${bank.name} para hacer mi transferencia.`;

  card.innerHTML = `
    <p class="chk-bank-details__title">${escapeHtml(bank.name)}</p>
    <div class="chk-bank-details__row">
      <span class="chk-bank-details__label">${escapeHtml(t('checkout.bankHolderLabel'))}</span>
      <span class="chk-bank-details__val">${escapeHtml(bank.holder || 'Maison Amatista · By Alexa')}</span>
    </div>
    <div class="chk-bank-details__row">
      <span class="chk-bank-details__label">${escapeHtml(t('checkout.bankTypeLabel'))}</span>
      <span class="chk-bank-details__val">${escapeHtml(typeText)}</span>
    </div>
    ${
      hasAccount
        ? `
      <div class="chk-bank-details__row">
        <span class="chk-bank-details__label">${escapeHtml(t('checkout.bankAccountLabel'))}</span>
        <span style="display:inline-flex; align-items:center; gap:0.5rem; flex-wrap:wrap;">
          <span id="chk-bank-acct-copy-val" class="chk-bank-details__val">${escapeHtml(bank.accountNumber)}</span>
          <span class="copy-wrap">
            <button type="button" class="copy-btn" command="--copy" commandfor="chk-bank-acct-copy-val">
              <span>${escapeHtml(t('checkout.bankCopyAccount'))}</span>
            </button>
            <span class="copy-tip" role="status"></span>
          </span>
        </span>
      </div>
    `
        : ''
    }
    ${
      hasId
        ? `
      <div class="chk-bank-details__row">
        <span class="chk-bank-details__label">${escapeHtml(t('checkout.bankIdLabel'))}</span>
        <span class="chk-bank-details__val">${escapeHtml(bank.idDocument)}</span>
      </div>
    `
        : ''
    }
    ${
      !hasAccount
        ? `
      <div class="chk-bank-details__pending">
        ${escapeHtml(t('checkout.bankPendingNumber', { bank: bank.name }))}
        <br>
        <a href="${escapeHtml(buildWhatsAppUrl(askWaMsg))}" target="_blank" rel="noopener noreferrer">${escapeHtml(t('checkout.bankAskWhatsapp', { bank: bank.shortName || bank.name }))}</a>
      </div>
    `
        : ''
    }
    ${noteText ? `<p class="chk-bank-details__note">${escapeHtml(noteText)}</p>` : ''}
  `;
}

function renderProofPreview() {
  const dropzone = document.getElementById('chk-proof-dropzone');
  const preview = document.getElementById('chk-proof-preview');
  const img = document.getElementById('chk-proof-preview-img');
  const nameEl = document.getElementById('chk-proof-preview-name');
  const sizeEl = document.getElementById('chk-proof-preview-size');
  const proof = state.checkoutProof;

  if (!dropzone || !preview) return;

  if (proof) {
    dropzone.hidden = true;
    preview.hidden = false;
    if (img) {
      if (proof.dataUrl) {
        img.src = proof.dataUrl;
        img.hidden = false;
      } else {
        img.removeAttribute('src');
        img.hidden = true;
      }
      img.alt = proof.name || '';
    }
    if (nameEl) nameEl.textContent = proof.name || 'comprobante.jpg';
    if (sizeEl) sizeEl.textContent = formatFileSizeLabel(proof.size);
    setProofError('');
  } else {
    dropzone.hidden = false;
    preview.hidden = true;
    if (img) {
      img.removeAttribute('src');
      img.alt = '';
    }
    if (nameEl) nameEl.textContent = '';
    if (sizeEl) sizeEl.textContent = '';
  }
}

function renderCheckoutTransferStep() {
  renderCheckoutAmountBox();

  const selector = document.getElementById('chk-bank-selector');
  const banks = window.MaisonPayments?.getBanks?.() || [];
  if (banks.length > 0 && !banks.some((b) => b.id === state.checkoutBankId)) {
    state.checkoutBankId = banks[0].id;
  }

  if (selector) {
    selector.innerHTML = banks
      .map((bank) => {
        const isChecked = bank.id === state.checkoutBankId;
        const typeShort =
          typeof bank.accountType === 'string'
            ? bank.accountType
            : bank.accountType?.[state.lang] || bank.accountType?.es || '';
        return `
          <label class="chk-bank-card" style="--bank-accent: ${escapeHtml(bank.accent || '#462154')};">
            <input type="radio" name="bankId" value="${escapeHtml(bank.id)}" class="visually-hidden"${isChecked ? ' checked' : ''}>
            <span class="chk-bank-card__top">
              <strong>${escapeHtml(bank.shortName || bank.name)}</strong>
              <span class="chk-bank-card__check" aria-hidden="true">✓</span>
            </span>
            <small>${escapeHtml(typeShort)}</small>
          </label>
        `;
      })
      .join('');
  }

  renderBankDetailsCard();
  renderProofPreview();

  const refInput = document.getElementById('chk-transfer-ref');
  if (refInput && refInput.value !== state.checkoutTransferRef) {
    refInput.value = state.checkoutTransferRef || '';
  }
}

function renderCheckoutPaymentOptions() {
  renderCheckoutTransferStep();
}

function syncDeliveryFields() {
  const totals = getBagTotals();
  const apptBundled = isCheckoutApptOnlyOrBundled();
  const apptOnlyBox = document.getElementById('chk-appt-only-box');
  const deliveryTiles = document.getElementById('chk-delivery-tiles');
  const step1Heading = document.querySelector('#chk-step-1 h3');
  const step1Sub = document.querySelector('#chk-step-1 .wizard-pane__sub');

  const selected = document.querySelector('input[name="deliveryType"]:checked')?.value || 'envio';
  const addressWrap = document.getElementById('chk-address-wrap');
  const addressInput = document.getElementById('chk-address');
  const pickupWrap = document.getElementById('chk-pickup-wrap');
  const visitZoneInput = document.getElementById('chk-visit-zone');
  const pickupInput = document.getElementById('chk-pickup-date');
  const pickupTrigger = document.getElementById('chk-pickup-trigger');

  if (apptBundled) {
    if (step1Heading) step1Heading.textContent = t('checkout.step1ApptOnlyTitle');
    if (step1Sub) step1Sub.textContent = t('checkout.step1ApptOnlySub');
    if (apptOnlyBox) {
      apptOnlyBox.hidden = false;
      const badgeEl = apptOnlyBox.querySelector('.chk-appt-only-box__badge');
      const noteEl = apptOnlyBox.querySelector('p');
      if (badgeEl) {
        badgeEl.textContent = totals.hasProducts
          ? t('checkout.synergyIncludedLabel')
          : t('checkout.apptOnlyBadge');
      }
      if (noteEl) {
        noteEl.textContent = getCheckoutApptSummaryText() || t('checkout.apptOnlyNote');
      }
    }
    if (deliveryTiles) deliveryTiles.hidden = true;
    if (addressWrap) addressWrap.hidden = true;
    if (pickupWrap) pickupWrap.hidden = true;

    [addressInput, visitZoneInput, pickupInput].forEach((el) => {
      if (!el) return;
      el.disabled = true;
      el.required = false;
      el.setCustomValidity('');
      el.classList.remove('user-invalid-fallback');
      syncAria(el);
    });
    if (pickupTrigger) pickupTrigger.disabled = true;
    closeRoyalDatePicker('chk-pickup-date');
    return;
  }

  if (step1Heading) step1Heading.textContent = t('checkout.step1Title');
  if (step1Sub) step1Sub.textContent = t('checkout.step1Sub');
  if (apptOnlyBox) apptOnlyBox.hidden = true;
  if (deliveryTiles) deliveryTiles.hidden = false;

  if (selected === 'envio') {
    addressWrap.hidden = false;
    addressInput.disabled = false;
    addressInput.required = true;

    pickupWrap.hidden = true;
    pickupInput.disabled = true;
    pickupInput.required = false;
    pickupInput.setCustomValidity('');
    pickupInput.classList.remove('user-invalid-fallback');
    if (pickupTrigger) pickupTrigger.disabled = true;
    closeRoyalDatePicker('chk-pickup-date');
  } else {
    addressWrap.hidden = true;
    addressInput.disabled = true;
    addressInput.required = false;
    addressInput.setCustomValidity('');
    addressInput.classList.remove('user-invalid-fallback');

    pickupWrap.hidden = false;
    pickupInput.disabled = false;
    pickupInput.required = true;
    if (pickupTrigger) pickupTrigger.disabled = false;
  }
  if (visitZoneInput) {
    visitZoneInput.disabled = selected === 'envio';
    visitZoneInput.required = selected !== 'envio';
    if (selected === 'envio') {
      visitZoneInput.value = '';
      visitZoneInput.classList.remove('user-invalid-fallback');
    }
    applyCustomFieldValidity(visitZoneInput);
    syncAria(visitZoneInput);
  }
  applyCustomFieldValidity(addressInput);
  applyCustomFieldValidity(pickupInput);
  syncAria(addressInput);
  syncAria(pickupInput);
  syncRoyalDatePicker('chk-pickup-date');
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
  const hasReserveOrDeposit = state.bag.some((i) => i.mode === 'reserva' || i.kind === 'appointment');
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
      totals.travelFeeTotal > 0
        ? `<div class="price-summary-row"><span>${escapeHtml(t('checkout.travelFeeLine'))}</span><span>${escapeHtml(formatPrice(totals.travelFeeTotal))}</span></div>`
        : ''
    }
    ${
      totals.balanceDue > 0
        ? `<div class="price-summary-row"><span>${escapeHtml(t('checkout.stripBalance'))}</span><span>${escapeHtml(formatPrice(totals.balanceDue, totals.balanceDop))}</span></div>`
        : ''
    }
    <div class="price-summary-row price-summary-row--main">
      <span>${escapeHtml(hasReserveOrDeposit ? t('checkout.stripDueReserve') : t('checkout.stripDueBuy'))}</span>
      <span>${escapeHtml(formatPrice(totals.dueToday))}</span>
    </div>
  `;
}

function goToCheckoutStep(stepNum, { focus = false } = {}) {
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
    const isCurrent = target === stepNum;
    const isUnreached = target > stepNum;
    btn.classList.toggle('is-current', isCurrent);
    btn.classList.toggle('is-completed', target < stepNum);
    btn.disabled = isUnreached;
    if (isUnreached) {
      btn.setAttribute('aria-disabled', 'true');
    } else {
      btn.removeAttribute('aria-disabled');
    }
    if (isCurrent) {
      btn.setAttribute('aria-current', 'step');
    } else {
      btn.removeAttribute('aria-current');
    }
  });

  if (stepNum === 2) {
    refreshCheckoutAutofillBanner();
  }

  if (stepNum === 3) {
    renderCheckoutTransferStep();
    const totals = getBagTotals();
    const apptBundled = isCheckoutApptOnlyOrBundled();
    const deliveryType = document.querySelector('input[name="deliveryType"]:checked')?.value || 'envio';
    const pickupIso = document.getElementById('chk-pickup-date').value;
    const visitZone = (document.getElementById('chk-visit-zone')?.value || '').trim();
    const deliveryText = apptBundled
      ? `${getCheckoutApptSummaryText()}${totals.hasProducts ? ` · ${t('checkout.synergyIncludedLabel')}` : ''}`
      : deliveryType === 'envio'
        ? t('checkout.recapEnvio', { addr: document.getElementById('chk-address').value.trim() })
        : visitZone
          ? t('checkout.recapPickupZone', {
              zone: visitZone,
              date: formatDisplayDateFromIso(pickupIso),
            })
          : t('checkout.recapPickup', { date: formatDisplayDateFromIso(pickupIso) });
    const name = document.getElementById('chk-name').value.trim();
    const phone = document.getElementById('chk-phone').value.trim();
    document.getElementById('chk-recap-box').innerHTML = `
      <strong>${escapeHtml(t('checkout.recapOwner'))}</strong> ${escapeHtml(name)} (${escapeHtml(phone)})<br>
      <strong>${escapeHtml(t('checkout.recapDelivery'))}</strong> ${escapeHtml(deliveryText)}
    `;
  }

  if (focus) {
    const h3 = document.querySelector(`#chk-step-${stepNum} h3`);
    if (h3) {
      h3.setAttribute('tabindex', '-1');
      h3.focus({ preventScroll: true });
    }
  }
}

function openCheckoutDialog() {
  if (state.bag.length === 0) {
    showToast(t('toast.emptyBagCheckout'));
    return;
  }
  state.activeReceiptRecord = null;
  const banks = window.MaisonPayments?.getBanks?.() || [];
  state.checkoutBankId = banks[0]?.id || 'popular';
  state.checkoutProof = null;
  state.checkoutTransferRef = '';
  const fileInput = document.getElementById('chk-receipt-file');
  if (fileInput) fileInput.value = '';
  const refInput = document.getElementById('chk-transfer-ref');
  if (refInput) refInput.value = '';
  setProofError('');

  refreshCheckoutSummaryStrip();
  renderCheckoutTransferStep();

  document.getElementById('checkout-wizard').hidden = false;
  document.getElementById('checkout-receipt').hidden = true;

  // Pre-rellena dirección si ya se usó anteriormente y está vacía
  const guest = getGuestProfile();
  const addrEl = document.getElementById('chk-address');
  if (guest.address && addrEl && !addrEl.value.trim()) {
    addrEl.value = guest.address;
  }
  const visitZoneEl = document.getElementById('chk-visit-zone');
  if (guest.zone && visitZoneEl && !visitZoneEl.value.trim()) {
    visitZoneEl.value = guest.zone;
  }

  renderCheckoutPickupQuickDates();
  syncDeliveryFields();
  syncRoyalDatePicker('chk-pickup-date');
  goToCheckoutStep(1);
  openTopLayer(document.getElementById('checkout-dialog'));
}

function getCheckoutPaymentLabel(payKey, fallback = '', bankName = '') {
  if (payKey === 'transfer') {
    const base = t('checkout.payTransferTitle');
    return bankName ? `${base} · ${bankName}` : base;
  }
  if (payKey === 'whatsapp') return `WhatsApp (${t('checkout.payWhatsappDesc')})`;
  if (payKey === 'azul') return t('checkout.payAzulTitle');
  if (payKey === 'paypal') return t('checkout.payPaypalTitle');
  if (payKey === 'card') return t('checkout.pay2Title');
  return fallback || t('checkout.payTransferTitle');
}

function resolveOrderDeliveryDisplay(entry) {
  if (entry.deliveryType === 'appointment_bundle') {
    return entry.deliveryInfo || t('checkout.apptOnlyBadge');
  }
  if (entry.deliveryType === 'envio' && entry.address) {
    return t('checkout.recapEnvio', { addr: entry.address });
  }
  if (entry.deliveryType === 'showroom' && entry.isoDate) {
    return entry.visitZone
      ? t('checkout.recapPickupZone', {
          zone: entry.visitZone,
          date: formatDisplayDateFromIso(entry.isoDate),
        })
      : t('checkout.recapPickup', { date: formatDisplayDateFromIso(entry.isoDate) });
  }
  return entry.deliveryInfo || '';
}

function formatLineItemText(item) {
  if (item.kind === 'appointment') {
    const dep = calcDeposit(Number(item.unitPrice) || 0);
    const nightNote =
      Number(item.nightSurchargeUsd) > 0
        ? ` · ${t('bag.nightBadge', { fee: formatPrice(item.nightSurchargeUsd) })}`
        : '';
    return `• [Cita ${item.house?.toUpperCase?.() || ''}] ${item.name} (${item.dateDisplay} · ${item.timeLabel}${nightNote} · ${item.durationMin} ${t('bag.durationUnit')} · ${item.zoneLabel}) — ${t('bag.depositBadge')} (${formatPrice(dep)})`;
  }
  if (item.house === 'cosmetics') {
    const variantPart = item.variantLabel ? ` (${item.variantLabel})` : '';
    return `• ${item.qty}× ${item.name}${variantPart} — ${t('checkout.itemModeBuy')} (${formatPrice(item.unitPrice * item.qty)})`;
  }
  return `• ${item.qty}× ${item.name} (${item.length}, ${item.density}, ${item.shade}) — ${
    item.mode === 'reserva'
      ? `${t('checkout.itemModeReserve')} (${formatPrice(calcDeposit(item.unitPrice) * item.qty)})`
      : `${t('checkout.itemModeBuy')} (${formatPrice(item.unitPrice * item.qty)})`
  }`;
}

function buildOrderSummaryText(record) {
  if (!record) return '';
  const localizedItems = (record.items || []).map((i) => getLocalizedBagItemDisplay(i));
  const deliveryDisplay = resolveOrderDeliveryDisplay(record);
  const paymentDisplay = getCheckoutPaymentLabel(record.paymentMethodKey, record.paymentMethod, record.bankName);
  const totals = record.totals || { totalValue: 0, dueToday: 0, balanceDue: 0 };
  const balanceDop =
    totals.balanceDop !== undefined && totals.balanceDop !== null
      ? totals.balanceDop
      : calcDopBalance(totals.totalValue, totals.dueToday);

  const linesText = localizedItems.map(formatLineItemText).join('\n');
  const travelLine =
    totals.travelFeeTotal > 0 ? `${t('checkout.travelFeeLine')}: ${formatPrice(totals.travelFeeTotal)}` : '';
  const synergyLine = record.bundleWithAppointment ? t('checkout.synergyIncludedLabel') : '';
  const bankLine = record.bankName ? `${t('checkout.waOrderBank')} ${record.bankName}` : '';
  const refLine = record.transferReference ? `${t('checkout.waOrderRef')} ${record.transferReference}` : '';
  const proofLine = record.receiptProof?.name
    ? `${t('checkout.waOrderProof')} ${record.receiptProof.name}`
    : '';

  return [
    t('checkout.waOrderIntro'),
    `${t('checkout.waOrderCert')} ${record.id}`,
    `${t('checkout.waOrderClient')} ${record.customerName} (${record.customerPhone})`,
    deliveryDisplay,
    synergyLine,
    `${t('checkout.waOrderMethod')} ${paymentDisplay}`,
    bankLine,
    refLine,
    proofLine,
    `${t('checkout.waOrderPieces')}\n${linesText}`,
    travelLine,
    `${t('checkout.waOrderTotal')} ${formatPrice(totals.totalValue)} | ${t('checkout.waOrderDue')} ${formatPrice(totals.dueToday)}${
      totals.balanceDue > 0 ? ` | ${t('checkout.waOrderBal')} ${formatPrice(totals.balanceDue, balanceDop)}` : ''
    }`,
    `Instagram DM: ${AMATISTA_CONFIG.instagramHandle}`,
  ]
    .filter(Boolean)
    .join('\n');
}

function renderCheckoutReceipt(record = state.activeReceiptRecord) {
  if (!record) return '';
  const localizedItems = (record.items || []).map((i) => getLocalizedBagItemDisplay(i));
  const deliveryDisplay = resolveOrderDeliveryDisplay(record);
  const paymentDisplay = getCheckoutPaymentLabel(record.paymentMethodKey, record.paymentMethod, record.bankName);
  const totals = record.totals || { totalValue: 0, dueToday: 0, balanceDue: 0 };
  const balanceDop =
    totals.balanceDop !== undefined && totals.balanceDop !== null
      ? totals.balanceDop
      : calcDopBalance(totals.totalValue, totals.dueToday);
  const summary = buildOrderSummaryText(record);

  const codeEl = document.getElementById('receipt-code');
  const detailsEl = document.getElementById('receipt-details');
  const waLinkEl = document.getElementById('receipt-whatsapp-link');
  const copyBtn = document.getElementById('receipt-copy-btn');

  let proofCardHtml = '';
  if (record.receiptProof) {
    const thumbHtml = record.receiptProof.dataUrl
      ? `<img class="receipt-proof-card__img" src="${escapeHtml(record.receiptProof.dataUrl)}" alt="${escapeHtml(record.receiptProof.name || '')}">`
      : '';
    const refPart = record.transferReference
      ? ` · ${escapeHtml(t('checkout.waOrderRef'))} <strong>${escapeHtml(record.transferReference)}</strong>`
      : '';
    proofCardHtml = `
      <div class="receipt-proof-card">
        ${thumbHtml}
        <div class="receipt-proof-card__info">
          <strong>✓ ${escapeHtml(t('checkout.receiptProofTitle'))}</strong>
          <span>${escapeHtml(t('checkout.receiptProofStatus'))}</span><br>
          <span>${escapeHtml(record.bankName || '')}${record.bankName ? ' · ' : ''}${escapeHtml(record.receiptProof.name || '')}${refPart}</span>
        </div>
      </div>
      <p class="receipt-wa-note">${escapeHtml(t('checkout.receiptWhatsappProofNote'))}</p>
    `;
  }

  let bankBoxHtml = '';
  if (record.paymentMethodKey === 'transfer' && record.bankName) {
    bankBoxHtml = `
      <div class="receipt-bank-box">
        <strong>${escapeHtml(t('checkout.bankInstructionsTitle'))}</strong>
        <p style="margin:0;">${escapeHtml(record.bankName)} · ${escapeHtml(t('checkout.bankInstructionsSub', { code: record.id }))}</p>
      </div>
    `;
  }

  if (codeEl) codeEl.textContent = record.id;
  if (detailsEl) {
    detailsEl.innerHTML = `
      <ul class="receipt-list">
        ${localizedItems
          .map((i) => {
            if (i.kind === 'appointment') {
              const nightPart =
                Number(i.nightSurchargeUsd) > 0
                  ? ` · 🌙 ${escapeHtml(t('bag.nightBadge', { fee: formatPrice(i.nightSurchargeUsd) }))}`
                  : '';
              return `<li><strong>${escapeHtml(i.name)}</strong> (${escapeHtml(i.dateDisplay)} · ${escapeHtml(i.timeLabel)}${nightPart} · ${escapeHtml(i.zoneLabel)}) — <em>${escapeHtml(t('bag.depositBadge'))}</em></li>`;
            }
            if (i.house === 'cosmetics') {
              return `<li><strong>${i.qty}× ${escapeHtml(i.name)}</strong>${i.variantLabel ? ` (${escapeHtml(i.variantLabel)})` : ''} — <em>${escapeHtml(t('checkout.itemModeBuy'))}</em></li>`;
            }
            return `<li><strong>${i.qty}× ${escapeHtml(i.name)}</strong> (${escapeHtml(i.length)}, ${escapeHtml(i.shade)}) — <em>${escapeHtml(
              i.mode === 'reserva' ? t('checkout.itemModeReserve') : t('checkout.itemModeBuy')
            )}</em></li>`;
          })
          .join('')}
      </ul>
      ${
        record.bundleWithAppointment
          ? `<p style="margin:0 0 0.35rem; font-size:0.86rem; color:var(--gold-antique);"><strong>◇ ${escapeHtml(t('checkout.synergyIncludedLabel'))}</strong></p>`
          : ''
      }
      <p style="margin:0 0 0.35rem; font-size:0.88rem;"><strong>${escapeHtml(t('checkout.receiptMode'))}</strong> ${escapeHtml(deliveryDisplay)}</p>
      <p style="margin:0 0 0.35rem; font-size:0.88rem;"><strong>${escapeHtml(t('checkout.receiptPay'))}</strong> ${escapeHtml(paymentDisplay)}</p>
      ${
        totals.travelFeeTotal > 0
          ? `<p style="margin:0 0 0.35rem; font-size:0.86rem;"><strong>${escapeHtml(t('checkout.travelFeeLine'))}:</strong> ${escapeHtml(formatPrice(totals.travelFeeTotal))}</p>`
          : ''
      }
      <p style="margin:0; font-size:0.95rem; color:var(--amethyst-imperial);"><strong>${escapeHtml(t('checkout.receiptDueToday'))} ${escapeHtml(formatPrice(totals.dueToday))}</strong>${
        totals.balanceDue > 0 ? ` · ${escapeHtml(t('checkout.receiptRemaining'))} ${escapeHtml(formatPrice(totals.balanceDue, balanceDop))}` : ''
      }</p>
      ${bankBoxHtml}
      ${proofCardHtml}
    `;
  }
  if (waLinkEl) waLinkEl.href = buildWhatsAppUrl(summary);
  if (copyBtn) {
    copyBtn.dataset.copySummary = summary;
    copyBtn.dataset.copyCode = record.id;
  }
  return summary;
}

async function handleCheckoutSubmit(event) {
  event.preventDefault();
  if (state.checkoutStep === 1) {
    if (validateStepControls(document.getElementById('chk-step-1'))) {
      goToCheckoutStep(2, { focus: true });
    }
    return;
  }
  if (state.checkoutStep === 2) {
    if (validateStepControls(document.getElementById('chk-step-2'))) {
      goToCheckoutStep(3, { focus: true });
    }
    return;
  }
  const step1Controls = [...document.querySelectorAll('#chk-step-1 input, #chk-step-1 textarea')].filter(
    (el) => !el.disabled && el.type !== 'radio' && el.type !== 'checkbox' && el.offsetParent !== null
  );
  for (const el of step1Controls) {
    applyCustomFieldValidity(el);
    if (!el.checkValidity()) {
      goToCheckoutStep(1, { focus: false });
      validateStepControls(document.getElementById('chk-step-1'));
      return;
    }
  }
  const step2Controls = [...document.querySelectorAll('#chk-step-2 input, #chk-step-2 textarea')].filter(
    (el) => !el.disabled && el.type !== 'radio' && el.type !== 'checkbox' && el.offsetParent !== null
  );
  for (const el of step2Controls) {
    applyCustomFieldValidity(el);
    if (!el.checkValidity()) {
      goToCheckoutStep(2, { focus: false });
      validateStepControls(document.getElementById('chk-step-2'));
      return;
    }
  }
  if (!validateStepControls(document.getElementById('chk-step-3'))) return;

  // Mandatory transfer receipt screenshot check (never use native required on hidden file input)
  if (!state.checkoutProof) {
    setProofError(t('checkout.proofRequiredError'));
    const dropzone = document.getElementById('chk-proof-dropzone');
    dropzone?.scrollIntoView({ block: 'center', behavior: 'smooth' });
    dropzone?.focus({ preventScroll: true });
    return;
  }
  setProofError('');

  if (state.bag.length === 0) return;

  const submitBtn = document.getElementById('chk-submit-btn');
  if (submitBtn) submitBtn.disabled = true;

  try {
    // Re-validar disponibilidad en el calendario maestro antes de sellar
    const apptsInBag = state.bag.filter((i) => i?.kind === 'appointment');
    if (window.MaisonBooking && apptsInBag.length > 0) {
      for (const appt of apptsInBag) {
        const ok = window.MaisonBooking.isSlotStillAvailable({
          dateIso: appt.dateIso,
          startMin: appt.startMin,
          durationMin: appt.durationMin || 60,
          zoneId: appt.zoneId,
          prepCleanMin: appt.prepCleanMin || window.MaisonBooking.DEFAULT_PREP_MIN,
          pendingBagItems: [],
          house: appt.house || 'massage',
        });
        if (!ok) {
          showToast(t('booking.conflictToast'));
          return;
        }
      }
    }

    const form = event.currentTarget;
    const formData = new FormData(form);
    const totals = getBagTotals();
    const apptBundled = isCheckoutApptOnlyOrBundled();
    const deliveryType = apptBundled ? 'appointment_bundle' : String(formData.get('deliveryType') || 'envio');
    const payKey = 'transfer';
    const selectedBank = window.MaisonPayments?.getBankById?.(state.checkoutBankId);
    const bankId = selectedBank?.id || state.checkoutBankId || 'popular';
    const bankName = selectedBank?.name || '';
    const transferReference = String(state.checkoutTransferRef || formData.get('transferRef') || '').trim();
    const receiptProofSnapshot = { ...state.checkoutProof };
    const paymentMethod = getCheckoutPaymentLabel(payKey, '', bankName);

    const customerName = String(formData.get('name') || '').trim();
    const customerPhone = String(formData.get('phone') || '').trim();
    const customerEmail = String(formData.get('email') || '').trim();
    const firstAppt = apptsInBag[0];
    const rawAddress = apptBundled
      ? firstAppt?.address || ''
      : String(formData.get('address') || '').trim();
    const visitZone = apptBundled
      ? firstAppt?.zoneLabel || ''
      : String(formData.get('visitZone') || '').trim();
    const pickupIso = apptBundled
      ? firstAppt?.dateIso || ''
      : String(formData.get('pickupDate') || '').trim();
    const matchedCity =
      ['Uvero Alto', 'Punta Cana', 'Bávaro', 'Friusa', 'Verón', 'Higüey', 'La Romana', 'Santo Domingo', 'Santiago'].find((c) =>
        rawAddress.toLowerCase().includes(c.toLowerCase())
      ) || '';
    const deliveryInfo = apptBundled
      ? getCheckoutApptSummaryText()
      : deliveryType === 'envio'
        ? t('checkout.recapEnvio', { addr: rawAddress })
        : visitZone
          ? t('checkout.recapPickupZone', { zone: visitZone, date: formatDisplayDateFromIso(pickupIso) })
          : t('checkout.recapPickup', { date: formatDisplayDateFromIso(pickupIso) });

    saveGuestProfile({
      name: customerName,
      phone: customerPhone,
      email: customerEmail,
      address: rawAddress,
      zone: deliveryType === 'envio' ? matchedCity : visitZone,
    });

    const code = generateMaisonCode('AMT');
    const nowIso = new Date().toISOString();
    const itemsSnapshot = state.bag.map((i) => ({ ...getLocalizedBagItemDisplay(i) }));
    const hasReserve = itemsSnapshot.some((i) => i.mode === 'reserva' || i.kind === 'appointment');
    const orderTypeLabel = hasReserve ? t('checkout.orderTypeReserve') : t('checkout.orderTypeBuy');

    const record = {
      id: code,
      kind: 'order',
      typeLabel: orderTypeLabel,
      hasReserve,
      bundleWithAppointment: totals.hasProducts && totals.hasAppointments && state.deliverWithAppointment,
      deliveryType,
      address: deliveryType === 'envio' || deliveryType === 'appointment_bundle' ? rawAddress : '',
      visitZone: deliveryType === 'showroom' || deliveryType === 'appointment_bundle' ? visitZone : '',
      city: deliveryType === 'envio' ? matchedCity : visitZone || 'Uvero Alto / Zona Este',
      isoDate: deliveryType === 'showroom' || deliveryType === 'appointment_bundle' ? pickupIso : '',
      paymentMethodKey: payKey,
      paymentStatus: 'proof_uploaded',
      bankId,
      bankName,
      transferReference,
      receiptProof: receiptProofSnapshot,
      createdAtIso: nowIso,
      createdAt: formatCreatedDateFromIso(nowIso),
      customerName,
      customerPhone,
      customerEmail,
      deliveryInfo,
      paymentMethod,
      totals,
      items: itemsSnapshot,
    };

    if (window.MaisonPayments?.createSession) {
      await window.MaisonPayments.createSession(payKey, record);
    }

    // Bloquear cada cita y su traslado en el calendario maestro compartido
    if (window.MaisonBooking && apptsInBag.length > 0) {
      for (const appt of itemsSnapshot.filter((i) => i.kind === 'appointment')) {
        window.MaisonBooking.reserveBooking({
          orderId: code,
          house: appt.house,
          serviceId: appt.serviceId,
          serviceName: appt.name,
          dateIso: appt.dateIso,
          zoneId: appt.zoneId,
          address: appt.address || rawAddress,
          customerName,
          customerPhone,
          startMin: appt.startMin,
          durationMin: appt.durationMin || 60,
          travelMin: appt.travelMin,
          prepCleanMin: appt.prepCleanMin || window.MaisonBooking.DEFAULT_PREP_MIN,
          isNight: Boolean(appt.isNight),
          nightSurchargeUsd: Number(appt.nightSurchargeUsd) || 0,
        });
      }
    }

    state.activeReceiptRecord = record;
    state.orders.unshift(record);
    saveOrdersSafe(state.orders);

    renderCheckoutReceipt(record);

    state.bag = [];
    state.checkoutProof = null;
    state.checkoutTransferRef = '';
    persistBag();
    renderBag();
    updateOrdersBadge();

    form.reset();
    document.getElementById('checkout-wizard').hidden = true;
    document.getElementById('checkout-receipt').hidden = false;
    const receiptH3 = document.querySelector('#checkout-receipt h3');
    if (receiptH3) {
      receiptH3.setAttribute('tabindex', '-1');
      receiptH3.focus({ preventScroll: true });
    }
    showToast(t('toast.certificateIssued', { code }));
  } finally {
    if (submitBtn) submitBtn.disabled = false;
  }
}

/* ==========================================================================
   Mi Historial (#orders-dialog)
   ========================================================================== */
function updateOrdersBadge() {
  const pill = document.getElementById('orders-count');
  const salonNote = document.getElementById('salon-orders-note');
  const dockNote = document.getElementById('dock-orders-note');
  if (pill) {
    pill.textContent = String(state.orders.length);
    pill.hidden = state.orders.length === 0;
  }
  if (salonNote) {
    salonNote.textContent = `(${state.orders.length})`;
  }
  if (dockNote) {
    dockNote.textContent = `(${state.orders.length})`;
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
            const { intentLabel, productLabel, dateDisplay, timeDisplay, createdDisplay } = resolveAppointmentFields(entry);

            return `
              <article class="order-history-card">
                <div class="order-history-card__top">
                  <strong>${escapeHtml(entry.id)}</strong>
                  <span class="status-tag">${escapeHtml(intentLabel)}</span>
                </div>
                <p style="margin:0 0 0.25rem; font-size:0.9rem;"><strong>${escapeHtml(t('orders.pieceLabel'))}</strong> ${escapeHtml(productLabel)}</p>
                <p style="margin:0; font-size:0.84rem; color:var(--ink-secondary);">
                  ${escapeHtml(dateDisplay)} · ${escapeHtml(timeDisplay)}${entry.zone ? ` · ${escapeHtml(entry.zone)}` : ''} · ${escapeHtml(entry.customerName)}${createdDisplay ? ` · ${escapeHtml(createdDisplay)}` : ''}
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

          const deliveryDisp = resolveOrderDeliveryDisplay(entry);
          const paymentDisp = getCheckoutPaymentLabel(entry.paymentMethodKey, entry.paymentMethod, entry.bankName);
          const createdDisp = entry.createdAtIso ? formatCreatedDateFromIso(entry.createdAtIso) : entry.createdAt || '';
          const metaLine = [
            deliveryDisp,
            entry.bundleWithAppointment ? t('checkout.synergyIncludedLabel') : '',
            paymentDisp,
            createdDisp,
          ]
            .filter(Boolean)
            .join(' · ');
          const balanceDop =
            entry.totals.balanceDop !== undefined && entry.totals.balanceDop !== null
              ? entry.totals.balanceDop
              : calcDopBalance(entry.totals.totalValue, entry.totals.dueToday);
          const proofHtml = entry.receiptProof
            ? `
              <div class="order-proof-row">
                ${
                  entry.receiptProof.dataUrl
                    ? `<img class="order-proof-thumb" src="${escapeHtml(entry.receiptProof.dataUrl)}" alt="${escapeHtml(entry.receiptProof.name || '')}">`
                    : ''
                }
                <div style="display:flex; flex-direction:column; gap:0.2rem; min-width:0;">
                  <span class="order-proof-badge">✓ ${escapeHtml(t('orders.proofAttachedBadge'))}</span>
                  <span style="font-size:0.74rem; color:var(--ink-secondary); overflow:hidden; text-overflow:ellipsis; white-space:nowrap;">
                    ${escapeHtml(entry.receiptProof.name || '')}${entry.transferReference ? ` · Ref: ${escapeHtml(entry.transferReference)}` : ''}
                  </span>
                </div>
              </div>
            `
            : '';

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
                    if (disp.kind === 'appointment') {
                      return `${escapeHtml(disp.name)} (${escapeHtml(disp.dateDisplay)} ${escapeHtml(disp.timeLabel)} · ${escapeHtml(disp.zoneLabel)})`;
                    }
                    if (disp.house === 'cosmetics') {
                      return `${disp.qty}× ${escapeHtml(disp.name)}${disp.variantLabel ? ` (${escapeHtml(disp.variantLabel)})` : ''}`;
                    }
                    return `${disp.qty}× ${escapeHtml(disp.name)} (${escapeHtml(disp.length)})`;
                  })
                  .join(', ')}
              </p>
              ${metaLine ? `<p style="margin:0 0 0.35rem; font-size:0.8rem; color:var(--ink-muted);">${escapeHtml(metaLine)}</p>` : ''}
              <p style="margin:0; font-size:0.88rem;">
                <strong>${escapeHtml(t('orders.paidToday'))} ${escapeHtml(formatPrice(entry.totals.dueToday))}</strong>
                ${
                  entry.totals.balanceDue > 0
                    ? ` · ${escapeHtml(t('orders.remainingBalance'))} ${escapeHtml(formatPrice(entry.totals.balanceDue, balanceDop))}`
                    : ''
                }
              </p>
              ${proofHtml}
            </article>
          `;
        })
        .join('')}
    </div>
  `;
}

/* ==========================================================================
   Capítulo IV — El Diario de Alexa (Blog Oficial Multi-Área & Lector Editorial)
   ========================================================================== */
const JOURNAL_HOUSES = ['massage', 'lashes', 'brows', 'nails', 'makeup', 'hair', 'cosmetics'];

function getJournalArticles() {
  if (state.lang === 'en' && typeof JOURNAL_ARTICLES_EN !== 'undefined' && Array.isArray(JOURNAL_ARTICLES_EN)) {
    return JOURNAL_ARTICLES_EN;
  }
  return typeof JOURNAL_ARTICLES !== 'undefined' && Array.isArray(JOURNAL_ARTICLES) ? JOURNAL_ARTICLES : [];
}

function getJournalHouseLabel(houseId) {
  const keyMap = {
    massage: 'journal.houseMassage',
    lashes: 'journal.houseLashes',
    brows: 'journal.houseBrows',
    nails: 'journal.houseNails',
    makeup: 'journal.houseMakeup',
    hair: 'journal.houseHair',
    cosmetics: 'journal.houseCosmetics',
  };
  return keyMap[houseId] ? t(keyMap[houseId]) : '';
}

function getJournalArticlesForHouse(houseId = 'all') {
  const articles = getJournalArticles();
  if (!houseId || houseId === 'all') return articles;
  return articles.filter((a) => (a.house || 'hair') === houseId);
}

function renderJournalCardHtml(art, { scope = 'all', showHouseBadge = true } = {}) {
  const houseId = art.house || 'hair';
  const houseLabel = art.houseLabel || getJournalHouseLabel(houseId);
  const badgeHtml = showHouseBadge
    ? `<span class="journal-house-pill" data-house-badge="${escapeHtml(houseId)}">${escapeHtml(houseLabel)}</span>`
    : '';
  const metaParts = [badgeHtml, `<span>${escapeHtml(art.categoryLabel)}</span>`, `<span aria-hidden="true">·</span>`, `<span>${escapeHtml(art.readTime)}</span>`].filter(Boolean);

  return `
      <article class="journal-card" data-article-house="${escapeHtml(houseId)}">
        <div class="journal-card__media" data-open-article="${escapeHtml(art.id)}" data-article-scope="${escapeHtml(scope)}" role="button" tabindex="0" aria-label="${escapeHtml(t('journal.readAriaPrefix', { title: art.title }))}">
          <img src="${escapeHtml(art.image)}" alt="${escapeHtml(art.imageAlt)}" loading="lazy" decoding="async" width="1080" height="806" style="object-position:${escapeHtml(art.imagePosition || 'center center')}">
        </div>
        <div class="journal-card__body">
          <div class="journal-card__meta">${metaParts.join(' ')}</div>
          <h3 class="journal-card__title">${escapeHtml(art.title)}</h3>
          <p class="journal-card__excerpt">${escapeHtml(art.subtitle)}</p>
          <div class="journal-card__footer">
            <span class="journal-card__by">${escapeHtml(t('journal.byAlexa'))} · ${escapeHtml((art.dateLabel || '').split(' · ')[0])}</span>
            <button type="button" class="editorial-action" data-open-article="${escapeHtml(art.id)}" data-article-scope="${escapeHtml(scope)}" aria-label="${escapeHtml(t('journal.readAriaPrefix', { title: art.title }))}">
              <span>${escapeHtml(t('journal.readGuide'))}</span>
              <span class="editorial-action__diamond" aria-hidden="true">◇</span>
            </button>
          </div>
        </div>
      </article>
    `;
}

function updateJournalCounts() {
  const articles = getJournalArticles();
  const counts = {
    all: articles.length,
    massage: articles.filter((a) => a.house === 'massage').length,
    lashes: articles.filter((a) => a.house === 'lashes').length,
    brows: articles.filter((a) => a.house === 'brows').length,
    nails: articles.filter((a) => a.house === 'nails').length,
    makeup: articles.filter((a) => a.house === 'makeup').length,
    hair: articles.filter((a) => (a.house || 'hair') === 'hair').length,
    cosmetics: articles.filter((a) => a.house === 'cosmetics').length,
  };
  Object.entries(counts).forEach(([key, count]) => {
    const el = document.querySelector(`[data-jcount-for="${key}"]`);
    if (el) el.textContent = String(count);
  });
}

function syncJournalFilterButtons() {
  document.querySelectorAll('#journal-tabs [data-journal-house]').forEach((btn) => {
    btn.setAttribute('aria-pressed', String(btn.dataset.journalHouse === state.journalHouse));
  });
}

function renderJournal() {
  const featuredEl = document.getElementById('journal-featured');
  const gridEl = document.getElementById('journal-grid');
  if (!featuredEl || !gridEl) return;

  const activeHouse = JOURNAL_HOUSES.includes(state.journalHouse) ? state.journalHouse : 'all';
  const filtered = getJournalArticlesForHouse(activeHouse);
  setContainerSkeletonState(gridEl, document.getElementById('maison-loading-status'), false);
  if (filtered.length === 0) {
    featuredEl.innerHTML = '';
    gridEl.innerHTML = '';
    gridEl.dataset.count = '0';
    return;
  }

  let gridArticles = filtered;
  const showHouseBadge = activeHouse === 'all';

  if (filtered.length >= 3) {
    const cover =
      activeHouse === 'all'
        ? filtered.find((a) => a.featured) || filtered[0]
        : filtered.find((a) => a.houseFeatured) || filtered[0];
    gridArticles = filtered.filter((a) => a.id !== cover.id);
    const coverHouseId = cover.house || 'hair';
    const coverHouseLabel = cover.houseLabel || getJournalHouseLabel(coverHouseId);

    featuredEl.innerHTML = `
      <article class="journal-feature" data-article-house="${escapeHtml(coverHouseId)}">
        <div class="journal-feature__media" data-open-article="${escapeHtml(cover.id)}" data-article-scope="${escapeHtml(activeHouse)}" role="button" tabindex="0" aria-label="${escapeHtml(t('journal.readAriaPrefix', { title: cover.title }))}">
          <img src="${escapeHtml(cover.image)}" alt="${escapeHtml(cover.imageAlt)}" loading="lazy" decoding="async" width="1080" height="806" style="object-position:${escapeHtml(cover.imagePosition || 'center center')}">
        </div>
        <div class="journal-feature__body">
          <div class="journal-feature__meta">
            <span class="journal-house-pill" data-house-badge="${escapeHtml(coverHouseId)}">${escapeHtml(coverHouseLabel)}</span>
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
            <button type="button" class="royal-plaque royal-plaque--gold" data-open-article="${escapeHtml(cover.id)}" data-article-scope="${escapeHtml(activeHouse)}">
              <span>${escapeHtml(t('journal.readFull'))}</span>
              <span class="royal-plaque__ornament" aria-hidden="true">◆</span>
            </button>
          </div>
        </div>
      </article>
    `;
  } else {
    featuredEl.innerHTML = '';
  }

  gridEl.dataset.count = String(gridArticles.length);
  gridEl.innerHTML = gridArticles
    .map((art) => renderJournalCardHtml(art, { scope: activeHouse, showHouseBadge }))
    .join('');
  hydrateProgressiveMedia(featuredEl);
  hydrateProgressiveMedia(gridEl);
  stampStagger(gridEl, '.journal-card');
}

function renderHouseJournalSection(houseId) {
  const gridEl = document.getElementById(`house-journal-grid-${houseId}`);
  const footerEl = document.getElementById(`house-journal-footer-${houseId}`);
  if (!gridEl) return;

  const totalAll = getJournalArticles().length;
  const houseArticles = getJournalArticlesForHouse(houseId);
  const preview = houseArticles.slice(0, 3);

  gridEl.dataset.count = String(preview.length);
  gridEl.innerHTML = preview
    .map((art) => renderJournalCardHtml(art, { scope: houseId, showHouseBadge: false }))
    .join('');

  if (footerEl) {
    const houseLabel = getJournalHouseLabel(houseId);
    const hasMore = houseArticles.length > preview.length;
    const moreBtnHtml = hasMore
      ? `<button type="button" class="royal-plaque royal-plaque--sm" data-open-journal-house="${escapeHtml(houseId)}">
          <span>${escapeHtml(t('journal.exploreHouseCta', { count: houseArticles.length, house: houseLabel }))}</span>
          <span class="royal-plaque__ornament" aria-hidden="true">◆</span>
        </button>`
      : '';
    footerEl.innerHTML = `
      ${moreBtnHtml}
      <button type="button" class="editorial-action" data-open-journal-house="all">
        <span>${escapeHtml(t('journal.exploreAllCta', { count: totalAll }))}</span>
        <span class="editorial-action__diamond" aria-hidden="true">◇</span>
      </button>
    `;
  }
}

function renderAllHouseJournals() {
  JOURNAL_HOUSES.forEach((houseId) => renderHouseJournalSection(houseId));
  document.querySelectorAll('.house-journal-grid').forEach((g) => hydrateProgressiveMedia(g));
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

function renderArticleRecommendationBridge(art) {
  const rec = art?.recommendation || (art?.recommendedProductId ? { kind: 'hair', id: art.recommendedProductId } : null);
  if (!rec || !rec.id) return '';

  if (rec.kind === 'service') {
    const svc = window.MaisonCatalog?.getServiceById?.(rec.id);
    if (!svc) return '';
    const svcName = window.MaisonCatalog.getLocalized(svc.name, state.lang);
    const svcTag = window.MaisonCatalog.getLocalized(svc.tag, state.lang);
    const firstOpt = Array.isArray(svc.durationOptions) && svc.durationOptions[0]
      ? svc.durationOptions[0]
      : { min: svc.durationMin || 60, priceUsd: svc.priceUsd || 0 };
    const price = Number(firstOpt.priceUsd) || Number(svc.priceUsd) || 0;
    const duration = Number(firstOpt.min) || Number(svc.durationMin) || 60;
    return `
      <aside class="reader-bridge" data-article-house="${escapeHtml(svc.house || art.house || 'massage')}" aria-label="${escapeHtml(t('journal.recommendedServiceTag'))}">
        <div class="reader-bridge__info">
          <img class="reader-bridge__img" src="${escapeHtml(svc.image)}" alt="${escapeHtml(svcName)}" loading="lazy" width="72" height="96">
          <div>
            <span class="lookbook-plate__cat" style="margin-bottom:0.2rem;">${escapeHtml(t('journal.recommendedServiceTag'))}</span>
            <h3 style="font-size:1.25rem; margin:0 0 0.25rem; color:var(--amethyst-imperial);">${escapeHtml(svcName)}</h3>
            <p style="margin:0; font-size:0.86rem; color:var(--ink-secondary);">
              ${escapeHtml(svcTag)} · ${duration} ${escapeHtml(t('bag.durationUnit'))} · ${escapeHtml(t('journal.fromLabel'))} <strong>${escapeHtml(formatPrice(price))}</strong> (${escapeHtml(t('journal.depositLabel'))} ${escapeHtml(formatPrice(calcDeposit(price)))})
            </p>
          </div>
        </div>
        <button type="button" class="royal-plaque royal-plaque--sm" data-reader-service="${escapeHtml(svc.id)}">
          <span>${escapeHtml(t('journal.bookServiceCta'))}</span>
          <span class="royal-plaque__ornament" aria-hidden="true">◆</span>
        </button>
      </aside>
    `;
  }

  if (rec.kind === 'cosmetic') {
    const prod = window.MaisonCatalog?.getCosmeticById?.(rec.id);
    if (!prod) return '';
    const prodName = window.MaisonCatalog.getLocalized(prod.name, state.lang);
    const prodTag = window.MaisonCatalog.getLocalized(prod.tag, state.lang);
    return `
      <aside class="reader-bridge" data-article-house="cosmetics" aria-label="${escapeHtml(t('journal.recommendedCosmeticTag'))}">
        <div class="reader-bridge__info">
          <img class="reader-bridge__img" src="${escapeHtml(prod.image)}" alt="${escapeHtml(prodName)}" loading="lazy" width="72" height="96">
          <div>
            <span class="lookbook-plate__cat" style="margin-bottom:0.2rem;">${escapeHtml(t('journal.recommendedCosmeticTag'))}</span>
            <h3 style="font-size:1.25rem; margin:0 0 0.25rem; color:var(--amethyst-imperial);">${escapeHtml(prodName)}</h3>
            <p style="margin:0; font-size:0.86rem; color:var(--ink-secondary);">
              ${escapeHtml(prodTag)} · ${escapeHtml(t('journal.cosmeticFullLabel'))} · <strong>${escapeHtml(formatPrice(prod.priceUsd))}</strong>
            </p>
          </div>
        </div>
        <button type="button" class="royal-plaque royal-plaque--sm" data-reader-cosmetic="${escapeHtml(prod.id)}">
          <span>${escapeHtml(t('journal.addCosmeticCta'))}</span>
          <span class="royal-plaque__ornament" aria-hidden="true">◆</span>
        </button>
      </aside>
    `;
  }

  const recBase = PRODUCTS.find((p) => p.id === rec.id);
  const recProduct = getLocalizedProduct(recBase);
  if (!recProduct) return '';
  const recMinPrice = getProductMinPrice(recProduct);
  return `
    <aside class="reader-bridge" data-article-house="hair" aria-label="${escapeHtml(t('aria.recommendedPiece'))}">
      <div class="reader-bridge__info">
        <img class="reader-bridge__img" src="${escapeHtml(recProduct.image)}" alt="${escapeHtml(recProduct.alt)}" loading="lazy" width="72" height="96">
        <div>
          <span class="lookbook-plate__cat" style="margin-bottom:0.2rem;">${escapeHtml(t('journal.recommendedTag'))}</span>
          <h3 style="font-size:1.25rem; margin:0 0 0.25rem; color:var(--amethyst-imperial);">${escapeHtml(recProduct.name)}</h3>
          <p style="margin:0; font-size:0.86rem; color:var(--ink-secondary);">
            ${escapeHtml(recProduct.laceSpec)} · ${escapeHtml(t('journal.fromLabel'))} <strong>${escapeHtml(formatPrice(recMinPrice))}</strong> (${escapeHtml(t('journal.depositLabel'))} ${escapeHtml(formatPrice(calcDeposit(recMinPrice)))})
          </p>
        </div>
      </div>
      <button type="button" class="royal-plaque royal-plaque--sm" data-reader-product="${escapeHtml(recProduct.id)}">
        <span>${escapeHtml(t('journal.tryInShowroom'))}</span>
        <span class="royal-plaque__ornament" aria-hidden="true">◆</span>
      </button>
    </aside>
  `;
}

function openArticle(articleId, options = false) {
  const opts = typeof options === 'boolean' ? { preserveScroll: options, focusTitle: false } : options || {};
  const articles = getJournalArticles();
  const idx = articles.findIndex((a) => a.id === articleId);
  if (idx === -1) return;

  state.activeArticleId = articleId;
  const art = articles[idx];
  const scope = opts.scope || state.articleReaderScope || 'all';
  state.articleReaderScope = scope;

  const scopedArticles = getJournalArticlesForHouse(scope);
  const navPool = scopedArticles.length > 0 ? scopedArticles : articles;
  const scopedIdx = Math.max(0, navPool.findIndex((a) => a.id === articleId));
  const nextArt = navPool[(scopedIdx + 1) % navPool.length];
  const artHouseId = art.house || 'hair';
  const artHouseLabel = art.houseLabel || getJournalHouseLabel(artHouseId);

  const catEl = document.getElementById('reader-category');
  const headerTitleEl = document.getElementById('reader-header-title');
  const bodyEl = document.getElementById('reader-body');
  const dialog = document.getElementById('article-dialog');
  if (!bodyEl || !dialog) return;

  const activeEl = document.activeElement;
  let restoreSelector = null;
  if (opts.preserveScroll && activeEl && bodyEl.contains(activeEl)) {
    if (activeEl.dataset.readerProduct) {
      restoreSelector = `[data-reader-product="${CSS.escape(activeEl.dataset.readerProduct)}"]`;
    } else if (activeEl.dataset.readerService) {
      restoreSelector = `[data-reader-service="${CSS.escape(activeEl.dataset.readerService)}"]`;
    } else if (activeEl.dataset.readerCosmetic) {
      restoreSelector = `[data-reader-cosmetic="${CSS.escape(activeEl.dataset.readerCosmetic)}"]`;
    } else if (activeEl.dataset.readerGoJournal) {
      restoreSelector = `[data-reader-go-journal="${CSS.escape(activeEl.dataset.readerGoJournal)}"]`;
    } else if (activeEl.dataset.openArticle) {
      restoreSelector = `[data-open-article="${CSS.escape(activeEl.dataset.openArticle)}"]`;
    } else if (activeEl.hasAttribute('data-reader-close-bottom')) {
      restoreSelector = '[data-reader-close-bottom]';
    }
  }

  const prevScrollTop = opts.preserveScroll ? bodyEl.scrollTop : 0;

  if (catEl) {
    catEl.textContent = t('journal.readerEyebrowPrefix', { cat: `${artHouseLabel} · ${art.categoryLabel}` });
  }
  if (headerTitleEl) headerTitleEl.textContent = art.dateLabel || t('journal.readerFallbackTitle');

  const outsideDiario = state.activeHouse !== 'diario';
  const closeBtnLabel = outsideDiario ? t('journal.backToSection') : t('journal.backToJournal');
  const goJournalHtml = outsideDiario
    ? `<button type="button" class="editorial-action" data-reader-go-journal="${escapeHtml(artHouseId)}">
        <span>${escapeHtml(t('journal.viewAllJournalShort'))}</span>
        <span class="editorial-action__diamond" aria-hidden="true">◇</span>
      </button>`
    : '';
  const nextBtnLabel = nextArt
    ? `${t('journal.nextLabel')} ${scope === 'all' ? `${nextArt.houseLabel || getJournalHouseLabel(nextArt.house || 'hair')} · ` : ''}${nextArt.categoryLabel}`
    : '';

  bodyEl.innerHTML = `
    <article class="reader-article" data-article-house="${escapeHtml(artHouseId)}">
      <header>
        <h2 id="reader-title" class="reader-title" tabindex="-1">${escapeHtml(art.title)}</h2>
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

      ${renderArticleRecommendationBridge(art)}

      <nav class="reader-footer-nav" aria-label="${escapeHtml(t('aria.articleNav'))}">
        <button type="button" class="editorial-action" data-reader-close-bottom>
          <span>${escapeHtml(closeBtnLabel)}</span>
        </button>
        ${goJournalHtml}
        ${
          nextArt && nextArt.id !== art.id
            ? `
          <button type="button" class="editorial-action" data-open-article="${escapeHtml(nextArt.id)}" data-article-scope="${escapeHtml(scope)}">
            <span>${escapeHtml(nextBtnLabel)}</span>
            <span class="editorial-action__diamond" aria-hidden="true">◇</span>
          </button>
        `
            : ''
        }
      </nav>
    </article>
  `;

  hydrateProgressiveMedia(bodyEl);
  dialog.setAttribute('aria-labelledby', 'reader-title');
  if (!dialog.open) {
    openTopLayer(dialog);
  }
  bodyEl.scrollTop = prevScrollTop;
  updateReaderProgress();
  requestAnimationFrame(updateReaderProgress);

  if (opts.focusTitle) {
    document.getElementById('reader-title')?.focus({ preventScroll: true });
  } else if (opts.preserveScroll && restoreSelector) {
    bodyEl.querySelector(restoreSelector)?.focus({ preventScroll: true });
  }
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
  const dockPrefsLabel = document.getElementById('dock-prefs-label');
  if (dockPrefsLabel) {
    dockPrefsLabel.textContent = `${state.lang.toUpperCase()} · ${state.currencyPrimary === 'DOP' ? 'RD$' : 'US$'}`;
  }
}

function updateRateNotes() {
  const rateVal = AMATISTA_CONFIG.dopRate.toFixed(2);
  const catNote = document.getElementById('catalog-rate-note');
  const footNote = document.getElementById('footer-rate-note');
  if (catNote) catNote.textContent = t('prefs.rateShort', { rate: rateVal });
  if (footNote) footNote.textContent = t('prefs.footerRateShort', { rate: rateVal });
}

function updateHeroPlacardPrice() {
  const rawHero = PRODUCTS.find((p) => p.id === 'imperial-bodywave') || PRODUCTS[0];
  const heroProd = getLocalizedProduct(rawHero);
  const titleEl = document.getElementById('hero-featured-title');
  const priceEl = document.getElementById('hero-featured-price');
  const reserveEl = document.getElementById('hero-featured-reserve');
  if (titleEl && heroProd) titleEl.textContent = heroProd.name;
  if (heroProd) {
    const minPrice = getProductMinPrice(heroProd);
    const deposit = calcDeposit(minPrice);
    if (priceEl) priceEl.textContent = `${t('hero.placardFrom')} ${formatPrice(minPrice)}`;
    if (reserveEl) reserveEl.textContent = `${t('hero.placardReserve')} ${formatPrice(deposit)}`;
  }
}

function updateConciergeLinks() {
  const waHref = buildWhatsAppUrl(t('footer.waPrefill'));
  const footerWa = document.getElementById('footer-whatsapp-link');
  const salonWa = document.getElementById('salon-wa-link');
  if (footerWa) footerWa.href = waHref;
  if (salonWa) salonWa.href = waHref;
  const footerIg = document.getElementById('footer-ig-link');
  const salonIg = document.getElementById('salon-ig-link');
  if (footerIg) footerIg.href = AMATISTA_CONFIG.instagramUrl;
  if (salonIg) salonIg.href = AMATISTA_CONFIG.instagramUrl;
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
  renderMaisonHub();
  renderLashesHouse();
  renderBrowsHouse();
  renderNailsHouse();
  renderMakeupHouse();
  renderMassageHouse();
  renderCosmeticsHouse();
  renderBag();
  renderConciergePieces();
  renderConciergeDateSlots();
  syncConciergeSelectionStates();
  updateJournalCounts();
  syncJournalFilterButtons();
  renderJournal();
  renderAllHouseJournals();
  updateHeroPlacardPrice();
  updateRateNotes();
  updateConciergeLinks();
  updateOrdersBadge();
  window.AmatistaKuromiGame?.syncLanguage();

  if (state.concierge.presetNote && !state.concierge.notesEdited) {
    const notesEl = document.getElementById('concierge-notes');
    if (notesEl) notesEl.value = resolveConciergePresetNote(state.concierge.presetNote);
  }
  document.querySelectorAll('[aria-invalid="true"]').forEach((el) => applyCustomFieldValidity(el));

  const confEl = document.getElementById('concierge-confirmation');
  if (confEl && !confEl.hidden && state.activeAppointmentRecord) {
    renderConciergeConfirmation(state.activeAppointmentRecord);
    renderConciergeSummaryRibbon();
  } else {
    goToConciergeStep(state.concierge.step);
  }

  if (document.getElementById('product-dialog')?.open) {
    renderQuickView();
  }
  if (document.getElementById('service-booking-dialog')?.open) {
    renderServiceBookingModal();
  }
  if (document.getElementById('orders-dialog')?.open) {
    renderOrdersHistory();
  }
  if (document.getElementById('checkout-dialog')?.open) {
    const receiptEl = document.getElementById('checkout-receipt');
    if (receiptEl && !receiptEl.hidden && state.activeReceiptRecord) {
      renderCheckoutReceipt(state.activeReceiptRecord);
    } else {
      refreshCheckoutSummaryStrip();
      renderCheckoutTransferStep();
      renderCheckoutPickupQuickDates();
      syncDeliveryFields();
      goToCheckoutStep(state.checkoutStep);
    }
  }
  if (document.getElementById('article-dialog')?.open && state.activeArticleId) {
    openArticle(state.activeArticleId, { preserveScroll: true, focusTitle: false });
  }
  syncAllRoyalDatePickers();
}

function applyLanguage(lang, announce = false) {
  const nextLang = lang === 'en' ? 'en' : 'es';
  state.lang = nextLang;
  savePrefs();
  syncPrefButtons();
  applyStaticTranslations();
  const alexaStaticLink = document.getElementById('alexa-static-link');
  if (alexaStaticLink) {
    alexaStaticLink.setAttribute('href', nextLang === 'en' ? 'en/about-alexa/' : 'es/sobre-alexa/');
  }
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
   Encabezado flotante, Scrollspy de Pelucas y Revelado al Deslizar
   ========================================================================== */
function initScrollNavigation() {
  const header = document.getElementById('maison-header');
  const houseBar = document.getElementById('maison-house-bar');
  let lastScrollY = window.scrollY || window.pageYOffset || 0;

  let rafPending = false;
  const updateScrollState = () => {
    rafPending = false;
    const rawY = window.scrollY || window.pageYOffset || 0;
    const maxY = Math.max(0, document.documentElement.scrollHeight - window.innerHeight);
    const scrollY = Math.max(0, Math.min(rawY, maxY));
    if (header) header.classList.toggle('is-scrolled', scrollY > 24);
    if (houseBar) {
      const hasOpenPopover = Boolean(houseBar.querySelector('.maison-nav-popover:popover-open'));
      if (scrollY <= 160 || hasOpenPopover) {
        houseBar.classList.remove('is-scroll-hidden');
      } else if (scrollY > lastScrollY + 4) {
        houseBar.classList.add('is-scroll-hidden');
      } else if (scrollY < lastScrollY - 4) {
        houseBar.classList.remove('is-scroll-hidden');
      }
    }
    lastScrollY = scrollY;
  };

  const scheduleScrollUpdate = () => {
    if (rafPending) return;
    rafPending = true;
    requestAnimationFrame(updateScrollState);
  };

  updateScrollState();
  window.addEventListener('scroll', scheduleScrollUpdate, { passive: true });
  window.addEventListener('resize', scheduleScrollUpdate, { passive: true });

  // MWG scrollspy for .hair-subnav inside #/hair
  const hairSubnavLinks = [...document.querySelectorAll('.hair-subnav a')];
  if (hairSubnavLinks.length > 0) {
    if (CSS.supports('scroll-target-group: auto')) {
      const syncHairSubnavAria = () => {
        const currentLink = document.querySelector('.hair-subnav a:target-current');
        hairSubnavLinks.forEach((link) => {
          if (link === currentLink) {
            link.setAttribute('aria-current', 'true');
          } else {
            link.removeAttribute('aria-current');
          }
        });
      };
      syncHairSubnavAria();
      document.addEventListener('scrollend', syncHairSubnavAria, { passive: true });
    } else if ('IntersectionObserver' in window) {
      const subTargets = hairSubnavLinks
        .map((l) => document.getElementById((l.getAttribute('href') || '').slice(1)))
        .filter(Boolean);
      const subObserver = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (!entry.isIntersecting) return;
            const id = entry.target.getAttribute('id');
            hairSubnavLinks.forEach((link) => {
              const isActive = link.getAttribute('href') === `#${id}`;
              link.classList.toggle('target-current', isActive);
              if (isActive) {
                link.setAttribute('aria-current', 'true');
              } else {
                link.removeAttribute('aria-current');
              }
            });
          });
        },
        { rootMargin: '-45% 0px -45% 0px', threshold: 0 }
      );
      subTargets.forEach((sec) => subObserver.observe(sec));
    }
  }

  // Respaldo de revelado suave para navegadores sin animation-timeline: view()
  observeScrollReveals(document);
}

/* ==========================================================================
   Maison Amatista — Enrutador SPA Multi-Servicio + Diario
   ========================================================================== */
const VALID_HOUSES = ['maison', 'massage', 'lashes', 'brows', 'nails', 'makeup', 'hair', 'cosmetics', 'alexa', 'diario'];
const SECTION_HOUSE_MAP = {
  'hub-servicios': 'maison',
  'hub-boutique': 'maison',
  'como-funciona': 'maison',
  cobertura: 'maison',
  top: 'hair',
  coleccion: 'hair',
  experiencia: 'hair',
  empaque: 'hair',
  cuidados: 'hair',
  'diario-massage': 'massage',
  'diario-lashes': 'lashes',
  'diario-brows': 'brows',
  'diario-nails': 'nails',
  'diario-makeup': 'makeup',
  'diario-hair': 'hair',
  'diario-cosmetics': 'cosmetics',
  'sobre-alexa': 'alexa',
  diario: 'diario',
};

const SERVICE_PILLAR_HOUSES = ['massage', 'lashes', 'brows', 'nails', 'makeup'];
const BOUTIQUE_PILLAR_HOUSES = ['hair', 'cosmetics'];

function resolveHouseFromHash(hash = window.location.hash) {
  const raw = String(hash || '').replace(/^#/, '');
  if (!raw || raw === '/' || raw === '/maison') {
    return { house: 'maison', scrollToId: null, journalHouse: null };
  }
  if (raw.startsWith('/')) {
    const parts = raw.slice(1).split('?')[0].split('/').filter(Boolean);
    const seg = (parts[0] || '').toLowerCase();
    const subSeg = (parts[1] || '').toLowerCase();
    if (seg === 'diario') {
      return {
        house: 'diario',
        scrollToId: null,
        journalHouse: JOURNAL_HOUSES.includes(subSeg) ? subSeg : 'all',
      };
    }
    if (VALID_HOUSES.includes(seg)) {
      return { house: seg, scrollToId: null, journalHouse: null };
    }
  }
  if (raw === 'diario') {
    return { house: 'diario', scrollToId: null, journalHouse: 'all' };
  }
  if (Object.hasOwn(SECTION_HOUSE_MAP, raw)) {
    return { house: SECTION_HOUSE_MAP[raw], scrollToId: raw, journalHouse: null };
  }
  return { house: 'maison', scrollToId: null, journalHouse: null };
}

function syncHouseNavCurrent(targetHouse) {
  document.querySelectorAll('[data-house-link]').forEach((el) => {
    if (el.dataset.houseLink === targetHouse) {
      el.setAttribute('aria-current', 'page');
    } else {
      el.removeAttribute('aria-current');
    }
  });
  const activePillar = SERVICE_PILLAR_HOUSES.includes(targetHouse)
    ? 'services'
    : BOUTIQUE_PILLAR_HOUSES.includes(targetHouse)
      ? 'boutique'
      : null;
  document.querySelectorAll('[data-nav-pillar]').forEach((btn) => {
    if (btn.dataset.navPillar === activePillar) {
      btn.setAttribute('aria-current', 'true');
    } else {
      btn.removeAttribute('aria-current');
    }
  });
}

function initNavPopovers() {
  const houseBar = document.getElementById('maison-house-bar');
  if (!houseBar) return;

  const supportsAnchor =
    typeof CSS !== 'undefined' && typeof CSS.supports === 'function' && CSS.supports('position-area', 'block-end');

  const positionFallback = (pop, trigger) => {
    if (supportsAnchor || !trigger) return;
    const rect = trigger.getBoundingClientRect();
    const popRect = pop.getBoundingClientRect();
    const margin = 12;
    const desiredTop = rect.bottom + 8;
    const desiredLeft = Math.max(margin, Math.min(rect.left, window.innerWidth - popRect.width - margin));
    pop.style.top = `${Math.round(desiredTop)}px`;
    pop.style.left = `${Math.round(desiredLeft)}px`;
  };

  houseBar.querySelectorAll('.maison-nav-popover').forEach((pop) => {
    const trigger = houseBar.querySelector(`[popovertarget="${pop.id}"]`);
    pop.addEventListener('toggle', (e) => {
      const isOpen = e.newState === 'open';
      if (trigger) trigger.setAttribute('aria-expanded', String(isOpen));
      if (isOpen) {
        houseBar.classList.remove('is-scroll-hidden');
        requestAnimationFrame(() => positionFallback(pop, trigger));
      }
    });
    pop.addEventListener('click', (e) => {
      if (e.target.closest('[data-house-link]')) {
        try {
          pop.hidePopover?.();
        } catch {
          // Ignore if already closed
        }
      }
    });
  });

  window.addEventListener(
    'resize',
    () => {
      houseBar.querySelectorAll('.maison-nav-popover').forEach((pop) => {
        if (!pop.matches?.(':popover-open')) return;
        const trigger = houseBar.querySelector(`[popovertarget="${pop.id}"]`);
        positionFallback(pop, trigger);
      });
    },
    { passive: true }
  );
}

async function navigateToHouse(houseId, { scrollToId = null, journalHouse = null, updateHash = true, focusHeading = true } = {}) {
  const target = VALID_HOUSES.includes(houseId) ? houseId : 'maison';
  const changedHouse = state.activeHouse !== target;
  const resolvedJournalHouse =
    target === 'diario' && journalHouse
      ? JOURNAL_HOUSES.includes(journalHouse) ? journalHouse : 'all'
      : null;

  const applyView = () => {
    state.activeHouse = target;
    document.documentElement.dataset.house = target;
    if (resolvedJournalHouse) {
      state.journalHouse = resolvedJournalHouse;
      syncJournalFilterButtons();
      renderJournal();
    }
    document.querySelectorAll('.maison-view').forEach((view) => {
      view.hidden = view.dataset.view !== target;
    });
    syncHouseNavCurrent(target);
  };

  const direction =
    state.activeHouse === 'maison' && target !== 'maison'
      ? 'forward'
      : target === 'maison' && state.activeHouse !== 'maison'
        ? 'back'
        : 'lateral';

  const canTransition =
    updateHash &&
    changedHouse &&
    typeof document.startViewTransition === 'function' &&
    window.matchMedia?.('(prefers-reduced-motion: no-preference)')?.matches;

  let activeVt = null;
  if (canTransition) {
    try {
      activeVt = document.startViewTransition({ update: applyView, types: [direction] });
      await activeVt.updateCallbackDone;
    } catch {
      try {
        activeVt = document.startViewTransition(applyView);
        await activeVt.updateCallbackDone;
      } catch {
        applyView();
      }
    }
  } else {
    applyView();
  }

  if (updateHash) {
    let desiredHash = scrollToId ? `#${scrollToId}` : `#/${target}`;
    if (target === 'diario' && !scrollToId && state.journalHouse !== 'all') {
      desiredHash = `#/diario/${state.journalHouse}`;
    }
    if (window.location.hash !== desiredHash) {
      try {
        window.history.pushState({ house: target, scrollToId, journalHouse: state.journalHouse }, '', desiredHash);
      } catch {
        window.location.hash = desiredHash;
      }
    }
  }

  if (scrollToId) {
    requestAnimationFrame(() => {
      const targetEl = document.getElementById(scrollToId);
      if (targetEl) {
        targetEl.scrollIntoView({ behavior: 'smooth' });
        if (targetEl.hasAttribute('tabindex')) {
          targetEl.focus({ preventScroll: true });
        }
      }
    });
  } else if (changedHouse) {
    window.scrollTo({ top: 0, behavior: 'auto' });
  }

  const runPostViewHooks = () => {
    const activeView = document.querySelector(`.maison-view[data-view="${target}"]`);
    if (activeView) {
      observeScrollReveals(activeView);
      hydrateProgressiveMedia(activeView);
    }
    if (focusHeading && changedHouse && !scrollToId) {
      const activeH1 = activeView?.querySelector('h1[tabindex="-1"]');
      activeH1?.focus({ preventScroll: true });
    }
  };

  if (activeVt?.finished) {
    activeVt.finished.finally(() => requestAnimationFrame(runPostViewHooks));
  } else {
    requestAnimationFrame(runPostViewHooks);
  }
}

function renderMaisonHub() {
  const catalog = window.MaisonCatalog;
  if (!catalog) return;

  const fromLabel = t('houses.fromPricePrefix');
  const exploreLabel = t('houses.hubCardExplore');

  const servicesGrid = document.getElementById('maison-services-grid');
  if (servicesGrid) {
    const servicesHouses = catalog.HOUSES.filter((h) => h.pillar === 'services');
    setContainerSkeletonState(servicesGrid, document.getElementById('maison-loading-status'), false);
    servicesGrid.innerHTML = servicesHouses
      .map((h) => {
        const name = catalog.getLocalized(h.name, state.lang);
        const note = catalog.getLocalized(h.shortNote || h.subtitle, state.lang);
        const priceText = h.fromUsd ? `${fromLabel} ${formatUsd(h.fromUsd)}` : '';
        return `
          <a href="${escapeHtml(h.route)}" class="hub-service-card" data-house-link="${escapeHtml(h.id)}">
            <div class="hub-service-card__media">
              <img src="${escapeHtml(h.image)}" alt="${escapeHtml(catalog.getLocalized(h.label, state.lang))}" width="896" height="1200" loading="eager">
            </div>
            <div class="hub-service-card__body">
              <div class="hub-service-card__head">
                <h3 class="hub-service-card__title">${escapeHtml(name)}</h3>
                ${priceText ? `<span class="hub-service-card__price">${escapeHtml(priceText)}</span>` : ''}
              </div>
              <p class="hub-service-card__note">${escapeHtml(note)}</p>
              <span class="hub-service-card__link">${escapeHtml(exploreLabel)} <span aria-hidden="true">→</span></span>
            </div>
          </a>
        `;
      })
      .join('');
    hydrateProgressiveMedia(servicesGrid);
    stampStagger(servicesGrid, '.hub-service-card');
  }

  const boutiqueGrid = document.getElementById('maison-boutique-grid');
  if (boutiqueGrid) {
    setContainerSkeletonState(boutiqueGrid, document.getElementById('maison-loading-status'), false);
    const boutiqueHouses = catalog.HOUSES.filter((h) => h.pillar === 'boutique');
    boutiqueGrid.innerHTML = boutiqueHouses
      .map((h) => {
        const name = catalog.getLocalized(h.name, state.lang);
        const note = catalog.getLocalized(h.shortNote || h.subtitle, state.lang);
        const policy = catalog.getLocalized(h.policy, state.lang);
        const cta = catalog.getLocalized(h.cta, state.lang);
        const priceText = h.fromUsd ? `${fromLabel} ${formatUsd(h.fromUsd)}` : '';
        return `
          <a href="${escapeHtml(h.route)}" class="hub-boutique-card" data-house-link="${escapeHtml(h.id)}">
            <div class="hub-boutique-card__media">
              <img src="${escapeHtml(h.image)}" alt="${escapeHtml(catalog.getLocalized(h.label, state.lang))}" width="896" height="1200" loading="lazy">
            </div>
            <div class="hub-boutique-card__body">
              <span class="hub-boutique-card__meta">${escapeHtml(policy)}</span>
              <h3 class="hub-boutique-card__title">${escapeHtml(name)}</h3>
              <p class="hub-boutique-card__note">${escapeHtml(note)}</p>
              ${priceText ? `<p class="hub-boutique-card__price">${escapeHtml(priceText)}</p>` : ''}
              <span class="hub-boutique-card__link">${escapeHtml(cta)} <span aria-hidden="true">→</span></span>
            </div>
          </a>
        `;
      })
      .join('');
    hydrateProgressiveMedia(boutiqueGrid);
    stampStagger(boutiqueGrid, '.hub-boutique-card');
  }

  // Fallback compatibility if legacy #maison-doors-grid exists
  const legacyGrid = document.getElementById('maison-doors-grid');
  if (legacyGrid) {
    legacyGrid.innerHTML = catalog.HOUSES.map((h) => {
      const name = catalog.getLocalized(h.name, state.lang);
      const sub = catalog.getLocalized(h.subtitle, state.lang);
      const policy = catalog.getLocalized(h.policy, state.lang);
      const cta = catalog.getLocalized(h.cta, state.lang);
      return `
        <a href="${escapeHtml(h.route)}" class="house-door" data-door="${escapeHtml(h.id)}" data-house-link="${escapeHtml(h.id)}">
          <div class="house-door__media">
            <img src="${escapeHtml(h.image)}" alt="${escapeHtml(catalog.getLocalized(h.label, state.lang))}" width="896" height="1200" loading="eager">
          </div>
          <div class="house-door__body">
            <h2 class="house-door__name">${escapeHtml(name)}</h2>
            <p class="house-door__sub">${escapeHtml(sub)}</p>
            <p class="house-door__policy">${escapeHtml(policy)}</p>
            <span class="house-door__cta">${escapeHtml(cta)} <span aria-hidden="true">→</span></span>
          </div>
        </a>
      `;
    }).join('');
  }
}

function getServiceActiveOption(service) {
  const opts = Array.isArray(service.durationOptions) && service.durationOptions.length
    ? service.durationOptions
    : [{ min: service.durationMin || 60, priceUsd: service.priceUsd || 0 }];
  const chosenMin = state.selectedDurations[service.id];
  return opts.find((o) => o.min === chosenMin) || opts[0];
}

function renderServiceCardsInto(containerId, services, ctaKey) {
  const grid = document.getElementById(containerId);
  const catalog = window.MaisonCatalog;
  if (!grid || !catalog) return;

  grid.innerHTML = services
    .filter((s) => s.active)
    .map((s) => {
      const name = catalog.getLocalized(s.name, state.lang);
      const tag = catalog.getLocalized(s.tag, state.lang);
      const desc = catalog.getLocalized(s.description, state.lang);
      const opts = Array.isArray(s.durationOptions) ? s.durationOptions : [{ min: s.durationMin, priceUsd: s.priceUsd }];
      const activeOpt = getServiceActiveOption(s);
      const deposit = calcDeposit(activeOpt.priceUsd);

      const durationsHtml =
        opts.length > 1
          ? `
            <div class="service-card__durations" role="group" aria-label="${escapeHtml(t('booking.durationLabel'))}">
              ${opts
                .map(
                  (o) =>
                    `<button type="button" class="duration-pill" data-duration-for="${escapeHtml(s.id)}" data-service-duration="${o.min}" aria-pressed="${o.min === activeOpt.min}">${o.min} ${escapeHtml(t('bag.durationUnit'))} · ${escapeHtml(formatUsd(o.priceUsd))}</button>`
                )
                .join('')}
            </div>
          `
          : '';

      return `
        <article class="service-card">
          <div class="service-card__media">
            <img src="${escapeHtml(s.image)}" alt="${escapeHtml(name)}" width="896" height="1200" loading="lazy">
            <span class="service-card__badge">${escapeHtml(tag)} · ${activeOpt.min} ${escapeHtml(t('bag.durationUnit'))}</span>
          </div>
          <div class="service-card__body">
            <h3 class="service-card__title">${escapeHtml(name)}</h3>
            <p class="service-card__desc">${escapeHtml(desc)}</p>
            ${durationsHtml}
            <div class="service-card__footer">
              <div class="service-card__pricing">
                <strong>${escapeHtml(formatPrice(activeOpt.priceUsd))}</strong>
                <small>${escapeHtml(t('bag.depositBadge'))}: ${escapeHtml(formatPrice(deposit))}</small>
              </div>
              <button type="button" class="house-cta-btn" data-open-booking="${escapeHtml(s.id)}" data-booking-duration="${activeOpt.min}">
                ${escapeHtml(t(ctaKey))}
              </button>
            </div>
          </div>
        </article>
      `;
    })
    .join('');
  hydrateProgressiveMedia(grid);
  stampStagger(grid, '.service-card');
}

function getHouseLabel(house) {
  if (house === 'lashes') return 'Lashes';
  if (house === 'brows') return state.lang === 'en' ? 'Brows' : 'Cejas';
  if (house === 'nails') return 'Nails';
  if (house === 'makeup') return state.lang === 'en' ? 'Makeup' : 'Maquillaje';
  if (house === 'massage') return 'Massage';
  if (house === 'cosmetics') return 'Cosmetics';
  return 'Hair';
}

function renderLashesHouse() {
  const catalog = window.MaisonCatalog;
  if (!catalog) return;
  renderServiceCardsInto('lashes-services-grid', catalog.LASH_SERVICES, 'houses.lashesBookBtn');
}

function renderBrowsHouse() {
  const catalog = window.MaisonCatalog;
  if (!catalog) return;
  renderServiceCardsInto('brows-services-grid', catalog.BROW_SERVICES, 'houses.browsBookBtn');
}

function renderNailsHouse() {
  const catalog = window.MaisonCatalog;
  if (!catalog) return;
  renderServiceCardsInto('nails-services-grid', catalog.NAIL_SERVICES, 'houses.nailsBookBtn');
}

function renderMakeupHouse() {
  const catalog = window.MaisonCatalog;
  if (!catalog) return;
  renderServiceCardsInto('makeup-services-grid', catalog.MAKEUP_SERVICES, 'houses.makeupBookBtn');
}

function renderMassageHouse() {
  const catalog = window.MaisonCatalog;
  if (!catalog) return;
  renderServiceCardsInto('massage-services-grid', catalog.MASSAGE_SERVICES, 'houses.massageBookBtn');
}

function renderCosmeticsHouse() {
  const grid = document.getElementById('cosmetics-grid');
  const catalog = window.MaisonCatalog;
  if (!grid || !catalog) return;

  document.querySelectorAll('#cosmetics-filter-tabs [data-cosmetics-cat]').forEach((btn) => {
    btn.setAttribute('aria-pressed', String(btn.dataset.cosmeticsCat === state.cosmeticsFilter));
  });

  const filtered = catalog.COSMETICS_PRODUCTS.filter(
    (p) => p.active && (state.cosmeticsFilter === 'all' || p.category === state.cosmeticsFilter)
  );

  grid.innerHTML = filtered
    .map((p) => {
      const name = catalog.getLocalized(p.name, state.lang);
      const tag = catalog.getLocalized(p.tag, state.lang);
      const desc = catalog.getLocalized(p.description, state.lang);
      const variants = Array.isArray(p.variants) ? p.variants : [];
      const chosenId = state.selectedSwatches[p.id];
      const activeVariant = variants.find((v) => v.id === chosenId) || variants[0];

      const swatchesHtml =
        variants.length > 0
          ? `
            <div class="cosmetic-card__swatches" role="group">
              ${variants
                .map(
                  (v) =>
                    `<button type="button" class="swatch-chip" data-cosmetic-id="${escapeHtml(p.id)}" data-cosmetic-swatch="${escapeHtml(v.id)}" aria-pressed="${v.id === activeVariant?.id}">
                      <span class="swatch-chip__dot" style="background-color:${escapeHtml(v.swatch || '#E6CCA6')};" aria-hidden="true"></span>
                      <span>${escapeHtml(catalog.getLocalized(v.label, state.lang))}</span>
                    </button>`
                )
                .join('')}
            </div>
          `
          : '';

      return `
        <article class="cosmetic-card">
          <div class="cosmetic-card__media">
            <img src="${escapeHtml(p.image)}" alt="${escapeHtml(name)}" width="896" height="1200" loading="lazy">
            <span class="cosmetic-card__badge">${escapeHtml(tag)} · ${escapeHtml(t('cosmetics.inStock'))}</span>
          </div>
          <div class="cosmetic-card__body">
            <h3 class="cosmetic-card__title">${escapeHtml(name)}</h3>
            <p class="cosmetic-card__desc">${escapeHtml(desc)}</p>
            ${swatchesHtml}
            <div class="cosmetic-card__footer">
              <div class="cosmetic-card__pricing">
                <strong>${escapeHtml(formatPrice(p.priceUsd))}</strong>
                <small>${escapeHtml(t('cosmetics.buyFull'))}</small>
              </div>
              <button type="button" class="house-cta-btn" data-add-cosmetic="${escapeHtml(p.id)}">
                ${escapeHtml(t('cosmetics.addBtn'))}
              </button>
            </div>
          </div>
        </article>
      `;
    })
    .join('');
  hydrateProgressiveMedia(grid);
  stampStagger(grid, '.cosmetic-card');
}

function addCosmeticToBag(productId) {
  const catalog = window.MaisonCatalog;
  const prod = catalog?.getCosmeticById?.(productId);
  if (!prod) return;
  const variant =
    prod.variants?.find((v) => v.id === state.selectedSwatches[prod.id]) || prod.variants?.[0] || null;
  const variantId = variant?.id || 'default';
  const variantLabel = variant ? catalog.getLocalized(variant.label, state.lang) : '';
  const name = catalog.getLocalized(prod.name, state.lang);
  const key = `cosmetics|${prod.id}|${variantId}|compra`;

  const existing = state.bag.find((i) => i.key === key);
  if (existing) {
    existing.qty = (existing.qty || 1) + 1;
  } else {
    state.bag.push({
      key,
      kind: 'product',
      house: 'cosmetics',
      productId: prod.id,
      variantId,
      variantLabel,
      name,
      image: prod.image,
      unitPrice: Number(prod.priceUsd) || 0,
      mode: 'compra',
      qty: 1,
    });
  }

  persistBag();
  renderBag();
  showToast(t('cosmetics.addedToast', { name }));
  openTopLayer(document.getElementById('bag-dialog'));
}

function getBookingServiceAndOption() {
  const catalog = window.MaisonCatalog;
  const all = catalog?.getAllServices?.() || [];
  const service = all.find((s) => s.id === state.booking.serviceId) || all[0] || null;
  if (!service) return { service: null, option: null };
  const opts = Array.isArray(service.durationOptions) && service.durationOptions.length
    ? service.durationOptions
    : [{ min: service.durationMin || 60, priceUsd: service.priceUsd || 0 }];
  const option = opts.find((o) => o.min === Number(state.booking.durationMin)) || opts[0];
  return { service, option };
}

function clearBookingErrors() {
  ['booking-date-error', 'booking-slot-error', 'booking-address-error'].forEach((id) => {
    const el = document.getElementById(id);
    if (el) {
      el.hidden = true;
      el.textContent = '';
    }
  });
  document.getElementById('booking-date-input')?.removeAttribute('aria-invalid');
  document.getElementById('booking-address')?.removeAttribute('aria-invalid');
}

function renderServiceBookingModal() {
  const catalog = window.MaisonCatalog;
  const booking = window.MaisonBooking;
  if (!catalog || !booking) return;

  const { service, option } = getBookingServiceAndOption();
  if (!service || !option) return;

  const zone = catalog.getZoneById(state.booking.zoneId);
  const allServices = catalog.getAllServices();

  const houseCrumb = document.getElementById('booking-house-crumb');
  if (houseCrumb) {
    houseCrumb.textContent = getHouseLabel(service.house);
  }

  const selectEl = document.getElementById('booking-service-select');
  if (selectEl) {
    const houseOrder = ['massage', 'lashes', 'brows', 'nails', 'makeup', 'hair'];
    selectEl.innerHTML = houseOrder
      .map((hid) => {
        const list = allServices.filter((s) => s.house === hid);
        if (!list.length) return '';
        const grpLabel = escapeHtml(getHouseLabel(hid));
        const optionsHtml = list
          .map(
            (s) =>
              `<option value="${escapeHtml(s.id)}"${s.id === service.id ? ' selected' : ''}>${escapeHtml(catalog.getLocalized(s.name, state.lang))} — ${escapeHtml(formatUsd(s.priceUsd))}</option>`
          )
          .join('');
        return `<optgroup label="${grpLabel}">${optionsHtml}</optgroup>`;
      })
      .join('');
  }

  const durWrap = document.getElementById('booking-duration-wrap');
  const durChips = document.getElementById('booking-duration-chips');
  const opts = Array.isArray(service.durationOptions) ? service.durationOptions : [option];
  if (durWrap && durChips) {
    if (opts.length > 1) {
      durWrap.hidden = false;
      durChips.innerHTML = opts
        .map(
          (o) =>
            `<button type="button" class="booking-seg-btn" data-booking-dur="${o.min}" aria-pressed="${o.min === option.min}">${o.min} ${escapeHtml(t('bag.durationUnit'))} · ${escapeHtml(formatUsd(o.priceUsd))}</button>`
        )
        .join('');
    } else {
      durWrap.hidden = true;
    }
  }

  const zoneSelect = document.getElementById('booking-zone-select');
  if (zoneSelect) {
    zoneSelect.innerHTML = catalog.SERVICE_ZONES.map((z) => {
      const feeText = z.travelFeeUsd > 0 ? `+${formatUsd(z.travelFeeUsd)}` : `${t('booking.zoneIncluded')} · US$0`;
      return `<option value="${escapeHtml(z.id)}"${z.id === zone.id ? ' selected' : ''}>${escapeHtml(z.label)} (${escapeHtml(feeText)})</option>`;
    }).join('');
  }

  const bufferNote = document.getElementById('booking-buffer-note');
  if (bufferNote) {
    bufferNote.textContent = t('booking.bufferInfo', {
      travel: zone.travelMin,
      duration: option.min,
      prep: service.prepAndCleanMin || booking.DEFAULT_PREP_MIN,
    });
  }

  const quickDates = getUpcomingOpenDates(5);
  if (!state.booking.dateIso || booking.isClosedDate(state.booking.dateIso)) {
    state.booking.dateIso = quickDates[0]?.iso || '';
  }

  const quickDatesEl = document.getElementById('booking-quick-dates');
  if (quickDatesEl) {
    quickDatesEl.innerHTML = quickDates
      .map(
        (d) =>
          `<button type="button" class="booking-date-tile" data-booking-date="${escapeHtml(d.iso)}" aria-pressed="${d.iso === state.booking.dateIso}" aria-label="${escapeHtml(d.label)}"><span class="booking-date-tile__dow">${escapeHtml(d.dayShort || '')}</span><strong class="booking-date-tile__num">${escapeHtml(d.dayNum || '')}</strong><span class="booking-date-tile__mon">${escapeHtml(d.monthShort || '')}</span></button>`
      )
      .join('');
  }

  const dateInput = document.getElementById('booking-date-input');
  if (dateInput) {
    dateInput.min = formatLocalIsoDate(new Date());
    if (dateInput.value !== state.booking.dateIso) {
      dateInput.value = state.booking.dateIso;
    }
  }

  const scheduleInfo = booking.getScheduleForDate(state.booking.dateIso);
  const scheduleNote = document.getElementById('booking-schedule-note');
  if (scheduleNote) {
    const baseNote = scheduleInfo.isWeekend ? t('booking.scheduleNoteWeekend') : t('booking.scheduleNoteWeekday');
    const nightNote = service.house === 'massage' ? t('booking.scheduleNoteNightSuffix') : '';
    scheduleNote.textContent = `${baseNote}${nightNote}`;
  }

  const periodTabsEl = document.getElementById('booking-period-tabs');
  const slotsGrid = document.getElementById('booking-slots-grid');
  const selectionBar = document.getElementById('booking-selection-bar');
  if (slotsGrid) {
    const slots = booking.getAvailableSlots({
      dateIso: state.booking.dateIso,
      durationMin: option.min,
      zoneId: zone.id,
      prepCleanMin: service.prepAndCleanMin || booking.DEFAULT_PREP_MIN,
      pendingBagItems: state.bag,
      house: service.house,
    });

    if (slots.length === 0) {
      state.booking.startMin = null;
      state.booking.slotPeriod = '';
      if (periodTabsEl) periodTabsEl.innerHTML = '';
      slotsGrid.innerHTML = `<p class="hint" style="grid-column:1 / -1; margin:0;">${escapeHtml(t('booking.noSlots'))}</p>`;
    } else {
      const stillValid = slots.some((s) => s.startMin === state.booking.startMin && s.available);
      if (!stillValid) state.booking.startMin = null;

      const periodDefs = [
        {
          id: 'morning',
          label: t('booking.periodMorning'),
          items: slots.filter((s) => s.startMin < 12 * 60),
        },
        {
          id: 'afternoon',
          label: t('booking.periodAfternoon'),
          items: slots.filter((s) => s.startMin >= 12 * 60 && s.startMin < 19 * 60),
        },
        {
          id: 'night',
          label: service.house === 'massage' ? `🌙 ${t('booking.periodNightMassage')}` : `🌙 ${t('booking.periodNight')}`,
          items: slots.filter((s) => s.startMin >= 19 * 60),
        },
      ].filter((p) => p.items.length > 0);

      if (typeof state.booking.startMin === 'number') {
        const matchPeriod = periodDefs.find((p) => p.items.some((s) => s.startMin === state.booking.startMin));
        if (matchPeriod && !state.booking.slotPeriod) {
          state.booking.slotPeriod = matchPeriod.id;
        }
      }
      if (!periodDefs.some((p) => p.id === state.booking.slotPeriod)) {
        const firstOpen = periodDefs.find((p) => p.items.some((s) => s.available));
        state.booking.slotPeriod = (firstOpen || periodDefs[0]).id;
      }

      if (periodTabsEl) {
        periodTabsEl.innerHTML = periodDefs
          .map((p) => {
            const openCount = p.items.filter((s) => s.available).length;
            return `<button type="button" class="booking-period-btn" data-booking-period="${p.id}" aria-pressed="${p.id === state.booking.slotPeriod}"><span>${escapeHtml(p.label)}</span><span class="booking-period-count">${openCount}</span></button>`;
          })
          .join('');
      }

      const activePeriod = periodDefs.find((p) => p.id === state.booking.slotPeriod) || periodDefs[0];
      slotsGrid.innerHTML = activePeriod.items
        .map((s) => {
          const isSelected = s.available && s.startMin === state.booking.startMin;
          const nightClass = s.isNight ? ' slot-btn--night' : '';
          const tagHtml = !s.available
            ? `<span class="slot-btn__tag">${escapeHtml(t('booking.slotsBusy'))}</span>`
            : s.nightApplies
              ? `<span class="slot-btn__tag">${escapeHtml(t('booking.nightTagShort'))}</span>`
              : '';
          return `<button type="button" class="slot-btn${nightClass}" data-booking-slot="${s.startMin}" aria-pressed="${isSelected}"${s.available ? '' : ' disabled'}><span>${escapeHtml(s.label)}</span>${tagHtml}</button>`;
        })
        .join('');
      const slotSig = `${state.booking.dateIso}|${activePeriod.id}|${service.id}`;
      if (window.__lastSlotSig !== slotSig) {
        window.__lastSlotSig = slotSig;
        stampStagger(slotsGrid, '.slot-btn');
      }
    }
  }

  if (selectionBar) {
    if (typeof state.booking.startMin === 'number') {
      const startLabel = booking.formatMinutes(state.booking.startMin);
      const endLabel = booking.formatMinutes(state.booking.startMin + option.min);
      const dateMatch = quickDates.find((d) => d.iso === state.booking.dateIso);
      const dateLabel = dateMatch ? dateMatch.label : state.booking.dateIso;
      selectionBar.classList.add('is-selected');
      selectionBar.innerHTML = `<span aria-hidden="true">✓</span><span>${escapeHtml(t('booking.selectedSlotSummary', { date: dateLabel, start: startLabel, end: endLabel }))}</span>`;
      pulseBookingSelectionBar(`${state.booking.dateIso}|${state.booking.startMin}`);
    } else {
      _lastPulsedSlotKey = '';
      selectionBar.classList.remove('is-selected', 'is-slot-pulse');
      selectionBar.innerHTML = `<span aria-hidden="true">◇</span><span>${escapeHtml(t('booking.pickSlotHint'))}</span>`;
    }
  }

  const addrInput = document.getElementById('booking-address');
  if (addrInput && document.activeElement !== addrInput && addrInput.value !== state.booking.address) {
    addrInput.value = state.booking.address || '';
  }

  const intakeEl = document.getElementById('booking-intake-fields');
  if (intakeEl) {
    const notesVal = escapeHtml(state.booking.intakeNotes || '');
    if (service.intakeForm === 'massage') {
      intakeEl.innerHTML = `
        <div class="booking-pressure-row">
          <span class="booking-label">${escapeHtml(t('booking.intakePressureLabel'))}</span>
          <div class="booking-seg-group" role="group">
            ${['soft', 'medium', 'firm']
              .map(
                (p) =>
                  `<button type="button" class="booking-seg-btn" data-booking-pressure="${p}" aria-pressed="${state.booking.intakePressure === p}">${escapeHtml(t(`booking.pressure${p.charAt(0).toUpperCase()}${p.slice(1)}`))}</button>`
              )
              .join('')}
          </div>
        </div>
        <label for="booking-intake-notes" class="booking-label">${escapeHtml(t('booking.intakeMassageLabel'))}</label>
        <input id="booking-intake-notes" name="intakeNotes" type="text" class="booking-control" value="${notesVal}" placeholder="${escapeHtml(t('booking.intakeMassagePlaceholder'))}">
      `;
    } else if (service.intakeForm === 'lashes') {
      intakeEl.innerHTML = `
        <label for="booking-intake-notes" class="booking-label">${escapeHtml(t('booking.intakeLashesLabel'))}</label>
        <input id="booking-intake-notes" name="intakeNotes" type="text" class="booking-control" value="${notesVal}" placeholder="${escapeHtml(t('booking.intakeLashesPlaceholder'))}">
      `;
    } else if (service.intakeForm === 'brows') {
      intakeEl.innerHTML = `
        <label for="booking-intake-notes" class="booking-label">${escapeHtml(t('booking.intakeBrowsLabel'))}</label>
        <input id="booking-intake-notes" name="intakeNotes" type="text" class="booking-control" value="${notesVal}" placeholder="${escapeHtml(t('booking.intakeBrowsPlaceholder'))}">
      `;
    } else if (service.intakeForm === 'nails') {
      intakeEl.innerHTML = `
        <label for="booking-intake-notes" class="booking-label">${escapeHtml(t('booking.intakeNailsLabel'))}</label>
        <input id="booking-intake-notes" name="intakeNotes" type="text" class="booking-control" value="${notesVal}" placeholder="${escapeHtml(t('booking.intakeNailsPlaceholder'))}">
      `;
    } else if (service.intakeForm === 'makeup') {
      intakeEl.innerHTML = `
        <label for="booking-intake-notes" class="booking-label">${escapeHtml(t('booking.intakeMakeupLabel'))}</label>
        <input id="booking-intake-notes" name="intakeNotes" type="text" class="booking-control" value="${notesVal}" placeholder="${escapeHtml(t('booking.intakeMakeupPlaceholder'))}">
      `;
    } else {
      intakeEl.innerHTML = `
        <label for="booking-intake-notes" class="booking-label">${escapeHtml(t('booking.intakeHairLabel'))}</label>
        <input id="booking-intake-notes" name="intakeNotes" type="text" class="booking-control" value="${notesVal}" placeholder="${escapeHtml(t('booking.intakeHairPlaceholder'))}">
      `;
    }
  }

  const baseServicePrice = Number(option.priceUsd) || 0;
  const nightSurchargeUsd =
    typeof state.booking.startMin === 'number'
      ? booking.computeNightSurcharge(baseServicePrice, state.booking.startMin, service.house)
      : 0;
  const effectiveServiceTotal = baseServicePrice + nightSurchargeUsd;
  const travelFee = Number(zone.travelFeeUsd) || 0;
  const combinedTotal = effectiveServiceTotal + travelFee;
  const deposit = calcDeposit(effectiveServiceTotal) + (travelFee > 0 ? calcDeposit(travelFee) : 0);
  const balance = calcBalance(combinedTotal, deposit);

  document.getElementById('booking-service-price').textContent = formatPrice(baseServicePrice);
  const nightRow = document.getElementById('booking-night-row');
  const nightPriceEl = document.getElementById('booking-night-price');
  if (nightRow && nightPriceEl) {
    nightRow.hidden = nightSurchargeUsd <= 0;
    nightPriceEl.textContent = `+${formatPrice(nightSurchargeUsd)}`;
  }
  const travelLabelEl = document.getElementById('booking-travel-label');
  if (travelLabelEl) {
    travelLabelEl.textContent = t('booking.travelShortLabel');
    travelLabelEl.title = t('booking.travelLabel', { zone: zone.label });
  }
  document.getElementById('booking-travel-price').textContent =
    travelFee > 0 ? formatPrice(travelFee) : t('bag.travelIncluded');
  const balanceDop = calcDopBalance(combinedTotal, deposit);
  document.getElementById('booking-balance-price').textContent = formatPrice(balance, balanceDop);
  document.getElementById('booking-deposit-price').textContent = formatPrice(deposit);
}

function openServiceBookingModal(serviceId = 'massage-relax', durationMin = null, zoneId = null) {
  const catalog = window.MaisonCatalog;
  if (!catalog) return;
  const svc = catalog.getServiceById(serviceId) || catalog.MASSAGE_SERVICES[0];
  if (!svc) return;

  const opts = Array.isArray(svc.durationOptions) ? svc.durationOptions : [{ min: svc.durationMin, priceUsd: svc.priceUsd }];
  const desiredDur = Number(durationMin) || state.selectedDurations[svc.id] || opts[0].min;

  state.booking.serviceId = svc.id;
  state.booking.durationMin = opts.some((o) => o.min === desiredDur) ? desiredDur : opts[0].min;
  if (zoneId) {
    state.booking.zoneId = catalog.getZoneById(zoneId).id;
  }
  state.booking.startMin = null;
  state.booking.slotPeriod = '';
  if (!state.booking.dateIso || window.MaisonBooking?.isClosedDate?.(state.booking.dateIso)) {
    state.booking.dateIso = getUpcomingOpenDates(5)[0]?.iso || '';
  }
  const guest = getGuestProfile();
  if (!state.booking.address && guest.address) {
    state.booking.address = guest.address;
  }

  clearBookingErrors();
  renderServiceBookingModal();
  openTopLayer(document.getElementById('service-booking-dialog'));
}

async function handleServiceBookingSubmit(event) {
  event.preventDefault();
  clearBookingErrors();
  const catalog = window.MaisonCatalog;
  const booking = window.MaisonBooking;
  if (!catalog || !booking) return;

  const { service, option } = getBookingServiceAndOption();
  if (!service || !option) return;

  const zone = catalog.getZoneById(state.booking.zoneId);
  const dateInput = document.getElementById('booking-date-input');
  const dateIso = dateInput?.value || state.booking.dateIso;
  state.booking.dateIso = dateIso;

  const addrInput = document.getElementById('booking-address');
  const address = (addrInput?.value || state.booking.address || '').trim();
  state.booking.address = address;

  const notesInput = document.getElementById('booking-intake-notes');
  if (notesInput) state.booking.intakeNotes = notesInput.value.trim();

  let valid = true;
  let firstInvalidFocus = null;
  if (!dateIso || booking.isClosedDate(dateIso)) {
    const err = document.getElementById('booking-date-error');
    if (err) {
      err.textContent = t('booking.noSlots');
      err.hidden = false;
    }
    dateInput?.setAttribute('aria-invalid', 'true');
    firstInvalidFocus = firstInvalidFocus || dateInput;
    valid = false;
  }

  if (
    typeof state.booking.startMin !== 'number' ||
    !booking.isSlotStillAvailable({
      dateIso,
      startMin: state.booking.startMin,
      durationMin: option.min,
      zoneId: zone.id,
      prepCleanMin: service.prepAndCleanMin || booking.DEFAULT_PREP_MIN,
      pendingBagItems: state.bag,
      house: service.house,
    })
  ) {
    const err = document.getElementById('booking-slot-error');
    if (err) {
      err.textContent = t('booking.slotError');
      err.hidden = false;
    }
    renderServiceBookingModal();
    firstInvalidFocus = firstInvalidFocus || document.querySelector('#booking-slots-grid .slot-btn:not(:disabled)');
    valid = false;
  }

  if (address.length < 6) {
    const err = document.getElementById('booking-address-error');
    if (err) {
      err.textContent = t('booking.addressError');
      err.hidden = false;
    }
    addrInput?.setAttribute('aria-invalid', 'true');
    firstInvalidFocus = firstInvalidFocus || addrInput;
    valid = false;
  }

  if (!valid) {
    firstInvalidFocus?.focus();
    return;
  }

  if (!valid) return;

  const win = booking.computeBlockedWindow({
    startMin: state.booking.startMin,
    durationMin: option.min,
    travelMin: zone.travelMin,
    prepCleanMin: service.prepAndCleanMin || booking.DEFAULT_PREP_MIN,
  });

  const basePriceUsd = Number(option.priceUsd) || 0;
  const isNight = booking.isNightSlot(win.startMin);
  const nightSurchargeUsd = booking.computeNightSurcharge(basePriceUsd, win.startMin, service.house);
  const serviceName = catalog.getLocalized(service.name, state.lang);
  const key = `appt|${service.id}|${dateIso}|${state.booking.startMin}|${zone.id}`;
  state.bag.push({
    key,
    kind: 'appointment',
    house: service.house,
    serviceId: service.id,
    serviceName,
    name: serviceName,
    image: service.image,
    basePriceUsd,
    nightSurchargeUsd,
    isNight,
    unitPrice: basePriceUsd + nightSurchargeUsd,
    mode: 'reserva',
    durationMin: option.min,
    zoneId: zone.id,
    zoneLabel: zone.label,
    travelFeeUsd: Number(zone.travelFeeUsd) || 0,
    travelMin: Number(zone.travelMin) || 15,
    prepCleanMin: service.prepAndCleanMin || booking.DEFAULT_PREP_MIN,
    dateIso,
    startMin: win.startMin,
    endMin: win.endMin,
    blockedStart: win.blockedStart,
    blockedEnd: win.blockedEnd,
    address,
    intakePressure: service.intakeForm === 'massage' ? state.booking.intakePressure : '',
    intakeNotes: state.booking.intakeNotes || '',
    qty: 1,
  });

  persistBag();
  renderBag();
  showToast(
    t('booking.addedToast', {
      service: serviceName,
      date: formatDisplayDateFromIso(dateIso),
      time: booking.formatMinutes(win.startMin),
    })
  );

  await closeTopLayer(document.getElementById('service-booking-dialog'));
  openTopLayer(document.getElementById('bag-dialog'));
}

/* ==========================================================================
   Inicialización y Eventos
   ========================================================================== */
document.addEventListener('DOMContentLoaded', () => {
  if (!Object.hasOwn(HTMLElement.prototype, 'popover')) {
    const polyfillScript = document.createElement('script');
    polyfillScript.type = 'module';
    polyfillScript.src = 'https://unpkg.com/@oddbird/popover-polyfill@latest/dist/popover.min.js';
    document.head.appendChild(polyfillScript);
  }
  initAccessibleValidation();
  initRoyalDatePickers();
  initScrollNavigation();
  initNavPopovers();
  updateCategoryCounts();
  const urlParams = new URLSearchParams(window.location.search);
  const paramLang = urlParams.get('lang');
  const hasDeepLink = ['lang', 'book', 'product', 'addCosmetic', 'article'].some((k) => urlParams.has(k));
  if (paramLang === 'es' || paramLang === 'en') {
    state.lang = paramLang;
    applyLanguage(state.lang, true);
  } else {
    applyLanguage(state.lang, false);
  }
  applyCurrencyPrimary(state.currencyPrimary, false);

  const initialRoute = resolveHouseFromHash(window.location.hash);
  hydrateProgressiveMedia(document);
  navigateToHouse(initialRoute.house, {
    scrollToId: initialRoute.scrollToId,
    journalHouse: initialRoute.journalHouse || null,
    updateHash: false,
    focusHeading: false,
  });

  const handleHistoryRoute = () => {
    const parsed = resolveHouseFromHash(window.location.hash);
    const sameDiarioFilter =
      parsed.house === 'diario' && (parsed.journalHouse || 'all') === state.journalHouse;
    if (parsed.house === state.activeHouse && !parsed.scrollToId && (parsed.house !== 'diario' || sameDiarioFilter)) {
      return;
    }
    navigateToHouse(parsed.house, {
      scrollToId: parsed.scrollToId,
      journalHouse: parsed.journalHouse || null,
      updateHash: false,
      focusHeading: parsed.house !== state.activeHouse,
    });
  };
  window.addEventListener('hashchange', handleHistoryRoute);
  window.addEventListener('popstate', handleHistoryRoute);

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
      return;
    }

    const journalHouseBtn = e.target.closest('[data-open-journal-house]');
    if (journalHouseBtn) {
      e.preventDefault();
      const targetJournalHouse = journalHouseBtn.dataset.openJournalHouse || 'all';
      const salonDialog = document.getElementById('salon-menu-dialog');
      if (salonDialog?.open) closeTopLayer(salonDialog);
      document.getElementById('atelier-prefs-popover')?.hidePopover?.();
      navigateToHouse('diario', { journalHouse: targetJournalHouse, updateHash: true, focusHeading: true });
      return;
    }

    const houseLink = e.target.closest('[data-house-link]');
    if (houseLink) {
      e.preventDefault();
      const targetHouse = houseLink.dataset.houseLink;
      const salonDialog = document.getElementById('salon-menu-dialog');
      if (salonDialog?.open) closeTopLayer(salonDialog);
      document.getElementById('atelier-prefs-popover')?.hidePopover?.();
      navigateToHouse(targetHouse, {
        journalHouse: targetHouse === 'diario' ? 'all' : null,
        updateHash: true,
        focusHeading: true,
      });
      return;
    }

    const openBookingBtn = e.target.closest('[data-open-booking]');
    if (openBookingBtn) {
      e.preventDefault();
      const salonDialog = document.getElementById('salon-menu-dialog');
      if (salonDialog?.open) closeTopLayer(salonDialog);
      const svcId = openBookingBtn.dataset.openBooking || 'massage-relax';
      const dur = openBookingBtn.dataset.bookingDuration || null;
      openServiceBookingModal(svcId, dur);
      return;
    }

    const anchorLink = e.target.closest('a[href^="#"]');
    if (anchorLink) {
      const hrefVal = anchorLink.getAttribute('href') || '';
      const rawId = hrefVal.slice(1);
      if (Object.hasOwn(SECTION_HOUSE_MAP, rawId)) {
        e.preventDefault();
        const salonDialog = document.getElementById('salon-menu-dialog');
        if (salonDialog?.open) closeTopLayer(salonDialog);
        navigateToHouse(SECTION_HOUSE_MAP[rawId], {
          scrollToId: rawId === 'diario' ? null : rawId,
          journalHouse: rawId === 'diario' ? 'all' : null,
          updateHash: true,
          focusHeading: rawId === 'diario',
        });
      }
    }
  });

  // Registrar diálogos en Top Layer
  const salonMenuDialog = document.getElementById('salon-menu-dialog');
  const productDialog = document.getElementById('product-dialog');
  const bagDialog = document.getElementById('bag-dialog');
  const checkoutDialog = document.getElementById('checkout-dialog');
  const ordersDialog = document.getElementById('orders-dialog');
  const articleDialog = document.getElementById('article-dialog');
  const serviceBookingDialog = document.getElementById('service-booking-dialog');

  [salonMenuDialog, productDialog, bagDialog, checkoutDialog, ordersDialog, articleDialog, serviceBookingDialog].forEach(wireDialogBehavior);
  window.AmatistaKuromiGame?.init();

  if (hasDeepLink) {
    const paramBook = urlParams.get('book');
    const paramDur = urlParams.get('dur');
    const paramZone = urlParams.get('zone');
    const paramProduct = urlParams.get('product');
    const paramCosmetic = urlParams.get('addCosmetic');
    const paramArticle = urlParams.get('article');

    if (paramBook) {
      openServiceBookingModal(paramBook, paramDur ? Number(paramDur) : null, paramZone || null);
    } else if (paramProduct) {
      openQuickView(paramProduct);
    } else if (paramCosmetic) {
      addCosmeticToBag(paramCosmetic);
    } else if (paramArticle) {
      openArticle(paramArticle);
    }

    try {
      window.history.replaceState(null, '', window.location.pathname + window.location.hash);
    } catch {
      // ignore replaceState errors
    }
  }

  // Acciones del Maison Hub, Dock móvil y vistas de las 5 casas + Diario
  document.getElementById('hub-open-booking-btn')?.addEventListener('click', () => openServiceBookingModal('massage-relax'));
  document.getElementById('hub-open-journal-btn')?.addEventListener('click', () => {
    navigateToHouse('diario', { journalHouse: 'all', updateHash: true, focusHeading: true });
  });
  document.getElementById('dock-open-booking-btn')?.addEventListener('click', () => openServiceBookingModal('massage-relax'));

  document.getElementById('booking-close-btn')?.addEventListener('click', () => closeTopLayer(serviceBookingDialog));
  document.getElementById('service-booking-form')?.addEventListener('submit', handleServiceBookingSubmit);
  document.getElementById('booking-service-select')?.addEventListener('change', (e) => {
    state.booking.serviceId = e.target.value;
    const svc = window.MaisonCatalog?.getServiceById?.(e.target.value);
    state.booking.durationMin = svc?.durationMin || 60;
    state.booking.startMin = null;
    clearBookingErrors();
    renderServiceBookingModal();
  });
  document.getElementById('booking-zone-select')?.addEventListener('change', (e) => {
    state.booking.zoneId = e.target.value;
    clearBookingErrors();
    renderServiceBookingModal();
  });
  document.getElementById('booking-date-input')?.addEventListener('change', (e) => {
    state.booking.dateIso = e.target.value;
    state.booking.startMin = null;
    state.booking.slotPeriod = '';
    clearBookingErrors();
    renderServiceBookingModal();
  });
  serviceBookingDialog?.addEventListener('click', (e) => {
    const durBtn = e.target.closest('[data-booking-dur]');
    if (durBtn) {
      state.booking.durationMin = Number(durBtn.dataset.bookingDur);
      state.booking.startMin = null;
      clearBookingErrors();
      renderServiceBookingModal();
      return;
    }
    const zoneBtn = e.target.closest('[data-booking-zone]');
    if (zoneBtn) {
      state.booking.zoneId = zoneBtn.dataset.bookingZone;
      state.booking.startMin = null;
      clearBookingErrors();
      renderServiceBookingModal();
      return;
    }
    const dateBtn = e.target.closest('[data-booking-date]');
    if (dateBtn) {
      state.booking.dateIso = dateBtn.dataset.bookingDate;
      state.booking.startMin = null;
      state.booking.slotPeriod = '';
      clearBookingErrors();
      renderServiceBookingModal();
      return;
    }
    const periodBtn = e.target.closest('[data-booking-period]');
    if (periodBtn) {
      state.booking.slotPeriod = periodBtn.dataset.bookingPeriod;
      renderServiceBookingModal();
      return;
    }
    const slotBtn = e.target.closest('[data-booking-slot]');
    if (slotBtn && !slotBtn.disabled) {
      state.booking.startMin = Number(slotBtn.dataset.bookingSlot);
      clearBookingErrors();
      renderServiceBookingModal();
      return;
    }
    const pressBtn = e.target.closest('[data-booking-pressure]');
    if (pressBtn) {
      state.booking.intakePressure = pressBtn.dataset.bookingPressure;
      renderServiceBookingModal();
    }
  });
  serviceBookingDialog?.addEventListener('input', (e) => {
    if (e.target.id === 'booking-address') {
      state.booking.address = e.target.value;
      if (e.target.value.trim().length >= 6) {
        e.target.removeAttribute('aria-invalid');
        const err = document.getElementById('booking-address-error');
        if (err) {
          err.hidden = true;
          err.textContent = '';
        }
      }
    }
    if (e.target.id === 'booking-intake-notes') state.booking.intakeNotes = e.target.value;
  });

  document.getElementById('massage-services-grid')?.addEventListener('click', (e) => {
    const durBtn = e.target.closest('[data-service-duration]');
    if (!durBtn) return;
    const svcId = durBtn.dataset.durationFor;
    state.selectedDurations[svcId] = Number(durBtn.dataset.serviceDuration);
    renderMassageHouse();
  });

  document.getElementById('cosmetics-filter-tabs')?.addEventListener('click', (e) => {
    const tabBtn = e.target.closest('[data-cosmetics-cat]');
    if (!tabBtn) return;
    state.cosmeticsFilter = tabBtn.dataset.cosmeticsCat;
    runGridTransition(() => renderCosmeticsHouse());
  });

  document.getElementById('cosmetics-grid')?.addEventListener('click', (e) => {
    const swatchBtn = e.target.closest('[data-cosmetic-swatch]');
    if (swatchBtn) {
      state.selectedSwatches[swatchBtn.dataset.cosmeticId] = swatchBtn.dataset.cosmeticSwatch;
      renderCosmeticsHouse();
      return;
    }
    const addBtn = e.target.closest('[data-add-cosmetic]');
    if (addBtn) {
      addCosmeticToBag(addBtn.dataset.addCosmetic);
    }
  });

  document.getElementById('bag-bundle-checkbox')?.addEventListener('change', (e) => {
    state.deliverWithAppointment = Boolean(e.target.checked);
    refreshCheckoutSummaryStrip();
  });

  articleDialog?.addEventListener('close', () => {
    state.activeArticleId = null;
    articleDialog.setAttribute('aria-labelledby', 'reader-header-title');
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

  // Desplegable de Preferencias Móviles (#atelier-prefs-popover)
  const prefsPopover = document.getElementById('atelier-prefs-popover');
  const prefsTrigger = document.getElementById('dock-prefs-trigger');
  if (prefsPopover && prefsTrigger) {
    prefsPopover.addEventListener('toggle', (event) => {
      prefsTrigger.setAttribute('aria-expanded', String(event.newState === 'open'));
    });
    document.getElementById('dock-open-orders-btn')?.addEventListener('click', () => {
      prefsPopover.hidePopover?.();
      renderOrdersHistory();
      openTopLayer(ordersDialog);
    });
    document.getElementById('dock-open-salon-btn')?.addEventListener('click', () => {
      prefsPopover.hidePopover?.();
      openTopLayer(salonMenuDialog);
    });
    window.matchMedia?.('(min-width: 960px)')?.addEventListener?.('change', (mq) => {
      if (mq.matches && prefsPopover.matches?.(':popover-open')) {
        prefsPopover.hidePopover?.();
      }
    });
  }

  // Disclosure de tasa de referencia y política 30% (#rate-info-popover)
  const ratePopover = document.getElementById('rate-info-popover');
  const rateTrigger = document.getElementById('rate-info-trigger');
  if (ratePopover && rateTrigger) {
    ratePopover.addEventListener('toggle', (event) => {
      rateTrigger.setAttribute('aria-expanded', String(event.newState === 'open'));
    });
  }

  // Botones generales de encabezado y pie
  document.getElementById('qv-close-btn')?.addEventListener('click', () => closeTopLayer(productDialog));
  document.getElementById('bag-close-btn')?.addEventListener('click', () => closeTopLayer(bagDialog));
  document.getElementById('checkout-close-btn')?.addEventListener('click', () => closeTopLayer(checkoutDialog));
  document.getElementById('orders-close-btn')?.addEventListener('click', () => closeTopLayer(ordersDialog));
  document.getElementById('reader-close-btn')?.addEventListener('click', () => closeTopLayer(articleDialog));

  // El Diario de Alexa (Filtros por área, tarjetas en #/diario y en cada casa, lector editorial)
  document.getElementById('journal-tabs')?.addEventListener('click', (e) => {
    const btn = e.target.closest('[data-journal-house]');
    if (!btn) return;
    const nextHouse = btn.dataset.journalHouse || 'all';
    state.journalHouse = nextHouse;
    runGridTransition(() => {
      syncJournalFilterButtons();
      renderJournal();
    });
    if (state.activeHouse === 'diario') {
      const nextHash = nextHouse === 'all' ? '#/diario' : `#/diario/${nextHouse}`;
      if (window.location.hash !== nextHash) {
        try {
          window.history.replaceState({ house: 'diario', journalHouse: nextHouse }, '', nextHash);
        } catch {
          window.location.hash = nextHash;
        }
      }
    }
  });

  const handleJournalTrigger = (e) => {
    const trigger = e.target.closest('[data-open-article]');
    if (!trigger) return;
    const scope = trigger.dataset.articleScope || (state.activeHouse === 'diario' ? state.journalHouse : state.activeHouse);
    openArticle(trigger.dataset.openArticle, { preserveScroll: false, focusTitle: true, scope });
  };
  const handleJournalKeydown = (e) => {
    if (e.key !== 'Enter' && e.key !== ' ') return;
    const trigger = e.target.closest('[data-open-article]');
    if (!trigger || trigger.matches('button, a')) return;
    e.preventDefault();
    const scope = trigger.dataset.articleScope || (state.activeHouse === 'diario' ? state.journalHouse : state.activeHouse);
    openArticle(trigger.dataset.openArticle, { preserveScroll: false, focusTitle: true, scope });
  };

  const maisonMain = document.getElementById('maison-main');
  maisonMain?.addEventListener('click', handleJournalTrigger);
  maisonMain?.addEventListener('keydown', handleJournalKeydown);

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

    const svcBtn = e.target.closest('[data-reader-service]');
    if (svcBtn) {
      const svcId = svcBtn.dataset.readerService;
      await closeTopLayer(articleDialog);
      openServiceBookingModal(svcId);
      return;
    }

    const cosBtn = e.target.closest('[data-reader-cosmetic]');
    if (cosBtn) {
      const cosId = cosBtn.dataset.readerCosmetic;
      await closeTopLayer(articleDialog);
      addCosmeticToBag(cosId);
      return;
    }

    const goJournalBtn = e.target.closest('[data-reader-go-journal]');
    if (goJournalBtn) {
      const targetJournalHouse = goJournalBtn.dataset.readerGoJournal || 'all';
      await closeTopLayer(articleDialog);
      navigateToHouse('diario', { journalHouse: targetJournalHouse, updateHash: true, focusHeading: true });
      return;
    }

    const nextBtn = e.target.closest('[data-open-article]');
    if (nextBtn) {
      const nextScope = nextBtn.dataset.articleScope || state.articleReaderScope || 'all';
      openArticle(nextBtn.dataset.openArticle, { preserveScroll: false, focusTitle: true, scope: nextScope });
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

  // Filtros de Colección (Ejes combinables sin error)
  document.getElementById('category-tabs')?.addEventListener('click', (e) => {
    const btn = e.target.closest('[data-category]');
    if (!btn || btn.disabled) return;
    state.category = btn.dataset.category;
    runGridTransition(() => {
      reconcileFiltersAfterCategoryChange();
      renderCatalog();
    });
  });

  document.getElementById('ready-only-toggle')?.addEventListener('click', (e) => {
    const btn = e.currentTarget;
    if (btn.disabled) return;
    state.onlyReady = !state.onlyReady;
    runGridTransition(() => renderCatalog());
  });

  document.getElementById('texture-pills')?.addEventListener('click', (e) => {
    const btn = e.target.closest('[data-texture]');
    if (!btn || btn.disabled) return;
    state.texture = btn.dataset.texture;
    runGridTransition(() => renderCatalog());
  });

  document.getElementById('catalog-search')?.addEventListener('input', (e) => {
    state.search = e.target.value;
    renderCatalog();
  });

  document.getElementById('catalog-search-clear')?.addEventListener('click', () => {
    const searchInput = document.getElementById('catalog-search');
    state.search = '';
    if (searchInput) {
      searchInput.value = '';
      searchInput.focus();
    }
    renderCatalog();
  });

  document.getElementById('active-filter-combo')?.addEventListener('click', (e) => {
    const chipBtn = e.target.closest('[data-clear-filter]');
    if (!chipBtn) return;
    const target = chipBtn.dataset.clearFilter;
    const searchInput = document.getElementById('catalog-search');

    if (target === 'category') {
      state.category = 'all';
    } else if (target === 'onlyReady') {
      state.onlyReady = false;
    } else if (target === 'texture') {
      state.texture = 'all';
    } else if (target === 'search') {
      state.search = '';
      if (searchInput) searchInput.value = '';
    } else if (target === 'all') {
      state.category = 'all';
      state.onlyReady = false;
      state.texture = 'all';
      state.search = '';
      if (searchInput) searchInput.value = '';
    }
    renderCatalog();
  });

  document.getElementById('catalog-sort')?.addEventListener('change', (e) => {
    state.sort = e.target.value;
    runGridTransition(() => renderCatalog());
  });

  // Apertura del Probador Privado y Puente Atelier
  const grid = document.getElementById('product-grid');
  grid?.addEventListener('click', (e) => {
    const atelierBtn = e.target.closest('[data-concierge-preset="atelier"]');
    if (atelierBtn) {
      preselectConcierge({
        intentKey: 'styling',
        productId: '__open__',
        noteKey: 'concierge.atelierPresetNote',
        step: 3,
      });
      return;
    }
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

  document.getElementById('qv-book-fitting-btn')?.addEventListener('click', async () => {
    const data = getQuickViewComputed();
    if (!data) return;
    await preselectConcierge({
      intentKey: state.quickView.mode === 'reserva' ? 'reserve' : 'fitting',
      productId: data.product.id,
      noteKey: 'concierge.qvPresetNote',
      noteVars: {
        productId: data.product.id,
        lengthIndex: state.quickView.lengthIndex,
        densityIndex: state.quickView.densityIndex,
        shadeIndex: state.quickView.shadeIndex,
      },
      step: 3,
    });
  });

  // Mi Cofre Amatista
  document.getElementById('bag-body')?.addEventListener('click', (e) => {
    const modeBtn = e.target.closest('[data-bag-mode]');
    if (modeBtn) {
      const idx = Number(modeBtn.dataset.bagIdx);
      const item = state.bag[idx];
      if (!item || (item.kind || 'product') !== 'product' || (item.house || 'hair') !== 'hair') return;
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
      if (!item || (item.kind || 'product') === 'appointment') return;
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
      syncConciergeSelectionStates();
      goToConciergeStep(2, { scroll: true, focus: true });
      return;
    }

    const pieceBtn = e.target.closest('[data-concierge-piece]');
    if (pieceBtn) {
      const nextProductId = pieceBtn.dataset.conciergePid || '';
      if (nextProductId !== state.concierge.productId && !state.concierge.notesEdited) {
        state.concierge.presetNote = null;
        const notesEl = document.getElementById('concierge-notes');
        if (notesEl) notesEl.value = '';
      }
      state.concierge.product = pieceBtn.dataset.conciergePiece;
      state.concierge.productId = nextProductId;
      syncConciergeSelectionStates();
      goToConciergeStep(3, { scroll: true, focus: true });
      return;
    }

    const dateBtn = e.target.closest('[data-date-slot]');
    if (dateBtn) {
      state.concierge.date = dateBtn.dataset.dateSlot;
      state.concierge.dateLabel = dateBtn.dataset.dateLabel;
      const customInput = document.getElementById('concierge-custom-date');
      if (customInput) {
        customInput.value = state.concierge.date;
        customInput.setCustomValidity('');
        applyCustomFieldValidity(customInput);
        customInput.classList.remove('user-invalid-fallback');
        syncAria(customInput);
      }
      syncConciergeSelectionStates();
      syncConciergeBreadcrumbs();
      renderConciergeSummaryRibbon();
      return;
    }

    const timeBtn = e.target.closest('[data-time-slot]');
    if (timeBtn) {
      state.concierge.time = timeBtn.dataset.timeSlot;
      state.concierge.timeSlotKey = timeBtn.dataset.slotKey || '';
      syncConciergeSelectionStates();
      renderConciergeSummaryRibbon();
      const customInput = document.getElementById('concierge-custom-date');
      if (customInput) applyCustomFieldValidity(customInput);
      const isDateValid = Boolean(state.concierge.date) && (!customInput || customInput.checkValidity());
      if (isDateValid && state.concierge.maxReached < 4) {
        goToConciergeStep(4, { scroll: true, focus: true });
      } else {
        syncConciergeBreadcrumbs();
        if (!state.concierge.date) {
          showToast(t('toast.selectBothTime'));
        }
      }
      return;
    }

    const backBtn = e.target.closest('[data-concierge-back]');
    if (backBtn) {
      goToConciergeStep(Number(backBtn.dataset.conciergeBack), { scroll: true, focus: true });
      return;
    }

    const jumpBtn = e.target.closest('[data-concierge-jump]');
    if (jumpBtn) {
      const target = Number(jumpBtn.dataset.conciergeJump);
      if (target > state.concierge.maxReached || jumpBtn.disabled) return;
      if (target >= 2 && !state.concierge.intentKey) return;
      if (target >= 3 && !state.concierge.productId) return;
      if (target === 4 || (target > state.concierge.step && target >= 4)) {
        if (!validateConciergeStep3()) return;
      }
      goToConciergeStep(target, { scroll: true, focus: true });
    }
  });

  const handleConciergeCustomDate = (e) => {
    const customInput = e.target;
    applyCustomFieldValidity(customInput);
    const val = customInput.value;
    if (val && customInput.checkValidity()) {
      state.concierge.date = val;
      state.concierge.dateLabel = val;
      customInput.classList.remove('user-invalid-fallback');
      syncAria(customInput);
    } else {
      state.concierge.date = '';
      state.concierge.dateLabel = '';
      state.concierge.maxReached = Math.min(state.concierge.maxReached, 3);
      if (val && e.type === 'change') {
        customInput.classList.add('user-invalid-fallback');
        syncAria(customInput, true);
      } else if (!val) {
        customInput.classList.remove('user-invalid-fallback');
        syncAria(customInput);
      }
    }
    syncConciergeSelectionStates();
    syncConciergeBreadcrumbs();
    renderConciergeSummaryRibbon();
  };
  document.getElementById('concierge-custom-date')?.addEventListener('input', handleConciergeCustomDate);
  document.getElementById('concierge-custom-date')?.addEventListener('change', handleConciergeCustomDate);

  document.getElementById('concierge-notes')?.addEventListener('input', () => {
    state.concierge.notesEdited = true;
  });

  document.getElementById('concierge-to-step4-btn')?.addEventListener('click', () => {
    if (!validateConciergeStep3()) return;
    goToConciergeStep(4, { scroll: true, focus: true });
  });

  document.getElementById('concierge-zone-chips')?.addEventListener('click', (e) => {
    const chip = e.target.closest('[data-concierge-zone]');
    if (!chip) return;
    const zoneEl = document.getElementById('concierge-zone');
    if (!zoneEl) return;
    const rawZone = chip.dataset.conciergeZone || '';
    zoneEl.value = rawZone.startsWith('Otra ciudad') ? chip.textContent.trim() : rawZone;
    applyCustomFieldValidity(zoneEl);
    zoneEl.classList.remove('user-invalid-fallback');
    zoneEl.focus();
    syncAria(zoneEl);
  });

  document.getElementById('concierge-autofill-btn')?.addEventListener('click', () => {
    const guest = getGuestProfile();
    const nameEl = document.getElementById('concierge-name');
    const phoneEl = document.getElementById('concierge-phone');
    const zoneEl = document.getElementById('concierge-zone');
    if (guest.name && nameEl) {
      nameEl.value = guest.name;
      applyCustomFieldValidity(nameEl);
      nameEl.classList.remove('user-invalid-fallback');
      syncAria(nameEl);
    }
    if (guest.phone && phoneEl) {
      phoneEl.value = guest.phone;
      applyCustomFieldValidity(phoneEl);
      phoneEl.classList.remove('user-invalid-fallback');
      syncAria(phoneEl);
    }
    if (guest.zone && zoneEl) {
      zoneEl.value = guest.zone;
      applyCustomFieldValidity(zoneEl);
      zoneEl.classList.remove('user-invalid-fallback');
      syncAria(zoneEl);
    }
    showToast(t('toast.autofilled'));
  });

  document.getElementById('concierge-form')?.addEventListener('submit', handleConciergeSubmit);

  document.getElementById('appt-copy-btn')?.addEventListener('click', async (e) => {
    const btn = e.currentTarget;
    const summary = btn.dataset.copySummary || buildAppointmentSummaryText(state.activeAppointmentRecord);
    const code = btn.dataset.copyCode || state.activeAppointmentRecord?.id || document.getElementById('appt-code-display')?.textContent || '';
    const ok = await copyTextSafe(summary);
    showToast(ok ? t('toast.summaryCopied', { code }) : t('toast.summaryFallback', { code }));
  });

  document.getElementById('appt-new-btn')?.addEventListener('click', () => {
    document.getElementById('concierge-form').reset();
    state.activeAppointmentRecord = null;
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
      presetNote: null,
      notesEdited: false,
    };
    const customInput = document.getElementById('concierge-custom-date');
    if (customInput) {
      customInput.value = '';
      customInput.setCustomValidity('');
      applyCustomFieldValidity(customInput);
      customInput.classList.remove('user-invalid-fallback');
      syncAria(customInput);
    }
    renderConciergePieces();
    renderConciergeDateSlots();
    syncConciergeSelectionStates();
    goToConciergeStep(1, { scroll: true, focus: true });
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
    applyCustomFieldValidity(addrEl);
    addrEl.focus();
    syncAria(addrEl);
  });

  document.getElementById('chk-visit-zone-chips')?.addEventListener('click', (e) => {
    const chip = e.target.closest('[data-visit-zone]');
    if (!chip) return;
    const zoneEl = document.getElementById('chk-visit-zone');
    if (!zoneEl) return;
    zoneEl.value = chip.dataset.visitZone;
    applyCustomFieldValidity(zoneEl);
    zoneEl.classList.remove('user-invalid-fallback');
    zoneEl.focus();
    syncAria(zoneEl);
  });

  document.getElementById('chk-pickup-quick-dates')?.addEventListener('click', (e) => {
    const btn = e.target.closest('[data-chk-date]');
    if (!btn) return;
    const input = document.getElementById('chk-pickup-date');
    input.value = btn.dataset.chkDate;
    input.setCustomValidity('');
    applyCustomFieldValidity(input);
    syncCheckoutPickupQuickDates();
    input.classList.remove('user-invalid-fallback');
    syncAria(input);
  });

  const handleCheckoutPickupDate = (e) => {
    const input = e.target;
    applyCustomFieldValidity(input);
    syncCheckoutPickupQuickDates();
    if (input.value && !input.validity.valid && e.type === 'change') {
      input.classList.add('user-invalid-fallback');
      syncAria(input, true);
    } else if (input.validity.valid) {
      input.classList.remove('user-invalid-fallback');
      syncAria(input);
    }
  };
  document.getElementById('chk-pickup-date')?.addEventListener('input', handleCheckoutPickupDate);
  document.getElementById('chk-pickup-date')?.addEventListener('change', handleCheckoutPickupDate);

  document.getElementById('chk-next-1')?.addEventListener('click', () => {
    if (!validateStepControls(document.getElementById('chk-step-1'))) return;
    goToCheckoutStep(2, { focus: true });
  });

  document.getElementById('chk-next-2')?.addEventListener('click', () => {
    if (!validateStepControls(document.getElementById('chk-step-2'))) return;
    goToCheckoutStep(3, { focus: true });
  });

  document.querySelectorAll('[data-chk-back]').forEach((btn) => {
    btn.addEventListener('click', () => goToCheckoutStep(Number(btn.dataset.chkBack), { focus: true }));
  });

  document.querySelectorAll('#chk-breadcrumbs .wizard-crumb').forEach((btn) => {
    btn.addEventListener('click', () => {
      const target = Number(btn.dataset.chkJump);
      if (target >= state.checkoutStep || btn.disabled) return;
      goToCheckoutStep(target, { focus: true });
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
        applyCustomFieldValidity(el);
        el.classList.remove('user-invalid-fallback');
        syncAria(el);
      }
    });
    showToast(t('toast.chkAutofilled'));
  });

  // Accessible --copy Invoker Command delegation
  initCopyCommandDelegation();

  // Multi-bank transfer selector & mandatory receipt screenshot upload
  document.getElementById('chk-bank-selector')?.addEventListener('change', (e) => {
    const radio = e.target.closest('input[name="bankId"]');
    if (!radio) return;
    state.checkoutBankId = radio.value;
    renderBankDetailsCard();
  });

  const handleReceiptFileSelection = async (file) => {
    if (!file) return;
    const dropzone = document.getElementById('chk-proof-dropzone');
    const statusEl = document.getElementById('maison-loading-status');
    setContainerSkeletonState(dropzone, statusEl, true, t('loading.compressingProof'));
    try {
      const processed = await compressReceiptImage(file);
      state.checkoutProof = processed;
      renderProofPreview();
    } catch (err) {
      const code = err?.message || '';
      if (code === 'INVALID_TYPE') {
        setProofError(t('checkout.proofInvalidTypeError'));
      } else if (code === 'TOO_LARGE') {
        setProofError(t('checkout.proofTooLargeError'));
      } else {
        setProofError(t('checkout.proofRequiredError'));
      }
      const fileInput = document.getElementById('chk-receipt-file');
      if (fileInput) fileInput.value = '';
    } finally {
      setContainerSkeletonState(dropzone, statusEl, false);
    }
  };

  document.getElementById('chk-receipt-file')?.addEventListener('change', (e) => {
    const file = e.target.files?.[0];
    if (file) handleReceiptFileSelection(file);
  });

  const proofDropzone = document.getElementById('chk-proof-dropzone');
  if (proofDropzone) {
    ['dragenter', 'dragover'].forEach((evt) => {
      proofDropzone.addEventListener(evt, (e) => {
        e.preventDefault();
        proofDropzone.classList.add('is-dragover');
      });
    });
    ['dragleave', 'drop'].forEach((evt) => {
      proofDropzone.addEventListener(evt, (e) => {
        e.preventDefault();
        proofDropzone.classList.remove('is-dragover');
      });
    });
    proofDropzone.addEventListener('drop', (e) => {
      const file = e.dataTransfer?.files?.[0];
      if (file) handleReceiptFileSelection(file);
    });
  }

  document.getElementById('chk-proof-change-btn')?.addEventListener('click', () => {
    document.getElementById('chk-receipt-file')?.click();
  });

  document.getElementById('chk-proof-remove-btn')?.addEventListener('click', () => {
    state.checkoutProof = null;
    const fileInput = document.getElementById('chk-receipt-file');
    if (fileInput) fileInput.value = '';
    renderProofPreview();
    document.getElementById('chk-proof-dropzone')?.focus({ preventScroll: true });
  });

  document.getElementById('chk-transfer-ref')?.addEventListener('input', (e) => {
    state.checkoutTransferRef = e.target.value;
  });

  document.getElementById('checkout-form')?.addEventListener('submit', handleCheckoutSubmit);

  document.getElementById('receipt-copy-btn')?.addEventListener('click', async (e) => {
    const btn = e.currentTarget;
    const summary = btn.dataset.copySummary || buildOrderSummaryText(state.activeReceiptRecord);
    const code = btn.dataset.copyCode || state.activeReceiptRecord?.id || document.getElementById('receipt-code')?.textContent || '';
    const ok = await copyTextSafe(summary);
    showToast(ok ? t('toast.summaryCopied', { code }) : t('toast.summaryFallback', { code }));
  });

  const handleCopyConciergeContact = async () => {
    const ok = await copyTextSafe(t('footer.copyPayload'));
    showToast(ok ? t('toast.conciergeCopied') : t('toast.conciergeFallback'));
  };
  document.getElementById('footer-copy-btn')?.addEventListener('click', handleCopyConciergeContact);
  document.getElementById('salon-copy-btn')?.addEventListener('click', handleCopyConciergeContact);

  document.getElementById('receipt-done-btn')?.addEventListener('click', () => {
    closeTopLayer(checkoutDialog);
  });

  initKuromiEasterEgg();
});

function initKuromiEasterEgg() {
  const stage = document.getElementById('kuromi-stage');
  const anchor = document.getElementById('kuromi-anchor');
  const mover = document.getElementById('kuromi-mover');
  if (!stage || !anchor || !mover) return;

  const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
  const COOLDOWN_MS = 16000;
  const PEEK_DURATION_MS = 3300;
  const MIN_SCROLL_Y = 260;
  const MIN_SCROLL_DELTA = 320;
  const SPOTS = ['right', 'bottom', 'left', 'top'];

  let lastShownAt = -COOLDOWN_MS;
  let lastTriggerScrollY = 0;
  let lastSpot = null;
  let active = false;
  let caught = false;
  let hideTimer = null;
  let settleTimer = null;
  let chapterTimer = null;

  function randomBetween(min, max) {
    if (max <= min) return min;
    return Math.round(min + Math.random() * (max - min));
  }

  function getBoxMetrics(w) {
    if (w < 640) return { boxW: 54, boxH: 41 };
    if (w < 960) return { boxW: 58, boxH: 44 };
    return { boxW: 62, boxH: 47 };
  }

  function getTopBarBottom() {
    const whisper = document.getElementById('chapter-whisper');
    if (whisper && parseFloat(getComputedStyle(whisper).opacity) > 0.1) {
      const r = whisper.getBoundingClientRect();
      if (r.height > 0 && r.bottom > 0) return r.bottom;
    }
    const header = document.querySelector('.site-header');
    if (header) {
      const r = header.getBoundingClientRect();
      if (r.bottom > 0) return r.bottom;
    }
    return 64;
  }

  function getDockRect() {
    const dock = document.getElementById('mobile-atelier-dock') || document.querySelector('.atelier-dock');
    if (!dock || getComputedStyle(dock).display === 'none') return null;
    const rect = dock.getBoundingClientRect();
    return rect.height > 0 ? rect : null;
  }

  function pickSpot(spotOverride) {
    if (spotOverride && SPOTS.includes(spotOverride)) return spotOverride;
    const candidates = SPOTS.filter((s) => s !== lastSpot);
    return candidates[Math.floor(Math.random() * candidates.length)];
  }

  function positionSpot(spot) {
    const w = window.innerWidth;
    const h = window.innerHeight;
    const { boxW } = getBoxMetrics(w);
    const topEdge = getTopBarBottom();
    const dockRect = getDockRect();

    anchor.style.removeProperty('--kuromi-x');
    anchor.style.removeProperty('--kuromi-y');
    anchor.style.removeProperty('--kuromi-bottom');
    anchor.style.removeProperty('--kuromi-top');

    if (spot === 'bottom') {
      if (dockRect) {
        const dockClear = Math.max(0, Math.round(h - dockRect.top));
        const minX = Math.max(16, Math.round(dockRect.left + 20));
        const maxX = Math.min(w - boxW - 16, Math.round(dockRect.right - boxW - 20));
        anchor.style.setProperty('--kuromi-bottom', `${dockClear}px`);
        anchor.style.setProperty('--kuromi-x', `${randomBetween(minX, Math.max(minX, maxX))}px`);
      } else {
        const minX = Math.round(w * 0.08);
        const maxX = Math.round(w * 0.92 - boxW);
        anchor.style.setProperty('--kuromi-bottom', '0px');
        anchor.style.setProperty('--kuromi-x', `${randomBetween(minX, Math.max(minX, maxX))}px`);
      }
    } else if (spot === 'top') {
      const minX = Math.max(18, Math.round(w * 0.08));
      const maxX = Math.round(w * 0.92 - boxW);
      anchor.style.setProperty('--kuromi-top', `${Math.round(topEdge)}px`);
      anchor.style.setProperty('--kuromi-x', `${randomBetween(minX, Math.max(minX, maxX))}px`);
    } else {
      const minY = Math.round(topEdge + 40);
      const maxY = Math.round((dockRect ? dockRect.top : h) - boxW - 40);
      anchor.style.setProperty('--kuromi-y', `${randomBetween(minY, Math.max(minY, maxY))}px`);
    }

    anchor.dataset.spot = spot;
  }

  const HOLD_DURATION_MS = 520;
  let holding = false;
  let holdCompleted = false;
  let holdTimer = null;
  let holdPointerId = null;

  function clearHoldState() {
    window.clearTimeout(holdTimer);
    holdTimer = null;
    holding = false;
    mover.classList.remove('is-holding');
    anchor.classList.remove('is-holding');
    if (holdPointerId !== null) {
      try {
        mover.releasePointerCapture?.(holdPointerId);
      } catch {
        // Ignore capture release error
      }
      holdPointerId = null;
    }
  }

  function stopPeek() {
    clearHoldState();
    window.clearTimeout(hideTimer);
    active = false;
    caught = false;
    holdCompleted = false;
    mover.classList.remove('is-peeking', 'is-caught');
    stage.hidden = true;
  }

  function launchKuromi(force = false, spotOverride = null) {
    if (motionQuery.matches) return false;
    if (document.querySelector('dialog[open]')) return false;
    if (active && !force) return false;

    const now = Date.now();
    if (!force && now - lastShownAt < COOLDOWN_MS) return false;

    if (active) stopPeek();

    const spot = pickSpot(spotOverride);
    lastSpot = spot;
    lastShownAt = now;
    lastTriggerScrollY = window.scrollY;

    positionSpot(spot);
    stage.style.setProperty('--kuromi-duration', `${PEEK_DURATION_MS}ms`);
    stage.style.setProperty('--kuromi-hold-ms', `${HOLD_DURATION_MS}ms`);
    stage.hidden = false;
    mover.classList.remove('is-peeking', 'is-caught', 'is-holding');
    anchor.classList.remove('is-holding');
    void mover.offsetWidth;
    mover.classList.add('is-peeking');
    active = true;
    caught = false;
    holdCompleted = false;

    hideTimer = window.setTimeout(stopPeek, PEEK_DURATION_MS + 180);
    return spot;
  }

  function triggerCaughtDash() {
    if (!active || caught || motionQuery.matches) return;
    caught = true;
    window.clearTimeout(hideTimer);
    mover.classList.remove('is-peeking', 'is-caught');
    void mover.offsetWidth;
    mover.classList.add('is-caught');
    hideTimer = window.setTimeout(stopPeek, 620);
  }

  mover.addEventListener('animationend', (e) => {
    if (
      e.target === mover &&
      (e.animationName === 'kuromi-peek' || e.animationName === 'kuromi-caught-dash')
    ) {
      stopPeek();
    }
  });

  mover.addEventListener('contextmenu', (e) => {
    e.preventDefault();
  });

  mover.addEventListener('pointerdown', (e) => {
    if (e.pointerType === 'mouse' && e.button !== 0) return;
    if (!active || caught || holding || holdCompleted || motionQuery.matches) return;
    e.preventDefault();
    window.clearTimeout(hideTimer);
    holding = true;
    holdPointerId = e.pointerId;
    try {
      mover.setPointerCapture?.(e.pointerId);
    } catch {
      // Ignore synthetic PointerEvent capture failures
    }
    anchor.classList.add('is-holding');
    mover.classList.remove('is-holding');
    void mover.offsetWidth;
    mover.classList.add('is-holding');

    holdTimer = window.setTimeout(() => {
      holdCompleted = true;
      stopPeek();
      window.AmatistaKuromiGame?.open();
    }, HOLD_DURATION_MS);
  });

  mover.addEventListener('pointerup', () => {
    if (!holding) return;
    clearHoldState();
    triggerCaughtDash();
  });

  mover.addEventListener('pointercancel', () => {
    if (!holding) return;
    clearHoldState();
    if (active && !caught) {
      hideTimer = window.setTimeout(stopPeek, 1400);
    }
  });

  mover.addEventListener('click', (e) => {
    if (e.detail === 0) triggerCaughtDash();
  });

  window.addEventListener(
    'scroll',
    () => {
      if (motionQuery.matches || active) return;
      window.clearTimeout(settleTimer);
      settleTimer = window.setTimeout(() => {
        const y = window.scrollY;
        if (y >= MIN_SCROLL_Y && Math.abs(y - lastTriggerScrollY) >= MIN_SCROLL_DELTA) {
          launchKuromi(false);
        }
      }, 240);
    },
    { passive: true }
  );

  document.addEventListener('click', (e) => {
    const chapterLink = e.target.closest('.chapter-whisper__link, .chapter-jump__link');
    if (!chapterLink || motionQuery.matches) return;
    window.clearTimeout(chapterTimer);
    chapterTimer = window.setTimeout(() => {
      launchKuromi(false);
    }, 850);
  });

  if (typeof motionQuery.addEventListener === 'function') {
    motionQuery.addEventListener('change', (e) => {
      if (e.matches) stopPeek();
    });
  }

  window.__triggerKuromiEasterEgg = (spot) => launchKuromi(true, spot);
  window.__openKuromiGame = () => window.AmatistaKuromiGame?.open();
}



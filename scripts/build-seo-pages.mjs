#!/usr/bin/env node
/**
 * Zero-dependency static SEO/GEO generator for Maison Amatista · By Alexa.
 * Generates 75 crawlable bilingual HTML pages (es/* & en/*), sitemap.xml, and llms.txt
 * directly from the single-source-of-truth files (maison-catalog.js, journal.js, i18n.js, app.js).
 *
 * Switch domain in 1 line when launching a custom domain:
 *   SITE_BASE_URL="https://maisonamatista.com" node scripts/build-seo-pages.mjs
 */

import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const ROOT = path.resolve(__dirname, '..');

const SITE_BASE_URL = (process.env.SITE_BASE_URL || 'https://vrauni.github.io/amatista-showroom').replace(/\/+$/, '');
const LASTMOD = '2026-12-28';
const DOP_RATE = 61.5;

const ORG_ID = `${SITE_BASE_URL}/#organization`;
const ALEXA_ID = `${SITE_BASE_URL}/#alexa`;
const BLOG_ID = `${SITE_BASE_URL}/#blog`;
const WEBSITE_ID = `${SITE_BASE_URL}/#website`;

// ---------------------------------------------------------------------------
// 1. Load Single-Source-of-Truth Data
// ---------------------------------------------------------------------------
function loadCatalog() {
  const code = fs.readFileSync(path.join(ROOT, 'maison-catalog.js'), 'utf8');
  const sb = { window: {} };
  vm.runInNewContext(code, sb);
  return sb.window.MaisonCatalog;
}

function loadJournal() {
  const code =
    fs.readFileSync(path.join(ROOT, 'journal.js'), 'utf8') +
    '\n;globalThis.__out = { es: JOURNAL_ARTICLES, en: JOURNAL_ARTICLES_EN };';
  const sb = {};
  vm.runInNewContext(code, sb);
  return sb.__out;
}

function loadI18n() {
  const code =
    fs.readFileSync(path.join(ROOT, 'i18n.js'), 'utf8') +
    '\n;globalThis.__out = { ui: I18N_UI, prodEn: PRODUCT_TRANSLATIONS_EN };';
  const sb = {};
  vm.runInNewContext(code, sb);
  return sb.__out;
}

function loadProducts() {
  const appSrc = fs.readFileSync(path.join(ROOT, 'app.js'), 'utf8');
  const start = appSrc.indexOf('const AMATISTA_CONFIG =');
  const end = appSrc.indexOf('const STORAGE_KEYS =');
  if (start === -1 || end === -1 || end <= start) {
    throw new Error('Could not locate AMATISTA_CONFIG / PRODUCTS block in app.js');
  }
  const snippet = appSrc.slice(start, end) + '\n;globalThis.__out = { config: AMATISTA_CONFIG, products: PRODUCTS };';
  const sb = {};
  vm.runInNewContext(snippet, sb);
  return sb.__out;
}

const catalog = loadCatalog();
const journal = loadJournal();
const i18n = loadI18n();
const { config: brandConfig, products: hairProducts } = loadProducts();

// ---------------------------------------------------------------------------
// 2. Helpers
// ---------------------------------------------------------------------------
function escHtml(val) {
  return String(val ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function escXml(val) {
  return String(val ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');
}

function absUrl(relPath) {
  if (!relPath || relPath === '') return `${SITE_BASE_URL}/`;
  const clean = relPath.replace(/^\/+/, '');
  return `${SITE_BASE_URL}/${clean}`;
}

function rootRelFor(relDir) {
  const parts = relDir.split('/').filter(Boolean);
  return parts.length === 0 ? './' : '../'.repeat(parts.length);
}

function fmtUsdDop(usd) {
  const num = Number(usd) || 0;
  const dop = Math.round(num * DOP_RATE).toLocaleString('en-US');
  return `US$${num} · RD$${dop}`;
}

function calcDeposit(usd) {
  return Math.round((Number(usd) || 0) * 0.3);
}

function ensureDirAndWrite(relDir, html) {
  const targetDir = path.join(ROOT, relDir);
  fs.mkdirSync(targetDir, { recursive: true });
  const filePath = path.join(targetDir, 'index.html');
  fs.writeFileSync(filePath, html, 'utf8');
  return filePath;
}

function loc(obj, lang) {
  if (obj === null || obj === undefined) return '';
  if (typeof obj === 'string') return obj;
  return obj[lang] || obj.es || obj.en || '';
}

function jsonLdScript(graph) {
  const json = JSON.stringify({ '@context': 'https://schema.org', '@graph': graph }, null, 2).replace(/</g, '\\u003c');
  return `<script type="application/ld+json">\n${json}\n</script>`;
}

function baseOrgNode() {
  return {
    '@type': ['OnlineStore', 'HealthAndBeautyBusiness', 'BeautySalon', 'NailSalon', 'DaySpa'],
    '@id': ORG_ID,
    name: 'Maison Amatista · By Alexa',
    url: `${SITE_BASE_URL}/`,
    logo: absUrl('assets/logo-medallion.jpg'),
    founder: { '@id': ALEXA_ID },
    priceRange: 'US$18 - US$425',
    currenciesAccepted: 'USD, DOP',
    areaServed: [
      { '@type': 'Place', name: 'Uvero Alto' },
      { '@type': 'Place', name: 'Macao' },
      { '@type': 'City', name: 'Bávaro' },
      { '@type': 'City', name: 'Punta Cana' },
      { '@type': 'Place', name: 'Cap Cana' },
      { '@type': 'Place', name: 'Vista Cana' },
      { '@type': 'City', name: 'Higüey' },
      { '@type': 'Place', name: 'Casa de Campo' },
      { '@type': 'Place', name: 'Bayahíbe' },
      { '@type': 'City', name: 'La Romana' },
      { '@type': 'Country', name: 'República Dominicana' },
    ],
    openingHoursSpecification: [
      {
        '@type': 'OpeningHoursSpecification',
        dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'],
        opens: '18:00',
        closes: '23:30',
      },
      {
        '@type': 'OpeningHoursSpecification',
        dayOfWeek: ['Saturday', 'Sunday'],
        opens: '09:00',
        closes: '23:30',
      },
    ],
  };
}

function alexaPersonNode(lang) {
  return {
    '@type': 'Person',
    '@id': ALEXA_ID,
    name: 'Alexa',
    jobTitle: lang === 'en' ? 'Founder & Creative Director' : 'Fundadora y Directora Creativa',
    description:
      lang === 'en'
        ? 'At-home beauty & wellness specialist based in Uvero Alto, La Altagracia. Founder of Maison Amatista · By Alexa across massage, silk lashes, brow design & lamination, nails, bridal & social makeup, HD Lace wigs, and essential cosmetics.'
        : 'Especialista de belleza y bienestar a domicilio con base en Uvero Alto, La Altagracia. Fundadora de Maison Amatista · By Alexa: masajes, pestañas de seda, diseño y laminado de cejas, uñas, maquillaje social y de novias, pelucas HD Lace y cosmética esencial.',
    url: absUrl(lang === 'en' ? 'en/about-alexa/' : 'es/sobre-alexa/'),
    worksFor: { '@id': ORG_ID },
    homeLocation: { '@type': 'Place', name: 'Uvero Alto, La Altagracia, Dominican Republic' },
    sameAs: [brandConfig.instagramUrl],
    knowsAbout:
      lang === 'en'
        ? [
            'Mobile therapeutic massage',
            'Silk lash extensions',
            'Brow design, henna & lamination',
            'Russian manicure & Soft Gel',
            'Tropical bridal & social makeup',
            '100% virgin human hair HD Lace wigs',
            'Hair & body cosmetics',
          ]
        : [
            'Masajes terapéuticos a domicilio',
            'Extensiones de pestañas de seda',
            'Diseño y laminado de cejas',
            'Manicura rusa y Soft Gel',
            'Maquillaje social y de novias',
            'Pelucas HD Lace de cabello humano virgen',
            'Cosmética capilar y spa',
          ],
  };
}

function breadcrumbNode(items, pageUrl) {
  return {
    '@type': 'BreadcrumbList',
    '@id': `${pageUrl}#breadcrumb`,
    itemListElement: items.map((it, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: it.name,
      item: it.url,
    })),
  };
}

// ---------------------------------------------------------------------------
// 3. Page Shell Renderer
// ---------------------------------------------------------------------------
const sitemapEntries = [];

function renderLayout({
  relDir,
  lang,
  house = 'maison',
  title,
  description,
  esPath,
  enPath,
  xDefaultPath,
  imageRel = 'assets/hero-editorial.jpg',
  imageAlt = 'Maison Amatista · By Alexa',
  ogType = 'website',
  breadcrumbs = [],
  jsonLdGraph = [],
  bodyHtml,
  sitemapPriority = '0.8',
  sitemapChangefreq = 'weekly',
  sitemapImages = [],
}) {
  const rootRel = rootRelFor(relDir);
  const canonicalUrl = absUrl(relDir === '' ? '' : `${relDir}/`);
  const esUrl = absUrl(esPath);
  const enUrl = absUrl(enPath);
  const xDefUrl = absUrl(xDefaultPath || esPath);
  const ogImgAbs = absUrl(imageRel);
  const htmlLang = lang === 'en' ? 'en' : 'es-DO';
  const altLangHref = lang === 'en' ? `${rootRel}${esPath}` : `${rootRel}${enPath}`;
  const altLangLabel = lang === 'en' ? 'ES' : 'EN';
  const homeHref = lang === 'en' ? `${rootRel}en/` : `${rootRel}`;
  const bookHref = `${rootRel}?book=massage-relax&lang=${lang}#/massage`;
  const journalHref = lang === 'en' ? `${rootRel}en/journal/` : `${rootRel}es/diario/`;
  const alexaHref = lang === 'en' ? `${rootRel}en/about-alexa/` : `${rootRel}es/sobre-alexa/`;
  const spaHref = `${rootRel}?lang=${lang}#/maison`;

  const serviceItems =
    lang === 'en'
      ? [
          { id: 'massage', href: `${rootRel}en/punta-cana-mobile-massage/`, label: 'Massage', price: 'US$85+' },
          { id: 'lashes', href: `${rootRel}en/punta-cana-lashes/`, label: 'Lashes', price: 'US$48+' },
          { id: 'brows', href: `${rootRel}en/punta-cana-brows/`, label: 'Brows', price: 'US$25+' },
          { id: 'nails', href: `${rootRel}en/punta-cana-mobile-nails/`, label: 'Nails', price: 'US$45+' },
          { id: 'makeup', href: `${rootRel}en/punta-cana-makeup-artist/`, label: 'Makeup', price: 'US$75+' },
        ]
      : [
          { id: 'massage', href: `${rootRel}es/masajes-punta-cana/`, label: 'Masajes', price: 'US$85+' },
          { id: 'lashes', href: `${rootRel}es/pestanas-punta-cana/`, label: 'Pestañas', price: 'US$48+' },
          { id: 'brows', href: `${rootRel}es/cejas-punta-cana/`, label: 'Cejas', price: 'US$25+' },
          { id: 'nails', href: `${rootRel}es/unas-a-domicilio-punta-cana/`, label: 'Uñas', price: 'US$45+' },
          { id: 'makeup', href: `${rootRel}es/maquillaje-punta-cana/`, label: 'Maquillaje', price: 'US$75+' },
        ];
  const boutiqueItems =
    lang === 'en'
      ? [
          { id: 'hair', href: `${rootRel}en/human-hair-wigs-dominican-republic/`, label: 'Wigs', price: 'US$155+' },
          { id: 'cosmetics', href: `${rootRel}en/cosmetics/`, label: 'Cosmetics', price: 'US$18+' },
        ]
      : [
          { id: 'hair', href: `${rootRel}es/pelucas-hd-lace-rd/`, label: 'Pelucas', price: 'US$155+' },
          { id: 'cosmetics', href: `${rootRel}es/cosmetica/`, label: 'Cosmética', price: 'US$18+' },
        ];
  const isServicesActive = serviceItems.some((it) => it.id === house);
  const isBoutiqueActive = boutiqueItems.some((it) => it.id === house);
  const isAlexaActive = house === 'alexa';
  const isJournalActive = house === 'diario';

  const dirLinks =
    lang === 'en'
      ? [
          ['en/uvero-alto-in-villa-massage/', 'Uvero Alto & Macao (US$0 Travel)'],
          ['en/bavaro-punta-cana-mobile-spa/', 'Bávaro & Punta Cana'],
          ['en/cap-cana-private-villa-spa/', 'Cap Cana Private Villas'],
          ['en/casa-de-campo-la-romana-mobile-spa/', 'Casa de Campo, La Romana & Bayahíbe'],
          ['en/punta-cana-brows/', 'Brow Design & Lamination'],
          ['en/punta-cana-makeup-artist/', 'Bridal & Event Makeup'],
          ['en/cosmetics/', 'Essential Cosmetics'],
          ['en/about-alexa/', "Alexa's Story"],
          ['en/villa-partners-concierges/', 'Villa & Concierge Partners (15%)'],
          ['en/journal/', "Alexa's Journal (24 Guides)"],
        ]
      : [
          ['es/masajes-uvero-alto-macao/', 'Uvero Alto y Macao (Traslado US$0)'],
          ['es/masajes-belleza-bavaro-punta-cana/', 'Bávaro y Punta Cana'],
          ['es/spa-privado-cap-cana/', 'Cap Cana Villas Privadas'],
          ['es/masajes-belleza-la-romana-bayahibe/', 'Casa de Campo, La Romana y Bayahíbe'],
          ['es/cejas-punta-cana/', 'Cejas y Laminado'],
          ['es/maquillaje-punta-cana/', 'Maquillaje Novias y Social'],
          ['es/cosmetica/', 'Cosmética Esencial'],
          ['es/sobre-alexa/', 'Sobre Alexa'],
          ['es/aliados-villas-concierges/', 'Aliados Villas y Concierges (15%)'],
          ['es/diario/', 'El Diario (24 Guías)'],
        ];

  const crumbsHtml = breadcrumbs.length
    ? `<nav class="seo-breadcrumbs" aria-label="Breadcrumb">${breadcrumbs
        .map((c, idx) =>
          idx === breadcrumbs.length - 1
            ? `<span aria-current="page">${escHtml(c.name)}</span>`
            : `<a href="${escHtml(c.href)}">${escHtml(c.name)}</a><span aria-hidden="true">/</span>`
        )
        .join('')}</nav>`
    : '';

  const html = `<!DOCTYPE html>
<html lang="${htmlLang}" data-house="${escHtml(house)}">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0, viewport-fit=cover">
  <title>${escHtml(title)}</title>
  <meta name="description" content="${escHtml(description)}">
  <meta name="robots" content="index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1">
  <meta name="theme-color" content="#241033">
  <link rel="canonical" href="${escHtml(canonicalUrl)}">
  <link rel="alternate" hreflang="es-DO" href="${escHtml(esUrl)}">
  <link rel="alternate" hreflang="en" href="${escHtml(enUrl)}">
  <link rel="alternate" hreflang="x-default" href="${escHtml(xDefUrl)}">
  <meta name="geo.region" content="DO-11">
  <meta name="geo.placename" content="Uvero Alto, Macao, Bávaro, Punta Cana, Cap Cana, Higüey, Casa de Campo, Bayahíbe, La Romana, República Dominicana">
  <meta name="geo.position" content="18.5601;-68.3725">
  <meta name="ICBM" content="18.5601, -68.3725">
  <meta property="og:type" content="${escHtml(ogType)}">
  <meta property="og:site_name" content="Maison Amatista · By Alexa">
  <meta property="og:title" content="${escHtml(title)}">
  <meta property="og:description" content="${escHtml(description)}">
  <meta property="og:url" content="${escHtml(canonicalUrl)}">
  <meta property="og:image" content="${escHtml(ogImgAbs)}">
  <meta property="og:image:alt" content="${escHtml(imageAlt)}">
  <meta property="og:locale" content="${lang === 'en' ? 'en_US' : 'es_DO'}">
  <meta property="og:locale:alternate" content="${lang === 'en' ? 'es_DO' : 'en_US'}">
  <meta name="twitter:card" content="summary_large_image">
  <meta name="twitter:title" content="${escHtml(title)}">
  <meta name="twitter:description" content="${escHtml(description)}">
  <meta name="twitter:image" content="${escHtml(ogImgAbs)}">
  <link rel="icon" type="image/jpeg" href="${escHtml(rootRel)}assets/logo-medallion.jpg">
  ${jsonLdScript(jsonLdGraph)}
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,500;0,600;0,700;1,500&family=Great+Vibes&family=Plus+Jakarta+Sans:wght@400;500;600;700&display=swap" rel="stylesheet">
  <link rel="stylesheet" href="${escHtml(rootRel)}styles.css">
</head>
<body class="seo-static-body">
  <header class="seo-header">
    <div class="container seo-header__inner">
      <a href="${escHtml(homeHref)}" class="maison-crest" aria-label="Maison Amatista · By Alexa">
        <span class="brand-medallion">
          <img src="${escHtml(rootRel)}assets/logo-medallion.jpg" alt="Maison Amatista · By Alexa" width="1024" height="1024">
        </span>
        <span class="maison-crest__text">
          <span class="maison-crest__name">Amatista</span>
          <span class="maison-crest__sub">Maison · By Alexa</span>
        </span>
      </a>
      <nav class="seo-header__nav" aria-label="${lang === 'en' ? 'Primary navigation' : 'Navegación principal'}">
        <div class="maison-nav-group">
          <button type="button" class="house-tab house-tab--trigger" popovertarget="seo-pop-services" aria-controls="seo-pop-services" aria-expanded="false"${isServicesActive ? ' aria-current="true"' : ''}>
            <span>${lang === 'en' ? 'Services' : 'Servicios'}</span>
            <span class="house-tab__caret" aria-hidden="true">▾</span>
          </button>
          <div id="seo-pop-services" class="maison-nav-popover" popover="auto" aria-label="${lang === 'en' ? 'At-home services' : 'Servicios a domicilio'}">
            <p class="maison-nav-popover__eyebrow">${lang === 'en' ? 'At-home · 30% booking hold' : 'A domicilio · Reserva 30%'}</p>
            <ul class="maison-nav-popover__list">
              ${serviceItems
                .map(
                  (it) =>
                    `<li><a href="${escHtml(it.href)}" class="maison-nav-popover__link"${it.id === house ? ' aria-current="page"' : ''}><strong>${escHtml(it.label)}</strong><span>${escHtml(it.price)}</span></a></li>`
                )
                .join('\n              ')}
            </ul>
          </div>
        </div>
        <div class="maison-nav-group">
          <button type="button" class="house-tab house-tab--trigger" popovertarget="seo-pop-boutique" aria-controls="seo-pop-boutique" aria-expanded="false"${isBoutiqueActive ? ' aria-current="true"' : ''}>
            <span>Boutique</span>
            <span class="house-tab__caret" aria-hidden="true">▾</span>
          </button>
          <div id="seo-pop-boutique" class="maison-nav-popover" popover="auto" aria-label="${lang === 'en' ? 'Maison Amatista Boutique' : 'Boutique Maison Amatista'}">
            <p class="maison-nav-popover__eyebrow">${lang === 'en' ? 'Online boutique · DR shipping' : 'Tienda virtual · Envíos a toda RD'}</p>
            <ul class="maison-nav-popover__list">
              ${boutiqueItems
                .map(
                  (it) =>
                    `<li><a href="${escHtml(it.href)}" class="maison-nav-popover__link"${it.id === house ? ' aria-current="page"' : ''}><strong>${escHtml(it.label)}</strong><span>${escHtml(it.price)}</span></a></li>`
                )
                .join('\n              ')}
            </ul>
          </div>
        </div>
        <a href="${escHtml(alexaHref)}" class="house-tab"${isAlexaActive ? ' aria-current="page"' : ''}>Alexa</a>
        <a href="${escHtml(journalHref)}" class="house-tab"${isJournalActive ? ' aria-current="page"' : ''}>${lang === 'en' ? 'Journal' : 'Diario'}</a>
        <a href="${escHtml(altLangHref)}" class="seo-lang-pill" hreflang="${lang === 'en' ? 'es-DO' : 'en'}">${altLangLabel}</a>
      </nav>
    </div>
  </header>

  <main>
    ${bodyHtml.replace('<!--CRUMBS-->', crumbsHtml)}
  </main>

  <footer class="seo-simple-footer">
    <div class="container">
      <div class="footer-grid">
        <div>
          <p class="footer-brand__title">Maison Amatista · By Alexa</p>
          <p class="footer-copy">${
            lang === 'en'
              ? '100% private & at-home beauty and wellness from Uvero Alto: massage (including night hours from 7:00 PM), silk lashes, brow design & lamination, nails, bridal & event makeup, HD Lace wigs & essential cosmetics.'
              : 'Belleza y bienestar 100% privado y a domicilio desde Uvero Alto: masajes (incluye horario nocturno desde las 7:00 PM), pestañas de seda, cejas y laminado, uñas, maquillaje, pelucas HD Lace y cosmética esencial.'
          }</p>
          <p class="footer-copy" style="margin-top:0.65rem; color:rgba(251,247,253,0.9);">
            <strong style="color:var(--gold-shimmer);">${
              lang === 'en' ? 'Hours:' : 'Horario:'
            }</strong> ${
    lang === 'en'
      ? 'Mon–Fri 6:00 PM – 11:30 PM · Sat–Sun 9:00 AM – 11:30 PM'
      : 'Lun–Vie 6:00 PM – 11:30 PM · Sáb–Dom 9:00 AM – 11:30 PM'
  }
          </p>
        </div>
        <div class="footer-col">
          <h3>${lang === 'en' ? 'Book & Explore' : 'Reservar y Explorar'}</h3>
          <ul class="footer-links">
            <li><a href="${escHtml(bookHref)}">${lang === 'en' ? 'Open Booking Calendar (30% Hold)' : 'Abrir Agenda de Citas (Reserva 30%)'}</a></li>
            <li><a href="${escHtml(spaHref)}">${lang === 'en' ? 'Interactive Showroom & Bag' : 'Showroom Interactivo y Bolsa'}</a></li>
            <li><a href="${escHtml(alexaHref)}">${lang === 'en' ? "About Alexa" : 'Sobre Alexa'}</a></li>
            <li><a href="${escHtml(journalHref)}">${lang === 'en' ? "Alexa's Journal" : 'El Diario de Alexa'}</a></li>
            <li><a href="${escHtml(rootRel + (lang === 'en' ? 'en/villa-partners-concierges/' : 'es/aliados-villas-concierges/'))}">${lang === 'en' ? 'Villa & Concierge Partners (15%)' : 'Aliados Villas y Concierges (15%)'}</a></li>
            <li><a href="https://instagram.com/amatista.premiumhair" target="_blank" rel="noopener noreferrer">IG DM · @amatista.premiumhair</a></li>
          </ul>
        </div>
        <div class="footer-col">
          <h3>${lang === 'en' ? 'Payments' : 'Pagos'}</h3>
          <p class="footer-copy" style="margin:0;">${
            lang === 'en'
              ? 'DR bank transfer (Popular, Banreservas, BHD, Qik) with receipt upload. Visiting from abroad? Coordinate your 30% hold directly with Alexa via WhatsApp or Instagram DM.'
              : 'Transferencia RD (Popular, Banreservas, BHD, Qik) con comprobante obligatorio. ¿Nos visitas del exterior? Coordina tu reserva del 30% directo por WhatsApp o Instagram DM.'
          }</p>
        </div>
      </div>

      <div class="footer-seo-directory">
        <details class="footer-seo-disclosure">
          <summary class="footer-seo-directory__title">${lang === 'en' ? 'Browse destination & service guides (ES / EN)' : 'Ver guías por zona y servicio (ES / EN)'}</summary>
          <div class="footer-seo-directory__links">
            ${dirLinks.map(([p, l]) => `<a href="${escHtml(rootRel + p)}">${escHtml(l)}</a>`).join('\n            ')}
            <a href="${escHtml(altLangHref)}" hreflang="${lang === 'en' ? 'es-DO' : 'en'}">${lang === 'en' ? 'Versión en Español' : 'English Version'}</a>
          </div>
        </details>
      </div>

      <div class="footer-bottom">
        <span>© 2026 Maison Amatista · By Alexa</span>
        <span style="color:var(--gold-shimmer);">US$ · RD$ (Ref. ${DOP_RATE.toFixed(2)})</span>
        <span>${lang === 'en' ? 'Massage · Lashes · Brows · Nails · Makeup · Hair · Cosmetics' : 'Masajes · Pestañas · Cejas · Uñas · Maquillaje · Pelucas · Cosmética'}</span>
      </div>
    </div>
  </footer>
  <script>
  (() => {
    const nav = document.querySelector('.seo-header__nav');
    if (nav) {
      const hasAnchor = typeof CSS !== 'undefined' && typeof CSS.supports === 'function' && CSS.supports('position-area', 'block-end');
      const pos = (pop, btn) => {
        if (hasAnchor || !btn) return;
        const r = btn.getBoundingClientRect();
        const pr = pop.getBoundingClientRect();
        pop.style.top = Math.round(r.bottom + 8) + 'px';
        pop.style.left = Math.round(Math.max(12, Math.min(r.left, window.innerWidth - pr.width - 12))) + 'px';
      };
      nav.querySelectorAll('.maison-nav-popover').forEach((pop) => {
        const btn = nav.querySelector('[popovertarget="' + pop.id + '"]');
        pop.addEventListener('toggle', (e) => {
          const open = e.newState === 'open';
          if (btn) btn.setAttribute('aria-expanded', String(open));
          if (open) requestAnimationFrame(() => pos(pop, btn));
        });
      });
    }

    const mediaSel = '.seo-hero__media,.service-card__media,.cosmetic-card__media,.journal-card__media,.hub-service-card__media,.hub-boutique-card__media,.alexa-editorial-band__media';
    document.querySelectorAll(mediaSel).forEach((frame) => {
      const img = frame.querySelector('img');
      if (!img) return;
      const done = () => { frame.dataset.mediaState = 'loaded'; };
      if (img.complete && img.naturalWidth > 0) { done(); return; }
      frame.dataset.mediaState = 'loading';
      const finish = () => {
        if (typeof img.decode === 'function' && img.naturalWidth > 0) {
          img.decode().catch(() => {}).finally(done);
        } else { done(); }
      };
      img.addEventListener('load', finish, { once: true });
      img.addEventListener('error', done, { once: true });
      setTimeout(done, 2500);
    });

    if (
      typeof CSS !== 'undefined' &&
      !CSS.supports?.('(animation-timeline: view()) and (animation-range: entry)') &&
      window.matchMedia?.('(prefers-reduced-motion: no-preference)')?.matches &&
      'IntersectionObserver' in window
    ) {
      const els = [...document.querySelectorAll('.reveal-on-scroll')];
      els.forEach((el) => el.classList.add('is-reveal-pending'));
      const io = new IntersectionObserver((entries, obs) => {
        entries.forEach((en) => {
          if (en.isIntersecting) {
            en.target.classList.add('is-revealed');
            obs.unobserve(en.target);
          }
        });
      }, { rootMargin: '0px 0px -8% 0px', threshold: 0.05 });
      els.forEach((el) => io.observe(el));
    }
  })();
  </script>
</body>
</html>
`;

  ensureDirAndWrite(relDir, html);

  sitemapEntries.push({
    loc: canonicalUrl,
    lastmod: LASTMOD,
    changefreq: sitemapChangefreq,
    priority: sitemapPriority,
    esUrl,
    enUrl,
    xDefUrl,
    images: sitemapImages.length ? sitemapImages : [{ loc: ogImgAbs, title: imageAlt }],
  });

  return { canonicalUrl, relDir };
}

function renderFaqSection(faqs, heading) {
  return `
    <section class="section section--orchid">
      <div class="container">
        <div class="faq-shell reveal-on-scroll">
          <h2 class="faq-shell__title">${escHtml(heading)}</h2>
          ${faqs
            .map(
              (f, i) => `
          <details class="faq-item"${i === 0 ? ' open' : ''}>
            <summary><span>${escHtml(f.q)}</span></summary>
            <div class="faq-item__body"><p>${escHtml(f.a)}</p></div>
          </details>`
            )
            .join('')}
        </div>
      </div>
    </section>
  `;
}

function renderZonesTable(lang) {
  const hFee = lang === 'en' ? 'Travel Fee' : 'Traslado';
  const hBuf = lang === 'en' ? 'Buffer Blocked' : 'Tiempo de Traslado';
  const hMin = lang === 'en' ? 'Min. / Deposit' : 'Mínimo / Reserva';
  const colVars = `--col-2:${escHtml(JSON.stringify(hFee))};--col-3:${escHtml(JSON.stringify(hBuf))};--col-4:${escHtml(JSON.stringify(hMin))}`;
  return `
    <div class="alexa-zones-table-wrap">
      <table class="journal-table" style="max-width:860px; margin:0 auto; ${colVars}">
        <thead>
          <tr>
            <th scope="col">${lang === 'en' ? 'Zone (from Uvero Alto)' : 'Zona (desde Uvero Alto)'}</th>
            <th scope="col">${escHtml(hFee)}</th>
            <th scope="col">${escHtml(hBuf)}</th>
            <th scope="col">${escHtml(hMin)}</th>
          </tr>
        </thead>
        <tbody>
          ${catalog.SERVICE_ZONES.map((z) => {
            const fee = z.travelFeeUsd > 0 ? `+US$${z.travelFeeUsd}` : lang === 'en' ? 'US$0 (Included)' : 'US$0 (Incluido)';
            const buf = lang === 'en' ? `${z.travelMin} min each way` : `${z.travelMin} min ida/vuelta`;
            const minDep = `US$${z.minOrderUsd || 0} · ${z.depositPercent || 30}%`;
            return `<tr><th scope="row">${escHtml(z.label)}</th><td>${escHtml(fee)}</td><td>${escHtml(buf)}</td><td>${escHtml(minDep)}</td></tr>`;
          }).join('\n          ')}
        </tbody>
      </table>
    </div>
  `;
}

function renderArticleBlocksStatic(blocks = []) {
  return blocks
    .map((block) => {
      switch (block.type) {
        case 'paragraph':
          return `<p>${escHtml(block.text)}</p>`;
        case 'heading':
          return `<h2>${escHtml(block.text)}</h2>`;
        case 'quote':
          return `<blockquote class="alexa-quote"><p>“${escHtml(block.text)}”</p><footer>— ${escHtml(block.author || 'Alexa · Maison Amatista')}</footer></blockquote>`;
        case 'checklist':
          return `<div class="reader-checklist">${block.title ? `<h3>${escHtml(block.title)}</h3>` : ''}<ul>${(block.items || [])
            .map((it) => `<li><strong>◇ ${escHtml(it.label)}</strong> <span>${escHtml(it.text)}</span></li>`)
            .join('')}</ul></div>`;
        case 'steps':
          return `<div class="reader-steps">${block.title ? `<h3 class="reader-steps__heading">${escHtml(block.title)}</h3>` : ''}${(block.items || [])
            .map(
              (it) =>
                `<div class="reader-step-card"><span class="reader-step-num">${escHtml(it.step)}</span><div><h4>${escHtml(it.title)}</h4><p>${escHtml(it.text)}</p></div></div>`
            )
            .join('')}</div>`;
        case 'dosDonts':
          return `<div class="reader-dos-donts"><div class="dos-box"><h3>${escHtml(block.dosTitle || '')}</h3><ul>${(block.dos || [])
            .map((d) => `<li><strong>✦ ${escHtml(d.title)}</strong> <span>${escHtml(d.text)}</span></li>`)
            .join('')}</ul></div><div class="donts-box"><h3>${escHtml(block.dontsTitle || '')}</h3><ul>${(block.donts || [])
            .map((d) => `<li><strong>✕ ${escHtml(d.title)}</strong> <span>${escHtml(d.text)}</span></li>`)
            .join('')}</ul></div></div>`;
        case 'table': {
          const headers = Array.isArray(block.headers) ? block.headers : [];
          const rows = Array.isArray(block.rows) ? block.rows : [];
          const colVars = headers
            .slice(1, 6)
            .map((hdr, idx) => `--col-${idx + 2}:${escHtml(JSON.stringify(hdr))}`)
            .join(';');
          return `<div class="journal-table-wrapper" tabindex="0"><table class="journal-table" style="${colVars}"><caption>${escHtml(block.caption || '')}</caption><thead><tr>${headers
            .map((h) => `<th scope="col">${escHtml(h)}</th>`)
            .join('')}</tr></thead><tbody>${rows
            .map((r) => `<tr><th scope="row">${escHtml(r[0] ?? '')}</th>${r.slice(1).map((c) => `<td>${escHtml(c ?? '')}</td>`).join('')}</tr>`)
            .join('')}</tbody></table></div>`;
        }
        default:
          return '';
      }
    })
    .join('\n');
}

// ---------------------------------------------------------------------------
// 4. Add root '/' to sitemap (matches index.html)
// ---------------------------------------------------------------------------
sitemapEntries.push({
  loc: `${SITE_BASE_URL}/`,
  lastmod: LASTMOD,
  changefreq: 'weekly',
  priority: '1.0',
  esUrl: `${SITE_BASE_URL}/`,
  enUrl: `${SITE_BASE_URL}/en/`,
  xDefUrl: `${SITE_BASE_URL}/`,
  images: [
    { loc: absUrl('assets/hero-editorial.jpg'), title: 'Maison Amatista · By Alexa' },
    { loc: absUrl('assets/house-massage.jpg'), title: 'Amatista Massage' },
    { loc: absUrl('assets/house-lashes.jpg'), title: 'Amatista Lashes' },
    { loc: absUrl('assets/house-brows.jpg'), title: 'Amatista Brows' },
    { loc: absUrl('assets/house-nails.jpg'), title: 'Amatista Nails' },
    { loc: absUrl('assets/house-makeup.jpg'), title: 'Amatista Makeup' },
    { loc: absUrl('assets/house-cosmetics.jpg'), title: 'Amatista Cosmetics' },
  ],
});

let generatedCount = 0;

// ---------------------------------------------------------------------------
// 5. English Root Hub (/en/)
// ---------------------------------------------------------------------------
{
  const relDir = 'en';
  const rootRel = rootRelFor(relDir);
  const pageUrl = absUrl('en/');
  renderLayout({
    relDir,
    lang: 'en',
    house: 'maison',
    title: 'Maison Amatista · By Alexa | Mobile Massage, Lashes, Brows, Nails, Makeup & Wigs in Punta Cana',
    description:
      'Private at-home beauty & wellness from Uvero Alto to Bávaro, Cap Cana, Punta Cana, Casa de Campo, Bayahíbe & La Romana. Therapeutic massage (night hours), silk lashes, brows, nails, bridal makeup, HD Lace wigs & cosmetics.',
    esPath: '',
    enPath: 'en/',
    xDefaultPath: '',
    imageRel: 'assets/hero-editorial.jpg',
    imageAlt: 'Maison Amatista · By Alexa — Private beauty and wellness in Punta Cana and East DR',
    sitemapPriority: '1.0',
    jsonLdGraph: [baseOrgNode(), alexaPersonNode('en'), { '@type': 'WebSite', '@id': WEBSITE_ID, url: `${SITE_BASE_URL}/`, name: 'Maison Amatista · By Alexa', inLanguage: ['es-DO', 'en'], publisher: { '@id': ORG_ID } }],
    bodyHtml: `
      <section class="maison-hub">
        <div class="container">
          <div class="maison-hub__hero">
            <span class="royal-eyebrow" style="justify-content:center;">
              <span class="royal-eyebrow__diamond" aria-hidden="true">◇</span>
              <span>Maison Amatista · By Alexa</span>
            </span>
            <h1 class="maison-hub__title">Private beauty &amp; wellness <em>at your home</em></h1>
            <p class="maison-hub__lead">Private in-villa and at-home rituals across East DR, paired with our curated HD Lace wig and essential cosmetics boutique.</p>
            <div class="maison-hub__hero-actions">
              <a href="${rootRel}?book=massage-relax&amp;lang=en#/massage" class="royal-plaque"><span>Book At-Home Visit</span></a>
              <a href="#hub-boutique" class="editorial-action"><span>Explore Boutique</span><span class="editorial-action__diamond" aria-hidden="true">◇</span></a>
            </div>
            <ul class="maison-hub__whisper">
              <li>Uvero Alto Base · Mobile Service</li>
              <li>DR Bank Transfer or International Concierge</li>
              <li>Receipt Screenshot Confirmation</li>
            </ul>
          </div>

          <section id="hub-servicios" class="hub-chapter" aria-labelledby="en-hub-servicios-title">
            <div class="hub-chapter__head">
              <span class="royal-eyebrow">
                <span class="royal-eyebrow__diamond" aria-hidden="true">◇</span>
                <span>01 · At-Home · 30% Hold</span>
              </span>
              <h2 id="en-hub-servicios-title" class="hub-chapter__title">Services in your space</h2>
              <p class="hub-chapter__lead">Alexa comes to your home, Airbnb, or villa from Uvero Alto with sterile kits, punctual scheduling, and transparent USD &amp; DOP pricing.</p>
            </div>
            <div class="hub-services-grid">
              ${catalog.HOUSES.filter((h) => h.pillar === 'services')
                .map((h) => {
                  const servicePaths = {
                    massage: 'en/punta-cana-mobile-massage/',
                    lashes: 'en/punta-cana-lashes/',
                    brows: 'en/punta-cana-brows/',
                    nails: 'en/punta-cana-mobile-nails/',
                    makeup: 'en/punta-cana-makeup-artist/',
                  };
                  return `<a href="${rootRel}${servicePaths[h.id]}" class="hub-service-card">
                <div class="hub-service-card__media"><img src="${rootRel}${escHtml(h.image)}" alt="${escHtml(loc(h.label, 'en'))}" width="896" height="1200" loading="lazy"></div>
                <div class="hub-service-card__body">
                  <div class="hub-service-card__head">
                    <h3 class="hub-service-card__title">${escHtml(loc(h.navLabel || h.name, 'en'))}</h3>
                    <span class="hub-service-card__price">From US$${h.fromUsd}</span>
                  </div>
                  <p class="hub-service-card__note">${escHtml(loc(h.shortNote || h.subtitle, 'en'))}</p>
                  <span class="hub-service-card__link">Explore <span aria-hidden="true">→</span></span>
                </div>
              </a>`;
                })
                .join('\n              ')}
            </div>
          </section>

          <section id="hub-boutique" class="hub-chapter" aria-labelledby="en-hub-boutique-title">
            <div class="hub-chapter__head">
              <span class="royal-eyebrow">
                <span class="royal-eyebrow__diamond" aria-hidden="true">◇</span>
                <span>02 · Showroom &amp; Apothecary · DR Shipping</span>
              </span>
              <h2 id="en-hub-boutique-title" class="hub-chapter__title">The Amatista Boutique</h2>
              <p class="hub-chapter__lead">Signature virgin-hair pieces and daily care essentials shipped island-wide across the Dominican Republic—or US$0 delivery with your appointment.</p>
            </div>
            <div class="hub-boutique-grid">
              ${catalog.HOUSES.filter((h) => h.pillar === 'boutique')
                .map((h) => {
                  const boutiquePaths = {
                    hair: 'en/human-hair-wigs-dominican-republic/',
                    cosmetics: 'en/cosmetics/',
                  };
                  return `<a href="${rootRel}${boutiquePaths[h.id]}" class="hub-boutique-card">
                <div class="hub-boutique-card__media"><img src="${rootRel}${escHtml(h.image)}" alt="${escHtml(loc(h.label, 'en'))}" width="896" height="1200" loading="lazy"></div>
                <div class="hub-boutique-card__body">
                  <span class="hub-boutique-card__meta">${escHtml(loc(h.policy, 'en'))}</span>
                  <h3 class="hub-boutique-card__title">${escHtml(loc(h.navLabel || h.name, 'en'))}</h3>
                  <p class="hub-boutique-card__note">${escHtml(loc(h.shortNote || h.subtitle, 'en'))}</p>
                  <p class="hub-boutique-card__price">From US$${h.fromUsd}</p>
                  <span class="hub-boutique-card__link">${escHtml(loc(h.cta, 'en'))} <span aria-hidden="true">→</span></span>
                </div>
              </a>`;
                })
                .join('\n              ')}
            </div>
          </section>

          <section id="como-funciona" class="hub-chapter maison-howto" aria-labelledby="en-howto-title">
            <div class="maison-howto__head reveal-on-scroll">
              <span class="royal-eyebrow" style="justify-content:center;">
                <span class="royal-eyebrow__diamond" aria-hidden="true">◇</span>
                <span>Simple &amp; transparent</span>
              </span>
              <h2 id="en-howto-title" class="maison-howto__title">How to book or shop in 3 steps</h2>
            </div>
            <div class="maison-howto__grid">
              <article class="maison-howto__step reveal-on-scroll">
                <span class="maison-howto__num" aria-hidden="true">01</span>
                <h3>Choose your service or piece</h3>
                <p>Explore massage, lashes, brows, nails, makeup, wigs, or cosmetics and add them to your Bag.</p>
              </article>
              <article class="maison-howto__step reveal-on-scroll">
                <span class="maison-howto__num" aria-hidden="true">02</span>
                <h3>Transfer or coordinate hold</h3>
                <p>Pay via DR bank (30% hold for bookings, 100% for products) or coordinate via WhatsApp/IG DM from abroad.</p>
              </article>
              <article class="maison-howto__step reveal-on-scroll">
                <span class="maison-howto__num" aria-hidden="true">03</span>
                <h3>Upload your receipt</h3>
                <p>Attach your transfer screenshot inside checkout to lock in your date or dispatch instantly.</p>
              </article>
            </div>
          </section>

          <aside class="hub-chapter alexa-editorial-band reveal-on-scroll" aria-labelledby="en-alexa-hub-title">
            <div class="alexa-editorial-band__media">
              <div class="royal-frame">
                <div class="royal-frame__inner">
                  <img src="${rootRel}assets/house-makeup.jpg" alt="Alexa — Founder of Maison Amatista" loading="lazy" width="896" height="1200">
                </div>
              </div>
            </div>
            <div class="alexa-editorial-band__copy">
              <span class="royal-eyebrow">
                <span class="royal-eyebrow__diamond" aria-hidden="true">◇</span>
                <span>The Founder · Maison Amatista</span>
              </span>
              <h2 id="en-alexa-hub-title">Meet Alexa</h2>
              <p>From Uvero Alto to all of La Altagracia and La Romana: discover why Maison Amatista was built 100% private and on-location, uniting seven disciplines with calm, strict hygiene, and transparent rates.</p>
              <div class="alexa-editorial-band__actions">
                <a href="${rootRel}en/about-alexa/" class="royal-plaque royal-plaque--sm"><span>Read Alexa's Story</span></a>
                <a href="${rootRel}en/journal/" class="editorial-action"><span>Read the Journal (24 Guides)</span><span class="editorial-action__diamond" aria-hidden="true">◇</span></a>
              </div>
            </div>
          </aside>
        </div>
      </section>
      <section class="section section--orchid">
        <div class="container">
          <div class="section-header section-header--center">
            <h2>Destinations Across East Dominican Republic</h2>
            <p class="section-lead">Clear zone travel fees calculated from Uvero Alto—zero hidden resort markups.</p>
          </div>
          <div class="seo-crosslinks">
            <a href="${rootRel}en/uvero-alto-in-villa-massage/" class="seo-crosslink-card"><strong>Uvero Alto &amp; Macao</strong><span>US$0 travel fee · Near Breathless, Dreams Onyx, Excellence &amp; Nickelodeon corridor.</span></a>
            <a href="${rootRel}en/bavaro-punta-cana-mobile-spa/" class="seo-crosslink-card"><strong>Bávaro &amp; Punta Cana</strong><span>+US$20–$40 · Los Corales, El Cortecito, Cocotal, Vista Cana &amp; condos.</span></a>
            <a href="${rootRel}en/cap-cana-private-villa-spa/" class="seo-crosslink-card"><strong>Cap Cana Private Villas</strong><span>+US$40 travel · Discreet in-villa spa, lashes, nails &amp; bridal makeup.</span></a>
            <a href="${rootRel}en/casa-de-campo-la-romana-mobile-spa/" class="seo-crosslink-card"><strong>Casa de Campo, La Romana &amp; Bayahíbe</strong><span>+US$65 travel · Bundle massage &amp; glam in one scheduled villa visit.</span></a>
          </div>
        </div>
      </section>
      ${renderFaqSection(
        [
          { q: 'How do international travelers confirm a 30% deposit?', a: 'Dominican residents pay via DR bank transfer (Popular, Banreservas, BHD, Qik) uploading a receipt screenshot. International visitors staying in Punta Cana, Cap Cana, Uvero Alto, or Casa de Campo can coordinate their 30% booking hold directly with Alexa via WhatsApp or Instagram DM.' },
          { q: 'Are evening and nighttime massages available?', a: 'Yes. We operate Mon–Fri 6:00 PM – 11:30 PM and Sat–Sun 9:00 AM – 11:30 PM. Massages starting at 7:00 PM or later carry an automatic +20% night rate surcharge.' },
          { q: 'Do you have a physical walk-in salon?', a: 'No. Maison Amatista is 100% private and on-location from Uvero Alto so every visit starts calm, punctual, and unhurried.' },
        ],
        'Frequently Asked Questions'
      )}
    `,
  });
  generatedCount++;
}

// ---------------------------------------------------------------------------
// 6. 7 Bilingual Service Landings (14 pages)
// ---------------------------------------------------------------------------
const SERVICE_PAGES = [
  {
    house: 'massage',
    esDir: 'es/masajes-punta-cana',
    enDir: 'en/punta-cana-mobile-massage',
    defaultBook: 'massage-relax',
    image: 'assets/house-massage.jpg',
    es: {
      title: 'Masajes a Domicilio en Punta Cana, Uvero Alto y Bávaro | Maison Amatista',
      desc: 'Masajes relajantes, descontracturantes, piedras calientes, drenaje linfático y rituales en pareja a domicilio (incluye horario nocturno desde 7:00 PM). Desde US$85.',
      eyebrow: 'Amatista · Massage',
      h1: 'Masajes terapéuticos privados a domicilio en Punta Cana',
      lead: 'Camilla profesional, lino limpio y aceites botánicos tibios en tu hogar, Airbnb o villa. Base en Uvero Alto (traslado US$0) y cobertura hasta Bávaro, Cap Cana, Casa de Campo y La Romana.',
      cta: 'Reservar masaje (30%)',
      faqs: [
        { q: '¿Cuánto cuesta un masaje a domicilio en Punta Cana?', a: 'Las sesiones inician en US$85 (Relajante 60 min), US$95 (Descontracturante 60 min), US$100 (Drenaje Linfático 60 min), US$110 (Piedras Calientes 75 min) y US$160 (Ritual en Pareja 60 min), más traslado transparente según zona desde Uvero Alto.' },
        { q: '¿Tienen masajes nocturnos?', a: 'Sí. Lun–Vie 6:00 PM – 11:30 PM y Sáb–Dom 9:00 AM – 11:30 PM. Los masajes que inician desde las 7:00 PM aplican +20% por horario nocturno.' },
      ],
    },
    en: {
      title: 'Punta Cana Mobile Massage & Couples Spa | Maison Amatista by Alexa',
      desc: 'Private in-villa & at-home massage in Punta Cana, Uvero Alto, Bávaro, Cap Cana & Casa de Campo. Relaxing, deep tissue, hot stone, lymphatic drainage & couples rituals from US$85.',
      eyebrow: 'Amatista · Massage',
      h1: 'Private mobile massage in Punta Cana & East DR',
      lead: 'Portable spa table, fresh linens, and warmed botanical oils brought to your villa, Airbnb, or residence. US$0 travel in Uvero Alto & Macao, plus evening & nighttime slots.',
      cta: 'Book Massage (30% Hold)',
      faqs: [
        { q: 'How much is a mobile massage in Punta Cana?', a: 'Published rates start at US$85 (Relaxing 60 min), US$95 (Deep Tissue 60 min), US$100 (Lymphatic 60 min), US$110 (Hot Stone 75 min), and US$160 (Couples Ritual 60 min), plus clear zone travel fees from Uvero Alto.' },
        { q: 'Do you offer nighttime or evening massages?', a: 'Yes—Mon–Fri 6:00 PM – 11:30 PM and Sat–Sun 9:00 AM – 11:30 PM. Massages starting at 7:00 PM or later add a transparent +20% night surcharge.' },
      ],
    },
    getItems: () => catalog.MASSAGE_SERVICES,
    kind: 'service',
  },
  {
    house: 'lashes',
    esDir: 'es/pestanas-punta-cana',
    enDir: 'en/punta-cana-lashes',
    defaultBook: 'lashes-hybrid',
    image: 'assets/house-lashes.jpg',
    es: {
      title: 'Pestañas Pelo a Pelo y Lash Lift en Punta Cana a Domicilio | Maison Amatista',
      desc: 'Extensiones de pestañas clásicas de seda, híbridas, volumen ruso suave y lash lift con queratina a domicilio en Uvero Alto, Bávaro, Punta Cana, Cap Cana y La Romana.',
      eyebrow: 'Amatista · Lashes',
      h1: 'Extensiones de pestañas de seda y lifting a domicilio',
      lead: 'Fibras ultraligeras diseñadas para resistir la humedad tropical sin sobrecargar tu pestaña natural. Kit estéril individual y reserva con el 30%.',
      cta: 'Agendar pestañas (30%)',
      faqs: [
        { q: '¿Cuánto duran las pestañas pelo a pelo en clima de playa?', a: 'Con higiene diaria y evitando aceites en el contorno de ojos, recomendamos retoque cada 2 a 3 semanas para mantener simetría y retención.' },
        { q: '¿Qué incluye la visita a domicilio?', a: 'Kit estéril individual, preparación de la línea de pestañas y guía de cuidados para las primeras 24 horas.' },
      ],
    },
    en: {
      title: 'Punta Cana Lash Extensions & Lash Lift at Home | Maison Amatista',
      desc: 'Mobile silk classic, hybrid, soft Russian volume lash extensions & keratin lash lift in Punta Cana, Uvero Alto, Bávaro, Cap Cana & Casa de Campo. From US$48.',
      eyebrow: 'Amatista · Lashes',
      h1: 'Silk lash extensions & keratin lift at your door',
      lead: 'Weightless application designed for Caribbean humidity with sanitized single-use prep. Reserve your slot in advance with a 30% hold.',
      cta: 'Book Lashes (30% Hold)',
      faqs: [
        { q: 'How often should I book a refill?', a: 'Every 2 to 3 weeks depending on your natural lash cycle and beach/sunscreen routine.' },
      ],
    },
    getItems: () => catalog.LASH_SERVICES,
    kind: 'service',
  },
  {
    house: 'brows',
    esDir: 'es/cejas-punta-cana',
    enDir: 'en/punta-cana-brows',
    defaultBook: 'brows-lamination-hybrid',
    image: 'assets/house-brows.jpg',
    es: {
      title: 'Diseño de Cejas, Henna y Laminado a Domicilio en Punta Cana | Amatista Brows',
      desc: 'Diseño con visagismo (US$25), henna natural (US$38), laminado con queratina (US$52), ritual híbrido (US$65) y combo con Lash Lift a domicilio en Punta Cana, Uvero Alto y Zona Este.',
      eyebrow: 'Amatista · Brows',
      h1: 'Diseño de cejas, henna y laminado a domicilio',
      lead: 'Visagismo personalizado según tu estructura ósea, pigmentación botánica con henna y laminado suave con queratina. Kit higiénico y agenda puntual desde Uvero Alto.',
      cta: 'Agendar cejas (30%)',
      faqs: [
        { q: '¿Cuánto dura el laminado y la henna de cejas en clima de playa?', a: 'La henna dura 5–10 días en piel y 3–4 semanas en vello; el laminado con queratina mantiene la forma entre 5 y 7 semanas siguiendo las primeras 24 horas secas.' },
        { q: '¿Puedo combinar cejas con Lash Lift en una misma cita?', a: 'Sí. El Combo Mirada (75 min · US$68) incluye diseño de cejas con visagismo y lifting de pestañas con queratina en una sola visita.' },
      ],
    },
    en: {
      title: 'Punta Cana Brow Lamination, Henna & Shaping at Home | Amatista Brows',
      desc: 'Mobile brow mapping (US$25), natural henna tint (US$38), keratin brow lamination (US$52), hybrid ritual (US$65) & Lash Lift duos in Punta Cana, Uvero Alto, Cap Cana & Casa de Campo.',
      eyebrow: 'Amatista · Brows',
      h1: 'Custom brow mapping, henna & lamination at home',
      lead: 'Balanced feathered brows tailored to your natural arch with gentle hypoallergenic formulas, brought straight to your villa or home from Uvero Alto.',
      cta: 'Book Brows (30% Hold)',
      faqs: [
        { q: 'How long do brow lamination and henna last in tropical weather?', a: 'Henna stains skin for 5–10 days and tints brow hairs for 3–4 weeks; keratin lamination holds its feathered lift for 5–7 weeks with simple 24-hour dry care.' },
        { q: 'Can I bundle brows with a lash lift?', a: 'Yes—our Eye Frame Duo (75 min · US$68) pairs custom brow shaping with a keratin lash lift in one appointment.' },
      ],
    },
    getItems: () => catalog.BROW_SERVICES,
    kind: 'service',
  },
  {
    house: 'nails',
    esDir: 'es/unas-a-domicilio-punta-cana',
    enDir: 'en/punta-cana-mobile-nails',
    defaultBook: 'nails-soft-gel',
    image: 'assets/house-nails.jpg',
    es: {
      title: 'Manicura Rusa, Soft Gel y Pedicura Spa a Domicilio en Punta Cana | Maison Amatista',
      desc: 'Uñas acrílicas esculpidas, Soft Gel (Gel-X), manicura rusa en seco y pedicura spa a domicilio en Uvero Alto, Bávaro, Cap Cana, Punta Cana y La Romana. Desde US$45.',
      eyebrow: 'Amatista · Nails',
      h1: 'Manicura rusa, Soft Gel y pedicura spa en tu hogar',
      lead: 'Sellado prolijo para mayor duración frente al salitre, el sol y el protector solar. Instrumentos esterilizados y agenda puntual desde Uvero Alto.',
      cta: 'Agendar uñas (30%)',
      faqs: [
        { q: '¿Cuál elegir: manicura rusa, Soft Gel o acrílico?', a: 'Manicura rusa refuerza tu uña natural; Soft Gel (Gel-X) ofrece extensión ligera y flexible; acrílico esculpido brinda máxima estructura para largos mayores.' },
      ],
    },
    en: {
      title: 'Punta Cana Mobile Nails: Russian Manicure, Soft Gel & Pedicure | Maison Amatista',
      desc: 'At-home dry Russian manicure, Soft Gel / Gel-X extensions, sculpted acrylic & luxury spa pedicure across Punta Cana, Uvero Alto, Bávaro, Cap Cana & Casa de Campo.',
      eyebrow: 'Amatista · Nails',
      h1: 'Russian manicure, Soft Gel & spa pedicure at home',
      lead: 'Long-wear tropical-ready finishes applied in your villa or residence with sterilized implements.',
      cta: 'Book Nails (30% Hold)',
      faqs: [
        { q: 'Do you carry sterilized tools for every client?', a: 'Yes. Every visit includes sterilized implements and clean single-client prep protocols.' },
      ],
    },
    getItems: () => catalog.NAIL_SERVICES,
    kind: 'service',
  },
  {
    house: 'makeup',
    esDir: 'es/maquillaje-punta-cana',
    enDir: 'en/punta-cana-makeup-artist',
    defaultBook: 'makeup-bridal',
    image: 'assets/house-makeup.jpg',
    es: {
      title: 'Maquillaje Social, Novias y Automaquillaje en Punta Cana | Amatista Makeup',
      desc: 'Maquillaje profesional a domicilio resistente a la humedad del Caribe: social y eventos (US$75), novias con prueba (US$185), madrinas, quinceañera y clase de automaquillaje.',
      eyebrow: 'Amatista · Makeup',
      h1: 'Maquillaje social, de novias y automaquillaje en el Caribe',
      lead: 'Piel luminosa sin efecto flashback, primer inteligente y sellado profesional con spray fijador para bodas de destino, graduaciones, quinceañeras y sesiones en playa.',
      cta: 'Agendar maquillaje (30%)',
      faqs: [
        { q: '¿El maquillaje resiste la humedad de la playa en Punta Cana?', a: 'Sí. Trabajamos preparación hidratante ligera, primer de agarre localizado y dos micro-capas de setting spray para evitar que la base se separe o oxide.' },
        { q: '¿Atienden novias y madrinas en villas de Cap Cana o Casa de Campo?', a: 'Sí. Llevamos nuestra estación e iluminación hasta tu villa con bloqueo automático de traslado en agenda.' },
      ],
    },
    en: {
      title: 'Punta Cana Makeup Artist | Bridal, Event & In-Villa Glam | Maison Amatista',
      desc: 'Humidity-proof mobile makeup artist in Punta Cana, Uvero Alto, Cap Cana & Casa de Campo. Bridal (trial included, US$185), social glam (US$75), bridal party & 1-on-1 lessons.',
      eyebrow: 'Amatista · Makeup',
      h1: 'Tropical-proof bridal & event makeup in Punta Cana',
      lead: 'Flashback-free luminous skin, smart primer layering, and long-wear setting spray tailored for destination weddings, beach shoots, and celebrations.',
      cta: 'Book Makeup (30% Hold)',
      faqs: [
        { q: 'Do you travel to Cap Cana and Casa de Campo for destination weddings?', a: 'Yes. We serve Uvero Alto (US$0 travel), Bávaro, Punta Cana, Cap Cana (+US$40), and Casa de Campo / La Romana / Bayahíbe (+US$65).' },
        { q: 'Can I book makeup together with hair or lashes?', a: 'Yes—you can reserve makeup alongside silk lashes or HD Lace wig prep on the same master calendar.' },
      ],
    },
    getItems: () => catalog.MAKEUP_SERVICES,
    kind: 'service',
  },
  {
    house: 'hair',
    esDir: 'es/pelucas-hd-lace-rd',
    enDir: 'en/human-hair-wigs-dominican-republic',
    defaultBook: 'hair-private-fitting',
    image: 'assets/hero-editorial.jpg',
    es: {
      title: 'Pelucas HD Lace y Extensiones 100% Cabello Humano en RD | Maison Amatista',
      desc: 'Showroom virtual de pelucas HD Lace glueless y extensiones virgen/Remy con envío a toda República Dominicana y visitas privadas en Zona Este. Compra 100% o aparta con 30%.',
      eyebrow: 'Amatista · Hair',
      h1: 'Pelucas HD Lace y extensiones 100% cabello humano virgen',
      lead: 'Envíos a todo el país (2–4 días laborables) y visitas privadas de prueba con Alexa en Punta Cana, Bávaro, Uvero Alto, Cap Cana, Higüey y La Romana.',
      cta: 'Agendar visita privada (US$25)',
      faqs: [
        { q: '¿Cuál es la garantía de las pelucas?', a: 'Cabello 100% humano auténtico con cambios dentro de 48 horas siempre que el encaje permanezca sin cortar y las etiquetas intactas.' },
      ],
    },
    en: {
      title: 'HD Lace Human Hair Wigs & Extensions Dominican Republic | Maison Amatista',
      desc: 'Glueless HD Lace wigs & 100% virgin/Remy human hair extensions with nationwide DR shipping and private fitting visits in Punta Cana, Cap Cana & La Romana. Hold with 30%.',
      eyebrow: 'Amatista · Hair',
      h1: 'HD Lace wigs & 100% virgin human hair in DR',
      lead: 'Browse online, reserve with 30% down, and choose nationwide DR delivery or a private fitting visit with Alexa in East DR.',
      cta: 'Book Private Fitting (US$25)',
      faqs: [
        { q: 'Do you ship nationwide across the Dominican Republic?', a: 'Yes—24–48h in East DR and 2–4 business days to Santo Domingo, Santiago, and every province.' },
      ],
    },
    getItems: () => hairProducts,
    kind: 'hair',
  },
  {
    house: 'cosmetics',
    esDir: 'es/cosmetica',
    enDir: 'en/cosmetics',
    defaultBook: 'massage-relax',
    image: 'assets/house-cosmetics.jpg',
    es: {
      title: 'Cosmética Esencial: Sérum Capilar, Edge Control y Spa | Maison Amatista',
      desc: 'Fórmulas ligeras para cabello humano, encaje HD, piel y labios en clima tropical. Compra directa con envío nacional o US$0 entrega el día de tu cita.',
      eyebrow: 'Amatista · Cosmetics',
      h1: 'Botica editorial para cabello, piel y labios',
      lead: 'Combina tus esenciales con cualquier cita de masajes, pestañas, cejas, uñas o maquillaje y Alexa los lleva sin costo de envío.',
      cta: 'Abrir tienda interactiva',
      faqs: [
        { q: '¿Cómo ahorrar el envío?', a: 'Al añadir cosméticos junto a una cita en tu Bolsa, Alexa entrega los productos el mismo día de tu sesión con envío US$0.' },
      ],
    },
    en: {
      title: 'Essential Hair, Spa & Lip Cosmetics in Punta Cana | Maison Amatista',
      desc: 'Lightweight tropical-friendly silk serum, invisible edge control, dry spa body oil, pearl lip gloss & HD lace kit. US$0 delivery when bundled with any visit.',
      eyebrow: 'Amatista · Cosmetics',
      h1: 'Editorial apothecary for hair, skin & lips',
      lead: 'Formulated for Caribbean humidity and shipped nationwide or delivered free during your appointment.',
      cta: 'Open Interactive Shop',
      faqs: [
        { q: 'Is delivery free with an appointment?', a: 'Yes. Add any product to your Bag alongside a service appointment for US$0 delivery.' },
      ],
    },
    getItems: () => catalog.COSMETICS_PRODUCTS,
    kind: 'cosmetic',
  },
];

for (const sp of SERVICE_PAGES) {
  for (const lang of ['es', 'en']) {
    const relDir = lang === 'en' ? sp.enDir : sp.esDir;
    const rootRel = rootRelFor(relDir);
    const meta = sp[lang];
    const items = sp.getItems();
    const pageUrl = absUrl(`${relDir}/`);
    const relatedArticles = (lang === 'en' ? journal.en : journal.es).filter((a) => (a.house || 'hair') === sp.house).slice(0, 4);

    const cardsHtml =
      sp.kind === 'service'
        ? items
            .map((s) => {
              const name = loc(s.name, lang);
              const desc = loc(s.description, lang);
              const opts = s.durationOptions || [{ min: s.durationMin, priceUsd: s.priceUsd }];
              const pStr = opts.map((o) => `${o.min} min · US$${o.priceUsd}`).join(' / ');
              return `<article class="service-card">
                <div class="service-card__media"><img src="${rootRel}${escHtml(s.image)}" alt="${escHtml(name)}" width="896" height="1200" loading="lazy"><span class="service-card__badge">${escHtml(loc(s.tag, lang))}</span></div>
                <div class="service-card__body"><h3 class="service-card__title">${escHtml(name)}</h3><p class="service-card__desc">${escHtml(desc)}</p><div class="service-card__footer"><div class="service-card__pricing"><strong>${escHtml(pStr)}</strong><small>${lang === 'en' ? '30% deposit' : 'Reserva 30%'}: US$${calcDeposit(opts[0].priceUsd)}</small></div><a href="${rootRel}?book=${encodeURIComponent(s.id)}&amp;lang=${lang}#/${sp.house}" class="house-cta-btn">${lang === 'en' ? 'Book 30%' : 'Reservar 30%'}</a></div></div>
              </article>`;
            })
            .join('\n')
        : sp.kind === 'hair'
          ? items
              .map((p) => {
                const tr = lang === 'en' ? i18n.prodEn[p.id] : null;
                const name = tr?.name || p.name;
                const desc = tr?.description || p.description;
                return `<article class="cosmetic-card">
                  <div class="cosmetic-card__media"><img src="${rootRel}${escHtml(p.image)}" alt="${escHtml(name)}" width="896" height="1200" loading="lazy"><span class="cosmetic-card__badge">${escHtml(tr?.categoryLabel || p.categoryLabel)}</span></div>
                  <div class="cosmetic-card__body"><h3 class="cosmetic-card__title">${escHtml(name)}</h3><p class="cosmetic-card__desc">${escHtml(desc)}</p><div class="cosmetic-card__footer"><div class="cosmetic-card__pricing"><strong>${fmtUsdDop(p.basePrice)}</strong><small>${lang === 'en' ? '30% hold:' : 'Aparta 30%:'} US$${calcDeposit(p.basePrice)}</small></div><a href="${rootRel}?product=${encodeURIComponent(p.id)}&amp;lang=${lang}#/hair" class="house-cta-btn">${lang === 'en' ? 'View Piece' : 'Ver Pieza'}</a></div></div>
                </article>`;
              })
              .join('\n')
          : items
              .map((p) => {
                const name = loc(p.name, lang);
                const desc = loc(p.description, lang);
                return `<article class="cosmetic-card">
                  <div class="cosmetic-card__media"><img src="${rootRel}${escHtml(p.image)}" alt="${escHtml(name)}" width="896" height="1200" loading="lazy"><span class="cosmetic-card__badge">${escHtml(loc(p.tag, lang))}</span></div>
                  <div class="cosmetic-card__body"><h3 class="cosmetic-card__title">${escHtml(name)}</h3><p class="cosmetic-card__desc">${escHtml(desc)}</p><div class="cosmetic-card__footer"><div class="cosmetic-card__pricing"><strong>${fmtUsdDop(p.priceUsd)}</strong><small>${lang === 'en' ? '100% purchase' : 'Compra 100%'}</small></div><a href="${rootRel}?addCosmetic=${encodeURIComponent(p.id)}&amp;lang=${lang}#/cosmetics" class="house-cta-btn">${lang === 'en' ? 'Add to Bag' : 'Agregar'}</a></div></div>
                </article>`;
              })
              .join('\n');

    const ctaHref =
      sp.kind === 'cosmetic'
        ? `${rootRel}?lang=${lang}#/cosmetics`
        : `${rootRel}?book=${encodeURIComponent(sp.defaultBook)}&amp;lang=${lang}#/${sp.house}`;

    const offerSchema =
      sp.kind === 'service'
        ? {
            '@type': 'Service',
            '@id': `${pageUrl}#service`,
            name: meta.h1,
            description: meta.desc,
            provider: { '@id': ORG_ID },
            areaServed: 'La Altagracia & La Romana, Dominican Republic',
            hasOfferCatalog: {
              '@type': 'OfferCatalog',
              name: meta.h1,
              itemListElement: items.map((s) => ({
                '@type': 'Offer',
                itemOffered: { '@type': 'Service', name: loc(s.name, lang), description: loc(s.description, lang) },
                priceCurrency: 'USD',
                price: String(s.priceUsd),
              })),
            },
          }
        : {
            '@type': 'OfferCatalog',
            '@id': `${pageUrl}#catalog`,
            name: meta.h1,
            itemListElement: items.map((p) => {
              const price = p.basePrice ?? p.priceUsd;
              const name = sp.kind === 'hair' ? (lang === 'en' ? i18n.prodEn[p.id]?.name : p.name) || p.name : loc(p.name, lang);
              return {
                '@type': 'Offer',
                priceCurrency: 'USD',
                price: String(price),
                itemOffered: { '@type': 'Product', name, image: absUrl(p.image), brand: { '@type': 'Brand', name: 'Maison Amatista' } },
              };
            }),
          };

    const crumbs = [
      { name: lang === 'en' ? 'Home' : 'Inicio', href: lang === 'en' ? `${rootRel}en/` : `${rootRel}`, url: absUrl(lang === 'en' ? 'en/' : '') },
      { name: meta.eyebrow, href: './', url: pageUrl },
    ];

    renderLayout({
      relDir,
      lang,
      house: sp.house,
      title: meta.title,
      description: meta.desc,
      esPath: `${sp.esDir}/`,
      enPath: `${sp.enDir}/`,
      xDefaultPath: `${sp.esDir}/`,
      imageRel: sp.image,
      imageAlt: meta.h1,
      breadcrumbs: crumbs,
      sitemapPriority: '0.9',
      jsonLdGraph: [baseOrgNode(), alexaPersonNode(lang), offerSchema, breadcrumbNode(crumbs, pageUrl)],
      bodyHtml: `
        <section class="seo-hero">
          <div class="container">
            <!--CRUMBS-->
            <div class="seo-hero__grid">
              <div class="seo-hero__copy">
                <span class="royal-eyebrow"><span class="royal-eyebrow__diamond" aria-hidden="true">◇</span><span>${escHtml(meta.eyebrow)}</span></span>
                <h1>${escHtml(meta.h1)}</h1>
                <p class="seo-hero__lead">${escHtml(meta.lead)}</p>
                <div class="seo-hero__actions">
                  <a href="${ctaHref}" class="royal-plaque"><span>${escHtml(meta.cta)}</span></a>
                  <a href="${rootRel}${lang === 'en' ? 'en/about-alexa/' : 'es/sobre-alexa/'}" class="editorial-action"><span>${lang === 'en' ? 'About Alexa' : 'Conoce a Alexa'}</span><span class="editorial-action__diamond" aria-hidden="true">◇</span></a>
                </div>
              </div>
              <div class="seo-hero__media">
                <div class="royal-frame"><div class="royal-frame__inner"><img src="${rootRel}${escHtml(sp.image)}" alt="${escHtml(meta.h1)}" width="896" height="1200"></div></div>
              </div>
            </div>
          </div>
        </section>
        <section class="section">
          <div class="container">
            <div class="section-header"><h2>${lang === 'en' ? 'Published Menu & Transparent Rates' : 'Menú Publicado y Tarifas Claras'}</h2></div>
            <div class="house-cards-grid${sp.kind === 'cosmetic' ? ' house-cards-grid--3' : ''}">${cardsHtml}</div>
          </div>
        </section>
        ${
          relatedArticles.length
            ? `<section class="section section--house-journal">
          <div class="container">
            <div class="section-header section-header--center"><h2>${lang === 'en' ? "Official Guides in Alexa's Journal" : 'Guías Oficiales en El Diario de Alexa'}</h2></div>
            <div class="seo-crosslinks">
              ${relatedArticles
                .map(
                  (a) =>
                    `<a href="${rootRel}${lang === 'en' ? 'en/journal' : 'es/diario'}/${escHtml(a.id)}/" class="seo-crosslink-card"><strong>${escHtml(a.title)}</strong><span>${escHtml(a.subtitle)}</span></a>`
                )
                .join('\n')}
            </div>
          </div>
        </section>`
            : ''
        }
        ${renderFaqSection(meta.faqs, lang === 'en' ? 'Frequently Asked Questions' : 'Preguntas Frecuentes')}
      `,
    });
    generatedCount++;
  }
}

// ---------------------------------------------------------------------------
// 7. 4 Hyperlocal Tourist Destination Landings (8 pages)
// ---------------------------------------------------------------------------
const DESTINATION_PAGES = [
  {
    zoneId: 'uvero-alto',
    esDir: 'es/masajes-uvero-alto-macao',
    enDir: 'en/uvero-alto-in-villa-massage',
    image: 'assets/house-massage.jpg',
    es: {
      title: 'Masajes y Belleza Privada en Uvero Alto y Macao (Traslado US$0) | Maison Amatista',
      desc: 'Nuestra base operativa está en Uvero Alto: masajes terapéuticos, pestañas, cejas, uñas y maquillaje a domicilio con traslado US$0 en Uvero Alto y Playa Macao.',
      badge: 'Base Operativa · Traslado US$0',
      h1: 'Masajes y belleza a domicilio en Uvero Alto y Macao',
      lead: 'Al operar directamente desde Uvero Alto —en el corredor cercano a Playa Macao, Breathless, Dreams Onyx, Excellence y Nickelodeon— disfrutas de traslado US$0 y máxima flexibilidad de horario.',
      note: 'Si te hospedas en un resort todo incluido, verifica previamente si permite acceso de visitantes externos. En villas privadas y residencias basta con compartir tu ubicación exacta.',
    },
    en: {
      title: 'Uvero Alto & Macao In-Villa Massage (US$0 Travel) | Maison Amatista',
      desc: 'Our operating base is in Uvero Alto: private mobile massage, lashes, brows, nails & makeup with US$0 travel fee in Uvero Alto & Macao—near Breathless, Excellence, Dreams Onyx & Nickelodeon.',
      badge: 'Home Base · US$0 Travel Fee',
      h1: 'Private massage & beauty in Uvero Alto & Macao',
      lead: 'Because Alexa is based right in Uvero Alto—along the Playa Macao corridor near Breathless, Dreams Onyx, Excellence, and Nickelodeon—you pay US$0 travel with priority scheduling.',
      note: 'Staying at a resort? Confirm first whether outside visitor access is allowed. Private villas and Airbnbs simply share gate registration and exact pin.',
    },
  },
  {
    zoneId: 'bavaro-friusa',
    esDir: 'es/masajes-belleza-bavaro-punta-cana',
    enDir: 'en/bavaro-punta-cana-mobile-spa',
    image: 'assets/massage-stones.jpg',
    es: {
      title: 'Masajes, Uñas y Pestañas a Domicilio en Bávaro, Los Corales y Punta Cana | Maison Amatista',
      desc: 'Servicio privado en tu apartamento, Airbnb o villa en Bávaro, Friusa, Los Corales, El Cortecito, Cocotal y Vista Cana. Traslado claro desde +US$20.',
      badge: 'Traslado +US$20 (Bávaro) · +US$25 (Vista Cana)',
      h1: 'Spa y belleza privada en Bávaro, Los Corales y Punta Cana',
      lead: 'Llevamos masajes terapéuticos (incluyendo horario nocturno desde 7:00 PM), pestañas de seda, cejas, uñas y maquillaje directamente a tu residencia en Bávaro, Friusa, El Cortecito, Cocotal o Vista Cana.',
      note: 'Reserva tu visita después de un día de playa sin lidiar con tráfico ni sobreprecios de hotel.',
    },
    en: {
      title: 'Bávaro & Punta Cana Mobile Spa & Beauty (Airbnb & Villa) | Maison Amatista',
      desc: 'In-villa & condo mobile massage, couples rituals, silk lashes, brows, nails & event makeup across Bávaro, Los Corales, El Cortecito, Cocotal & Vista Cana. Travel from +US$20.',
      badge: '+US$20 (Bávaro) · +US$25 (Vista Cana)',
      h1: 'Mobile spa & beauty across Bávaro & Punta Cana',
      lead: 'Skip salon traffic and hotel markups. Alexa brings therapeutic massage (including evening/night slots), lashes, brows, nails, and humidity-proof makeup straight to your Airbnb, condo, or villa.',
      note: 'Perfect for Los Corales, El Cortecito, Cocotal Golf & Country Club, White Sands, and Vista Cana guests.',
    },
  },
  {
    zoneId: 'punta-cana-cap-cana',
    esDir: 'es/spa-privado-cap-cana',
    enDir: 'en/cap-cana-private-villa-spa',
    image: 'assets/house-makeup.jpg',
    es: {
      title: 'Spa Privado y Maquillaje de Novias en Villas de Cap Cana | Maison Amatista',
      desc: 'Masajes terapéuticos, maquillaje de novias y social, pestañas, cejas y uñas a domicilio en villas de Cap Cana, Ciudad Las Canas y Puntacana Resort & Club (+US$40 traslado).',
      badge: 'Traslado +US$40 · Villas Privadas',
      h1: 'Spa privado y belleza de autor en Cap Cana y Punta Cana',
      lead: 'Atención discreta, puntual y bilingüe en villas de Cap Cana, Ciudad Las Canas, Punta Cana Village y Puntacana Resort & Club. Ideal para bodas de destino, cenas y descanso en pareja.',
      note: 'Pre-registra el acceso de Alexa en la garita de tu residencial para un ingreso ágil a la hora reservada.',
    },
    en: {
      title: 'Cap Cana Private Villa Spa, Massage & Bridal Makeup | Maison Amatista',
      desc: 'Discreet in-villa mobile massage, couples spa, bridal & guest makeup, silk lashes, brows & nails across Cap Cana, Ciudad Las Canas & Puntacana Resort (+US$40 flat travel).',
      badge: '+US$40 Flat Travel · Private Villas',
      h1: 'Private villa spa & bridal beauty in Cap Cana',
      lead: 'Calm, punctual, bilingual care delivered directly to Cap Cana estates, Punta Cana Village, and Puntacana Resort & Club—from deep-tissue recovery to tropical-proof wedding glam.',
      note: 'Simply register Alexa with gated security ahead of your scheduled time for seamless villa arrival.',
    },
  },
  {
    zoneId: 'la-romana',
    esDir: 'es/masajes-belleza-la-romana-bayahibe',
    enDir: 'en/casa-de-campo-la-romana-mobile-spa',
    image: 'assets/massage-stones.jpg',
    es: {
      title: 'Masajes y Belleza en Casa de Campo, La Romana y Bayahíbe | Maison Amatista',
      desc: 'Servicio privado a domicilio en villas de Casa de Campo, La Romana y Bayahíbe: masajes, rituales en pareja, pestañas, cejas, uñas y maquillaje en una sola visita (+US$65 traslado).',
      badge: 'Traslado +US$65 · Casa de Campo & Bayahíbe',
      h1: 'Spa y belleza privada en Casa de Campo, La Romana y Bayahíbe',
      lead: 'Combina masaje en villa, manicura rusa, pestañas de seda o maquillaje de evento sin salir de tu residencia en Casa de Campo, La Romana o Bayahíbe.',
      note: 'Bloqueamos 75 minutos de traslado ida y vuelta desde Uvero Alto para garantizar puntualidad absoluta.',
    },
    en: {
      title: 'Casa de Campo, La Romana & Bayahíbe Mobile Spa & Beauty | Maison Amatista',
      desc: 'In-villa mobile massage, couples rituals, bridal makeup, lashes, brows & nails in Casa de Campo, La Romana & Bayahíbe. Flat +US$65 travel with 75-min calendar buffer.',
      badge: '+US$65 Flat Travel · Casa de Campo & Bayahíbe',
      h1: 'In-villa spa & beauty in Casa de Campo, La Romana & Bayahíbe',
      lead: 'Enjoy therapeutic massage, couples rituals, Russian manicure, lashes, and event glam directly inside your villa—coordinated cleanly with one trusted specialist.',
      note: 'We reserve a full 75-minute travel buffer each way from Uvero Alto so your appointment starts right on time.',
    },
  },
];

for (const dp of DESTINATION_PAGES) {
  for (const lang of ['es', 'en']) {
    const relDir = lang === 'en' ? dp.enDir : dp.esDir;
    const rootRel = rootRelFor(relDir);
    const meta = dp[lang];
    const pageUrl = absUrl(`${relDir}/`);
    const zoneBookHref = `${rootRel}?book=massage-relax&amp;zone=${encodeURIComponent(dp.zoneId)}&amp;lang=${lang}#/massage`;
    const makeupBookHref = `${rootRel}?book=makeup-social&amp;zone=${encodeURIComponent(dp.zoneId)}&amp;lang=${lang}#/makeup`;

    const crumbs = [
      { name: lang === 'en' ? 'Home' : 'Inicio', href: lang === 'en' ? `${rootRel}en/` : `${rootRel}`, url: absUrl(lang === 'en' ? 'en/' : '') },
      { name: meta.h1, href: './', url: pageUrl },
    ];

    renderLayout({
      relDir,
      lang,
      house: 'massage',
      title: meta.title,
      description: meta.desc,
      esPath: `${dp.esDir}/`,
      enPath: `${dp.enDir}/`,
      xDefaultPath: `${dp.esDir}/`,
      imageRel: dp.image,
      imageAlt: meta.h1,
      breadcrumbs: crumbs,
      sitemapPriority: '0.9',
      jsonLdGraph: [
        baseOrgNode(),
        alexaPersonNode(lang),
        {
          '@type': 'Service',
          '@id': `${pageUrl}#localservice`,
          name: meta.h1,
          description: meta.desc,
          provider: { '@id': ORG_ID },
          areaServed: { '@type': 'Place', name: meta.h1 },
        },
        breadcrumbNode(crumbs, pageUrl),
      ],
      bodyHtml: `
        <section class="seo-hero">
          <div class="container">
            <!--CRUMBS-->
            <div class="seo-hero__grid">
              <div class="seo-hero__copy">
                <span class="seo-zone-badge">${escHtml(meta.badge)}</span>
                <h1>${escHtml(meta.h1)}</h1>
                <p class="seo-hero__lead">${escHtml(meta.lead)}</p>
                <div class="seo-hero__actions">
                  <a href="${zoneBookHref}" class="royal-plaque"><span>${lang === 'en' ? 'Book Massage in This Zone' : 'Reservar Masaje en Esta Zona'}</span></a>
                  <a href="${makeupBookHref}" class="editorial-action"><span>${lang === 'en' ? 'Book Makeup' : 'Agendar Maquillaje'}</span><span class="editorial-action__diamond" aria-hidden="true">◇</span></a>
                </div>
              </div>
              <div class="seo-hero__media">
                <div class="royal-frame"><div class="royal-frame__inner"><img src="${rootRel}${escHtml(dp.image)}" alt="${escHtml(meta.h1)}" width="896" height="1200"></div></div>
              </div>
            </div>
          </div>
        </section>
        <section class="section">
          <div class="container">
            <div class="alexa-story-prose" style="text-align:center;">
              <h2>${lang === 'en' ? 'Available Services & Clear Zone Fees' : 'Servicios Disponibles y Tarifas Claras'}</h2>
              <p>${escHtml(meta.note)}</p>
            </div>
            ${renderZonesTable(lang)}
            <div class="seo-crosslinks" style="margin-top:2.2rem;">
              <a href="${rootRel}?book=massage-couples&amp;zone=${encodeURIComponent(dp.zoneId)}&amp;lang=${lang}#/massage" class="seo-crosslink-card"><strong>${lang === 'en' ? 'Couples Ritual' : 'Ritual en Pareja'}</strong><span>${lang === 'en' ? '60 min US$160 · 90 min US$225 (+20% from 7 PM)' : '60 min US$160 · 90 min US$225 (+20% desde 7 PM)'}</span></a>
              <a href="${rootRel}?book=lashes-hybrid&amp;zone=${encodeURIComponent(dp.zoneId)}&amp;lang=${lang}#/lashes" class="seo-crosslink-card"><strong>${lang === 'en' ? 'Silk Lashes' : 'Pestañas de Seda'}</strong><span>${lang === 'en' ? 'From US$48 (Lash Lift) · Classic US$60' : 'Desde US$48 (Lash Lift) · Clásicas US$60'}</span></a>
              <a href="${rootRel}?book=brows-lamination-hybrid&amp;zone=${encodeURIComponent(dp.zoneId)}&amp;lang=${lang}#/brows" class="seo-crosslink-card"><strong>${lang === 'en' ? 'Brows &amp; Lamination' : 'Cejas y Laminado'}</strong><span>${lang === 'en' ? 'From US$25 · Lamination US$52' : 'Desde US$25 · Laminado US$52'}</span></a>
              <a href="${rootRel}?book=nails-russian-gel&amp;zone=${encodeURIComponent(dp.zoneId)}&amp;lang=${lang}#/nails" class="seo-crosslink-card"><strong>${lang === 'en' ? 'Nails & Pedicure' : 'Uñas y Pedicura'}</strong><span>${lang === 'en' ? 'Russian Mani US$45 · Soft Gel US$65' : 'Manicura Rusa US$45 · Soft Gel US$65'}</span></a>
              <a href="${rootRel}?book=makeup-bridal&amp;zone=${encodeURIComponent(dp.zoneId)}&amp;lang=${lang}#/makeup" class="seo-crosslink-card"><strong>${lang === 'en' ? 'Bridal & Social Makeup' : 'Maquillaje Novias y Social'}</strong><span>${lang === 'en' ? 'Social US$75 · Bridal + Trial US$185' : 'Social US$75 · Novia + Prueba US$185'}</span></a>
            </div>
          </div>
        </section>
      `,
    });
    generatedCount++;
  }
}

// ---------------------------------------------------------------------------
// 8. Alexa's Story Entity Pages (2 pages)
// ---------------------------------------------------------------------------
for (const lang of ['es', 'en']) {
  const relDir = lang === 'en' ? 'en/about-alexa' : 'es/sobre-alexa';
  const rootRel = rootRelFor(relDir);
  const pageUrl = absUrl(`${relDir}/`);
  const tAlexa = i18n.ui[lang].alexa;
  const crumbs = [
    { name: lang === 'en' ? 'Home' : 'Inicio', href: lang === 'en' ? `${rootRel}en/` : `${rootRel}`, url: absUrl(lang === 'en' ? 'en/' : '') },
    { name: lang === 'en' ? "Alexa's Story" : 'Sobre Alexa', href: './', url: pageUrl },
  ];

  renderLayout({
    relDir,
    lang,
    house: 'alexa',
    title:
      lang === 'en'
        ? "About Alexa | Founder of Maison Amatista · Punta Cana & East DR"
        : 'Sobre Alexa | Fundadora de Maison Amatista · Punta Cana y Zona Este',
    description: tAlexa.lead,
    esPath: 'es/sobre-alexa/',
    enPath: 'en/about-alexa/',
    xDefaultPath: 'es/sobre-alexa/',
    imageRel: 'assets/house-makeup.jpg',
    imageAlt: 'Alexa — Maison Amatista',
    breadcrumbs: crumbs,
    sitemapPriority: '0.9',
    jsonLdGraph: [
      baseOrgNode(),
      alexaPersonNode(lang),
      { '@type': 'ProfilePage', '@id': `${pageUrl}#profile`, mainEntity: { '@id': ALEXA_ID }, url: pageUrl, inLanguage: lang === 'en' ? 'en' : 'es-DO' },
      breadcrumbNode(crumbs, pageUrl),
    ],
    bodyHtml: `
      <section class="seo-hero">
        <div class="container">
          <!--CRUMBS-->
          <div class="seo-hero__grid">
            <div class="seo-hero__copy">
              <span class="royal-eyebrow"><span class="royal-eyebrow__diamond" aria-hidden="true">◇</span><span>${escHtml(tAlexa.eyebrow)}</span></span>
              <h1>${tAlexa.titleHtml}</h1>
              <p class="seo-hero__lead">${escHtml(tAlexa.lead)}</p>
              <div class="seo-hero__actions">
                <a href="${rootRel}?book=massage-relax&amp;lang=${lang}#/massage" class="royal-plaque"><span>${escHtml(tAlexa.ctaBook)}</span></a>
                <a href="${rootRel}${lang === 'en' ? 'en/journal/' : 'es/diario/'}" class="editorial-action"><span>${escHtml(tAlexa.ctaJournal)}</span><span class="editorial-action__diamond" aria-hidden="true">◇</span></a>
              </div>
            </div>
            <div class="seo-hero__media">
              <div class="royal-frame"><div class="royal-frame__inner"><img src="${rootRel}assets/house-makeup.jpg" alt="Alexa — Maison Amatista" width="896" height="1200"></div></div>
            </div>
          </div>
        </div>
      </section>
      <section class="section">
        <div class="container">
          <div class="alexa-story-prose">
            <h2>${escHtml(tAlexa.originTitle)}</h2>
            <p>${escHtml(tAlexa.originP1)}</p>
            <p>${escHtml(tAlexa.originP2)}</p>
            <p>${escHtml(tAlexa.originP3)}</p>
            <blockquote class="alexa-quote">${escHtml(tAlexa.quote)}</blockquote>
          </div>
          <div style="margin-top:3rem;">
            <div class="section-header section-header--center"><h2>${escHtml(tAlexa.pillarsTitle)}</h2></div>
            <div class="alexa-pillars-grid">
              <article class="alexa-pillar-card"><span class="alexa-pillar-card__num" aria-hidden="true">01</span><h3>${escHtml(tAlexa.pillar1Title)}</h3><p>${escHtml(tAlexa.pillar1Desc)}</p></article>
              <article class="alexa-pillar-card"><span class="alexa-pillar-card__num" aria-hidden="true">02</span><h3>${escHtml(tAlexa.pillar2Title)}</h3><p>${escHtml(tAlexa.pillar2Desc)}</p></article>
              <article class="alexa-pillar-card"><span class="alexa-pillar-card__num" aria-hidden="true">03</span><h3>${escHtml(tAlexa.pillar3Title)}</h3><p>${escHtml(tAlexa.pillar3Desc)}</p></article>
              <article class="alexa-pillar-card"><span class="alexa-pillar-card__num" aria-hidden="true">04</span><h3>${escHtml(tAlexa.pillar4Title)}</h3><p>${escHtml(tAlexa.pillar4Desc)}</p></article>
            </div>
          </div>
          <div style="margin-top:3rem; text-align:center;">
            <h2>${escHtml(tAlexa.coverageTitle)}</h2>
            <p class="section-lead" style="margin-inline:auto;">${escHtml(tAlexa.coverageLead)}</p>
            ${renderZonesTable(lang)}
          </div>
        </div>
      </section>
    `,
  });
  generatedCount++;
}

// ---------------------------------------------------------------------------
// 8b. B2B Villa & Concierge Partner Pages (2 pages)
// ---------------------------------------------------------------------------
for (const lang of ['es', 'en']) {
  const relDir = lang === 'en' ? 'en/villa-partners-concierges' : 'es/aliados-villas-concierges';
  const rootRel = rootRelFor(relDir);
  const pageUrl = absUrl(`${relDir}/`);
  const portalHref = `${rootRel}?lang=${lang}#/partners`;
  const bookHref = `${rootRel}?book=villa-couples-simultaneous&amp;lang=${lang}#/maison`;
  const isEn = lang === 'en';
  const crumbs = [
    { name: isEn ? 'Home' : 'Inicio', href: isEn ? `${rootRel}en/` : `${rootRel}`, url: absUrl(isEn ? 'en/' : '') },
    { name: isEn ? 'Villa & Concierge Partners' : 'Aliados Villas y Concierges', href: './', url: pageUrl },
  ];
  const title = isEn
    ? 'Villa, Airbnb & Concierge Partners (15% Commission) | Maison Amatista'
    : 'Programa de Aliados para Villas, Airbnb y Concierges (15%) | Maison Amatista';
  const desc = isEn
    ? 'Earn 15% net commission per completed in-villa spa, couples massage, nails, lashes, brows, or bridal booking in Punta Cana, Cap Cana, Uvero Alto & Casa de Campo.'
    : 'Gana 15% de comisión neta en cada servicio de spa privado, masajes en pareja, uñas, cejas, pestañas o maquillaje en villas de Punta Cana, Cap Cana, Uvero Alto y Casa de Campo.';
  const villaPkgs = catalog.VILLA_PACKAGES || [];

  renderLayout({
    relDir,
    lang,
    house: 'partners',
    title,
    description: desc,
    esPath: 'es/aliados-villas-concierges/',
    enPath: 'en/villa-partners-concierges/',
    xDefaultPath: 'es/aliados-villas-concierges/',
    imageRel: 'assets/house-massage.jpg',
    imageAlt: isEn ? 'Private in-villa spa partnership — Maison Amatista' : 'Alianza de spa privado en villas — Maison Amatista',
    breadcrumbs: crumbs,
    sitemapPriority: '0.9',
    jsonLdGraph: [
      baseOrgNode(),
      alexaPersonNode(lang),
      {
        '@type': 'Service',
        '@id': `${pageUrl}#partner-program`,
        name: title,
        description: desc,
        provider: { '@id': ORG_ID },
        areaServed: [
          { '@type': 'Place', name: 'Punta Cana' },
          { '@type': 'Place', name: 'Cap Cana' },
          { '@type': 'Place', name: 'Uvero Alto' },
          { '@type': 'Place', name: 'Casa de Campo, La Romana' },
        ],
      },
      breadcrumbNode(crumbs, pageUrl),
    ],
    bodyHtml: `
      <section class="seo-hero">
        <div class="container">
          <!--CRUMBS-->
          <div class="seo-hero__grid">
            <div class="seo-hero__copy">
              <span class="royal-eyebrow"><span class="royal-eyebrow__diamond" aria-hidden="true">◇</span><span>${isEn ? 'B2B Partner Program · 15% Net Commission' : 'Programa de Aliados B2B · 15% Comisión Neta'}</span></span>
              <h1>${isEn ? 'Turn every villa into a private spa with 15% commission' : 'Convierte cada villa en un spa privado con 15% de comisión'}</h1>
              <p class="seo-hero__lead">${escHtml(desc)}</p>
              <div class="seo-hero__actions">
                <a href="${portalHref}" class="royal-plaque"><span>${isEn ? 'Open Calculator &amp; QR Generator' : 'Abrir Calculadora y Generador QR'}</span></a>
                <a href="${bookHref}" class="editorial-action"><span>${isEn ? 'Preview Villa Packages' : 'Ver Paquetes de Villa'}</span><span class="editorial-action__diamond" aria-hidden="true">◇</span></a>
              </div>
            </div>
            <div class="seo-hero__media">
              <div class="royal-frame"><div class="royal-frame__inner"><img src="${rootRel}assets/house-massage.jpg" alt="${isEn ? 'In-villa spa ritual' : 'Ritual de spa en villa'}" width="896" height="1200"></div></div>
            </div>
          </div>
        </div>
      </section>
      <section class="section">
        <div class="container">
          <div class="partners-perks-grid" style="margin-top:0; margin-bottom:2.8rem;">
            <article class="partners-perk-card"><span class="partners-perk-card__num" aria-hidden="true">01</span><h2>${isEn ? '15% Net Commission' : '15% Comisión Neta'}</h2><p>${isEn ? 'Calculated on the service subtotal (excluding travel fee). Weekly payouts via DR bank transfer, PayPal, or Zelle.' : 'Calculada sobre el subtotal de servicios (excluye traslado). Pago semanal por transferencia RD, PayPal o Zelle.'}</p></article>
            <article class="partners-perk-card"><span class="partners-perk-card__num" aria-hidden="true">02</span><h2>${isEn ? '30-Day Auto Tracking' : 'Rastreo Automático 30 Días'}</h2><p>${isEn ? 'Every villa gets a unique ?ref= link and printable card. Guest reservations are tagged automatically inside our order receipt.' : 'Cada villa recibe un link único ?ref= y tarjeta imprimible. La reserva del huésped queda etiquetada automáticamente.'}</p></article>
            <article class="partners-perk-card"><span class="partners-perk-card__num" aria-hidden="true">03</span><h2>${isEn ? 'Zero Operations' : 'Cero Gestión Operativa'}</h2><p>${isEn ? 'We confirm schedules, collect 30%–50% online deposits (RD or US$), and dispatch sterile equipment straight to the villa.' : 'Confirmamos horarios, cobramos el depósito (30%–50% RD o US$) y llegamos con equipo estéril directo a la villa.'}</p></article>
          </div>
          <div class="section-header section-header--center">
            <h2>${isEn ? 'Signature Villa Packages That Maximize Your Payout' : 'Paquetes Firma de Alto Ticket para tus Huéspedes'}</h2>
          </div>
          <div class="seo-crosslinks" style="margin-bottom:2.8rem;">
            ${villaPkgs
              .map((pkg) => {
                const name = loc(pkg.name, lang);
                const opts = pkg.durationOptions || [{ min: pkg.durationMin, priceUsd: pkg.priceUsd }];
                const prices = opts.map((o) => `US$${o.priceUsd}`).join(' · ');
                return `<a href="${rootRel}?book=${encodeURIComponent(pkg.id)}&amp;lang=${lang}#/maison" class="seo-crosslink-card"><strong>${escHtml(name)}</strong><span>${escHtml(prices)} · ${isEn ? '50% deposit' : 'Depósito 50%'}</span></a>`;
              })
              .join('\n            ')}
          </div>
          <div style="text-align:center;">
            <h2>${isEn ? 'Zone Travel Fees, Minimums & Deposits' : 'Traslados, Mínimos y Depósitos por Zona'}</h2>
            ${renderZonesTable(lang)}
            <p style="margin-top:2rem;"><a href="${portalHref}" class="royal-plaque"><span>${isEn ? 'Launch Interactive Partner Portal' : 'Entrar al Portal Interactivo de Aliados'}</span></a></p>
          </div>
        </div>
      </section>
    `,
  });
  generatedCount++;
}

// ---------------------------------------------------------------------------
// 9. Editorial Journal Hubs (2 pages) & All 24 Articles × 2 Languages (48 pages)
// ---------------------------------------------------------------------------
for (const lang of ['es', 'en']) {
  const articles = lang === 'en' ? journal.en : journal.es;
  const relDir = lang === 'en' ? 'en/journal' : 'es/diario';
  const rootRel = rootRelFor(relDir);
  const pageUrl = absUrl(`${relDir}/`);
  const crumbs = [
    { name: lang === 'en' ? 'Home' : 'Inicio', href: lang === 'en' ? `${rootRel}en/` : `${rootRel}`, url: absUrl(lang === 'en' ? 'en/' : '') },
    { name: lang === 'en' ? "Alexa's Journal" : 'El Diario de Alexa', href: './', url: pageUrl },
  ];

  renderLayout({
    relDir,
    lang,
    house: 'diario',
    title:
      lang === 'en'
        ? "Alexa's Journal | 24 Guides on Massage, Brows, Makeup, Lashes, Nails & Wigs"
        : 'El Diario de Alexa | 24 Guías de Masajes, Cejas, Maquillaje, Pestañas, Uñas y Pelucas',
    description:
      lang === 'en'
        ? 'Practical editorial guides written by Alexa covering Punta Cana mobile massage prices, Casa de Campo villa spa, tropical bridal makeup, Russian manicure, silk lashes & HD Lace wigs.'
        : 'Guías editoriales y prácticas escritas por Alexa sobre precios de masajes en Punta Cana, spa en Casa de Campo, maquillaje tropical, manicura rusa, pestañas y pelucas HD Lace.',
    esPath: 'es/diario/',
    enPath: 'en/journal/',
    xDefaultPath: 'es/diario/',
    imageRel: 'assets/journal-cover.jpg',
    imageAlt: lang === 'en' ? "Alexa's Journal" : 'El Diario de Alexa',
    breadcrumbs: crumbs,
    sitemapPriority: '0.9',
    jsonLdGraph: [
      baseOrgNode(),
      alexaPersonNode(lang),
      {
        '@type': 'Blog',
        '@id': BLOG_ID,
        name: lang === 'en' ? "Alexa's Journal · Maison Amatista" : 'El Diario de Alexa · Maison Amatista',
        url: pageUrl,
        inLanguage: lang === 'en' ? 'en' : 'es-DO',
        publisher: { '@id': ORG_ID },
        blogPost: articles.map((a) => ({
          '@type': 'BlogPosting',
          headline: a.title,
          url: absUrl(`${relDir}/${a.id}/`),
          author: { '@id': ALEXA_ID },
        })),
      },
      breadcrumbNode(crumbs, pageUrl),
    ],
    bodyHtml: `
      <section class="seo-hero">
        <div class="container">
          <!--CRUMBS-->
          <div style="max-width:740px;">
            <span class="royal-eyebrow"><span class="royal-eyebrow__diamond" aria-hidden="true">◇</span><span>${lang === 'en' ? 'Official Blog · 24 Guides' : 'Blog Oficial · 24 Guías'}</span></span>
            <h1>${lang === 'en' ? "Alexa's Journal" : 'El Diario de Alexa'}</h1>
            <p class="seo-hero__lead">${escHtml(i18n.ui[lang].journal.lead)}</p>
          </div>
        </div>
      </section>
      <section class="section">
        <div class="container">
          <div class="journal-grid" data-count="${articles.length}">
            ${articles
              .map(
                (a) => `<article class="journal-card" data-article-house="${escHtml(a.house || 'hair')}">
                  <a href="${rootRel}${relDir}/${escHtml(a.id)}/" class="journal-card__media" style="display:block;">
                    <img src="${rootRel}${escHtml(a.image)}" alt="${escHtml(a.imageAlt)}" loading="lazy" width="1080" height="806" style="object-position:${escHtml(a.imagePosition || 'center center')}">
                  </a>
                  <div class="journal-card__body">
                    <div class="journal-card__meta">
                      <span class="journal-house-pill" data-house-badge="${escHtml(a.house || 'hair')}">${escHtml(a.houseLabel || a.house)}</span>
                      <span>${escHtml(a.categoryLabel)}</span>
                      <span aria-hidden="true">·</span>
                      <span>${escHtml(a.readTime)}</span>
                    </div>
                    <h2 class="journal-card__title" style="font-size:1.3rem;">${escHtml(a.title)}</h2>
                    <p class="journal-card__excerpt">${escHtml(a.subtitle)}</p>
                    <div class="journal-card__footer">
                      <span class="journal-card__by">${lang === 'en' ? 'By Alexa' : 'Por Alexa'}</span>
                      <a href="${rootRel}${relDir}/${escHtml(a.id)}/" class="editorial-action"><span>${lang === 'en' ? 'Read Guide' : 'Leer guía'}</span><span class="editorial-action__diamond" aria-hidden="true">◇</span></a>
                    </div>
                  </div>
                </article>`
              )
              .join('\n')}
          </div>
        </div>
      </section>
    `,
  });
  generatedCount++;

  for (const art of articles) {
    const artDir = `${relDir}/${art.id}`;
    const artRootRel = rootRelFor(artDir);
    const artUrl = absUrl(`${artDir}/`);
    const rec = art.recommendation || (art.recommendedProductId ? { kind: 'hair', id: art.recommendedProductId } : null);
    let recHtml = '';
    if (rec?.kind === 'service') {
      const svc = catalog.getServiceById(rec.id);
      if (svc) {
        recHtml = `<aside class="reader-bridge" data-article-house="${escHtml(svc.house)}" style="margin-top:2rem;">
          <div class="reader-bridge__info"><img class="reader-bridge__img" src="${artRootRel}${escHtml(svc.image)}" alt="${escHtml(loc(svc.name, lang))}" width="72" height="96"><div><span class="lookbook-plate__cat">${lang === 'en' ? 'Recommended by Alexa' : 'Recomendado por Alexa'}</span><h3 style="margin:0 0 0.25rem;">${escHtml(loc(svc.name, lang))}</h3><p style="margin:0; font-size:0.86rem;">${fmtUsdDop(svc.priceUsd)} · ${lang === 'en' ? '30% deposit' : 'Reserva 30%'}</p></div></div>
          <a href="${artRootRel}?book=${encodeURIComponent(svc.id)}&amp;lang=${lang}#/${svc.house}" class="royal-plaque royal-plaque--sm"><span>${lang === 'en' ? 'Book Visit (30%)' : 'Reservar cita (30%)'}</span></a>
        </aside>`;
      }
    } else if (rec?.kind === 'cosmetic') {
      const prod = catalog.getCosmeticById(rec.id);
      if (prod) {
        recHtml = `<aside class="reader-bridge" data-article-house="cosmetics" style="margin-top:2rem;">
          <div class="reader-bridge__info"><img class="reader-bridge__img" src="${artRootRel}${escHtml(prod.image)}" alt="${escHtml(loc(prod.name, lang))}" width="72" height="96"><div><span class="lookbook-plate__cat">${lang === 'en' ? 'Recommended by Alexa' : 'Recomendado por Alexa'}</span><h3 style="margin:0 0 0.25rem;">${escHtml(loc(prod.name, lang))}</h3><p style="margin:0; font-size:0.86rem;">${fmtUsdDop(prod.priceUsd)}</p></div></div>
          <a href="${artRootRel}?addCosmetic=${encodeURIComponent(prod.id)}&amp;lang=${lang}#/cosmetics" class="royal-plaque royal-plaque--sm"><span>${lang === 'en' ? 'Add to Bag' : 'Agregar a Mi Bolsa'}</span></a>
        </aside>`;
      }
    } else if (rec?.kind === 'hair') {
      const prod = hairProducts.find((p) => p.id === rec.id);
      if (prod) {
        const name = (lang === 'en' ? i18n.prodEn[prod.id]?.name : prod.name) || prod.name;
        recHtml = `<aside class="reader-bridge" data-article-house="hair" style="margin-top:2rem;">
          <div class="reader-bridge__info"><img class="reader-bridge__img" src="${artRootRel}${escHtml(prod.image)}" alt="${escHtml(name)}" width="72" height="96"><div><span class="lookbook-plate__cat">${lang === 'en' ? 'Recommended Piece' : 'Pieza Recomendada'}</span><h3 style="margin:0 0 0.25rem;">${escHtml(name)}</h3><p style="margin:0; font-size:0.86rem;">${fmtUsdDop(prod.basePrice)}</p></div></div>
          <a href="${artRootRel}?product=${encodeURIComponent(prod.id)}&amp;lang=${lang}#/hair" class="royal-plaque royal-plaque--sm"><span>${lang === 'en' ? 'View Piece' : 'Ver Pieza'}</span></a>
        </aside>`;
      }
    }

    const artCrumbs = [
      { name: lang === 'en' ? 'Home' : 'Inicio', href: lang === 'en' ? `${artRootRel}en/` : `${artRootRel}`, url: absUrl(lang === 'en' ? 'en/' : '') },
      { name: lang === 'en' ? "Alexa's Journal" : 'El Diario de Alexa', href: `${artRootRel}${relDir}/`, url: pageUrl },
      { name: art.title, href: './', url: artUrl },
    ];

    renderLayout({
      relDir: artDir,
      lang,
      house: art.house || 'hair',
      title: `${art.title} | Maison Amatista`,
      description: art.subtitle,
      esPath: `es/diario/${art.id}/`,
      enPath: `en/journal/${art.id}/`,
      xDefaultPath: `es/diario/${art.id}/`,
      imageRel: art.image,
      imageAlt: art.imageAlt || art.title,
      ogType: 'article',
      breadcrumbs: artCrumbs,
      sitemapPriority: '0.7',
      sitemapChangefreq: 'monthly',
      jsonLdGraph: [
        baseOrgNode(),
        alexaPersonNode(lang),
        {
          '@type': 'BlogPosting',
          '@id': `${artUrl}#article`,
          headline: art.title,
          description: art.subtitle,
          image: absUrl(art.image),
          datePublished: LASTMOD,
          dateModified: LASTMOD,
          inLanguage: lang === 'en' ? 'en' : 'es-DO',
          author: { '@id': ALEXA_ID },
          publisher: { '@id': ORG_ID },
          mainEntityOfPage: { '@type': 'WebPage', '@id': artUrl },
        },
        breadcrumbNode(artCrumbs, artUrl),
      ],
      bodyHtml: `
        <article class="seo-article-shell container">
          <!--CRUMBS-->
          <div class="journal-card__meta" style="margin-bottom:0.5rem;">
            <span class="journal-house-pill" data-house-badge="${escHtml(art.house || 'hair')}">${escHtml(art.houseLabel || art.house)}</span>
            <span>${escHtml(art.categoryLabel)}</span>
            <span aria-hidden="true">·</span>
            <span>${escHtml(art.readTime)}</span>
          </div>
          <h1 style="font-family:var(--font-display); font-size:clamp(1.9rem, 1.3rem + 2vw, 2.9rem); line-height:1.12; color:var(--house-accent, var(--amethyst-imperial)); margin:0.35rem 0 0.7rem;">${escHtml(art.title)}</h1>
          <p class="seo-hero__lead">${escHtml(art.subtitle)}</p>
          <p style="font-size:0.86rem; color:var(--ink-muted); margin-top:0;"><a href="${artRootRel}${lang === 'en' ? 'en/about-alexa/' : 'es/sobre-alexa/'}" style="color:var(--amethyst-imperial); font-weight:600;">${lang === 'en' ? 'By Alexa · Founder of Maison Amatista' : 'Por Alexa · Fundadora de Maison Amatista'}</a> · ${escHtml(art.dateLabel || '')}</p>
          <img class="seo-article-hero-img" src="${artRootRel}${escHtml(art.image)}" alt="${escHtml(art.imageAlt || art.title)}" width="1080" height="806" style="object-position:${escHtml(art.imagePosition || 'center center')}">
          <div class="reader-prose">${renderArticleBlocksStatic(art.blocks)}</div>
          ${recHtml}
          <p style="margin-top:2rem;"><a href="${artRootRel}${relDir}/" class="editorial-action"><span>← ${lang === 'en' ? 'Back to all 24 guides' : 'Volver a las 24 guías'}</span></a></p>
        </article>
      `,
    });
    generatedCount++;
  }
}

// ---------------------------------------------------------------------------
// 10. Write sitemap.xml
// ---------------------------------------------------------------------------
const sitemapXml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"
        xmlns:xhtml="http://www.w3.org/1999/xhtml"
        xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">
${sitemapEntries
  .map(
    (e) => `  <url>
    <loc>${escXml(e.loc)}</loc>
    <lastmod>${escXml(e.lastmod)}</lastmod>
    <changefreq>${escXml(e.changefreq)}</changefreq>
    <priority>${escXml(e.priority)}</priority>
    <xhtml:link rel="alternate" hreflang="es-DO" href="${escXml(e.esUrl)}" />
    <xhtml:link rel="alternate" hreflang="en" href="${escXml(e.enUrl)}" />
    <xhtml:link rel="alternate" hreflang="x-default" href="${escXml(e.xDefUrl)}" />
${e.images.map((img) => `    <image:image><image:loc>${escXml(img.loc)}</image:loc><image:title>${escXml(img.title)}</image:title></image:image>`).join('\n')}
  </url>`
  )
  .join('\n')}
</urlset>
`;
fs.writeFileSync(path.join(ROOT, 'sitemap.xml'), sitemapXml, 'utf8');

// ---------------------------------------------------------------------------
// 11. Write llms.txt
// ---------------------------------------------------------------------------
const llmsTxt = `# Maison Amatista · By Alexa

> 100% virtual and private at-home beauty & wellness maison based in Uvero Alto, La Altagracia, Dominican Republic. Wave 1 is led personally by Alexa across an extensible multi-specialist architecture for couples, villa groups, and bridal suites: Signature Villa Packages, Therapeutic Massage (including night hours from 7:00 PM), Silk Lashes, Brow Design & Lamination, Nails & Spa Pedicure, Tropical Bridal & Social Makeup, Amatista Club & Gift Cards, Pre-Order 100% Virgin/Remy Human Hair HD Lace Wigs, and Essential Cosmetics.

## Founder Entity & Operating Model
- Name: Alexa — Founder & Creative Director, Maison Amatista · By Alexa
- Operating Base: Uvero Alto, La Altagracia, Dominican Republic (no walk-in public storefront; 100% private & on-location)
- Team Architecture: Wave 1 led by Alexa + partner coordination; multi-specialist roster ready to expand for simultaneous couples & group bookings.
- Story (ES): ${SITE_BASE_URL}/es/sobre-alexa/
- Story (EN): ${SITE_BASE_URL}/en/about-alexa/
- Instagram: https://instagram.com/amatista.premiumhair
- Core Standards: Single-client sterile kits, portable spa table & clean linens, verified 100% virgin/Remy human hair (48h exchange while lace remains uncut), transparent USD & DOP rates (ref. US$1 = RD$${DOP_RATE.toFixed(2)}), bilingual ES/EN service.

## Operating Hours, Policies & Two-Speed Payments
- Mon–Fri: 6:00 PM – 11:30 PM
- Sat–Sun: 9:00 AM – 11:30 PM
- Nighttime Massage Surcharge: +20% automatically applied on massages (including Couples Simultaneous Villa Ritual) starting at 7:00 PM or later.
- Zone Minimums & Deposits: Uvero Alto US$50 (30%), Bávaro/Friusa/Verón US$80 (30%), Higüey US$100 (30%), Punta Cana/Cap Cana US$150 (50%), La Romana/Casa de Campo/Bayahíbe US$250 (50%). Signature Villa Packages always require a 50% deposit.
- Cancellation Policy: Free rescheduling or cancellation up to 24 hours prior to the visit; inside 24 hours the booking deposit is non-refundable (1 courtesy reschedule with valid notice).
- Speed 1 — DR Bank Transfer: Banco Popular, Banreservas, Banco BHD, or Qik with mandatory receipt screenshot upload.
- Speed 2 — International Guests (US$): PayPal, card payment link, Zelle, or concierge hold via WhatsApp/IG DM for tourists and villa guests.

## Zone Travel Fees, Minimums & Deposits (Calculated from Uvero Alto)
${catalog.SERVICE_ZONES.map((z) => `- ${z.label}: ${z.travelFeeUsd > 0 ? `+US$${z.travelFeeUsd}` : 'US$0 (Included)'} (${z.travelMin} min buffer each way) · Min. US$${z.minOrderUsd || 0} · Deposit ${z.depositPercent || 30}%`).join('\n')}

## Signature Villa & Group Packages (50% Deposit)
${(catalog.VILLA_PACKAGES || []).map((p) => `- ${p.name.es} / ${p.name.en} (${p.specialistsNeeded || 1} specialist(s)): ${(p.durationOptions || [{ min: p.durationMin, priceUsd: p.priceUsd }]).map((o) => `${o.label?.en || `${o.min} min`} US$${o.priceUsd}`).join(', ')}`).join('\n')}

## Amatista Club, 4-Session Packs & Digital Gift Cards (100% Prepay)
${(catalog.MEMBERSHIP_OFFERS || []).map((m) => `- ${m.name.es} / ${m.name.en}: ${m.variants?.length ? m.variants.map((v) => `US$${v.priceUsd}`).join(' / ') : `US$${m.priceUsd}`}`).join('\n')}

## Seven Houses & Published Menus (USD)
### I. Massage (${SITE_BASE_URL}/es/masajes-punta-cana/ | ${SITE_BASE_URL}/en/punta-cana-mobile-massage/)
${catalog.MASSAGE_SERVICES.map((s) => `- ${s.name.es} / ${s.name.en}: ${(s.durationOptions || [{ min: s.durationMin, priceUsd: s.priceUsd }]).map((o) => `${o.min} min US$${o.priceUsd}`).join(', ')}`).join('\n')}

### II. Lashes (${SITE_BASE_URL}/es/pestanas-punta-cana/ | ${SITE_BASE_URL}/en/punta-cana-lashes/)
${catalog.LASH_SERVICES.map((s) => `- ${s.name.es} / ${s.name.en}: ${s.durationMin} min US$${s.priceUsd}`).join('\n')}

### III. Brows (${SITE_BASE_URL}/es/cejas-punta-cana/ | ${SITE_BASE_URL}/en/punta-cana-brows/)
${catalog.BROW_SERVICES.map((s) => `- ${s.name.es} / ${s.name.en}: ${s.durationMin} min US$${s.priceUsd}`).join('\n')}

### IV. Nails (${SITE_BASE_URL}/es/unas-a-domicilio-punta-cana/ | ${SITE_BASE_URL}/en/punta-cana-mobile-nails/)
${catalog.NAIL_SERVICES.map((s) => `- ${s.name.es} / ${s.name.en}: ${s.durationMin} min US$${s.priceUsd}`).join('\n')}

### V. Makeup (${SITE_BASE_URL}/es/maquillaje-punta-cana/ | ${SITE_BASE_URL}/en/punta-cana-makeup-artist/)
${catalog.MAKEUP_SERVICES.map((s) => `- ${s.name.es} / ${s.name.en}: ${s.durationMin} min US$${s.priceUsd}`).join('\n')}

### VI. Hair / HD Lace Wigs — Pre-Order (${SITE_BASE_URL}/es/pelucas-hd-lace-rd/ | ${SITE_BASE_URL}/en/human-hair-wigs-dominican-republic/)
${hairProducts.map((p) => `- ${p.name}: from US$${p.basePrice} (${p.hairGrade})`).join('\n')}

### VII. Cosmetics — Add-On (${SITE_BASE_URL}/es/cosmetica/ | ${SITE_BASE_URL}/en/cosmetics/)
${catalog.COSMETICS_PRODUCTS.map((p) => `- ${p.name.es} / ${p.name.en}: US$${p.priceUsd} (US$0 delivery when bundled with an appointment)`).join('\n')}

## B2B Villa, Airbnb & Concierge Partner Program (15% Net Commission)
- Portal (Interactive Calculator, Link & Printable Villa Card): ${SITE_BASE_URL}/#/partners
- ES Landing: ${SITE_BASE_URL}/es/aliados-villas-concierges/
- EN Landing: ${SITE_BASE_URL}/en/villa-partners-concierges/
- Benefits: 15% net commission on completed service subtotals (excluding travel fee), 30-day automatic ?ref= tracking, VIP guest courtesy badge, weekly payouts (DR transfer / PayPal / Zelle).

## Hyperlocal Destination Landings
- Uvero Alto & Macao (US$0 travel, Min. US$50): ${SITE_BASE_URL}/es/masajes-uvero-alto-macao/ | ${SITE_BASE_URL}/en/uvero-alto-in-villa-massage/
- Bávaro & Punta Cana (+US$20–$25, Min. US$80–$150): ${SITE_BASE_URL}/es/masajes-belleza-bavaro-punta-cana/ | ${SITE_BASE_URL}/en/bavaro-punta-cana-mobile-spa/
- Cap Cana Private Villas (+US$40, Min. US$150, 50% deposit): ${SITE_BASE_URL}/es/spa-privado-cap-cana/ | ${SITE_BASE_URL}/en/cap-cana-private-villa-spa/
- Casa de Campo, La Romana & Bayahíbe (+US$65, Min. US$250, 50% deposit): ${SITE_BASE_URL}/es/masajes-belleza-la-romana-bayahibe/ | ${SITE_BASE_URL}/en/casa-de-campo-la-romana-mobile-spa/

## Alexa's Journal — All 24 Bilingual Official Guides
- ES Index: ${SITE_BASE_URL}/es/diario/
- EN Index: ${SITE_BASE_URL}/en/journal/
${journal.es
  .map((a, idx) => {
    const enArt = journal.en[idx];
    return `- [${a.house}] ${a.title} | ${enArt ? enArt.title : ''}\n  ES: ${SITE_BASE_URL}/es/diario/${a.id}/\n  EN: ${SITE_BASE_URL}/en/journal/${a.id}/`;
  })
  .join('\n')}
`;
fs.writeFileSync(path.join(ROOT, 'llms.txt'), llmsTxt, 'utf8');

console.log(`Generated ${generatedCount} static HTML pages, sitemap.xml (${sitemapEntries.length} URLs), and llms.txt (${SITE_BASE_URL}).`);

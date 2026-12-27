# Checklist de Pendientes — Maison Amatista · By Alexa

> Lista maestra de todo lo que falta para lanzar, operar con reservas reales y posicionar el sitio en **La Altagracia y La Romana** (Google + buscadores de IA).
> **Estado actual:** 6 casas listas (`Masajes`, `Pestañas`, `Uñas`, `Maquillaje`, `Pelucas`, `Cosmética`), `La Historia de Alexa`, `22 ES + 22 EN` guías editoriales, `69` páginas HTML estáticas (`70` URLs en `sitemap.xml`) y `llms.txt` generados en local — **sin subir a GitHub todavía**.

---

## Fase 1 — Bloqueantes Antes de Publicar (Datos Reales del Negocio)

- [ ] **Agregar número real de WhatsApp** en `AMATISTA_CONFIG.whatsappPhone` dentro de `app.js` (línea 14, formato internacional sin `+` ni espacios, ej. `18095550199`).
- [ ] **Completar cuentas bancarias reales** (`accountNumber`, `idDocument` cédula/RNC y verificar `holder`) de los 4 bancos (`popular`, `banreservas`, `bhd`, `qik`) en `payment-gateway.js` (líneas 18–87), o desactivar/quitar los bancos que Alexa no utilice.
- [ ] **Validar catálogo, precios y duraciones con Alexa:**
  - [ ] `MAKEUP_SERVICES` (5 servicios nuevos: US\$75–US\$185), `MASSAGE_SERVICES`, `LASH_SERVICES`, `NAIL_SERVICES` y `COSMETICS_PRODUCTS` en `maison-catalog.js`.
  - [ ] Catálogo de pelucas `PRODUCTS` en `app.js` y tasa de referencia `dopRate: 61.5` (actualizar si varía el dólar).
  - [x] Tarifas de traslado desde Uvero Alto (`SERVICE_ZONES` en `maison-catalog.js`: US\$0 / +US\$20 / +US\$25 / +US\$30 / +US\$40 / +US\$65, calibradas para Lexus GS 350 F Sport 2013) y recargo nocturno `+20%` desde las 7:00 PM en masajes.
- [ ] **Revisar `La Historia de Alexa`** en `i18n.js` (`alexa.*`): confirmar redacción y añadir solo datos reales verificables que Alexa quiera destacar (años de experiencia reales, formaciones o certificaciones comprobables si aplica).
- [ ] **Confirmar fase de horarios** en `booking-engine.js` (`SCHEDULE_CONFIG.activePhase`): actualmente `'transition'` (Lun–Vie 6:00 PM–11:30 PM, Sáb–Dom 9:00 AM–11:30 PM). Cambiar a `'fulltime'` cuando Alexa pase a dedicación completa.

---

## Fase 2 — Publicación Inicial y Dominio Propio (Crítico para SEO & Confianza)

- [x] **Hacer `git commit` y `git push`** de los cambios actuales (multi-blog, casa de Maquillaje, Historia de Alexa, 69 páginas estáticas, `sitemap.xml`, `llms.txt`, `firebase.json` y `robots.txt`).
- [ ] **Verificar despliegue en vivo** en GitHub Pages (`https://vrauni.github.io/amatista-showroom/`) o en Firebase Hosting (`firebase.json` ya está configurado con `trailingSlash: true` y excluye `scripts/`).
- [ ] **Comprar un dominio propio profesional** (ej. `maisonamatista.com` o `maisonamatista.do`) — clave para dejar de depender de `vrauni.github.io` y ganar autoridad frente a directorios y spas de la zona.
- [ ] **Conectar DNS + HTTPS** al dominio propio (archivo `CNAME` en GitHub Pages o dominio personalizado en Firebase Hosting).
- [ ] **Migrar todas las URLs al dominio propio:**
  - [ ] Regenerar páginas estáticas, `sitemap.xml` y `llms.txt`:
    ```bash
    SITE_BASE_URL="https://tudominio.com" node scripts/build-seo-pages.mjs
    ```
  - [ ] Actualizar las URLs hardcoded `https://vrauni.github.io/amatista-showroom` en `index.html` (`canonical`, `hreflang`, `og:*`, `twitter:*`, JSON-LD `@graph`) y en `robots.txt` (`Sitemap:`).

---

## Fase 3 — Operación Real de Reservas, Pagos y Turistas Internacionales

- [ ] **Conectar agenda compartida real (Backend / Firestore / Calendar):** hoy `booking-engine.js` guarda citas en `localStorage` del navegador del cliente (útil solo como demo/estado local de un dispositivo). Para evitar choques de horario entre clientes reales, conectar disponibilidad y reservas a una base de datos compartida (ej. **Cloud Firestore** con reglas auditadas, o sincronización con **Google Calendar** de Alexa).
- [ ] **Guardar y recibir comprobantes de pago de verdad:** hoy la captura del comprobante se adjunta en el navegador del cliente; falta persistirla o enviarla automáticamente a Alexa (ej. Cloud Storage + Firestore, correo o aviso por WhatsApp con enlace) y contar con una vista/panel simple para confirmar reservas o bloquear fechas manualmente.
- [ ] **Activar método real de pago para turistas internacionales (EE. UU. / Canadá / Europa):**
  - [ ] *Corto plazo:* definir un canal real para quienes no tienen cuenta bancaria dominicana (PayPal.me, Stripe Payment Links, Wise o Zelle) y mostrarlo claramente en el mensaje de Concierge.
  - [ ] *Mediano plazo (Fase 2 preparada en `payment-gateway.js`):* tramitar credenciales de **Azul (Banco Popular RD)** y/o **PayPal Orders v2**, implementar endpoints seguros (`/api/payments/azul/session` y `/api/payments/paypal/create-order`) en backend y cambiar `enabled: true`.

---

## Fase 4 — Activos Visuales Reales y Confianza (E-E-A-T)

- [ ] **Sustituir gradualmente imágenes editoriales generadas por fotos reales** de:
  - [ ] Retrato profesional real de Alexa (para `Sobre Alexa` y tarjetas de autora).
  - [ ] Camilla, lino y aceites reales de masaje a domicilio.
  - [ ] Kits esterilizados y trabajos reales de **maquillaje** (novias/social), **uñas** (manicura rusa/Soft Gel), **pestañas** y **pelucas HD Lace** instaladas.
- [ ] **Recopilar reseñas reales y verificables** de clientas (Google Reviews / capturas en historias destacadas de Instagram). Solo **después** de tener reseñas reales, publicarlas en la web y en schema si aplica.
- [ ] **Optimizar peso de nuevas fotografías** (conversión a WebP/AVIF, compresión y dimensiones adecuadas) para cuidar la velocidad móvil (LCP / Core Web Vitals).

---

## Fase 5 — SEO Técnico, Indexación y GEO (Google + Buscadores de IA)

- [ ] **Verificar propiedad en Google Search Console** y enviar `sitemap.xml` (`70` URLs bilingües ES/EN).
- [ ] **Verificar propiedad en Bing Webmaster Tools** (alimenta búsquedas de ChatGPT Search y Copilot) y enviar `sitemap.xml`.
- [ ] **Crear y verificar Google Business Profile** como *Service Area Business* (sin dirección física abierta al público), cubriendo Uvero Alto, Macao, Bávaro, Punta Cana, Cap Cana, Higüey, Casa de Campo, Bayahíbe y La Romana. Categorías sugeridas: *Day Spa*, *Massage Therapist*, *Beauty Salon* y *Make-up Artist*.
- [ ] **Validar JSON-LD** con **Google Rich Results Test** y **Schema Markup Validator** en las páginas clave (`/`, `/en/`, `/en/punta-cana-mobile-massage/`, `/en/punta-cana-makeup-artist/`, `/es/sobre-alexa/`).
- [ ] **Configurar medición y seguimiento:**
  - [ ] Instalar analítica (ej. Google Analytics 4) respetando privacidad y midiendo clics en *Reservar*, *WhatsApp* e *IG DM*.
  - [ ] Activar **Semrush Position Tracking** para las keywords objetivo en `do` y `us` (`massage punta cana`, `casa de campo spa`, `uñas acrílicas`, `drenaje linfatico`, `pestañas pelo a pelo`, `manicura rusa`, `maquillaje social`, `makeup artist punta cana`).

---

## Fase 6 — Autoridad Local, Backlinks y Captación Turística (La Altagracia y La Romana)

- [ ] **Crear y alinear perfiles externos** con el mismo nombre, horarios y enlace a la web: **Tripadvisor**, **Airbnb Services / Experiences** (si aplica), **Viator / GetYourGuide** (paquetes in-villa) e **Instagram** (`@amatista.premiumhair`).
- [ ] **Alianzas B2B locales:**
  - [ ] Hosts de Airbnb y administradores de villas en Uvero Alto, Los Corales, Cocotal, Cap Cana y Casa de Campo (tarjetas QR o código de referido para huéspedes).
  - [ ] Wedding planners y fotógrafos de bodas de destino en Punta Cana, Cap Cana y La Romana para paquetes de novias, madrinas e invitadas.
- [ ] **Calendario editorial continuo** en `journal.js` (y regenerar con `node scripts/build-seo-pages.mjs`): nuevas guías estacionales (temporada de bodas dic–abr, masaje/drenaje post-vuelo, uñas y pestañas para viajes de 7 días) y casos reales con fotos propias.

---

## Fase 7 — Mejoras Técnicas Menores Detectadas en Auditoría

- [ ] **Diferenciar los `id` de tablas antiguas en `journal.js`:** añadir sufijo `-en` a las 10 tablas heredadas de `JOURNAL_ARTICLES_EN` (`tbl-fibras`, `tbl-gorros`, `tbl-encajes`, `tbl-tallas`, `tbl-densidad`, `tbl-masajes-comparativa`, `tbl-masaje-seguridad`, `tbl-pestanas-estilos`, `tbl-unas-sistemas`, `tbl-cosmetica-capilar`) para que la auditoría de IDs únicos pase 100% limpia entre ES y EN.
- [ ] **Hacer dinámico el enlace estático dentro de `#view-alexa`:** cambiar automáticamente `es/sobre-alexa/` → `en/about-alexa/` cuando el usuario cambie a inglés dentro del SPA.
- [ ] **(Opcional) Sincronizar `index.html` y `robots.txt` desde `scripts/build-seo-pages.mjs`:** hacer que al pasar `SITE_BASE_URL`, el script actualice también `canonical`, `hreflang`, `og:*`, JSON-LD en `index.html` y `Sitemap:` en `robots.txt` para no editarlos a mano.

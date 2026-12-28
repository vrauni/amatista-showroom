# Plan Maestro de Modelo de Negocio y Escalamiento — Maison Amatista · By Alexa

> Versión operativa: **Ola 1 (28 dic 2026)** · Operación inicial: **Alexa + socio** (arquitectura multi-especialista lista desde el día 1 para escalar según demanda sin reescribir la web).

---

## 1. Arquitectura del Modelo (Doble Motor + Red Maison Extensible)

| Eje | Decisión Estratégica | Objetivo Financiero |
| :--- | :--- | :--- |
| **Capacidad (Ola 1 → Ola 2)** | **Ola 1:** operan Alexa y su socio activamente. El motor de agenda (`booking-engine.js`) ya soporta un roster `SPECIALISTS` extensible y reservas de `2+` especialistas (`requiresPartnerCoord: true` cuando aún no hay segunda especialista activa en el roster). **Ola 2:** red/agencia de especialistas certificadas por zona con movilidad propia cubriendo villas en paralelo. | Validar ventas con costo fijo mínimo y romper el techo de 1 persona cuando crezca la demanda. |
| **Motor 1 (Alto Ticket)** | **Turistas y Villas de Lujo** (Cap Cana, Punta Cana, Uvero Alto, Casa de Campo, Bayahíbe) — paquetes de **US\$210–US\$840+**. | Máximo margen bruto y caja en dólares. |
| **Motor 2 (Estabilidad)** | **Residentes y Expats del Este** (Bávaro, Vista Cana, Punta Cana Village, Uvero Alto) — Bonos prepagados (-15%) y membresía mensual (`Amatista Club`). | Flujo recurrente todo el año (colchón en temporada baja). |
| **Adquisición Rápida** | **Canal B2B con Villas & Concierges** (Airbnb Superhosts, property managers, wedding planners, hoteles boutique y yates) mediante **QR físico en villa + enlace rastreable `?ref=CODIGO`**. | Captar reservas sin depender de pauta fría. |
| **División de Roles** | **Alexa:** estándar técnico, calidad, certificación futura de especialistas y citas VIP. **Socio:** ventas B2B, tecnología, finanzas, coordinación de agenda y pagos. | Escalar con orden desde etapa `transition`. |

---

## 2. Unit Economics y Estructura de Reparto

Sobre el **valor neto del servicio** (el cargo de traslado va **100%** a quien se desplaza):

- **Venta Directa (Web / IG / Google / Locales):** **50%** Especialista · **50%** Maison Amatista.
- **Venta Referida B2B (Host / Concierge / Planner):** **45%** Especialista · **15%** Partner B2B · **40%** Maison Amatista.

### Ejemplo práctico — Villa Spa Day (3 pers.) en Cap Cana vía Host B2B
- Servicio: **US\$420** · Traslado: **+US\$40** · Total cliente: **US\$460** (depósito 50%: **US\$230**).
- Traslado **US\$40** → especialistas desplazadas.
- Servicio neto **US\$420** → **US\$189** especialistas (45%) · **US\$63** Host B2B (15%) · **US\$168** margen neto Maison (40%).
- En venta directa, el margen neto Maison sobre US\$420 es **US\$210** (50%).

---

## 3. Matriz de Zonas, Traslados, Mínimos y Depósitos

Tarifas de traslado calculadas desde **Uvero Alto** (calibradas para 2013 Lexus GS 350 F Sport / red móvil):

| Zona | Traslado | Consumo Mínimo a Domicilio | Depósito | Regla para Servicios Cortos (Cejas / Uñas / Cosmética) |
| :--- | :---: | :---: | :---: | :--- |
| **Uvero Alto / Macao** | US\$0 | **US\$50** | 30% *(50% en Paquetes Villa)* | Individual o combo |
| **Bávaro / Friusa** | +US\$20 | **US\$80** | 30% *(50% en Paquetes Villa)* | Individual ≥ US\$80 o combo |
| **Verón / Vista Cana** | +US\$25 | **US\$80** | 30% *(50% en Paquetes Villa)* | Individual ≥ US\$80 o combo |
| **Higüey** | +US\$30 | **US\$100** | 30% *(50% en Paquetes Villa)* | Combo o servicio principal |
| **Punta Cana / Cap Cana** | +US\$40 | **US\$150** | **50%** | Solo como **add-on** o dentro de Paquete |
| **La Romana / Bayahíbe / Casa de Campo** | +US\$65 | **US\$250** | **50%** | Solo como **add-on** o dentro de Paquete |

### Política de Cancelación y Saldo
- **No reembolsable** con menos de **24 horas** de aviso.
- **1 reprogramación gratuita** solicitada con más de **24 horas** de anticipación.
- El **saldo restante (50% o 70%)** se liquida **siempre vía link o QR oficial de Maison Amatista** (nunca pagos directos a especialistas).

---

## 4. Oferta Reestructurada (Alto Ticket + Recurrencia + Cero Stock Muerto)

### A. 4 Paquetes Firma — Villas & Grupos (`VILLA_PACKAGES`)
1. **Pareja Simultánea en Villa:** 2 terapeutas al mismo tiempo · 60 min **US\$210** / 90 min **US\$290** *(aplica recargo nocturno +20% desde 7:00 PM)*.
2. **Villa Spa Day / Girls Trip:** 3 a 6 personas · 3 pers. (2.5 h) **US\$420** · 4 pers. (3 h) **US\$560** · 6 pers. (4 h) **US\$840**.
3. **Bridal Suite & Damas:** equipo de 2+ artistas · Novia + 3 damas (3 h) **US\$550** · Novia + 5 damas (4 h) **US\$780**.
4. **Retiro Privado Full Glam:** 1 persona (3 h completas: masaje + mirada + uñas + glam) **US\$260**.

*Todos los Paquetes Firma requieren **50% de depósito**. Mientras solo Alexa esté activa en `SPECIALISTS`, los paquetes de 2 especialistas se agendan con Alexa bloqueada y aviso transparente de coordinación previa de la 2da especialista al confirmar depósito.*

### B. Jerarquía de las 7 Casas
- **Tier 1 — Motor de Servicio (foco inmediato):** Masajes, Maquillaje/Bodas, Pestañas, Cejas y Uñas.
- **Tier 2 — Cero Capital Inmovilizado:** **Pelucas HD** bajo pedido curado y piezas selectas; **Cosmética** como upsell de entrega **US\$0** junto a cualquier cita (o envío nacional RD).

### C. Motor de Recurrencia Local y Caja Adelantada (`MEMBERSHIP_OFFERS`)
- **Bono 4 Masajes (15% Off):** **US\$289** *(antes US\$340)*.
- **Bono 4 Retoques Pestañas o Uñas (15% Off):** **US\$155** *(antes US\$182)*.
- **Amatista Club Mensual (Residentes & Expats):** **US\$95/mes** (1 servicio base + 10% en extras + prioridad de agenda + 0% recargo nocturno en Uvero Alto/Bávaro).
- **Gift Cards Digitales:** **US\$100 · US\$200 · US\$350 · US\$500** (prepago 100%, entrega digital inmediata, cero envío físico).

---

## 5. Canal B2B, Cobros a 2 Velocidades y Protocolo Anti-Bypass

### Propuesta B2B (`#/partners`)
- **15% de comisión neta** por cada servicio completado (liquidación semanal por transferencia RD / PayPal / Zelle).
- **Cortesía VIP para el huésped** al entrar desde `?ref=CODIGO` o ingresar el código en checkout.
- **Tarjeta QR de Villa** generable desde la vista `#/partners` (link único rastreable en `localStorage` por 30 días + mensaje listo para enviar al huésped).

### Cobros a 2 Velocidades (`payment-gateway.js`)
- **Velocidad 1 (activa ya):**
  - **Transferencia Bancaria RD** (Popular, Banreservas, BHD, Qik) con subida obligatoria de captura.
  - **Internacional · PayPal / Tarjeta US\$** (`paypalMeUrl`, `cardPaymentLinkUrl`, `zelleEmail` configurables en 1 minuto). Mientras no haya link directo configurado, permite enviar la solicitud de link de pago inmediato por WhatsApp Concierge sin trabar al turista.
- **Velocidad 2 (Fase 2 con RNC):**
  - Integración directa **Azul (Banco Popular RD)** (mostrado como Próximamente).

### Protocolo Anti-Bypass (al sumar especialistas externas)
1. **Cobro 100% centralizado** por Maison Amatista.
2. **Kit/estándar visual unificado** + mensaje de cierre y encuesta rápida desde WhatsApp oficial de Maison.
3. **Acuerdo de colaboración** con no-solicitación + incentivo positivo (+5% en clientas recurrentes y prioridad en villas US\$400+ al sostener ≥4.8★ en 10 citas).

---

## 6. Hoja de Ruta y Metas 30–60–90 Días

### Ola 1 (Actual — En código local)
- Catálogo ampliado (`VILLA_PACKAGES`, `MEMBERSHIP_OFFERS`, mínimos y depósitos por zona).
- Motor multi-especialista extensible (`SPECIALISTS` roster, `assignedSpecialists`, `requiresPartnerCoord`).
- Checkout dual (Transferencia RD + Internacional PayPal/Tarjeta) + política 24h + campo código de referido.
- Landing `#/partners` con calculadora de comisiones, generador de link `?ref=`, tarjeta imprimible de villa y alta por WhatsApp.
- Páginas SEO estáticas bilingües actualizadas (`es/aliados-villas-concierges/`, `en/villa-partners-concierges/`, `sitemap.xml`, `llms.txt`).

### Ola 2 (Siguiente — Cuando se activen reservas y primeras alianzas)
- **Firebase (Firestore + Auth con Google Sign-In)** con auditoría de reglas.
- Migración de la agenda de `localStorage` a Firestore en tiempo real con múltiples especialistas activas.
- Panel privado **`/#/admin`** para Alexa y su socio (aprobación de depósitos, asignación de especialista y liquidación semanal B2B).
- Dominio propio (`maisonamatista.com`), rebrand unificado en Instagram (`@maisonamatista` / `@maisonamatista.dr`) y **Google Business Profile** verificado.

### Metas de Crecimiento
- **Día 30:** Ola 1 publicada + dominio + Google Business Profile + **5–8 villas/hosts con tarjeta QR** → **US\$3,000–US\$5,000/mes bruto**.
- **Día 60:** Ola 2 (Firebase + Admin) + **15–20 aliados B2B** + 15+ reseñas 5★ + 10–15 clientas en Bonos/Club → **US\$8,000–US\$14,000/mes bruto**.
- **Día 90:** Red activa de 5–8 especialistas cubriendo Uvero Alto, Bávaro/Punta Cana y La Romana/Casa de Campo → **US\$15,000–US\$25,000+/mes bruto**.

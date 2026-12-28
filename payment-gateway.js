(() => {
  'use strict';

  /* ==========================================================================
     Capa Modular de Pagos — Maison Amatista · By Alexa
     Fase actual: Transferencia Bancaria RD (múltiples bancos) con subida
     obligatoria de captura del comprobante para confirmar cada orden.
     Fase 2: Azul (Banco Popular RD) y PayPal Orders v2 quedan listos detrás
     de feature flags sin reescribir la UI de checkout.
     ========================================================================== */
  const PAYMENT_CONFIG = {
    bankTransfer: {
      key: 'transfer',
      enabled: true,
      showComingSoon: false,
      requireProofUpload: true,
      // Completa accountNumber e idDocument con tus datos reales antes de publicar.
      banks: [
        {
          id: 'popular',
          name: 'Banco Popular Dominicano',
          shortName: 'Popular',
          accent: '#003B71',
          accountType: {
            es: 'Cuenta de Ahorros · RD$ / US$',
            en: 'Savings Account · DOP / USD',
          },
          holder: 'Maison Amatista · By Alexa',
          accountNumber: '',
          idDocument: '',
          note: {
            es: 'Transferencias inmediatas del mismo banco o LBTR.',
            en: 'Instant same-bank or LBTR transfers.',
          },
        },
        {
          id: 'banreservas',
          name: 'Banreservas',
          shortName: 'Banreservas',
          accent: '#005596',
          accountType: {
            es: 'Cuenta de Ahorros · RD$',
            en: 'Savings Account · DOP',
          },
          holder: 'Maison Amatista · By Alexa',
          accountNumber: '',
          idDocument: '',
          note: {
            es: 'Transferencia rápida desde App Banreservas o LBTR.',
            en: 'Fast transfer from Banreservas App or LBTR.',
          },
        },
        {
          id: 'bhd',
          name: 'Banco BHD',
          shortName: 'BHD',
          accent: '#00843D',
          accountType: {
            es: 'Cuenta Digital / Ahorros · RD$ / US$',
            en: 'Digital / Savings Account · DOP / USD',
          },
          holder: 'Maison Amatista · By Alexa',
          accountNumber: '',
          idDocument: '',
          note: {
            es: 'Transferencia directa BHD o interbancaria.',
            en: 'Direct BHD or interbank transfer.',
          },
        },
        {
          id: 'qik',
          name: 'Qik Banco Digital',
          shortName: 'Qik',
          accent: '#5B21B6',
          accountType: {
            es: 'Cuenta Digital · RD$',
            en: 'Digital Account · DOP',
          },
          holder: 'Maison Amatista · By Alexa',
          accountNumber: '',
          idDocument: '',
          note: {
            es: 'Transferencia inmediata sin comisiones desde Qik o LBTR.',
            en: 'Instant transfer from Qik or LBTR.',
          },
        },
      ],
    },
    internationalLink: {
      key: 'intl',
      enabled: true,
      showComingSoon: false,
      // Completa paypalMeUrl, cardPaymentLinkUrl y/o zelleEmail cuando los tengas listos.
      paypalMeUrl: '',
      cardPaymentLinkUrl: '',
      zelleEmail: '',
      requireProofWhenDirectLink: true,
    },
    whatsappConcierge: {
      key: 'whatsapp',
      enabled: false,
      showComingSoon: false,
    },
    azul: {
      key: 'azul',
      enabled: false, // Fase 2: cambiar a true cuando haya RNC y credenciales Azul
      showComingSoon: true,
      mode: 'test', // 'test' | 'production'
      currency: 'DOP',
      endpointPath: '/api/payments/azul/session',
    },
    paypal: {
      key: 'paypal',
      enabled: false, // Cambiar a true cuando se agreguen Client ID y Secret server-side
      showComingSoon: false,
      mode: 'sandbox', // 'sandbox' | 'live'
      currency: 'USD',
      endpointPath: '/api/payments/paypal/create-order',
    },
  };

  function getConfig() {
    return PAYMENT_CONFIG;
  }

  function getInternationalPaymentConfig() {
    return PAYMENT_CONFIG.internationalLink || { enabled: false, paypalMeUrl: '', cardPaymentLinkUrl: '', zelleEmail: '' };
  }

  function buildInternationalPayUrl(amountUsd) {
    const cfg = getInternationalPaymentConfig();
    const cleanAmt = Math.max(0, Math.round(Number(amountUsd) || 0));
    if (cfg.cardPaymentLinkUrl && String(cfg.cardPaymentLinkUrl).trim()) {
      return String(cfg.cardPaymentLinkUrl).trim();
    }
    if (cfg.paypalMeUrl && String(cfg.paypalMeUrl).trim()) {
      const base = String(cfg.paypalMeUrl).trim().replace(/\/+$/, '');
      return cleanAmt > 0 ? `${base}/${cleanAmt}USD` : base;
    }
    return '';
  }

  function getBanks() {
    return Array.isArray(PAYMENT_CONFIG.bankTransfer?.banks) ? PAYMENT_CONFIG.bankTransfer.banks : [];
  }

  function getBankById(bankId) {
    const banks = getBanks();
    if (!banks.length) return null;
    return banks.find((b) => b.id === bankId) || banks[0];
  }

  function getCheckoutOptions(lang = 'es') {
    const tr = (obj) => (typeof obj === 'string' ? obj : obj?.[lang] || obj?.es || '');
    const tUi = (path, fallback) => {
      if (typeof window.t === 'function') {
        const val = window.t(path);
        if (val && val !== path) return val;
      }
      return fallback;
    };

    const options = [];

    if (PAYMENT_CONFIG.bankTransfer.enabled) {
      options.push({
        key: 'transfer',
        enabled: true,
        comingSoon: false,
        defaultChecked: true,
        eyebrow: tUi('checkout.payTransferEyebrow', lang === 'en' ? 'Active · DR Banks' : 'Activo · Bancos RD'),
        title: tUi('checkout.payTransferTitle', lang === 'en' ? 'DR Bank Transfer' : 'Transferencia Bancaria RD'),
        desc: tUi(
          'checkout.payTransferDesc',
          lang === 'en'
            ? 'Popular, Banreservas, BHD or Qik — upload receipt screenshot to confirm.'
            : 'Popular, Banreservas, BHD o Qik — sube tu comprobante para confirmar.'
        ),
        banks: getBanks(),
      });
    }

    if (PAYMENT_CONFIG.internationalLink?.enabled) {
      const cfg = getInternationalPaymentConfig();
      const hasDirect = Boolean(String(cfg.cardPaymentLinkUrl || cfg.paypalMeUrl || '').trim());
      options.push({
        key: 'intl',
        enabled: true,
        comingSoon: false,
        defaultChecked: !PAYMENT_CONFIG.bankTransfer.enabled,
        hasDirectLink: hasDirect,
        eyebrow: tUi('checkout.payIntlEyebrow', lang === 'en' ? 'USD · International' : 'US$ · Internacional'),
        title: tUi('checkout.payIntlTitle', lang === 'en' ? 'PayPal / Card Link (USD)' : 'PayPal / Tarjeta Internacional (US$)'),
        desc: tUi(
          'checkout.payIntlDesc',
          lang === 'en'
            ? 'Visa, Mastercard, Apple Pay or PayPal for villa & tourist bookings.'
            : 'Visa, Mastercard, Apple Pay o PayPal para turistas y villas.'
        ),
      });
    }

    if (PAYMENT_CONFIG.whatsappConcierge.enabled) {
      options.push({
        key: 'whatsapp',
        enabled: true,
        comingSoon: false,
        defaultChecked: !PAYMENT_CONFIG.bankTransfer.enabled && !PAYMENT_CONFIG.internationalLink?.enabled,
        eyebrow: tUi('checkout.payWhatsappEyebrow', lang === 'en' ? 'Direct Concierge' : 'Concierge Directo'),
        title: tUi('checkout.payWhatsappTitle', 'WhatsApp'),
        desc: tUi(
          'checkout.payWhatsappDesc',
          lang === 'en' ? 'Finalize payment & timing directly with Alexa.' : 'Coordina el abono y detalles directo con Alexa.'
        ),
      });
    }

    if (PAYMENT_CONFIG.azul.enabled || PAYMENT_CONFIG.azul.showComingSoon) {
      options.push({
        key: 'azul',
        enabled: PAYMENT_CONFIG.azul.enabled,
        comingSoon: !PAYMENT_CONFIG.azul.enabled,
        defaultChecked: false,
        eyebrow: PAYMENT_CONFIG.azul.enabled
          ? tUi('checkout.payAzulActiveEyebrow', 'Visa · Mastercard')
          : tUi('checkout.comingSoonBadge', lang === 'en' ? 'Coming Soon' : 'Próximamente'),
        title: tUi('checkout.payAzulTitle', 'Azul · Tarjeta RD$'),
        desc: tUi(
          'checkout.payAzulDesc',
          lang === 'en' ? 'Banco Popular secure card checkout in DOP.' : 'Pago seguro con Visa/Mastercard vía Banco Popular.'
        ),
        banks: tr(PAYMENT_CONFIG.azul.currency),
      });
    }

    if (PAYMENT_CONFIG.paypal.enabled || PAYMENT_CONFIG.paypal.showComingSoon) {
      options.push({
        key: 'paypal',
        enabled: PAYMENT_CONFIG.paypal.enabled,
        comingSoon: !PAYMENT_CONFIG.paypal.enabled,
        defaultChecked: false,
        eyebrow: PAYMENT_CONFIG.paypal.enabled
          ? tUi('checkout.payPaypalActiveEyebrow', 'USD · International')
          : tUi('checkout.comingSoonBadge', lang === 'en' ? 'Coming Soon' : 'Próximamente'),
        title: tUi('checkout.payPaypalTitle', 'PayPal · US$'),
        desc: tUi(
          'checkout.payPaypalDesc',
          lang === 'en' ? 'Fast international checkout in US dollars.' : 'Pago internacional rápido en dólares (US$).'
        ),
      });
    }

    return options;
  }

  /* Contract: PaymentGatewayAdapter.createSession(methodKey, order) */
  async function createSession(methodKey, order) {
    if (methodKey === 'transfer') {
      return {
        ok: true,
        provider: 'transfer',
        status: 'proof_uploaded_pending_verification',
        reference: order?.id || '',
        bankId: order?.bankId || '',
        bankName: order?.bankName || '',
        hasReceiptProof: Boolean(order?.receiptProof),
        banks: getBanks(),
      };
    }

    if (methodKey === 'intl') {
      const dueUsd = order?.totals?.dueToday ?? 0;
      const directUrl = buildInternationalPayUrl(dueUsd);
      return {
        ok: true,
        provider: 'intl',
        status: order?.receiptProof
          ? 'intl_proof_uploaded_pending_verification'
          : directUrl
            ? 'awaiting_intl_link_payment'
            : 'awaiting_intl_link_request',
        reference: order?.id || '',
        paymentUrl: directUrl,
        hasReceiptProof: Boolean(order?.receiptProof),
      };
    }

    if (methodKey === 'whatsapp') {
      return {
        ok: true,
        provider: 'whatsapp',
        status: 'pending_whatsapp',
        reference: order?.id || '',
      };
    }

    if (methodKey === 'azul') {
      if (!PAYMENT_CONFIG.azul.enabled) {
        return {
          ok: false,
          provider: 'azul',
          status: 'coming_soon',
          endpointPath: PAYMENT_CONFIG.azul.endpointPath,
        };
      }
      return {
        ok: false,
        provider: 'azul',
        status: 'requires_backend',
        endpointPath: PAYMENT_CONFIG.azul.endpointPath,
      };
    }

    if (methodKey === 'paypal') {
      if (!PAYMENT_CONFIG.paypal.enabled) {
        return {
          ok: false,
          provider: 'paypal',
          status: 'coming_soon',
          endpointPath: PAYMENT_CONFIG.paypal.endpointPath,
        };
      }
      return {
        ok: false,
        provider: 'paypal',
        status: 'requires_backend',
        endpointPath: PAYMENT_CONFIG.paypal.endpointPath,
      };
    }

    return { ok: false, provider: methodKey, status: 'unsupported' };
  }

  async function getStatus(orderId) {
    return { orderId, status: 'proof_uploaded_pending_verification' };
  }

  function handleCallback(searchParams) {
    const params = searchParams instanceof URLSearchParams ? searchParams : new URLSearchParams(searchParams || '');
    return {
      handled: false,
      orderId: params.get('OrderNumber') || params.get('token') || '',
      rawStatus: params.get('ResponseCode') || params.get('status') || '',
    };
  }

  window.MaisonPayments = {
    PAYMENT_CONFIG,
    getConfig,
    getInternationalPaymentConfig,
    buildInternationalPayUrl,
    getBanks,
    getBankById,
    getCheckoutOptions,
    createSession,
    getStatus,
    handleCallback,
  };
})();

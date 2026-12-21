(() => {
  'use strict';

  /* ==========================================================================
     Capa Modular de Pagos — Maison Amatista · By Alexa
     Fase 1: Transferencia Bancaria RD + WhatsApp activos.
     Fase 2: Azul (Banco Popular RD, HMAC-SHA512 server-side) y PayPal Orders v2
             listos detrás de feature flags sin reescribir la UI de checkout.
     ========================================================================== */
  const PAYMENT_CONFIG = {
    bankTransfer: {
      key: 'transfer',
      enabled: true,
      showComingSoon: false,
      banks: [
        { name: 'Banco Popular Dominicano', note: { es: 'Cuenta corriente RD$ / US$ (datos al confirmar)', en: 'DOP / USD checking account (details upon confirm)' } },
        { name: 'Banreservas', note: { es: 'Cuenta de ahorros RD$ (datos al confirmar)', en: 'DOP savings account (details upon confirm)' } },
        { name: 'BHD', note: { es: 'Cuenta digital RD$ / US$ (datos al confirmar)', en: 'DOP / USD account (details upon confirm)' } },
      ],
    },
    whatsappConcierge: {
      key: 'whatsapp',
      enabled: true,
      showComingSoon: false,
    },
    azul: {
      key: 'azul',
      enabled: false,         // Cambiar a true cuando Azul apruebe credenciales
      showComingSoon: true,   // Muestra tarjeta discreta "Próximamente"
      mode: 'test',           // 'test' | 'production'
      currency: 'DOP',
      endpointPath: '/api/payments/azul/session',
    },
    paypal: {
      key: 'paypal',
      enabled: false,         // Cambiar a true cuando se agreguen Client ID y Secret
      showComingSoon: true,
      mode: 'sandbox',        // 'sandbox' | 'live'
      currency: 'USD',
      endpointPath: '/api/payments/paypal/create-order',
    },
  };

  function getConfig() {
    return PAYMENT_CONFIG;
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
        title: tUi('checkout.payTransferTitle', lang === 'en' ? 'DR Bank Transfer' : 'Transferencia RD'),
        desc: tUi('checkout.payTransferDesc', lang === 'en' ? 'Popular, Banreservas & BHD — details upon seal.' : 'Popular, Banreservas y BHD — datos al sellar.'),
      });
    }

    if (PAYMENT_CONFIG.whatsappConcierge.enabled) {
      options.push({
        key: 'whatsapp',
        enabled: true,
        comingSoon: false,
        defaultChecked: !PAYMENT_CONFIG.bankTransfer.enabled,
        eyebrow: tUi('checkout.payWhatsappEyebrow', lang === 'en' ? 'Direct Concierge' : 'Concierge Directo'),
        title: tUi('checkout.payWhatsappTitle', 'WhatsApp'),
        desc: tUi('checkout.payWhatsappDesc', lang === 'en' ? 'Finalize payment & timing directly with Alexa.' : 'Coordina el abono y detalles directo con Alexa.'),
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
          lang === 'en'
            ? 'Banco Popular secure card checkout in DOP.'
            : 'Pago seguro con Visa/Mastercard vía Banco Popular.'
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
          lang === 'en'
            ? 'Fast international checkout in US dollars.'
            : 'Pago internacional rápido en dólares (US$).'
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
        status: 'pending_transfer',
        reference: order?.id || '',
        banks: PAYMENT_CONFIG.bankTransfer.banks,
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
      // Fase 2: POST PAYMENT_CONFIG.azul.endpointPath -> Cloud Function firma AuthHash HMAC-SHA512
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
      // Fase 2: POST PAYMENT_CONFIG.paypal.endpointPath -> Cloud Function crea Order v2 en USD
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
    return { orderId, status: 'pending_local_phase1' };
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
    getCheckoutOptions,
    createSession,
    getStatus,
    handleCallback,
  };
})();

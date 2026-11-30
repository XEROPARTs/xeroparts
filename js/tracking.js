/* ==========================================================================
   XEROPARTS - GA4, GTM, GOOGLE ADS TRACKING & LOGISTICS HELPER
   ========================================================================== */

const STORAGE_SITE_CONFIG = 'xeroparts_site_config_v1';

export function escapeHtml(str) {
  return String(str ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

export function getSiteConfig() {
  try {
    const raw = localStorage.getItem(STORAGE_SITE_CONFIG);
    return raw ? JSON.parse(raw) : {};
  } catch (e) {
    return {};
  }
}

export function initGoogleTracking() {
  const cfg = getSiteConfig();
  window.dataLayer = window.dataLayer || [];
  if (typeof window.gtag !== 'function') {
    window.gtag = function () {
      window.dataLayer.push(arguments);
    };
  }

  // Load Google Tag Manager if configured
  if (cfg.gtmId && /^GTM-[A-Z0-9]+$/i.test(cfg.gtmId) && !document.getElementById('xpGtmScript')) {
    const s = document.createElement('script');
    s.id = 'xpGtmScript';
    s.async = true;
    s.src = `https://www.googletagmanager.com/gtm.js?id=${encodeURIComponent(cfg.gtmId)}`;
    document.head.appendChild(s);
    window.dataLayer.push({ 'gtm.start': new Date().getTime(), event: 'gtm.js' });
  }

  // Load GA4 / Google Ads gtag.js if configured
  const primaryId = cfg.ga4Id || cfg.googleAdsId;
  if (primaryId && /^(G|AW)-[A-Z0-9]+$/i.test(primaryId) && !document.getElementById('xpGtagScript')) {
    const s = document.createElement('script');
    s.id = 'xpGtagScript';
    s.async = true;
    s.src = `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(primaryId)}`;
    document.head.appendChild(s);
    window.gtag('js', new Date());
    if (cfg.ga4Id) window.gtag('config', cfg.ga4Id);
    if (cfg.googleAdsId) window.gtag('config', cfg.googleAdsId);
  }
}

export function trackEcommerceEvent(eventName, params = {}) {
  try {
    window.dataLayer = window.dataLayer || [];
    window.dataLayer.push({ event: eventName, ...params });
    if (typeof window.gtag === 'function') {
      window.gtag('event', eventName, params);
    }
  } catch (e) {
    // Non-blocking
  }
}

export function calculateShippingCharge(subtotal) {
  if (subtotal <= 0) return 0;
  return subtotal >= 999 ? 0 : 79;
}

export function buildShiprocketOrderPayload(order) {
  return {
    order_id: order.id,
    order_date: new Date(order.timestamp).toISOString().slice(0, 16).replace('T', ' '),
    pickup_location: 'XeroParts Hub',
    billing_customer_name: order.customerName,
    billing_last_name: '',
    billing_address: order.address || 'Customer Address',
    billing_city: order.city || 'India',
    billing_pincode: order.pincode || '110001',
    billing_country: 'India',
    billing_phone: order.phone,
    shipping_is_billing: true,
    order_items: (order.items || []).map(item => ({
      name: item.name,
      sku: item.oemNumber || item.id,
      units: item.quantity,
      selling_price: item.price
    })),
    payment_method: order.paymentMethod === 'cod' ? 'COD' : 'Prepaid',
    sub_total: order.total,
    length: 25,
    breadth: 20,
    height: 12,
    weight: 1.5
  };
}

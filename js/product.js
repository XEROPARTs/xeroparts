/* ==========================================================================
   XEROPARTS - DEDICATED PRODUCT DETAIL CONTROLLER
   ========================================================================== */

import { INITIAL_PRODUCTS, CATEGORIES } from './data.js';
import { initGoogleTracking, trackEcommerceEvent } from './tracking.js';

const STORAGE_PRODUCTS = 'xeroparts_products_v1';
const STORAGE_CART = 'xeroparts_cart_v1';
const STORAGE_WISHLIST = 'xeroparts_wishlist_v1';
const STORAGE_RECENT = 'xeroparts_recent_v1';
const STORAGE_THEME = 'xeroparts_theme_v1';
const OWNER_WHATSAPP_NUMBER = '919711120134';
const FALLBACK_IMG = 'https://images.unsplash.com/photo-1486006920555-c77dce18193b?auto=format&fit=crop&w=800&q=80';

function applySavedTheme() {
  const saved = localStorage.getItem(STORAGE_THEME) || 'light';
  document.documentElement.setAttribute('data-theme', saved);
}

function getProducts() {
  try {
    const saved = localStorage.getItem(STORAGE_PRODUCTS);
    return saved ? JSON.parse(saved) : [...INITIAL_PRODUCTS];
  } catch (e) {
    return [...INITIAL_PRODUCTS];
  }
}

function getCart() {
  try {
    const saved = localStorage.getItem(STORAGE_CART);
    return saved ? JSON.parse(saved) : [];
  } catch (e) {
    return [];
  }
}

function saveCart(cart) {
  localStorage.setItem(STORAGE_CART, JSON.stringify(cart));
  updateCartBadge(cart);
}

function updateCartBadge(cart) {
  const badge = document.getElementById('prodPageCartBadge');
  if (badge) {
    badge.textContent = cart.reduce((sum, i) => sum + i.quantity, 0);
  }
}

function getWishlist() {
  try {
    const saved = localStorage.getItem(STORAGE_WISHLIST);
    return saved ? JSON.parse(saved) : [];
  } catch (e) {
    return [];
  }
}

function toggleWishlist(productId) {
  let list = getWishlist();
  if (list.includes(productId)) {
    list = list.filter(id => id !== productId);
  } else {
    list.unshift(productId);
  }
  localStorage.setItem(STORAGE_WISHLIST, JSON.stringify(list));
  return list.includes(productId);
}

function trackRecentlyViewed(productId) {
  try {
    const saved = localStorage.getItem(STORAGE_RECENT);
    let recent = saved ? JSON.parse(saved) : [];
    recent = [productId, ...recent.filter(id => id !== productId)].slice(0, 10);
    localStorage.setItem(STORAGE_RECENT, JSON.stringify(recent));
  } catch (e) {
    // ignore storage quota errors
  }
}

function getEstimatedDeliveryText() {
  const d1 = new Date();
  const d2 = new Date();
  d1.setDate(d1.getDate() + 2);
  d2.setDate(d2.getDate() + 4);
  const fmt = { day: 'numeric', month: 'short' };
  return `${d1.toLocaleDateString('en-IN', fmt)} – ${d2.toLocaleDateString('en-IN', fmt)}`;
}

function renderProductPage() {
  applySavedTheme();
  initGoogleTracking();
  const cart = getCart();
  updateCartBadge(cart);

  const products = getProducts();
  const params = new URLSearchParams(window.location.search);
  const prodId = params.get('id');
  const product = products.find(p => p.id === prodId) || products[0];

  const root = document.getElementById('productDetailRoot');
  if (!product) {
    root.innerHTML = `<div style="padding: 40px; text-align: center;">Product not found. <a href="index.html">Return to Store</a></div>`;
    return;
  }

  trackRecentlyViewed(product.id);

  const catObj = CATEGORIES.find(c => c.id === product.category);
  const catName = catObj ? catObj.name : product.category;

  document.getElementById('prodDocTitle').textContent = `${product.name} (${product.oemNumber || product.id}) | XeroParts`;
  document.getElementById('prodMetaDesc').setAttribute('content', `${product.name} - OEM ${product.oemNumber}. Verified compatibility for ${(product.compatibleModels || []).join(', ')}.`);
  const canonEl = document.getElementById('prodCanonical');
  if (canonEl) canonEl.href = `https://xeroparts.com/product.html?id=${encodeURIComponent(product.id)}`;

  // Inject JSON-LD Product Schema
  const schemaScript = document.createElement('script');
  schemaScript.type = 'application/ld+json';
  schemaScript.textContent = JSON.stringify({
    '@context': 'https://schema.org/',
    '@type': 'Product',
    name: product.name,
    image: product.image || FALLBACK_IMG,
    description: product.description || product.name,
    sku: product.id,
    mpn: product.oemNumber || product.id,
    brand: { '@type': 'Brand', name: product.manufacturer || product.brand },
    offers: {
      '@type': 'Offer',
      url: `https://xeroparts.com/product.html?id=${encodeURIComponent(product.id)}`,
      priceCurrency: 'INR',
      price: product.price,
      availability: product.stock > 0 ? 'https://schema.org/InStock' : 'https://schema.org/OutOfStock'
    }
  });
  document.head.appendChild(schemaScript);
  trackEcommerceEvent('view_item', {
    currency: 'INR',
    value: product.price,
    items: [{ item_id: product.id, item_name: product.name, price: product.price }]
  });
  document.getElementById('crumbCategory').textContent = catName;
  document.getElementById('crumbName').textContent = product.name;

  const mrpVal = product.mrp && product.mrp > product.price ? product.mrp : Math.round(product.price * 1.25);
  const discountPct = mrpVal > product.price ? Math.round(((mrpVal - product.price) / mrpVal) * 100) : 0;
  const gstPct = product.gstPercent || 18;
  const basePrice = Math.round(product.price / (1 + gstPct / 100));
  const gstAmount = product.price - basePrice;

  const images = Array.isArray(product.images) && product.images.length > 0
    ? product.images
    : [product.image || FALLBACK_IMG];

  const compatModels = Array.isArray(product.compatibleModels) ? product.compatibleModels : [];
  const compatYears = Array.isArray(product.compatibleYears) ? `${product.compatibleYears[0]} – ${product.compatibleYears[1]}` : '2006 – 2026';
  const compatFuels = Array.isArray(product.compatibleFuels) ? product.compatibleFuels.join(', ') : 'Petrol, Diesel, CNG';
  const isWishlisted = getWishlist().includes(product.id);

  const enquiryMsg = encodeURIComponent(
    `Hello XeroParts Team,\nI have a compatibility enquiry for:\n• Product: ${product.name}\n• Product ID: ${product.id}\n• OEM Part No: ${product.oemNumber || 'N/A'}\nPlease confirm fitment for my car.`
  );
  const whatsappEnquiryUrl = `https://wa.me/${OWNER_WHATSAPP_NUMBER}?text=${enquiryMsg}`;

  root.innerHTML = `
    <!-- LEFT: IMAGE GALLERY WITH ZOOM & WATERMARK -->
    <div class="prod-gallery-col">
      <div id="prodZoomContainer" class="prod-main-img-box" title="Hover or tap to zoom">
        <img id="prodMainImg" src="${images[0]}" alt="${product.name}" onerror="this.onerror=null;this.src='${FALLBACK_IMG}';">
        <img src="assets/images/logo.png" alt="XeroParts" class="prod-img-watermark">
        <span class="zoom-hint-pill"><i class="fa-solid fa-magnifying-glass-plus"></i> Hover to Zoom</span>
      </div>
      ${images.length > 1 ? `
        <div class="prod-thumbs-row">
          ${images.map((img, idx) => `
            <img src="${img}" class="prod-thumb-img ${idx === 0 ? 'active' : ''}" data-src="${img}" alt="Angle ${idx + 1}" onerror="this.style.display='none';">
          `).join('')}
        </div>
      ` : ''}
      <div class="prod-trust-grid">
        <div class="trust-mini-card"><i class="fa-solid fa-shield-halved"></i><span>100% Genuine OEM/OES</span></div>
        <div class="trust-mini-card"><i class="fa-solid fa-rotate-left"></i><span>10-Day Replacement</span></div>
        <div class="trust-mini-card"><i class="fa-solid fa-truck-fast"></i><span>Est. Delivery: ${getEstimatedDeliveryText()}</span></div>
      </div>
    </div>

    <!-- RIGHT: DETAILS, PRICING, COMPATIBILITY & ACTIONS -->
    <div class="prod-info-col">
      <div class="prod-meta-top">
        <span class="badge badge-orange">${product.badge || 'Verified OEM'}</span>
        <span class="prod-id-chip">ID: ${product.id}</span>
        <span class="prod-id-chip">OEM: ${product.oemNumber || 'N/A'}</span>
      </div>

      <h1 class="prod-detail-title">${product.name}</h1>

      <div class="prod-rating-bar">
        <span class="stars"><i class="fa-solid fa-star"></i> ${product.rating || 4.8}</span>
        <span class="reviews-num">(${product.reviewsCount || 12} verified customer reviews)</span>
        <span class="prod-mfg-tag">Brand / Maker: <strong>${product.manufacturer || product.brand}</strong></span>
      </div>

      <div class="prod-price-box">
        <div class="price-row" style="margin-bottom: 6px;">
          <span class="current-price" style="font-size: 2rem;">₹${product.price.toLocaleString('en-IN')}</span>
          <span class="mrp-price" style="font-size: 1.05rem;">₹${mrpVal.toLocaleString('en-IN')}</span>
          ${discountPct > 0 ? `<span class="discount-tag" style="font-size: 0.95rem;">${discountPct}% OFF</span>` : ''}
        </div>
        <div class="gst-breakdown">
          Inclusive of ${gstPct}% GST (Base: ₹${basePrice.toLocaleString('en-IN')} + GST: ₹${gstAmount.toLocaleString('en-IN')}) • GST Tax Invoice Provided
        </div>
        <div class="stock-delivery-line">
          ${product.stock > 0
            ? `<span style="color: #10b981; font-weight: 700;"><i class="fa-solid fa-circle-check"></i> In Stock (${product.stock} units ready to dispatch)</span>`
            : `<span style="color: #ef4444; font-weight: 700;"><i class="fa-solid fa-circle-xmark"></i> Currently Out of Stock</span>`}
          <span>• Free Express Delivery by <strong>${getEstimatedDeliveryText()}</strong></span>
        </div>
      </div>

      <p class="prod-description">${product.description || 'Genuine automotive spare part tested for Indian road and weather conditions.'}</p>

      <!-- ACTION BUTTONS -->
      <div class="prod-action-bar">
        <button id="detailAddCartBtn" class="btn-add-cart" style="padding: 13px 20px; font-size: 0.96rem;" ${product.stock <= 0 ? 'disabled' : ''}>
          <i class="fa-solid fa-cart-plus"></i> Add to Cart
        </button>
        <button id="detailBuyNowBtn" class="btn-buy-now" style="padding: 13px 20px; font-size: 0.96rem;" ${product.stock <= 0 ? 'disabled' : ''}>
          <i class="fa-solid fa-bolt"></i> Buy Now
        </button>
        <button id="detailWishlistBtn" class="action-btn" title="Save to Wishlist">
          <i class="${isWishlisted ? 'fa-solid' : 'fa-regular'} fa-heart" style="color: ${isWishlisted ? '#ef4444' : 'inherit'};"></i>
          <span>${isWishlisted ? 'Saved' : 'Wishlist'}</span>
        </button>
        <a href="${whatsappEnquiryUrl}" target="_blank" class="action-btn" style="background: #16a34a; color: #ffffff; border-color: #16a34a;">
          <i class="fa-brands fa-whatsapp"></i> Ask Fitment on WhatsApp
        </a>
      </div>

      <!-- VEHICLE COMPATIBILITY TABLE -->
      <div class="prod-spec-card">
        <h3><i class="fa-solid fa-car-side text-orange"></i> Verified Vehicle Compatibility</h3>
        <table class="spec-table">
          <tbody>
            <tr><th>Compatible Car Brand</th><td>${product.brand}</td></tr>
            <tr><th>Compatible Models</th><td>${compatModels.length ? compatModels.join(', ') : 'Universal / Check OEM'}</td></tr>
            <tr><th>Manufacturing Years</th><td>${compatYears}</td></tr>
            <tr><th>Fuel Compatibility</th><td>${compatFuels}</td></tr>
            <tr><th>Category / Subcategory</th><td>${catName}${product.subcategory ? ` → ${product.subcategory}` : ''}</td></tr>
            <tr><th>Warranty</th><td>${product.warranty || '1 Year Manufacturer Warranty'}</td></tr>
            <tr><th>Return Policy</th><td>10-Day Hassle-Free Replacement on Fitment/Transit Issues</td></tr>
          </tbody>
        </table>
      </div>
    </div>
  `;

  // Zoom behavior on main image
  const zoomBox = document.getElementById('prodZoomContainer');
  const mainImg = document.getElementById('prodMainImg');
  if (zoomBox && mainImg) {
    zoomBox.addEventListener('mousemove', (e) => {
      const rect = zoomBox.getBoundingClientRect();
      const x = ((e.clientX - rect.left) / rect.width) * 100;
      const y = ((e.clientY - rect.top) / rect.height) * 100;
      mainImg.style.transformOrigin = `${x}% ${y}%`;
      mainImg.style.transform = 'scale(1.65)';
    });
    zoomBox.addEventListener('mouseleave', () => {
      mainImg.style.transform = 'scale(1)';
      mainImg.style.transformOrigin = 'center center';
    });
  }

  // Thumbnail switcher
  document.querySelectorAll('.prod-thumb-img').forEach(thumb => {
    thumb.addEventListener('click', () => {
      document.querySelectorAll('.prod-thumb-img').forEach(t => t.classList.remove('active'));
      thumb.classList.add('active');
      mainImg.src = thumb.dataset.src;
    });
  });

  // Add to cart
  const addItemToCart = () => {
    const currCart = getCart();
    const existing = currCart.find(i => i.id === product.id);
    if (existing) {
      if (existing.quantity >= product.stock) {
        alert(`Only ${product.stock} units available in stock!`);
        return false;
      }
      existing.quantity += 1;
    } else {
      currCart.push({
        id: product.id,
        name: product.name,
        price: product.price,
        image: product.image,
        oemNumber: product.oemNumber,
        quantity: 1
      });
    }
    saveCart(currCart);
    return true;
  };

  document.getElementById('detailAddCartBtn')?.addEventListener('click', () => {
    if (addItemToCart()) {
      alert(`Added "${product.name}" to your cart!`);
    }
  });

  document.getElementById('detailBuyNowBtn')?.addEventListener('click', () => {
    if (addItemToCart()) {
      window.location.href = 'index.html?checkout=1';
    }
  });

  document.getElementById('detailWishlistBtn')?.addEventListener('click', (e) => {
    const savedNow = toggleWishlist(product.id);
    const btn = e.currentTarget;
    btn.innerHTML = `<i class="${savedNow ? 'fa-solid' : 'fa-regular'} fa-heart" style="color: ${savedNow ? '#ef4444' : 'inherit'};"></i><span>${savedNow ? 'Saved' : 'Wishlist'}</span>`;
  });

  // Related Compatible Products
  const related = products.filter(p =>
    p.id !== product.id &&
    (p.category === product.category || p.brand === product.brand)
  ).slice(0, 4);

  if (related.length > 0) {
    document.getElementById('relatedSection').style.display = 'block';
    document.getElementById('relatedProductsGrid').innerHTML = related.map(r => `
      <a href="product.html?id=${encodeURIComponent(r.id)}" class="product-card" style="text-decoration: none;">
        <div class="product-image-wrap">
          <img src="${r.image || FALLBACK_IMG}" alt="${r.name}" loading="lazy" onerror="this.onerror=null;this.src='${FALLBACK_IMG}';">
          <div class="product-badge-float"><span class="badge badge-orange">${r.badge || 'OEM'}</span></div>
        </div>
        <div class="product-info">
          <div class="product-oem-tag">OEM: ${r.oemNumber || 'N/A'}</div>
          <h3 class="product-name">${r.name}</h3>
          <div class="price-row">
            <span class="current-price">₹${r.price.toLocaleString('en-IN')}</span>
          </div>
        </div>
      </a>
    `).join('');
  }
}

window.addEventListener('DOMContentLoaded', renderProductPage);

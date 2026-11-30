/* ==========================================================================
   XEROPARTS - DEDICATED MANUFACTURER PAGE CONTROLLER
   ========================================================================== */

import { INITIAL_PRODUCTS, CATEGORIES } from './data.js';
import { getPartsMakers } from './manufacturers.js';
import { escapeHtml } from './tracking.js';

const STORAGE_PRODUCTS = 'xeroparts_products_v1';
const FALLBACK_IMG = 'https://images.unsplash.com/photo-1486006920555-c77dce18193b?auto=format&fit=crop&w=600&q=80';

document.documentElement.setAttribute('data-theme', 'light');

function getProducts() {
  try {
    const raw = localStorage.getItem(STORAGE_PRODUCTS);
    return raw ? JSON.parse(raw) : [...INITIAL_PRODUCTS];
  } catch (e) {
    return [...INITIAL_PRODUCTS];
  }
}

function initManufacturerPage() {
  const params = new URLSearchParams(window.location.search);
  const queryName = (params.get('name') || 'Bosch').trim();
  const makers = getPartsMakers();
  const maker = makers.find(m =>
    m.name.toLowerCase().includes(queryName.toLowerCase()) ||
    queryName.toLowerCase().includes(m.name.toLowerCase()) ||
    m.slug === queryName.toLowerCase()
  ) || {
    name: queryName,
    country: 'India / Global OE',
    tagline: 'Genuine Automotive Components',
    description: `Verified ${queryName} spare parts available at XeroParts India.`,
    logoUrl: ''
  };

  document.getElementById('mfgDocTitle').textContent = `${maker.name} Spare Parts | XeroParts India`;
  document.getElementById('mfgMetaDesc').setAttribute('content', `${maker.name} genuine auto spare parts with verified vehicle compatibility at XeroParts.`);

  const products = getProducts();
  const qLow = queryName.toLowerCase();
  const makerProducts = products.filter(p =>
    (p.manufacturer && p.manufacturer.toLowerCase().includes(qLow)) ||
    (p.name && p.name.toLowerCase().includes(qLow)) ||
    (maker.name && (p.manufacturer || p.name).toLowerCase().includes(maker.name.toLowerCase().split(' ')[0]))
  );

  // Hero card
  const logoHtml = maker.logoUrl
    ? `<img src="${escapeHtml(maker.logoUrl)}" alt="${escapeHtml(maker.name)}" style="max-height: 54px; max-width: 180px; object-fit: contain;">`
    : `<span class="mfg-wordmark-lg">${escapeHtml(maker.name)}</span>`;

  document.getElementById('mfgHeroCard').innerHTML = `
    <div class="mfg-hero-logo-wrap">${logoHtml}</div>
    <div style="text-align: left;">
      <span class="badge badge-blue" style="margin-bottom: 8px;"><i class="fa-solid fa-certificate"></i> Verified Catalog Brand • ${escapeHtml(maker.country || 'OE Supplier')}</span>
      <h1 style="font-size: 2rem; font-weight: 900; color: #ffffff; margin-bottom: 6px;">${escapeHtml(maker.name)} Spare Parts</h1>
      <p style="color: #cbd5e1; font-size: 0.98rem; max-width: 680px;">${escapeHtml(maker.description || maker.tagline || '')}</p>
    </div>
  `;

  // Summary chips: categories, car brands, models
  const catIds = [...new Set(makerProducts.map(p => p.category))];
  const catNames = catIds.map(id => CATEGORIES.find(c => c.id === id)?.name || id);
  const carBrands = [...new Set(makerProducts.map(p => p.brand).filter(Boolean))];
  const carModels = [...new Set(makerProducts.flatMap(p => p.compatibleModels || []))];

  document.getElementById('mfgMetaSummary').innerHTML = `
    <div class="prod-spec-card">
      <div class="mfg-summary-grid">
        <div><strong>Categories:</strong> ${catNames.length ? escapeHtml(catNames.join(', ')) : 'Multiple Categories'}</div>
        <div><strong>Compatible Car Brands:</strong> ${carBrands.length ? escapeHtml(carBrands.join(', ')) : 'All Major Indian Brands'}</div>
        <div><strong>Compatible Models:</strong> ${carModels.length ? escapeHtml(carModels.slice(0, 10).join(', ')) : 'Universal Fit'}</div>
      </div>
    </div>
  `;

  // Populate filters
  const catSel = document.getElementById('mfgCatFilter');
  catSel.innerHTML = '<option value="all">All Categories</option>' +
    catIds.map(id => `<option value="${id}">${escapeHtml(CATEGORIES.find(c => c.id === id)?.name || id)}</option>`).join('');

  const carSel = document.getElementById('mfgCarFilter');
  carSel.innerHTML = '<option value="all">All Car Brands</option>' +
    carBrands.map(b => `<option value="${escapeHtml(b)}">${escapeHtml(b)}</option>`).join('');

  const renderGrid = () => {
    const q = (document.getElementById('mfgSearchInput').value || '').trim().toLowerCase();
    const cat = catSel.value;
    const car = carSel.value;

    const filtered = makerProducts.filter(p => {
      if (cat !== 'all' && p.category !== cat) return false;
      if (car !== 'all' && p.brand !== car) return false;
      if (q) {
        const hit = p.name.toLowerCase().includes(q) || (p.oemNumber || '').toLowerCase().includes(q);
        if (!hit) return false;
      }
      return true;
    });

    document.getElementById('mfgCountNum').textContent = filtered.length;
    const grid = document.getElementById('mfgProductsGrid');

    if (filtered.length === 0) {
      grid.innerHTML = `<div style="grid-column: 1 / -1; text-align:center; padding: 48px; color: var(--text-muted);">No parts match your filter for ${escapeHtml(maker.name)}.</div>`;
      return;
    }

    grid.innerHTML = filtered.map(p => `
      <a href="product.html?id=${encodeURIComponent(p.id)}" class="product-card" style="text-decoration: none;">
        <div class="product-image-wrap">
          <img src="${p.image || FALLBACK_IMG}" alt="${escapeHtml(p.name)}" loading="lazy" decoding="async" onerror="this.onerror=null;this.src='${FALLBACK_IMG}';">
          <div class="product-badge-float"><span class="badge badge-orange">${escapeHtml(p.badge || 'Verified OEM')}</span></div>
        </div>
        <div class="product-info">
          <div class="product-oem-tag">OEM: ${escapeHtml(p.oemNumber || 'N/A')}</div>
          <h3 class="product-name">${escapeHtml(p.name)}</h3>
          <div class="compatible-cars-pill"><i class="fa-solid fa-car-side"></i> Fits: ${escapeHtml((p.compatibleModels || []).slice(0, 3).join(', '))}</div>
          <div class="price-row">
            <span class="current-price">₹${p.price.toLocaleString('en-IN')}</span>
            ${p.mrp > p.price ? `<span class="mrp-price">₹${p.mrp.toLocaleString('en-IN')}</span>` : ''}
          </div>
        </div>
      </a>
    `).join('');
  };

  document.getElementById('mfgSearchInput').addEventListener('input', renderGrid);
  catSel.addEventListener('change', renderGrid);
  carSel.addEventListener('change', renderGrid);
  renderGrid();
}

window.addEventListener('DOMContentLoaded', initManufacturerPage);

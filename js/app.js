/* ==========================================================================
   XEROPARTS - MAIN APPLICATION CONTROLLER
   ========================================================================== */

import { INITIAL_PRODUCTS, INITIAL_BRANDS, CATEGORIES, VEHICLE_REGISTRY } from './data.js';
import {
  getVehicleBrands,
  getModelsForBrand,
  getYearsForModel,
  getFuelsForModelYear,
  getEnginesForSelection
} from './vehicles-db.js';
import { getActiveCustomer, validateCoupon } from './customer-service.js';
import { initGoogleTracking, trackEcommerceEvent, calculateShippingCharge, escapeHtml } from './tracking.js';
import { getPartsMakers, getCarBrandsStrip } from './manufacturers.js';

// Application State
let products = [];
let brands = [...INITIAL_BRANDS];
let cart = [];
let wishlist = [];
let activeCategory = 'all';
let activeSubcategory = null;
let wishlistOnly = false;
let activeBrand = null;
let activeVehicle = null; // { plate, brand, model, year, fuel, engine }
let selectedPaymentMethod = 'upi';
let activeCoupon = null; // { code, discount }

// Storage keys
const STORAGE_PRODUCTS = 'xeroparts_products_v1';
const STORAGE_CART = 'xeroparts_cart_v1';
const STORAGE_WISHLIST = 'xeroparts_wishlist_v1';
const STORAGE_ORDERS = 'xeroparts_orders_v1';
const STORAGE_ANALYTICS = 'xeroparts_analytics_v1';
const STORAGE_SITE_CONFIG = 'xeroparts_site_config_v1';

function trackTelemetry(type, label) {
  try {
    const raw = localStorage.getItem(STORAGE_ANALYTICS);
    const data = raw ? JSON.parse(raw) : { searches: {}, vehicles: {}, cartAdds: 0, totalSearches: 0 };
    if (type === 'search' && label) {
      data.totalSearches = (data.totalSearches || 0) + 1;
      data.searches[label] = (data.searches[label] || 0) + 1;
    } else if (type === 'vehicle' && label) {
      data.vehicles[label] = (data.vehicles[label] || 0) + 1;
    } else if (type === 'cart_add') {
      data.cartAdds = (data.cartAdds || 0) + 1;
    }
    localStorage.setItem(STORAGE_ANALYTICS, JSON.stringify(data));
  } catch (e) { /* ignore */ }
}

function applySiteCmsConfig() {
  try {
    const raw = localStorage.getItem(STORAGE_SITE_CONFIG);
    if (!raw) return;
    const cfg = JSON.parse(raw);
    const h1 = document.querySelector('.hero-title');
    const sub = document.querySelector('.hero-subtitle');
    if (cfg.heroTitle && h1) h1.textContent = cfg.heroTitle;
    if (cfg.heroSubtitle && sub) sub.textContent = cfg.heroSubtitle;
  } catch (e) { /* ignore */ }
}

// Consistent Official XeroParts Brand Theme
document.documentElement.setAttribute('data-theme', 'light');

// Owner WhatsApp Number for receiving order notifications
const OWNER_WHATSAPP_NUMBER = '919711120134';

// Initialize data from localStorage or defaults
function loadData() {
  const savedProds = localStorage.getItem(STORAGE_PRODUCTS);
  if (savedProds) {
    try {
      products = JSON.parse(savedProds);
    } catch (e) {
      products = [...INITIAL_PRODUCTS];
    }
  } else {
    products = [...INITIAL_PRODUCTS];
    saveProducts();
  }

  const savedCart = localStorage.getItem(STORAGE_CART);
  if (savedCart) {
    try {
      cart = JSON.parse(savedCart);
    } catch (e) {
      cart = [];
    }
  }

  const savedWishlist = localStorage.getItem(STORAGE_WISHLIST);
  if (savedWishlist) {
    try {
      wishlist = JSON.parse(savedWishlist);
    } catch (e) {
      wishlist = [];
    }
  }
}

function updateWishlistUI() {
  const badge = document.getElementById('wishlistCountBadge');
  const btn = document.getElementById('wishlistToggleBtn');
  if (badge) badge.textContent = wishlist.length;
  if (btn) btn.classList.toggle('active-wishlist', wishlistOnly);
}

window.toggleCardWishlist = function(productId) {
  if (wishlist.includes(productId)) {
    wishlist = wishlist.filter(id => id !== productId);
  } else {
    wishlist.unshift(productId);
  }
  localStorage.setItem(STORAGE_WISHLIST, JSON.stringify(wishlist));
  updateWishlistUI();
  renderProducts();
};

function saveProducts() {
  localStorage.setItem(STORAGE_PRODUCTS, JSON.stringify(products));
}

function saveCart() {
  localStorage.setItem(STORAGE_CART, JSON.stringify(cart));
}

function getOrders() {
  const saved = localStorage.getItem(STORAGE_ORDERS);
  if (!saved) return [];
  try {
    const parsed = JSON.parse(saved);
    return Array.isArray(parsed) ? parsed : [];
  } catch (e) {
    return [];
  }
}

function saveOrder(order) {
  const orders = getOrders();
  orders.unshift(order);
  localStorage.setItem(STORAGE_ORDERS, JSON.stringify(orders));
}

// DOM Elements
const productsGrid = document.getElementById('productsGrid');
const productCountNum = document.getElementById('productCountNum');
const categoryListUl = document.getElementById('categoryListUl');
const sidebarCategoryFilter = document.getElementById('sidebarCategoryFilter');
const globalSearchInput = document.getElementById('globalSearchInput');
const searchCategorySelect = document.getElementById('searchCategorySelect');
const searchSubmitBtn = document.getElementById('searchSubmitBtn');
const sortSelect = document.getElementById('sortSelect');
const resetFiltersBtn = document.getElementById('resetFiltersBtn');
const filterInStockOnly = document.getElementById('filterInStockOnly');
const filterGenuineOEM = document.getElementById('filterGenuineOEM');

// Number Plate Elements
const plateSearchForm = document.getElementById('plateSearchForm');
const vehicleNumberInput = document.getElementById('vehicleNumberInput');
const vehicleMatchBanner = document.getElementById('vehicleMatchBanner');
const matchedVehicleTitle = document.getElementById('matchedVehicleTitle');
const matchedVehiclePlate = document.getElementById('matchedVehiclePlate');
const clearVehicleBtn = document.getElementById('clearVehicleBtn');

// Cart Elements
const cartDrawerOpenBtn = document.getElementById('cartDrawerOpenBtn');
const cartDrawer = document.getElementById('cartDrawer');
const cartDrawerOverlay = document.getElementById('cartDrawerOverlay');
const closeCartDrawerBtn = document.getElementById('closeCartDrawerBtn');
const cartItemsList = document.getElementById('cartItemsList');
const cartCountBadge = document.getElementById('cartCountBadge');
const cartHeaderCount = document.getElementById('cartHeaderCount');
const cartSubtotal = document.getElementById('cartSubtotal');
const cartTax = document.getElementById('cartTax');
const cartGrandTotal = document.getElementById('cartGrandTotal');
const proceedToCheckoutBtn = document.getElementById('proceedToCheckoutBtn');

// Checkout & Payment Elements
const checkoutModal = document.getElementById('checkoutModal');
const closeCheckoutModalBtn = document.getElementById('closeCheckoutModalBtn');
const dynamicUpiQrImg = document.getElementById('dynamicUpiQrImg');
const upiPayableAmount = document.getElementById('upiPayableAmount');
const confirmOrderBtn = document.getElementById('confirmOrderBtn');

const homeLogo = document.getElementById('homeLogo');

// Smart Vehicle Selector Elements
const vehBrandSelect = document.getElementById('vehBrandSelect');
const vehModelSelect = document.getElementById('vehModelSelect');
const vehYearSelect = document.getElementById('vehYearSelect');
const vehFuelSelect = document.getElementById('vehFuelSelect');
const vehEngineSelect = document.getElementById('vehEngineSelect');
const smartVehicleForm = document.getElementById('smartVehicleForm');
const matchedVehicleSub = document.getElementById('matchedVehicleSub');

/* ================= VERIFIED VEHICLE LOOKUP & SMART SELECTOR ================= */
function initSmartVehicleSelector() {
  if (!vehBrandSelect) return;
  const allBrands = getVehicleBrands();
  vehBrandSelect.innerHTML = '<option value="">Select Brand...</option>' +
    allBrands.map(b => `<option value="${b.brand}">${b.brand}</option>`).join('');

  vehBrandSelect.addEventListener('change', () => {
    const brand = vehBrandSelect.value;
    vehModelSelect.innerHTML = '<option value="">Select Model...</option>';
    vehYearSelect.innerHTML = '<option value="">Select Year...</option>';
    vehFuelSelect.innerHTML = '<option value="">Select Fuel...</option>';
    vehEngineSelect.innerHTML = '<option value="">Select Engine...</option>';
    vehYearSelect.disabled = true;
    vehFuelSelect.disabled = true;
    vehEngineSelect.disabled = true;

    if (!brand) {
      vehModelSelect.disabled = true;
      return;
    }
    const models = getModelsForBrand(brand);
    vehModelSelect.innerHTML = '<option value="">Select Model...</option>' +
      models.map(m => `<option value="${m.name}">${m.name} (${m.years[0]}–${m.years[1]})</option>`).join('');
    vehModelSelect.disabled = false;
  });

  vehModelSelect.addEventListener('change', () => {
    const brand = vehBrandSelect.value;
    const model = vehModelSelect.value;
    vehYearSelect.innerHTML = '<option value="">Select Year...</option>';
    vehFuelSelect.innerHTML = '<option value="">Select Fuel...</option>';
    vehEngineSelect.innerHTML = '<option value="">Select Engine...</option>';
    vehFuelSelect.disabled = true;
    vehEngineSelect.disabled = true;

    if (!model) {
      vehYearSelect.disabled = true;
      return;
    }
    const years = getYearsForModel(brand, model);
    vehYearSelect.innerHTML = '<option value="">Select Year...</option>' +
      years.map(y => `<option value="${y}">${y}</option>`).join('');
    vehYearSelect.disabled = false;
  });

  vehYearSelect.addEventListener('change', () => {
    const brand = vehBrandSelect.value;
    const model = vehModelSelect.value;
    const year = vehYearSelect.value;
    vehFuelSelect.innerHTML = '<option value="">Select Fuel...</option>';
    vehEngineSelect.innerHTML = '<option value="">Select Engine...</option>';
    vehEngineSelect.disabled = true;

    if (!year) {
      vehFuelSelect.disabled = true;
      return;
    }
    const fuels = getFuelsForModelYear(brand, model, year);
    vehFuelSelect.innerHTML = '<option value="">Select Fuel...</option>' +
      fuels.map(f => `<option value="${f}">${f}</option>`).join('');
    vehFuelSelect.disabled = false;
  });

  vehFuelSelect.addEventListener('change', () => {
    const brand = vehBrandSelect.value;
    const model = vehModelSelect.value;
    const year = vehYearSelect.value;
    const fuel = vehFuelSelect.value;
    vehEngineSelect.innerHTML = '<option value="">All Compatible Engines</option>';

    if (!fuel) {
      vehEngineSelect.disabled = true;
      return;
    }
    const engines = getEnginesForSelection(brand, model, year, fuel);
    vehEngineSelect.innerHTML = engines.map(e =>
      `<option value="${e.label}">${e.label}${e.code ? ` [${e.code}]` : ''}</option>`
    ).join('');
    vehEngineSelect.disabled = false;
  });
}

function switchLookupTab(tabName) {
  document.querySelectorAll('.lookup-tab-btn').forEach(btn => {
    btn.classList.toggle('active', btn.dataset.lookupTab === tabName);
  });
  const smartPanel = document.getElementById('lookupTabSmartSelector');
  const platePanel = document.getElementById('lookupTabPlateOem');
  if (smartPanel) smartPanel.style.display = tabName === 'smartSelector' ? 'block' : 'none';
  if (platePanel) platePanel.style.display = tabName === 'plateOemLookup' ? 'block' : 'none';
}

function lookupVehiclePlate(rawInput) {
  if (!rawInput) return null;
  const clean = rawInput.replace(/[\s\-\.]/g, '').toUpperCase();

  // 1. Check exact match in verified VEHICLE_REGISTRY
  if (VEHICLE_REGISTRY[clean]) {
    return { ...VEHICLE_REGISTRY[clean], plate: clean, type: 'plate' };
  }

  // 2. Check if customer entered an OEM Part Number instead of a plate
  const oemMatch = products.find(p =>
    p.oemNumber && p.oemNumber.replace(/[\s\-]/g, '').toUpperCase() === clean
  );
  if (oemMatch) {
    return { type: 'oem', oemQuery: rawInput.trim() };
  }

  // 3. Identify RTO state code if valid Indian plate format, but NEVER fabricate a car model
  const stateCode = clean.substring(0, 2);
  const stateMap = {
    'DL': 'Delhi NCR', 'MH': 'Maharashtra', 'HR': 'Haryana', 'UP': 'Uttar Pradesh',
    'KA': 'Karnataka', 'TN': 'Tamil Nadu', 'GJ': 'Gujarat', 'RJ': 'Rajasthan',
    'PB': 'Punjab', 'WB': 'West Bengal', 'TS': 'Telangana', 'KL': 'Kerala',
    'AP': 'Andhra Pradesh', 'MP': 'Madhya Pradesh', 'BR': 'Bihar', 'OD': 'Odisha',
    'CH': 'Chandigarh', 'GA': 'Goa', 'UK': 'Uttarakhand', 'JH': 'Jharkhand'
  };
  const rtoState = stateMap[stateCode] || null;
  return { type: 'unverified', plate: clean, rtoState };
}

function setVehicleFilter(vehicle) {
  activeVehicle = vehicle;
  if (vehicle) {
    trackTelemetry('vehicle', `${vehicle.brand} ${vehicle.model}`);
    const summaryParts = [vehicle.brand, vehicle.model, vehicle.year, vehicle.fuel, vehicle.engine].filter(Boolean);
    matchedVehicleTitle.textContent = summaryParts.join(' • ');
    const badgeLabel = vehicle.plate ? `Reg: ${vehicle.plate}` : `${vehicle.year} ${vehicle.fuel}`;
    if (matchedVehiclePlate) matchedVehiclePlate.textContent = badgeLabel;
    vehicleMatchBanner.style.display = 'flex';
    if (vehicle.plate && vehicleNumberInput) vehicleNumberInput.value = vehicle.plate;
  } else {
    vehicleMatchBanner.style.display = 'none';
    if (vehicleNumberInput) vehicleNumberInput.value = '';
  }
  renderProducts();
}

/* ================= RENDER CATEGORIES & BRANDS ================= */
function renderCategories() {
  // Search Category Select
  if (searchCategorySelect) {
    searchCategorySelect.innerHTML = CATEGORIES.map(c =>
      `<option value="${c.id}" ${activeCategory === c.id ? 'selected' : ''}>${c.name}</option>`
    ).join('');
  }

  // Horizontal Nav
  categoryListUl.innerHTML = CATEGORIES.map(c => `
    <li>
      <button class="cat-btn ${activeCategory === c.id ? 'active' : ''}" data-cat="${c.id}">
        <i class="fa-solid ${c.icon}"></i> ${c.name}
      </button>
    </li>
  `).join('');

  // Sidebar Checkbox/List
  sidebarCategoryFilter.innerHTML = CATEGORIES.map(c => `
    <label class="filter-label">
      <input type="radio" name="sideCatRadio" value="${c.id}" ${activeCategory === c.id ? 'checked' : ''}>
      ${c.name}
    </label>
  `).join('');

  // Attach click events
  document.querySelectorAll('.cat-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      activeCategory = btn.dataset.cat;
      activeSubcategory = null;
      searchCategorySelect.value = activeCategory;
      renderCategories();
      renderProducts();
    });
  });

  document.querySelectorAll('input[name="sideCatRadio"]').forEach(radio => {
    radio.addEventListener('change', (e) => {
      activeCategory = e.target.value;
      activeSubcategory = null;
      searchCategorySelect.value = activeCategory;
      renderCategories();
      renderProducts();
    });
  });

  renderSubcategoryBar();
}

function renderSubcategoryBar() {
  const bar = document.getElementById('subcategoryPillsBar');
  if (!bar) return;
  const catObj = CATEGORIES.find(c => c.id === activeCategory);
  if (catObj && Array.isArray(catObj.subcategories) && catObj.subcategories.length > 0) {
    bar.style.display = 'flex';
    bar.innerHTML = `
      <span class="subcat-label">${catObj.name}:</span>
      <button type="button" class="subcat-pill ${!activeSubcategory ? 'active' : ''}" data-subcat="">All</button>
      ${catObj.subcategories.map(sub => `
        <button type="button" class="subcat-pill ${activeSubcategory === sub ? 'active' : ''}" data-subcat="${sub}">${sub}</button>
      `).join('')}
    `;
    bar.querySelectorAll('.subcat-pill').forEach(pill => {
      pill.addEventListener('click', () => {
        activeSubcategory = pill.dataset.subcat || null;
        renderSubcategoryBar();
        renderProducts();
      });
    });
  } else {
    bar.style.display = 'none';
    bar.innerHTML = '';
  }
}

function renderPartsMakersMarquee() {
  const track = document.getElementById('partsMakersTrack');
  if (!track) return;
  const activeMakers = getPartsMakers().filter(m => m.active !== false);
  if (activeMakers.length === 0) {
    document.getElementById('partsMakersSection').style.display = 'none';
    return;
  }

  const renderCard = (m) => {
    const href = m.link || `manufacturer.html?name=${encodeURIComponent(m.name)}`;
    const visual = m.logoUrl
      ? `<img src="${escapeHtml(m.logoUrl)}" alt="${escapeHtml(m.name)}" loading="lazy" decoding="async">`
      : `<span class="maker-wordmark">${escapeHtml(m.name)}</span>`;
    return `
      <a href="${escapeHtml(href)}" class="marquee-logo-card" title="View ${escapeHtml(m.name)} spare parts">
        <div class="marquee-logo-visual">${visual}</div>
        <span class="marquee-logo-sub">${escapeHtml(m.tagline || 'Verified OE Parts')}</span>
      </a>
    `;
  };

  // Duplicate list twice for seamless infinite right-to-left loop with zero gaps
  const itemsHtml = activeMakers.map(renderCard).join('');
  track.innerHTML = itemsHtml + itemsHtml;
}

function renderBrands() {
  const track = document.getElementById('carBrandsTrack');
  if (!track) return;
  const activeCarBrands = getCarBrandsStrip().filter(b => b.active !== false);

  const renderCarCard = (b) => {
    const models = getModelsForBrand(b.name);
    const visual = b.logoUrl
      ? `<img src="${escapeHtml(b.logoUrl)}" alt="${escapeHtml(b.name)}" loading="lazy" decoding="async">`
      : `<span class="car-brand-monogram">${escapeHtml(b.badge || b.name.slice(0, 3).toUpperCase())}</span>`;
    return `
      <button type="button" class="marquee-logo-card car-brand-item ${activeBrand === b.name ? 'active' : ''}" data-brand="${escapeHtml(b.name)}">
        <div class="marquee-logo-visual">${visual}</div>
        <span class="marquee-logo-name">${escapeHtml(b.name)}</span>
        <span class="marquee-logo-sub">${models.length ? `${models.length} Models (2006–2026)` : 'View Parts'}</span>
      </button>
    `;
  };

  const itemsHtml = activeCarBrands.map(renderCarCard).join('');
  track.innerHTML = itemsHtml + itemsHtml;

  track.querySelectorAll('.car-brand-item').forEach(card => {
    card.addEventListener('click', () => {
      const bName = card.dataset.brand;
      activeBrand = (activeBrand === bName) ? null : bName;
      renderBrands();
      renderCarBrandModelsPanel(activeBrand);
      renderProducts();
    });
  });
}

function renderCarBrandModelsPanel(brandName) {
  const panel = document.getElementById('carBrandModelsPanel');
  if (!panel) return;
  if (!brandName) {
    panel.style.display = 'none';
    panel.innerHTML = '';
    return;
  }

  const models = getModelsForBrand(brandName);
  if (models.length === 0) {
    panel.style.display = 'none';
    return;
  }

  panel.style.display = 'block';
  panel.innerHTML = `
    <div class="car-models-header">
      <div>
        <h3 style="font-size: 1.05rem; font-weight: 800; color: var(--text-heading);">
          <i class="fa-solid fa-car text-orange"></i> ${escapeHtml(brandName)} — Verified Models &amp; Years
        </h3>
        <p style="font-size: 0.8rem; color: var(--text-muted);">Click a model to filter compatible spare parts</p>
      </div>
      <button type="button" id="closeCarModelsPanelBtn" class="clear-car-btn">
        <i class="fa-solid fa-xmark"></i> Show All Brands
      </button>
    </div>
    <div class="car-models-chips-grid">
      ${models.map(m => `
        <button type="button" class="car-model-chip" data-model="${escapeHtml(m.name)}" data-year="${m.years[1]}">
          <strong>${escapeHtml(m.name)}</strong>
          <span>${m.years[0]} – ${m.years[1]}</span>
        </button>
      `).join('')}
    </div>
  `;

  document.getElementById('closeCarModelsPanelBtn')?.addEventListener('click', () => {
    activeBrand = null;
    renderBrands();
    renderCarBrandModelsPanel(null);
    renderProducts();
  });

  panel.querySelectorAll('.car-model-chip').forEach(chip => {
    chip.addEventListener('click', () => {
      const mName = chip.dataset.model;
      const mYear = parseInt(chip.dataset.year, 10);
      setVehicleFilter({ brand: brandName, model: mName, year: mYear, fuel: null, engine: null });
      document.getElementById('productsGrid')?.scrollIntoView({ behavior: 'smooth' });
    });
  });
}

/* ================= RENDER PRODUCTS ================= */
function renderProducts() {
  const searchQuery = (globalSearchInput.value || '').trim().toLowerCase();
  const sortMode = sortSelect.value;
  const inStockOnly = filterInStockOnly.checked;
  const genuineOnly = filterGenuineOEM.checked;

  // Selected Price Ranges
  const priceCheckboxes = Array.from(document.querySelectorAll('input[name="priceRange"]:checked')).map(cb => cb.value);

  let filtered = products.filter(p => {
    // 0. Wishlist Only Filter
    if (wishlistOnly && !wishlist.includes(p.id)) return false;

    // 1. Category & Subcategory Filter
    if (activeCategory !== 'all' && p.category !== activeCategory) return false;
    if (activeSubcategory && p.subcategory !== activeSubcategory) return false;

    // 2. Brand Filter
    if (activeBrand && p.brand !== activeBrand && p.brand !== 'All Brands') return false;

    // 3. Verified Vehicle Compatibility Match
    const compatModels = Array.isArray(p.compatibleModels) ? p.compatibleModels : [];
    if (activeVehicle) {
      const isUniversal = p.brand === 'All Brands';
      const brandMatch = p.brand === activeVehicle.brand;
      const vehModelLower = activeVehicle.model.toLowerCase();
      const modelPartMatch = compatModels.some(m => {
        const mLow = m.toLowerCase();
        return vehModelLower.includes(mLow) || mLow.includes(vehModelLower);
      });
      if (!isUniversal && !(brandMatch && modelPartMatch)) return false;

      if (!isUniversal && Array.isArray(p.compatibleYears) && activeVehicle.year) {
        const yr = parseInt(activeVehicle.year, 10);
        if (yr < p.compatibleYears[0] || yr > p.compatibleYears[1]) return false;
      }
      if (!isUniversal && Array.isArray(p.compatibleFuels) && activeVehicle.fuel) {
        if (!p.compatibleFuels.includes(activeVehicle.fuel)) return false;
      }
    }

    // 4. In-Stock Filter
    if (inStockOnly && p.stock <= 0) return false;

    // 5. Genuine OEM
    if (genuineOnly && !p.badge?.includes('OEM')) return false;

    // 6. Search Query (name, OEM number, compatible cars)
    if (searchQuery) {
      const matchName = p.name.toLowerCase().includes(searchQuery);
      const matchOem = p.oemNumber?.toLowerCase().includes(searchQuery);
      const matchModel = compatModels.some(m => m.toLowerCase().includes(searchQuery));
      const matchBrand = (p.brand || '').toLowerCase().includes(searchQuery);
      if (!matchName && !matchOem && !matchModel && !matchBrand) return false;
    }

    // 7. Price Ranges
    if (priceCheckboxes.length > 0) {
      const inAnyRange = priceCheckboxes.some(range => {
        const [min, max] = range.split('-').map(Number);
        return p.price >= min && p.price <= max;
      });
      if (!inAnyRange) return false;
    }

    return true;
  });

  // Sort
  if (sortMode === 'priceLow') {
    filtered.sort((a, b) => a.price - b.price);
  } else if (sortMode === 'priceHigh') {
    filtered.sort((a, b) => b.price - a.price);
  } else if (sortMode === 'rating') {
    filtered.sort((a, b) => b.rating - a.rating);
  }

  productCountNum.textContent = filtered.length;

  if (filtered.length === 0) {
    productsGrid.innerHTML = `
      <div style="grid-column: 1 / -1; text-align: center; padding: 60px 20px; background: var(--bg-card); border-radius: var(--radius-lg); border: 1px dashed var(--border-color);">
        <i class="fa-solid fa-car-tunnel" style="font-size: 3rem; color: var(--text-muted); margin-bottom: 14px;"></i>
        <h3 style="color: var(--text-heading); margin-bottom: 8px;">No Auto Parts Found</h3>
        <p style="color: var(--text-muted); font-size: 0.9rem; max-width: 480px; margin: 0 auto 18px;">
          Try clearing your search query, price filters, or vehicle filter to see all available parts.
        </p>
        <button id="noPartsResetBtn" class="action-btn" style="margin: 0 auto; background: var(--primary); color: white; border: none;">
          Reset All Filters
        </button>
      </div>
    `;
    document.getElementById('noPartsResetBtn')?.addEventListener('click', resetAllFilters);
    return;
  }

  const fallbackImg = 'https://images.unsplash.com/photo-1486006920555-c77dce18193b?auto=format&fit=crop&w=600&q=80';

  productsGrid.innerHTML = filtered.map(p => {
    const mrpVal = p.mrp && p.mrp > p.price ? p.mrp : Math.round(p.price * 1.25);
    const discountPercent = mrpVal > p.price ? Math.round(((mrpVal - p.price) / mrpVal) * 100) : 0;
    const compatList = Array.isArray(p.compatibleModels) && p.compatibleModels.length > 0
      ? p.compatibleModels.slice(0, 3).join(', ')
      : (p.brand || 'Universal Fit');
    const stockStatus = p.stock > 0 
      ? `<span class="stock-pill"><i class="fa-solid fa-check"></i> ${p.stock} in stock</span>`
      : `<span class="stock-pill" style="color: #ef4444;"><i class="fa-solid fa-xmark"></i> Out of stock</span>`;

    const isSaved = wishlist.includes(p.id);
    return `
      <div class="product-card">
        <div class="product-image-wrap">
          <a href="product.html?id=${encodeURIComponent(p.id)}" style="display:block; width:100%; height:100%;">
            <img src="${p.image || fallbackImg}" alt="${escapeHtml(p.name)}" loading="lazy" decoding="async" onerror="this.onerror=null;this.src='${fallbackImg}';">
          </a>
          <div class="product-badge-float">
            <span class="badge badge-orange">${p.badge || 'Verified OEM'}</span>
          </div>
          <button type="button" class="card-wishlist-btn ${isSaved ? 'saved' : ''}" onclick="window.toggleCardWishlist('${p.id}')" title="Save to Wishlist">
            <i class="${isSaved ? 'fa-solid' : 'fa-regular'} fa-heart"></i>
          </button>
          ${stockStatus}
        </div>
        <div class="product-info">
          <div class="product-oem-tag">OEM: ${p.oemNumber || 'OEM-GEN'}</div>
          <a href="product.html?id=${encodeURIComponent(p.id)}" style="text-decoration:none;">
            <h3 class="product-name" title="${p.name}">${p.name}</h3>
          </a>
          
          <div class="compatible-cars-pill">
            <i class="fa-solid fa-car-side"></i> Fits: ${compatList}
          </div>

          <div class="rating-row">
            <span class="stars"><i class="fa-solid fa-star"></i> ${p.rating || 4.8}</span>
            <span class="reviews-num">(${p.reviewsCount || 12} reviews)</span>
          </div>

          <div class="price-row">
            <span class="current-price">₹${p.price.toLocaleString('en-IN')}</span>
            <span class="mrp-price">₹${mrpVal.toLocaleString('en-IN')}</span>
            ${discountPercent > 0 ? `<span class="discount-tag">${discountPercent}% OFF</span>` : ''}
          </div>

          <div class="card-actions">
            <button class="btn-add-cart" onclick="window.addToCart('${p.id}')">
              <i class="fa-solid fa-cart-plus"></i> Add
            </button>
            <button class="btn-buy-now" onclick="window.buyNow('${p.id}')">
              <i class="fa-solid fa-bolt"></i> Buy Now
            </button>
          </div>
        </div>
      </div>
    `;
  }).join('');
}

function resetAllFilters() {
  activeCategory = 'all';
  activeSubcategory = null;
  wishlistOnly = false;
  activeBrand = null;
  activeVehicle = null;
  globalSearchInput.value = '';
  searchCategorySelect.value = 'all';
  filterInStockOnly.checked = true;
  filterGenuineOEM.checked = false;
  document.querySelectorAll('input[name="priceRange"]').forEach(cb => cb.checked = false);
  updateWishlistUI();
  setVehicleFilter(null);
  renderCategories();
  renderBrands();
  renderProducts();
}

/* ================= CART MANAGEMENT ================= */
window.addToCart = function(productId) {
  const product = products.find(p => p.id === productId);
  if (!product || product.stock <= 0) {
    alert('Sorry, this part is currently out of stock!');
    return false;
  }

  const existing = cart.find(item => item.id === productId);
  if (existing) {
    if (existing.quantity >= product.stock) {
      alert(`Only ${product.stock} units available in stock!`);
      return false;
    }
    existing.quantity += 1;
  } else {
    cart.push({
      id: product.id,
      name: product.name,
      price: product.price,
      image: product.image,
      oemNumber: product.oemNumber,
      quantity: 1
    });
  }

  saveCart();
  updateCartUI();
  openCartDrawer();
  trackTelemetry('cart_add');
  trackEcommerceEvent('add_to_cart', {
    currency: 'INR',
    value: product.price,
    items: [{ item_id: product.id, item_name: product.name, price: product.price, quantity: 1 }]
  });
  return true;
};

window.buyNow = function(productId) {
  const added = window.addToCart(productId);
  if (added) {
    openCheckoutModal();
  }
};

window.updateCartQty = function(productId, delta) {
  const item = cart.find(i => i.id === productId);
  if (!item) return;
  const prod = products.find(p => p.id === productId);

  item.quantity += delta;
  if (item.quantity <= 0) {
    cart = cart.filter(i => i.id !== productId);
  } else if (prod && item.quantity > prod.stock) {
    item.quantity = prod.stock;
    alert(`Maximum available stock reached (${prod.stock} units)`);
  }

  saveCart();
  updateCartUI();
};

window.removeFromCart = function(productId) {
  cart = cart.filter(i => i.id !== productId);
  saveCart();
  updateCartUI();
};

function updateCartUI() {
  const totalCount = cart.reduce((sum, item) => sum + item.quantity, 0);
  cartCountBadge.textContent = totalCount;
  cartHeaderCount.textContent = totalCount;

  if (cart.length === 0) {
    cartItemsList.innerHTML = `
      <div style="text-align: center; padding: 40px 10px; color: var(--text-muted);">
        <i class="fa-solid fa-cart-shopping" style="font-size: 2.5rem; margin-bottom: 12px; display: block; opacity: 0.4;"></i>
        <h4 style="color: var(--text-heading); margin-bottom: 6px;">Your Cart is Empty</h4>
        <p style="font-size: 0.85rem;">Find auto parts for your car and add them here.</p>
      </div>
    `;
    cartSubtotal.textContent = '₹0';
    cartTax.textContent = '₹0';
    cartGrandTotal.textContent = '₹0';
    proceedToCheckoutBtn.disabled = true;
    proceedToCheckoutBtn.style.opacity = '0.5';
    return;
  }

  proceedToCheckoutBtn.disabled = false;
  proceedToCheckoutBtn.style.opacity = '1';

  let subtotal = 0;
  cartItemsList.innerHTML = cart.map(item => {
    const itemTotal = item.price * item.quantity;
    subtotal += itemTotal;
    return `
      <div class="cart-item">
        <img src="${item.image}" alt="${item.name}">
        <div>
          <div class="cart-item-title">${item.name}</div>
          <div class="cart-item-price">₹${item.price.toLocaleString('en-IN')}</div>
        </div>
        <div style="display: flex; flex-direction: column; align-items: flex-end; gap: 6px;">
          <button class="remove-cart-item" onclick="window.removeFromCart('${item.id}')" title="Remove">
            <i class="fa-solid fa-trash"></i>
          </button>
          <div class="qty-control">
            <button class="qty-btn" onclick="window.updateCartQty('${item.id}', -1)">-</button>
            <span class="qty-num">${item.quantity}</span>
            <button class="qty-btn" onclick="window.updateCartQty('${item.id}', 1)">+</button>
          </div>
        </div>
      </div>
    `;
  }).join('');

  // Re-calculate coupon if active
  let discountAmt = 0;
  const discountRow = document.getElementById('cartDiscountRow');
  const couponLabel = document.getElementById('cartCouponCodeLabel');
  const discountAmtEl = document.getElementById('cartDiscountAmount');

  if (activeCoupon && activeCoupon.code) {
    const check = validateCoupon(activeCoupon.code, subtotal);
    if (check.valid) {
      discountAmt = check.discount;
      activeCoupon.discount = discountAmt;
      if (discountRow) discountRow.style.display = 'flex';
      if (couponLabel) couponLabel.textContent = activeCoupon.code;
      if (discountAmtEl) discountAmtEl.textContent = `-₹${discountAmt.toLocaleString('en-IN')}`;
    } else {
      activeCoupon = null;
      if (discountRow) discountRow.style.display = 'none';
    }
  } else if (discountRow) {
    discountRow.style.display = 'none';
  }

  const afterDiscount = Math.max(0, subtotal - discountAmt);
  const shippingAmt = calculateShippingCharge(afterDiscount);
  const finalTotal = afterDiscount + shippingAmt;
  // GST (18% included)
  const gstAmount = Math.round((finalTotal * 18) / 118);
  cartSubtotal.textContent = `₹${subtotal.toLocaleString('en-IN')}`;
  const shipEl = document.getElementById('cartShipping');
  if (shipEl) {
    shipEl.textContent = shippingAmt === 0 ? 'FREE' : `₹${shippingAmt}`;
    shipEl.style.color = shippingAmt === 0 ? 'var(--accent-green)' : 'var(--text-heading)';
  }
  cartTax.textContent = `₹${gstAmount.toLocaleString('en-IN')}`;
  cartGrandTotal.textContent = `₹${finalTotal.toLocaleString('en-IN')}`;
}

function openCartDrawer() {
  cartDrawer.classList.add('open');
  cartDrawerOverlay.classList.add('open');
}

function closeCartDrawer() {
  cartDrawer.classList.remove('open');
  cartDrawerOverlay.classList.remove('open');
}

/* ================= CHECKOUT & PAYMENT MODAL ================= */
function openCheckoutModal() {
  closeCartDrawer();
  if (cart.length === 0) {
    alert('Your cart is empty!');
    return;
  }

  const subtotal = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
  const discountAmt = activeCoupon ? activeCoupon.discount : 0;
  const afterDiscount = Math.max(0, subtotal - discountAmt);
  const shippingAmt = calculateShippingCharge(afterDiscount);
  const grandTotal = afterDiscount + shippingAmt;
  upiPayableAmount.textContent = `₹${grandTotal.toLocaleString('en-IN')}`;
  trackEcommerceEvent('begin_checkout', { currency: 'INR', value: grandTotal });

  // Pre-fill logged-in customer details & saved addresses
  const activeUser = getActiveCustomer();
  const savedAddrWrap = document.getElementById('savedAddrSelectWrap');
  const savedAddrSel = document.getElementById('savedAddrSelect');
  if (activeUser) {
    const nameEl = document.getElementById('custName');
    const phoneEl = document.getElementById('custPhone');
    if (nameEl && !nameEl.value) nameEl.value = activeUser.name || '';
    if (phoneEl && !phoneEl.value) phoneEl.value = activeUser.phone || '';

    const addrs = activeUser.savedAddresses || [];
    if (addrs.length > 0 && savedAddrWrap && savedAddrSel) {
      savedAddrWrap.style.display = 'block';
      savedAddrSel.innerHTML = '<option value="">-- Choose a saved address --</option>' +
        addrs.map((a, idx) => `<option value="${idx}">${a.label}: ${a.address}, ${a.city} (${a.pincode})</option>`).join('');
      savedAddrSel.onchange = () => {
        const chosen = addrs[savedAddrSel.value];
        if (!chosen) return;
        document.getElementById('custName').value = chosen.name || '';
        document.getElementById('custPhone').value = chosen.phone || '';
        document.getElementById('custAddress').value = chosen.address || '';
        document.getElementById('custCity').value = chosen.city || '';
        document.getElementById('custPincode').value = chosen.pincode || '';
      };
    } else if (savedAddrWrap) {
      savedAddrWrap.style.display = 'none';
    }
  } else if (savedAddrWrap) {
    savedAddrWrap.style.display = 'none';
  }

  // Generate Real Interactive UPI QR Code
  // Standard Indian NPCI UPI URI Scheme
  const upiUri = `upi://pay?pa=xeroparts@upi&pn=XeroPartsIndia&am=${grandTotal}&cu=INR&tn=AutoPartsOrder`;
  const qrUrl = `https://api.qrserver.com/v1/create-qr-code/?size=220x220&data=${encodeURIComponent(upiUri)}`;
  dynamicUpiQrImg.src = qrUrl;

  checkoutModal.classList.add('open');
}

function closeCheckoutModal() {
  checkoutModal.classList.remove('open');
}

/* ================= ORDER SUBMISSION & WHATSAPP DISPATCH ================= */
function handleOrderPlacement() {
  const name = document.getElementById('custName').value.trim();
  const rawPhone = document.getElementById('custPhone').value.trim();
  const cleanPhone = rawPhone.replace(/[\s\-\+]/g, '').replace(/^91(?=\d{10}$)/, '');
  const address = document.getElementById('custAddress').value.trim();
  const city = document.getElementById('custCity').value.trim();
  const pincode = document.getElementById('custPincode').value.trim();

  if (!name || !cleanPhone || !address || !city || !pincode) {
    alert('Please enter your complete shipping & contact details.');
    return;
  }

  if (!/^[6-9]\d{9}$/.test(cleanPhone)) {
    alert('Please enter a valid 10-digit Indian WhatsApp mobile number.');
    return;
  }

  if (!/^\d{6}$/.test(pincode)) {
    alert('Please enter a valid 6-digit Indian pincode.');
    return;
  }

  const orderId = '#XP-' + Math.floor(100000 + Math.random() * 900000);
  const subtotal = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
  const discountAmt = activeCoupon ? activeCoupon.discount : 0;
  const afterDiscount = Math.max(0, subtotal - discountAmt);
  const shippingAmt = calculateShippingCharge(afterDiscount);
  const grandTotal = afterDiscount + shippingAmt;
  const activeUser = getActiveCustomer();
  const vehicleText = activeVehicle ? `${activeVehicle.brand} ${activeVehicle.model} (${activeVehicle.plate || activeVehicle.year})` : 'Standard Customer Vehicle';

  let paymentDetailText = selectedPaymentMethod.toUpperCase();
  if (selectedPaymentMethod === 'netbanking') {
    const bankName = document.getElementById('netbankingBankSelect')?.value || 'Net Banking';
    paymentDetailText = `NETBANKING (${bankName})`;
  }

  // Construct structured WhatsApp message for Owner & Team
  let itemsText = cart.map(i => `• ${i.name} (Qty: ${i.quantity}) - ₹${(i.price * i.quantity).toLocaleString('en-IN')}`).join('\n');
  
  const whatsappMessage = 
`🚗 *NEW ORDER RECEIVED - XEROPARTS* 🚗
-----------------------------------
📦 *Order ID:* ${orderId}
👤 *Customer:* ${name}
📞 *Phone:* ${cleanPhone}
🚘 *Vehicle:* ${vehicleText}
📍 *Delivery Address:* ${address}, ${city} - ${pincode}
-----------------------------------
🛒 *Parts Ordered:*
${itemsText}
-----------------------------------
💰 *Grand Total:* ₹${grandTotal.toLocaleString('en-IN')}
💳 *Payment Mode:* ${paymentDetailText} (Safe Verified)
⏰ *Order Time:* ${new Date().toLocaleString('en-IN')}
-----------------------------------
*XeroParts Automation Team Notification*`;

  const encodedMsg = encodeURIComponent(whatsappMessage);
  const whatsappUrl = `https://wa.me/${OWNER_WHATSAPP_NUMBER}?text=${encodedMsg}`;

  // Deduct inventory stock
  cart.forEach(cartItem => {
    const prod = products.find(p => p.id === cartItem.id);
    if (prod) {
      prod.stock = Math.max(0, prod.stock - cartItem.quantity);
    }
  });
  saveProducts();

  // Save order to history
  const newOrder = {
    id: orderId,
    customerId: activeUser ? activeUser.id : null,
    customerName: name,
    phone: cleanPhone,
    address,
    city,
    pincode,
    vehicle: vehicleText,
    items: [...cart],
    subtotal: subtotal,
    discount: discountAmt,
    shipping: shippingAmt,
    couponCode: activeCoupon ? activeCoupon.code : null,
    total: grandTotal,
    status: 'Confirmed',
    paymentMethod: selectedPaymentMethod,
    whatsappLink: whatsappUrl,
    timestamp: Date.now()
  };
  saveOrder(newOrder);
  trackEcommerceEvent('purchase', {
    transaction_id: orderId,
    currency: 'INR',
    value: grandTotal,
    shipping: shippingAmt
  });
  activeCoupon = null;

  // Clear cart
  cart = [];
  saveCart();
  updateCartUI();
  closeCheckoutModal();

  // Congratulate customer & trigger WhatsApp Dispatch
  alert(`🎉 Thank you, ${name}! Your order ${orderId} has been confirmed.\n\nOpening WhatsApp now to notify the fulfillment team...`);
  window.open(whatsappUrl, '_blank');

  // Re-render
  renderProducts();
}

/* ================= EVENT LISTENERS ================= */
function setupEventListeners() {
  // Lookup Mode Tabs
  document.querySelectorAll('.lookup-tab-btn').forEach(btn => {
    btn.addEventListener('click', () => switchLookupTab(btn.dataset.lookupTab));
  });

  // Cascading Smart Vehicle Selector Form
  if (smartVehicleForm) {
    smartVehicleForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const brand = vehBrandSelect.value;
      const model = vehModelSelect.value;
      const year = parseInt(vehYearSelect.value, 10);
      const fuel = vehFuelSelect.value;
      const engine = vehEngineSelect.value;
      if (!brand || !model || !year || !fuel) {
        alert('Please select your Car Brand, Model, Year, and Fuel Type.');
        return;
      }
      setVehicleFilter({ brand, model, year, fuel, engine });
      document.getElementById('productsGrid')?.scrollIntoView({ behavior: 'smooth' });
    });
  }

  // Verified Plate / OEM lookup
  plateSearchForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const val = vehicleNumberInput.value.trim();
    if (!val) {
      alert('Please enter a verified vehicle registration number (e.g. MH 12 DE 4567) or OEM part number.');
      return;
    }
    const result = lookupVehiclePlate(val);
    if (!result) return;

    if (result.type === 'oem') {
      globalSearchInput.value = result.oemQuery;
      setVehicleFilter(null);
      document.getElementById('productsGrid')?.scrollIntoView({ behavior: 'smooth' });
    } else if (result.type === 'unverified') {
      const rtoNote = result.rtoState ? ` (${result.rtoState} RTO detected)` : '';
      alert(`Registration "${result.plate}"${rtoNote} is not in our verified offline plate registry yet.\n\nTo ensure 100% accurate fitment without guessing, please select your exact Brand, Model, Year & Fuel Type.`);
      switchLookupTab('smartSelector');
      vehBrandSelect?.focus();
    } else {
      setVehicleFilter(result);
      document.getElementById('productsGrid')?.scrollIntoView({ behavior: 'smooth' });
    }
  });

  // Sample plate buttons
  document.querySelectorAll('.sample-plate-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      const plate = btn.dataset.plate;
      const matched = lookupVehiclePlate(plate);
      if (matched) setVehicleFilter(matched);
    });
  });

  // Clear vehicle filter
  clearVehicleBtn.addEventListener('click', () => {
    setVehicleFilter(null);
  });

  // Search input & category
  searchSubmitBtn.addEventListener('click', () => {
    const q = (globalSearchInput.value || '').trim();
    if (q) trackTelemetry('search', q);
    renderProducts();
  });
  globalSearchInput.addEventListener('keyup', (e) => {
    if (e.key === 'Enter') {
      const q = (globalSearchInput.value || '').trim();
      if (q) trackTelemetry('search', q);
      renderProducts();
    }
  });
  globalSearchInput.addEventListener('input', () => {
    renderProducts();
  });
  searchCategorySelect.addEventListener('change', (e) => {
    activeCategory = e.target.value;
    renderCategories();
    renderProducts();
  });

  sortSelect.addEventListener('change', renderProducts);
  resetFiltersBtn.addEventListener('click', resetAllFilters);
  filterInStockOnly.addEventListener('change', renderProducts);
  filterGenuineOEM.addEventListener('change', renderProducts);
  document.querySelectorAll('input[name="priceRange"]').forEach(cb => {
    cb.addEventListener('change', renderProducts);
  });

  // Cart Drawer & Wishlist Toggle
  const wishlistToggleBtn = document.getElementById('wishlistToggleBtn');
  if (wishlistToggleBtn) {
    wishlistToggleBtn.addEventListener('click', () => {
      wishlistOnly = !wishlistOnly;
      updateWishlistUI();
      renderProducts();
      document.getElementById('productsGrid')?.scrollIntoView({ behavior: 'smooth' });
    });
  }
  cartDrawerOpenBtn.addEventListener('click', openCartDrawer);
  closeCartDrawerBtn.addEventListener('click', closeCartDrawer);
  cartDrawerOverlay.addEventListener('click', closeCartDrawer);
  proceedToCheckoutBtn.addEventListener('click', openCheckoutModal);

  // Coupon Apply
  const applyCouponBtn = document.getElementById('applyCouponBtn');
  if (applyCouponBtn) {
    applyCouponBtn.addEventListener('click', () => {
      const code = document.getElementById('couponCodeInput')?.value || '';
      const subtotal = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
      const res = validateCoupon(code, subtotal);
      const msgEl = document.getElementById('couponStatusMsg');
      if (msgEl) {
        msgEl.style.display = 'block';
        msgEl.style.color = res.valid ? '#10b981' : '#ef4444';
        msgEl.textContent = res.message;
      }
      if (res.valid) {
        activeCoupon = { code: res.code, discount: res.discount };
      } else {
        activeCoupon = null;
      }
      updateCartUI();
    });
  }

  // Checkout Modal
  closeCheckoutModalBtn.addEventListener('click', closeCheckoutModal);
  checkoutModal.addEventListener('click', (e) => {
    if (e.target === checkoutModal) closeCheckoutModal();
  });

  // Mobile/Tablet Filter Drawer
  const filterSidebar = document.getElementById('filterSidebar');
  const mobileFilterOpenBtn = document.getElementById('mobileFilterOpenBtn');
  const mobileFilterCloseBtn = document.getElementById('mobileFilterCloseBtn');

  if (mobileFilterOpenBtn && filterSidebar) {
    mobileFilterOpenBtn.addEventListener('click', () => {
      filterSidebar.classList.add('mobile-open');
      document.body.style.overflow = 'hidden';
    });
  }
  if (mobileFilterCloseBtn && filterSidebar) {
    mobileFilterCloseBtn.addEventListener('click', () => {
      filterSidebar.classList.remove('mobile-open');
      document.body.style.overflow = '';
    });
  }

  // Footer Brand & Category Quick Links
  document.querySelectorAll('.footer-brand-link').forEach(link => {
    link.addEventListener('click', (e) => {
      e.preventDefault();
      activeBrand = link.dataset.brand || null;
      renderBrands();
      renderProducts();
      document.getElementById('productsGrid')?.scrollIntoView({ behavior: 'smooth' });
    });
  });

  document.querySelectorAll('.footer-cat-link').forEach(link => {
    link.addEventListener('click', (e) => {
      e.preventDefault();
      activeCategory = link.dataset.cat || 'all';
      searchCategorySelect.value = activeCategory;
      renderCategories();
      renderProducts();
      document.getElementById('productsGrid')?.scrollIntoView({ behavior: 'smooth' });
    });
  });

  // Escape key closes modals & drawers
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      closeCartDrawer();
      closeCheckoutModal();
      if (filterSidebar?.classList.contains('mobile-open')) {
        filterSidebar.classList.remove('mobile-open');
        document.body.style.overflow = '';
      }
    }
  });

  // Payment method selection tabs
  document.querySelectorAll('.pay-tab').forEach(tab => {
    tab.addEventListener('click', () => {
      document.querySelectorAll('.pay-tab').forEach(t => t.classList.remove('active'));
      tab.classList.add('active');
      selectedPaymentMethod = tab.dataset.method;

      document.getElementById('payScreenUPI').style.display = selectedPaymentMethod === 'upi' ? 'block' : 'none';
      document.getElementById('payScreenCard').style.display = selectedPaymentMethod === 'card' ? 'block' : 'none';
      const nbScreen = document.getElementById('payScreenNetbanking');
      if (nbScreen) nbScreen.style.display = selectedPaymentMethod === 'netbanking' ? 'block' : 'none';
      document.getElementById('payScreenCOD').style.display = selectedPaymentMethod === 'cod' ? 'block' : 'none';
    });
  });

  // Confirm Order Button
  confirmOrderBtn.addEventListener('click', handleOrderPlacement);

  homeLogo.addEventListener('click', (e) => {
    e.preventDefault();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
}

// Bootstrap Application
function init() {
  applySiteCmsConfig();
  initGoogleTracking();
  loadData();
  initSmartVehicleSelector();
  renderCategories();
  renderPartsMakersMarquee();
  renderBrands();
  renderProducts();
  updateCartUI();
  updateWishlistUI();
  setupEventListeners();

  // Update header account label if logged in
  const activeUser = getActiveCustomer();
  const accLabel = document.getElementById('accountHeaderLabel');
  if (activeUser && accLabel) {
    accLabel.textContent = activeUser.name.split(' ')[0];
  }

  // Deep-link actions from product.html or account.html
  const params = new URLSearchParams(window.location.search);
  const pBrand = params.get('brand');
  const pModel = params.get('model');
  const pYear = params.get('year');
  const pFuel = params.get('fuel');
  if (pBrand && pModel) {
    setVehicleFilter({ brand: pBrand, model: pModel, year: pYear ? parseInt(pYear, 10) : null, fuel: pFuel || null });
  }
  if (params.get('checkout') === '1') {
    openCheckoutModal();
  } else if (params.get('openCart') === '1') {
    openCartDrawer();
  }
}

window.addEventListener('DOMContentLoaded', init);

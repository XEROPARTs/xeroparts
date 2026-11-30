/* ==========================================================================
   XEROPARTS - OWNER STUDIO CONTROLLER
   Private & Password Protected Admin System
   ========================================================================== */

import { INITIAL_PRODUCTS, INITIAL_BRANDS, CATEGORIES } from '../js/data.js';
import { buildShiprocketOrderPayload, escapeHtml } from '../js/tracking.js';
import { getPartsMakers, savePartsMakers, getCarBrandsStrip, saveCarBrandsStrip } from '../js/manufacturers.js';

// Default Master Password Hash for "XeroParts@2026"
const DEFAULT_PASS_HASH = "d440aad52ddbc6d945490f2bdfb39dcc72e66f6fdd78dc9ea1ae9297bfa506ba";
const STORAGE_ADMIN_HASH = 'xp_admin_hash';
const STORAGE_ADMIN_SESSION = 'xp_admin_auth_session';
const STORAGE_PRODUCTS = 'xeroparts_products_v1';
const STORAGE_PAGES = 'xeroparts_dynamic_pages_v1';
const STORAGE_ORDERS = 'xeroparts_orders_v1';
const STORAGE_CUSTOMERS = 'xeroparts_customers_v1';
const STORAGE_ANALYTICS = 'xeroparts_analytics_v1';
const STORAGE_SITE_CONFIG = 'xeroparts_site_config_v1';

// Initial Sample Dynamic Pages
const INITIAL_PAGES = [
  {
    id: 'page_1',
    title: 'Warranty & Guaranteed Fitment Policy',
    slug: 'warranty-policy',
    tagline: '100% Peace of mind on every OEM & OES spare part purchased',
    metaDesc: 'Official warranty and return guidelines for all XeroParts automotive spares across India.',
    content: `
      <h2>100% Genuine Auto Parts & Manufacturer Warranty</h2>
      <p>At XeroParts, every spare part is sourced directly from certified OEM (Original Equipment Manufacturer) and Tier-1 OES facilities. All items undergo rigorous laboratory checks for thermal stability and mechanical tolerances before dispatch.</p>
      
      <div style="background: rgba(16, 185, 129, 0.1); border-left: 4px solid #10b981; padding: 16px; margin: 20px 0; border-radius: 6px;">
        <h4 style="color: #10b981; margin-bottom: 6px;">10-Day Hassle-Free Replacement Guarantee</h4>
        <p style="margin: 0;">If the received part does not match your vehicle chassis or has any transit defect, simply initiate a WhatsApp return request within 10 days for instant doorstep pickup.</p>
      </div>

      <h3>Warranty Coverage Breakdown</h3>
      <ul>
        <li><strong>Braking Systems (Brake Pads & Rotors):</strong> 1 Year or 20,000 Kilometers</li>
        <li><strong>Clutch Assembly & Flywheels:</strong> 2 Years Full Replacement Warranty</li>
        <li><strong>Suspension & Shock Absorbers:</strong> 2 Years / 40,000 Kilometers on Indian terrain</li>
        <li><strong>Automotive Batteries:</strong> Up to 60 Months Nationwide Pro-Rata Warranty</li>
      </ul>
    `,
    showInNav: true,
    updatedAt: Date.now()
  },
  {
    id: 'page_2',
    title: 'Pan-India Garage & Fitment Network',
    slug: 'garage-network',
    tagline: 'Get your parts professionally installed at 1,500+ verified partner workshops',
    metaDesc: 'Discover authorized workshop mechanics and garages near you for XeroParts installation.',
    content: `
      <h2>Certified Mechanic Network Near You</h2>
      <p>Don't want to install parts yourself? XeroParts has partnered with over 1,500 Multi-Brand Certified Workshops across Mumbai, Delhi NCR, Bangalore, Pune, Hyderabad, Chennai, Kolkata, and tier-2 hubs.</p>
      
      <div style="background: rgba(229, 9, 20, 0.1); border-left: 4px solid var(--primary); padding: 16px; margin: 20px 0; border-radius: 6px;">
        <h4 style="color: var(--primary); margin-bottom: 6px;">Standardized Labor Charges</h4>
        <p style="margin: 0;">No surprise bills or inflated labor quotes. All partner garages follow XeroParts standardized rate cards for brake pad fitment, clutch overhaul, and suspension servicing.</p>
      </div>

      <h3>How to Book Installation:</h3>
      <ol>
        <li>Order your required spare part on XeroParts.</li>
        <li>Check the "Installation Required" box or inform our support team on WhatsApp.</li>
        <li>Choose your nearest certified garage and slot time.</li>
      </ol>
    `,
    showInNav: true,
    updatedAt: Date.now()
  }
];

// Helper: SHA-256 Hasher using Web Crypto API
async function sha256(message) {
  const msgBuffer = new TextEncoder().encode(message);
  const hashBuffer = await crypto.subtle.digest('SHA-256', msgBuffer);
  const hashArray = Array.from(new Uint8Array(hashBuffer));
  return hashArray.map(b => b.toString(16).padStart(2, '0')).join('');
}

// State
let products = [];
let pages = [];

// DOM Elements
const authScreen = document.getElementById('authScreen');
const loginForm = document.getElementById('loginForm');
const adminPasswordInput = document.getElementById('adminPasswordInput');
const togglePwdVisibility = document.getElementById('togglePwdVisibility');
const pwdEyeIcon = document.getElementById('pwdEyeIcon');
const authErrorMsg = document.getElementById('authErrorMsg');
const logoutBtn = document.getElementById('logoutBtn');

// Navigation Tabs
const navTabs = document.querySelectorAll('.admin-nav-tab');
const viewPanels = {
  viewProducts: document.getElementById('viewProducts'),
  viewOrders: document.getElementById('viewOrders'),
  viewAnalytics: document.getElementById('viewAnalytics'),
  viewCustomers: document.getElementById('viewCustomers'),
  viewCms: document.getElementById('viewCms'),
  viewLogos: document.getElementById('viewLogos'),
  viewPages: document.getElementById('viewPages'),
  viewSync: document.getElementById('viewSync'),
  viewSecurity: document.getElementById('viewSecurity')
};

// ================= 1. AUTHENTICATION CONTROLLER =================
function checkAuth() {
  const sessionToken = sessionStorage.getItem(STORAGE_ADMIN_SESSION);
  if (sessionToken) {
    const loginTime = parseInt(sessionToken, 10);
    // 30 minute inactivity timeout
    if (Date.now() - loginTime < 30 * 60 * 1000) {
      authScreen.style.display = 'none';
      sessionStorage.setItem(STORAGE_ADMIN_SESSION, Date.now().toString());
      return true;
    }
  }
  authScreen.style.display = 'flex';
  return false;
}

async function handleLogin(e) {
  e.preventDefault();
  const enteredPass = adminPasswordInput.value.trim();
  const enteredHash = await sha256(enteredPass);
  const storedHash = localStorage.getItem(STORAGE_ADMIN_HASH) || DEFAULT_PASS_HASH;

  if (enteredHash === storedHash) {
    sessionStorage.setItem(STORAGE_ADMIN_SESSION, Date.now().toString());
    authScreen.style.display = 'none';
    authErrorMsg.style.display = 'none';
    adminPasswordInput.value = '';
    loadData();
    renderAll();
  } else {
    authErrorMsg.style.display = 'block';
    adminPasswordInput.value = '';
    adminPasswordInput.focus();
  }
}

function handleLogout() {
  sessionStorage.removeItem(STORAGE_ADMIN_SESSION);
  authScreen.style.display = 'flex';
  adminPasswordInput.value = '';
}

// Password toggle
togglePwdVisibility.addEventListener('click', () => {
  const isPass = adminPasswordInput.type === 'password';
  adminPasswordInput.type = isPass ? 'text' : 'password';
  pwdEyeIcon.className = isPass ? 'fa-solid fa-eye-slash' : 'fa-solid fa-eye';
});

// Change Password Form
const changePasswordForm = document.getElementById('changePasswordForm');
changePasswordForm.addEventListener('submit', async (e) => {
  e.preventDefault();
  const curr = document.getElementById('currPwdInput').value.trim();
  const newPwd = document.getElementById('newPwdInput').value.trim();
  const confirmPwd = document.getElementById('confirmNewPwdInput').value.trim();

  const currHash = await sha256(curr);
  const storedHash = localStorage.getItem(STORAGE_ADMIN_HASH) || DEFAULT_PASS_HASH;

  if (currHash !== storedHash) {
    alert('Current password is incorrect.');
    return;
  }
  if (newPwd !== confirmPwd) {
    alert('New passwords do not match.');
    return;
  }

  const newHash = await sha256(newPwd);
  localStorage.setItem(STORAGE_ADMIN_HASH, newHash);
  changePasswordForm.reset();
  alert('Success! Master Admin Password has been updated.');
});

// ================= 2. DATA LOAD & SAVE =================
function loadData() {
  const savedProds = localStorage.getItem(STORAGE_PRODUCTS);
  if (savedProds) {
    try { products = JSON.parse(savedProds); } catch (e) { products = [...INITIAL_PRODUCTS]; }
  } else {
    products = [...INITIAL_PRODUCTS];
    saveProducts();
  }

  const savedPages = localStorage.getItem(STORAGE_PAGES);
  if (savedPages) {
    try { pages = JSON.parse(savedPages); } catch (e) { pages = [...INITIAL_PAGES]; }
  } else {
    pages = [...INITIAL_PAGES];
    savePages();
  }
}

function saveProducts() {
  localStorage.setItem(STORAGE_PRODUCTS, JSON.stringify(products));
}

function savePages() {
  localStorage.setItem(STORAGE_PAGES, JSON.stringify(pages));
}

// ================= 3. RENDER PRODUCTS & PRICING =================
function renderProducts() {
  const tbody = document.getElementById('adminProductsTbody');
  const searchFilter = (document.getElementById('productSearchFilter').value || '').trim().toLowerCase();
  const catFilter = document.getElementById('filterCategoryAdmin').value;

  // Filter
  const filtered = products.filter(p => {
    if (catFilter !== 'all' && p.category !== catFilter) return false;
    if (searchFilter) {
      const matchName = p.name.toLowerCase().includes(searchFilter);
      const matchOem = p.oemNumber?.toLowerCase().includes(searchFilter);
      const matchBrand = p.brand.toLowerCase().includes(searchFilter);
      const matchModel = p.compatibleModels.some(m => m.toLowerCase().includes(searchFilter));
      if (!matchName && !matchOem && !matchBrand && !matchModel) return false;
    }
    return true;
  });

  // Calculate Metrics
  let totalUnits = 0;
  let totalCost = 0;
  let totalRevenue = 0;
  let lowStockCount = 0;

  products.forEach(p => {
    totalUnits += (p.stock || 0);
    totalRevenue += (p.price * (p.stock || 0));
    totalCost += ((p.costPrice || p.price * 0.7) * (p.stock || 0));
    if (p.stock <= 5) lowStockCount++;
  });

  const avgMargin = totalRevenue > 0 ? (((totalRevenue - totalCost) / totalRevenue) * 100).toFixed(1) : 0;

  document.getElementById('adminTotalProds').textContent = products.length;
  document.getElementById('adminTotalUnits').textContent = `${totalUnits} Units`;
  document.getElementById('adminAvgMargin').textContent = `${avgMargin}%`;
  document.getElementById('adminCatalogValue').textContent = `₹${totalRevenue.toLocaleString('en-IN')}`;

  const alertElem = document.getElementById('adminLowStockAlert');
  if (lowStockCount > 0) {
    alertElem.innerHTML = `<span style="color: #ef4444;"><i class="fa-solid fa-triangle-exclamation"></i> ${lowStockCount} Parts Low in Stock</span>`;
  } else {
    alertElem.innerHTML = `<span style="color: #10b981;"><i class="fa-solid fa-check"></i> All Stock Levels Healthy</span>`;
  }

  // Render Table
  if (filtered.length === 0) {
    tbody.innerHTML = `<tr><td colspan="8" style="text-align: center; padding: 40px; color: var(--text-muted);">No products match your search.</td></tr>`;
    return;
  }

  tbody.innerHTML = filtered.map(p => {
    const cp = p.costPrice || Math.round(p.price * 0.7);
    const grossProfit = p.price - cp;
    const margin = ((grossProfit / p.price) * 100).toFixed(1);
    const stockBadge = p.stock <= 5 
      ? `<span class="badge badge-red">${p.stock} (Low)</span>` 
      : `<span class="badge badge-green">${p.stock}</span>`;

    return `
      <tr>
        <td>
          <div style="display: flex; align-items: center; gap: 12px;">
            <img src="${p.image}" alt="${p.name}" style="width: 48px; height: 48px; border-radius: 6px; object-fit: cover; flex-shrink: 0; border: 1px solid var(--border-color);">
            <div>
              <div style="font-weight: 700; color: var(--text-heading); font-size: 0.9rem;">${p.name}</div>
              <span class="badge badge-orange" style="font-size: 0.68rem;">${p.badge || p.brand}</span>
            </div>
          </div>
        </td>
        <td>
          <div style="font-family: monospace; color: #38bdf8; font-weight: bold; font-size: 0.8rem;">${p.oemNumber || 'OEM-GEN'}</div>
          <div style="font-size: 0.75rem; color: var(--text-muted);">Fits: ${p.compatibleModels.slice(0, 2).join(', ')}...</div>
        </td>
        <td>
          <span style="color: var(--text-muted);">₹${cp.toLocaleString('en-IN')}</span>
        </td>
        <td>
          <span style="font-weight: 800; color: var(--text-heading);">₹${p.price.toLocaleString('en-IN')}</span>
        </td>
        <td>
          <span style="color: var(--text-muted); text-decoration: line-through;">₹${(p.mrp || Math.round(p.price * 1.3)).toLocaleString('en-IN')}</span>
        </td>
        <td>
          <span style="color: #10b981; font-weight: bold;">+₹${grossProfit} (${margin}%)</span>
        </td>
        <td>${stockBadge}</td>
        <td style="text-align: right;">
          <div style="display: inline-flex; gap: 6px;">
            <button class="action-btn" style="padding: 5px 10px; font-size: 0.78rem;" onclick="window.openEditProduct('${p.id}')" title="Edit Price, Image & Details">
              <i class="fa-solid fa-pen-to-square"></i> Edit
            </button>
            <button class="action-btn" style="padding: 5px 8px; font-size: 0.78rem; color: #ef4444;" onclick="window.deleteProduct('${p.id}')" title="Delete">
              <i class="fa-solid fa-trash"></i>
            </button>
          </div>
        </td>
      </tr>
    `;
  }).join('');
}

// ================= 4. PRODUCT MODAL (ADD / EDIT) =================
const productModal = document.getElementById('productModal');
const productModalTitle = document.getElementById('productModalTitle');
const productForm = document.getElementById('productForm');
const openAddProductModalBtn = document.getElementById('openAddProductModalBtn');
const closeProductModalBtn = document.getElementById('closeProductModalBtn');
const formImgPreview = document.getElementById('formImgPreview');
const prodImgUrl = document.getElementById('prodImgUrl');
const presetThumbs = document.querySelectorAll('.preset-img-thumb');

// Live Image URL Preview & Preset selection
prodImgUrl.addEventListener('input', () => {
  const url = prodImgUrl.value.trim();
  if (url) formImgPreview.src = url;
});
presetThumbs.forEach(thumb => {
  thumb.addEventListener('click', () => {
    presetThumbs.forEach(t => t.classList.remove('selected'));
    thumb.classList.add('selected');
    prodImgUrl.value = thumb.src;
    formImgPreview.src = thumb.src;
  });
});

openAddProductModalBtn.addEventListener('click', () => {
  productForm.reset();
  document.getElementById('editProductId').value = '';
  productModalTitle.innerHTML = `<i class="fa-solid fa-plus-circle text-orange"></i> Add New Product Listing`;
  formImgPreview.src = 'https://images.unsplash.com/photo-1600705722908-bab1e61c0b4d?auto=format&fit=crop&w=600&q=80';
  prodImgUrl.value = formImgPreview.src;
  productModal.classList.add('open');
});

closeProductModalBtn.addEventListener('click', () => {
  productModal.classList.remove('open');
});

window.openEditProduct = function(id) {
  const p = products.find(prod => prod.id === id);
  if (!p) return;

  document.getElementById('editProductId').value = p.id;
  document.getElementById('prodName').value = p.name;
  document.getElementById('prodCategory').value = p.category;
  document.getElementById('prodBrand').value = p.brand;
  document.getElementById('prodModels').value = (p.compatibleModels || []).join(', ');
  document.getElementById('prodOem').value = p.oemNumber || '';
  document.getElementById('prodSubcategory').value = p.subcategory || '';
  document.getElementById('prodManufacturer').value = p.manufacturer || '';
  document.getElementById('prodYears').value = Array.isArray(p.compatibleYears) ? `${p.compatibleYears[0]}-${p.compatibleYears[1]}` : '';
  document.getElementById('prodFuels').value = Array.isArray(p.compatibleFuels) ? p.compatibleFuels.join(', ') : '';
  document.getElementById('prodCost').value = p.costPrice || Math.round(p.price * 0.7);
  document.getElementById('prodPrice').value = p.price;
  document.getElementById('prodMrp').value = p.mrp || Math.round(p.price * 1.3);
  document.getElementById('prodStock').value = p.stock;
  document.getElementById('prodWarranty').value = p.warranty || '';
  document.getElementById('prodBadge').value = p.badge || '';
  document.getElementById('prodImgUrl').value = p.image;
  document.getElementById('formImgPreview').src = p.image;
  document.getElementById('prodDesc').value = p.description || '';

  productModalTitle.innerHTML = `<i class="fa-solid fa-pen-to-square text-orange"></i> Edit Product & Update Prices`;
  productModal.classList.add('open');
};

window.deleteProduct = function(id) {
  const p = products.find(prod => prod.id === id);
  if (!p) return;
  if (!confirm(`Are you sure you want to delete "${p.name}"?`)) return;

  products = products.filter(prod => prod.id !== id);
  saveProducts();
  renderProducts();
};

productForm.addEventListener('submit', (e) => {
  e.preventDefault();
  const editId = document.getElementById('editProductId').value;

  const cost = parseFloat(document.getElementById('prodCost').value) || 0;
  const price = parseFloat(document.getElementById('prodPrice').value) || 0;
  const mrp = parseFloat(document.getElementById('prodMrp').value) || Math.round(price * 1.3);
  const stock = parseInt(document.getElementById('prodStock').value) || 0;

  const rawYears = document.getElementById('prodYears').value.trim();
  let parsedYears = undefined;
  if (/^\d{4}\s*-\s*\d{4}$/.test(rawYears)) {
    const parts = rawYears.split('-').map(n => parseInt(n.trim(), 10));
    parsedYears = [Math.min(parts[0], parts[1]), Math.max(parts[0], parts[1])];
  }
  const rawFuels = document.getElementById('prodFuels').value.trim();
  const parsedFuels = rawFuels ? rawFuels.split(',').map(s => s.trim()).filter(Boolean) : undefined;

  const prodData = {
    name: document.getElementById('prodName').value.trim(),
    category: document.getElementById('prodCategory').value,
    subcategory: document.getElementById('prodSubcategory').value.trim() || undefined,
    manufacturer: document.getElementById('prodManufacturer').value.trim() || undefined,
    brand: document.getElementById('prodBrand').value,
    compatibleModels: document.getElementById('prodModels').value.split(',').map(s => s.trim()).filter(Boolean),
    compatibleYears: parsedYears,
    compatibleFuels: parsedFuels,
    oemNumber: document.getElementById('prodOem').value.trim() || 'OEM-GEN-' + Math.floor(1000 + Math.random() * 9000),
    costPrice: cost,
    price: price,
    mrp: mrp,
    stock: stock,
    warranty: document.getElementById('prodWarranty').value.trim() || '1 Year Warranty',
    badge: document.getElementById('prodBadge').value.trim() || 'Verified OEM',
    image: document.getElementById('prodImgUrl').value.trim(),
    description: document.getElementById('prodDesc').value.trim() || 'Genuine high-performance replacement auto spare part.'
  };

  if (editId) {
    // Update existing
    const idx = products.findIndex(p => p.id === editId);
    if (idx !== -1) {
      products[idx] = { ...products[idx], ...prodData };
    }
  } else {
    // Create new
    const newId = 'XP-' + Math.floor(1000 + Math.random() * 9000);
    products.unshift({
      id: newId,
      rating: 4.8,
      reviewsCount: 1,
      ...prodData
    });
  }

  saveProducts();
  productModal.classList.remove('open');
  renderProducts();
  alert(`Product listing "${prodData.name}" saved successfully!`);
});

// Search & Filter event listeners
document.getElementById('productSearchFilter').addEventListener('input', renderProducts);
document.getElementById('filterCategoryAdmin').addEventListener('change', renderProducts);

// ================= 5. DYNAMIC PAGES BUILDER CONTROLLER =================
const dynamicPagesGrid = document.getElementById('dynamicPagesGrid');
const pageModal = document.getElementById('pageModal');
const pageModalTitle = document.getElementById('pageModalTitle');
const pageForm = document.getElementById('pageForm');
const openCreatePageModalBtn = document.getElementById('openCreatePageModalBtn');
const closePageModalBtn = document.getElementById('closePageModalBtn');

function renderPages() {
  if (pages.length === 0) {
    dynamicPagesGrid.innerHTML = `
      <div style="grid-column: 1 / -1; text-align: center; padding: 40px; background: var(--bg-card); border-radius: var(--radius-lg); border: 1px dashed var(--border-color);">
        <i class="fa-solid fa-file-circle-question" style="font-size: 2.5rem; color: var(--text-muted); margin-bottom: 12px; display: block;"></i>
        <h4 style="color: var(--text-heading);">No Dynamic Pages Created Yet</h4>
        <p style="font-size: 0.85rem; color: var(--text-muted); margin-bottom: 14px;">Click "Create New Dynamic Page" to add custom policies, fitment guides, or about pages.</p>
      </div>
    `;
    return;
  }

  dynamicPagesGrid.innerHTML = pages.map(page => `
    <div class="page-card">
      <div class="page-slug-badge">
        <i class="fa-solid fa-link"></i> /page.html?slug=${page.slug}
      </div>
      <h3 style="font-size: 1.15rem; font-weight: 700; color: var(--text-heading); margin-bottom: 6px;">${page.title}</h3>
      <p style="font-size: 0.8rem; color: var(--primary); margin-bottom: 10px;">${page.tagline || 'Custom Page'}</p>
      
      <div class="page-body-preview">
        ${page.content.replace(/<[^>]*>?/gm, '').slice(0, 150)}...
      </div>

      <div style="margin-top: auto; display: flex; justify-content: space-between; align-items: center; border-top: 1px solid var(--border-color); padding-top: 14px;">
        <a href="../page.html?slug=${page.slug}" target="_blank" class="action-btn" style="padding: 6px 12px; font-size: 0.8rem; background: var(--bg-secondary);">
          <i class="fa-solid fa-eye"></i> View Live
        </a>
        <div style="display: flex; gap: 6px;">
          <button class="action-btn" style="padding: 6px 10px; font-size: 0.8rem;" onclick="window.openEditPage('${page.id}')">
            <i class="fa-solid fa-pen-to-square"></i> Edit
          </button>
          <button class="action-btn" style="padding: 6px 8px; font-size: 0.8rem; color: #ef4444;" onclick="window.deletePage('${page.id}')">
            <i class="fa-solid fa-trash"></i>
          </button>
        </div>
      </div>
    </div>
  `).join('');
}

openCreatePageModalBtn.addEventListener('click', () => {
  pageForm.reset();
  document.getElementById('editPageId').value = '';
  pageModalTitle.innerHTML = `<i class="fa-solid fa-file-circle-plus text-orange"></i> Create New Dynamic Page`;
  pageModal.classList.add('open');
});

closePageModalBtn.addEventListener('click', () => {
  pageModal.classList.remove('open');
});

window.openEditPage = function(id) {
  const p = pages.find(pg => pg.id === id);
  if (!p) return;

  document.getElementById('editPageId').value = p.id;
  document.getElementById('pageTitleInput').value = p.title;
  document.getElementById('pageSlugInput').value = p.slug;
  document.getElementById('pageTaglineInput').value = p.tagline || '';
  document.getElementById('pageMetaDescInput').value = p.metaDesc || '';
  document.getElementById('pageContentInput').value = p.content;
  document.getElementById('pageShowInNavCheckbox').checked = (p.showInNav !== false);

  pageModalTitle.innerHTML = `<i class="fa-solid fa-pen-to-square text-orange"></i> Edit Dynamic Page`;
  pageModal.classList.add('open');
};

window.deletePage = function(id) {
  const p = pages.find(pg => pg.id === id);
  if (!p) return;
  if (!confirm(`Are you sure you want to delete the dynamic page "${p.title}"?`)) return;

  pages = pages.filter(pg => pg.id !== id);
  savePages();
  renderPages();
};

pageForm.addEventListener('submit', (e) => {
  e.preventDefault();
  const editId = document.getElementById('editPageId').value;
  let slug = document.getElementById('pageSlugInput').value.trim().toLowerCase()
    .replace(/[^a-z0-9\-]/g, '-')
    .replace(/-+/g, '-');

  const pageData = {
    title: document.getElementById('pageTitleInput').value.trim(),
    slug: slug,
    tagline: document.getElementById('pageTaglineInput').value.trim(),
    metaDesc: document.getElementById('pageMetaDescInput').value.trim(),
    content: document.getElementById('pageContentInput').value.trim(),
    showInNav: document.getElementById('pageShowInNavCheckbox').checked,
    updatedAt: Date.now()
  };

  if (editId) {
    const idx = pages.findIndex(p => p.id === editId);
    if (idx !== -1) pages[idx] = { ...pages[idx], ...pageData };
  } else {
    pages.push({
      id: 'page_' + Date.now(),
      ...pageData
    });
  }

  savePages();
  pageModal.classList.remove('open');
  renderPages();
  alert(`Dynamic page "${pageData.title}" published! Access it live at: page.html?slug=${pageData.slug}`);
});

// ================= 6. GITHUB EXPORT & DIRECT COMMIT CONTROLLER =================
function generateDataJsContent() {
  return `/* ==========================================================================
   XEROPARTS - AUTOMOTIVE BRAND & PRODUCT CATALOG (INDIA)
   Generated dynamically via XeroParts Private Admin Studio
   ========================================================================== */

export const INITIAL_BRANDS = ${JSON.stringify(INITIAL_BRANDS, null, 2)};

export const CATEGORIES = ${JSON.stringify(CATEGORIES, null, 2)};

export const VEHICLE_REGISTRY = {
  'MH12DE4567': { brand: 'Tata Motors', model: 'Nexon 1.2L Revotron', year: 2022, fuel: 'Petrol', engine: '1199 cc', variant: 'XZ+ (O)' },
  'DL01AB1234': { brand: 'Maruti Suzuki', model: 'Swift 1.2L DualJet', year: 2021, fuel: 'Petrol', engine: '1197 cc', variant: 'ZXI+' },
  'HR26DQ1122': { brand: 'Hyundai', model: 'Creta 1.5L CRDi', year: 2023, fuel: 'Diesel', engine: '1493 cc', variant: 'SX (O)' },
  'KA05MN7890': { brand: 'Mahindra', model: 'Thar 4x4 2.2L mHawk', year: 2023, fuel: 'Diesel', engine: '2184 cc', variant: 'LX Hard Top' },
  'UP16XY9999': { brand: 'Toyota', model: 'Fortuner 2.8L 4x4', year: 2022, fuel: 'Diesel', engine: '2755 cc', variant: 'Legender' },
  'GJ01BB3344': { brand: 'Kia Motors', model: 'Seltos 1.5L Turbo', year: 2023, fuel: 'Petrol', engine: '1482 cc', variant: 'GTX Plus' },
  'RJ14CD5566': { brand: 'Honda', model: 'City 5th Gen 1.5L i-VTEC', year: 2021, fuel: 'Petrol', engine: '1498 cc', variant: 'ZX' }
};

export const INITIAL_PRODUCTS = ${JSON.stringify(products, null, 2)};

export const DYNAMIC_PAGES = ${JSON.stringify(pages, null, 2)};
`;
}

document.getElementById('downloadDataJsBtn').addEventListener('click', () => {
  const dataJsContent = generateDataJsContent();

  const blob = new Blob([dataJsContent], { type: 'application/javascript;charset=utf-8' });
  const downloadUrl = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = downloadUrl;
  a.download = 'data.js';
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(downloadUrl);
});

// Direct GitHub API Commit (using user's GitHub Token)
document.getElementById('commitDirectToGhBtn').addEventListener('click', async () => {
  const repo = document.getElementById('ghRepoName').value.trim();
  const token = document.getElementById('ghTokenInput').value.trim();
  const statusEl = document.getElementById('ghSyncStatus');

  if (!repo || !token) {
    alert('Please enter your GitHub repository (e.g. username/xeroparts) and Personal Access Token.');
    return;
  }

  statusEl.style.display = 'block';
  statusEl.innerHTML = `<span style="color: #38bdf8;"><i class="fa-solid fa-spinner fa-spin"></i> Connecting to GitHub API...</span>`;

  try {
    // 1. Fetch current file SHA if exists
    const fileUrl = `https://api.github.com/repos/${repo}/contents/js/data.js`;
    let sha = null;
    const getRes = await fetch(fileUrl, {
      headers: {
        'Authorization': `Bearer ${token}`,
        'Accept': 'application/vnd.github.v3+json'
      }
    });

    if (getRes.ok) {
      const getData = await getRes.json();
      sha = getData.sha;
    }

    // 2. Generate updated content (includes CATEGORIES & VEHICLE_REGISTRY so storefront never breaks)
    const dataJsContent = generateDataJsContent();
    // Base64 encode UTF-8
    const b64Content = btoa(unescape(encodeURIComponent(dataJsContent)));

    // 3. Commit PUT request
    const putRes = await fetch(fileUrl, {
      method: 'PUT',
      headers: {
        'Authorization': `Bearer ${token}`,
        'Accept': 'application/vnd.github.v3+json',
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        message: 'Update products and dynamic pages via Private Admin Studio',
        content: b64Content,
        sha: sha || undefined
      })
    });

    if (putRes.ok) {
      statusEl.innerHTML = `<span style="color: #10b981; font-weight: bold;"><i class="fa-solid fa-circle-check"></i> Committed directly to GitHub! GitHub Pages will auto-deploy within 60 seconds.</span>`;
    } else {
      const err = await putRes.json();
      statusEl.innerHTML = `<span style="color: #ef4444;"><i class="fa-solid fa-circle-xmark"></i> GitHub Error: ${err.message || 'Failed to commit'}</span>`;
    }
  } catch (err) {
    statusEl.innerHTML = `<span style="color: #ef4444;"><i class="fa-solid fa-circle-xmark"></i> Network Error: ${err.message}</span>`;
  }
});

// ================= 7. ORDERS, ANALYTICS, CRM & CMS CONTROLLERS =================
function getOrdersList() {
  try {
    const raw = localStorage.getItem(STORAGE_ORDERS);
    return raw ? JSON.parse(raw) : [];
  } catch (e) {
    return [];
  }
}

function saveOrdersList(list) {
  localStorage.setItem(STORAGE_ORDERS, JSON.stringify(list));
}

function renderAdminOrders() {
  const tbody = document.getElementById('adminOrdersTbody');
  if (!tbody) return;
  const statusFilter = document.getElementById('adminOrderStatusFilter')?.value || 'all';
  const orders = getOrdersList().filter(o => statusFilter === 'all' || (o.status || 'Confirmed') === statusFilter);

  if (orders.length === 0) {
    tbody.innerHTML = `<tr><td colspan="7" style="text-align:center; padding: 36px; color: var(--text-muted);">No orders match this filter yet.</td></tr>`;
    return;
  }

  tbody.innerHTML = orders.map(o => {
    const st = o.status || 'Confirmed';
    const badgeCls = st === 'Delivered' ? 'badge-green' : (st === 'Cancelled' || st === 'Refunded' ? 'badge-red' : 'badge-blue');
    const itemsSummary = (o.items || []).map(i => `${i.name} (×${i.quantity})`).join(', ');
    const waUpdateUrl = `https://wa.me/91${o.phone}?text=${encodeURIComponent(`Hello ${o.customerName}, your XeroParts Order ${o.id} status is now: *${st}*.${o.awb ? `\nTracking (${o.courier || 'Courier'}): ${o.awb}` : ''}`)}`;

    return `
      <tr>
        <td>
          <div style="font-family: monospace; font-weight: 800; color: var(--primary);">${o.id}</div>
          <div style="font-size: 0.74rem; color: var(--text-muted);">${new Date(o.timestamp).toLocaleString('en-IN')}</div>
        </td>
        <td>
          <div style="font-weight: 700; color: var(--text-heading);">${escapeHtml(o.customerName)}</div>
          <div style="font-size: 0.78rem; color: var(--text-muted);">+91 ${escapeHtml(o.phone)}</div>
        </td>
        <td>
          <div style="font-size: 0.8rem; font-weight: 600; color: var(--text-heading);">${escapeHtml(o.vehicle || 'Standard')}</div>
          <div style="font-size: 0.75rem; color: var(--text-muted); max-width: 240px;">${escapeHtml(itemsSummary)}</div>
        </td>
        <td>
          <div style="font-weight: 800; color: var(--text-heading);">₹${(o.total || 0).toLocaleString('en-IN')}</div>
          <div style="font-size: 0.74rem; color: var(--text-muted);">${(o.paymentMethod || 'UPI').toUpperCase()}</div>
        </td>
        <td>
          <div style="font-size: 0.8rem;">${o.courier || 'Unassigned'}</div>
          <div style="font-family: monospace; font-size: 0.75rem; color: var(--primary);">${o.awb || 'No AWB'}</div>
        </td>
        <td>
          <select class="sort-select" style="padding: 4px 8px; font-size: 0.78rem;" onchange="window.updateOrderStatus('${o.id}', this.value)">
            ${['Confirmed', 'Packed', 'Dispatched', 'Delivered', 'Cancelled', 'Refunded'].map(s => `<option value="${s}" ${st === s ? 'selected' : ''}>${s}</option>`).join('')}
          </select>
          <div style="margin-top:4px;"><span class="badge ${badgeCls}" style="font-size:0.65rem;">${st}</span></div>
        </td>
        <td style="text-align: right;">
          <div style="display: inline-flex; gap: 6px;">
            <button class="action-btn" style="padding: 5px 8px; font-size: 0.76rem;" onclick="window.setOrderTracking('${o.id}')" title="Add Courier & AWB">
              <i class="fa-solid fa-barcode"></i> AWB
            </button>
            <button class="action-btn" style="padding: 5px 8px; font-size: 0.76rem;" onclick="window.exportShiprocketJson('${o.id}')" title="Export Shiprocket Order JSON">
              <i class="fa-solid fa-box"></i>
            </button>
            <a href="${waUpdateUrl}" target="_blank" class="action-btn" style="padding: 5px 8px; font-size: 0.76rem; background: #16a34a; color: #fff; border: none;" title="Send WhatsApp Status Update">
              <i class="fa-brands fa-whatsapp"></i>
            </a>
          </div>
        </td>
      </tr>
    `;
  }).join('');
}

window.updateOrderStatus = function(orderId, newStatus) {
  const orders = getOrdersList();
  const idx = orders.findIndex(o => o.id === orderId);
  if (idx === -1) return;
  orders[idx].status = newStatus;
  saveOrdersList(orders);
  renderAdminOrders();
  renderAdminAnalytics();
};

window.setOrderTracking = function(orderId) {
  const orders = getOrdersList();
  const idx = orders.findIndex(o => o.id === orderId);
  if (idx === -1) return;
  const courier = prompt('Courier Partner (e.g. Shiprocket, Delhivery, BlueDart):', orders[idx].courier || 'Delhivery');
  if (courier === null) return;
  const awb = prompt('Enter AWB / Tracking Number:', orders[idx].awb || '');
  if (awb === null) return;
  orders[idx].courier = courier.trim();
  orders[idx].awb = awb.trim();
  if (awb.trim() && (orders[idx].status === 'Confirmed' || orders[idx].status === 'Packed')) {
    orders[idx].status = 'Dispatched';
  }
  saveOrdersList(orders);
  renderAdminOrders();
};

window.exportShiprocketJson = function(orderId) {
  const orders = getOrdersList();
  const o = orders.find(x => x.id === orderId);
  if (!o) return;
  const payload = buildShiprocketOrderPayload(o);
  const blob = new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `shiprocket_${o.id.replace('#', '')}.json`;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
};

function renderAdminAnalytics() {
  const orders = getOrdersList();
  const activeOrders = orders.filter(o => o.status !== 'Cancelled' && o.status !== 'Refunded');
  const gwPct = parseFloat(document.getElementById('anGatewayPct')?.value || 2.0) / 100;
  const shipPerOrder = parseFloat(document.getElementById('anShippingPerOrder')?.value || 120);
  const adSpend = parseFloat(document.getElementById('anAdSpend')?.value || 0);

  let grossRevenue = 0;
  let totalCogs = 0;
  activeOrders.forEach(o => {
    grossRevenue += (o.total || 0);
    (o.items || []).forEach(item => {
      const p = products.find(pr => pr.id === item.id);
      const cp = p ? (p.costPrice || p.price * 0.7) : (item.price * 0.7);
      totalCogs += cp * (item.quantity || 1);
    });
  });

  const gwFees = Math.round(grossRevenue * gwPct);
  const shippingCost = activeOrders.length * shipPerOrder;
  const totalExpenses = Math.round(totalCogs + gwFees + shippingCost + adSpend);
  const netProfit = Math.round(grossRevenue - totalExpenses);
  const marginPct = grossRevenue > 0 ? ((netProfit / grossRevenue) * 100).toFixed(1) : '0.0';

  const setTxt = (id, val) => { const el = document.getElementById(id); if (el) el.textContent = val; };
  setTxt('anGrossRevenue', `₹${grossRevenue.toLocaleString('en-IN')}`);
  setTxt('anOrdersSummary', `${activeOrders.length} Active / ${orders.length} Total Orders`);
  setTxt('anTotalExpenses', `₹${totalExpenses.toLocaleString('en-IN')}`);
  setTxt('anExpenseBreakdown', `COGS ₹${Math.round(totalCogs).toLocaleString('en-IN')} + Ship ₹${shippingCost} + Fee ₹${gwFees} + Ads ₹${adSpend}`);
  setTxt('anNetProfit', `₹${netProfit.toLocaleString('en-IN')}`);
  setTxt('anProfitMargin', `${marginPct}% Net Margin`);

  // Telemetry from storefront
  let telemetry = { searches: {}, vehicles: {}, cartAdds: 0, totalSearches: 0 };
  try {
    const raw = localStorage.getItem(STORAGE_ANALYTICS);
    if (raw) telemetry = { ...telemetry, ...JSON.parse(raw) };
  } catch (e) { /* ignore */ }

  setTxt('anSearchCount', `${telemetry.totalSearches || 0} Searches`);
  setTxt('anCartAdds', `${telemetry.cartAdds || 0} Add-to-Cart Actions`);

  const renderTopList = (obj, elId, emptyMsg) => {
    const el = document.getElementById(elId);
    if (!el) return;
    const entries = Object.entries(obj || {}).sort((a, b) => b[1] - a[1]).slice(0, 6);
    if (entries.length === 0) {
      el.innerHTML = `<li style="color:var(--text-muted);">${emptyMsg}</li>`;
      return;
    }
    el.innerHTML = entries.map(([k, v]) => `<li style="display:flex; justify-content:space-between; border-bottom:1px solid var(--border-color); padding-bottom:4px;"><span>${k}</span><strong>${v}×</strong></li>`).join('');
  };

  renderTopList(telemetry.searches, 'anTopSearchesList', 'No search queries recorded yet.');
  renderTopList(telemetry.vehicles, 'anTopVehiclesList', 'No vehicle lookups recorded yet.');
}

function renderAdminCustomers() {
  const tbody = document.getElementById('adminCustomersTbody');
  if (!tbody) return;
  const q = (document.getElementById('adminCustomerSearch')?.value || '').trim().toLowerCase();
  let customers = [];
  try {
    const raw = localStorage.getItem(STORAGE_CUSTOMERS);
    customers = raw ? JSON.parse(raw) : [];
  } catch (e) { customers = []; }

  const orders = getOrdersList();
  const filtered = customers.filter(c => {
    if (!q) return true;
    return (c.name || '').toLowerCase().includes(q) ||
      (c.phone || '').includes(q) ||
      (c.garageName || '').toLowerCase().includes(q) ||
      (c.gstin || '').toLowerCase().includes(q);
  });

  if (filtered.length === 0) {
    tbody.innerHTML = `<tr><td colspan="7" style="text-align:center; padding: 36px; color: var(--text-muted);">No registered customers found.</td></tr>`;
    return;
  }

  tbody.innerHTML = filtered.map(c => {
    const custOrders = orders.filter(o => o.customerId === c.id || o.phone === c.phone);
    const totalSpend = custOrders.reduce((s, o) => s + (o.total || 0), 0);
    const vehs = (c.savedVehicles || []).map(v => `${v.brand} ${v.model} (${v.year})`).join(', ') || 'None';
    return `
      <tr>
        <td>
          <div style="font-weight:700; color:var(--text-heading);">${escapeHtml(c.name)}</div>
          ${c.garageName ? `<div style="font-size:0.75rem; color:var(--primary);">${escapeHtml(c.garageName)} ${c.gstin ? `(${escapeHtml(c.gstin)})` : ''}</div>` : ''}
        </td>
        <td>
          <div>+91 ${c.phone}</div>
          <div style="font-size:0.75rem; color:var(--text-muted);">${c.email || ''}</div>
        </td>
        <td>${c.isGarage ? '<span class="badge badge-orange">Garage B2B</span>' : '<span class="badge badge-blue">Car Owner</span>'}</td>
        <td style="font-size:0.78rem; max-width:200px;">${vehs}</td>
        <td><strong>${custOrders.length}</strong></td>
        <td><strong style="color:#10b981;">₹${totalSpend.toLocaleString('en-IN')}</strong></td>
        <td style="font-size:0.76rem; color:var(--text-muted);">${new Date(c.createdAt).toLocaleDateString('en-IN')}</td>
      </tr>
    `;
  }).join('');
}

function loadCmsSettings() {
  let cfg = {};
  try {
    const raw = localStorage.getItem(STORAGE_SITE_CONFIG);
    if (raw) cfg = JSON.parse(raw);
  } catch (e) { /* ignore */ }
  const setVal = (id, val) => { const el = document.getElementById(id); if (el) el.value = val || ''; };
  setVal('cmsNoticeText', cfg.noticeText || 'Pan-India Express Delivery in 48-72 Hours | 100% Genuine OEM Spares');
  setVal('cmsHeroTitle', cfg.heroTitle || "India's Smart Auto Parts Store for Every Indian Car");
  setVal('cmsHeroSubtitle', cfg.heroSubtitle || 'Enter your vehicle registration number or select your car to instantly find genuine parts that 100% fit.');
  setVal('cmsWhatsapp', cfg.whatsapp || '9711120134');
  setVal('cmsEmail', cfg.email || 'support@xeroparts.com');
  setVal('cmsInstagram', cfg.instagram || '');
  setVal('cmsYoutube', cfg.youtube || '');
  setVal('cmsGa4Id', cfg.ga4Id || '');
  setVal('cmsGtmId', cfg.gtmId || '');
  setVal('cmsGoogleAdsId', cfg.googleAdsId || '');
}

function downloadCsv(filename, rows) {
  const csv = rows.map(r => r.map(v => `"${String(v ?? '').replace(/"/g, '""')}"`).join(',')).join('\n');
  const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}

// ================= 8. NAVIGATION & TAB SWITCHING =================
navTabs.forEach(tab => {
  tab.addEventListener('click', () => {
    navTabs.forEach(t => t.classList.remove('active'));
    tab.classList.add('active');

    const targetView = tab.dataset.view;
    Object.keys(viewPanels).forEach(key => {
      viewPanels[key].style.display = (key === targetView) ? 'block' : 'none';
    });
  });
});

// ================= 9. BOOTSTRAP =================
function renderAll() {
  renderProducts();
  renderPages();
  renderAdminOrders();
  renderAdminAnalytics();
  renderAdminCustomers();
  loadCmsSettings();
  renderAdminLogos();
}

// ================= LOGO STRIPS MANAGER =================
let uploadedLogoDataUrl = '';

function getLogoListByType() {
  const type = document.getElementById('logoStripTypeSelect')?.value || 'parts';
  return type === 'cars' ? getCarBrandsStrip() : getPartsMakers();
}

function saveLogoListByType(list) {
  const type = document.getElementById('logoStripTypeSelect')?.value || 'parts';
  if (type === 'cars') saveCarBrandsStrip(list);
  else savePartsMakers(list);
}

function renderAdminLogos() {
  const tbody = document.getElementById('adminLogosTbody');
  if (!tbody) return;
  const list = getLogoListByType();

  tbody.innerHTML = list.map((item, idx) => `
    <tr>
      <td><strong>#${item.order || idx + 1}</strong></td>
      <td>
        <div style="display:flex; align-items:center; gap:10px;">
          ${item.logoUrl
            ? `<img src="${escapeHtml(item.logoUrl)}" alt="${escapeHtml(item.name)}" style="height:32px; max-width:72px; object-fit:contain; background:#fff; padding:2px; border-radius:4px; border:1px solid var(--border-color);">`
            : `<span style="font-weight:800; color:var(--primary); font-size:0.85rem; padding:4px 8px; background:var(--bg-primary); border-radius:4px; border:1px solid var(--border-color);">${escapeHtml(item.badge || item.name)}</span>`}
          <strong style="color:var(--text-heading);">${escapeHtml(item.name)}</strong>
        </div>
      </td>
      <td>
        <div style="font-family:monospace; font-size:0.78rem; color:var(--primary);">${escapeHtml(item.link || 'Auto Model Explorer')}</div>
        <div style="font-size:0.74rem; color:var(--text-muted);">${escapeHtml(item.tagline || '')}</div>
      </td>
      <td>
        <button class="badge ${item.active !== false ? 'badge-green' : 'badge-red'}" style="cursor:pointer; border:none;" onclick="window.toggleLogoActive('${item.id}')">
          ${item.active !== false ? 'Active' : 'Inactive'}
        </button>
      </td>
      <td style="text-align:right;">
        <div style="display:inline-flex; gap:6px;">
          <button class="action-btn" style="padding:4px 8px; font-size:0.76rem;" onclick="window.openEditLogo('${item.id}')"><i class="fa-solid fa-pen-to-square"></i></button>
          <button class="action-btn" style="padding:4px 8px; font-size:0.76rem; color:#ef4444;" onclick="window.deleteLogoItem('${item.id}')"><i class="fa-solid fa-trash"></i></button>
        </div>
      </td>
    </tr>
  `).join('');
}

function initLogoManager() {
  const modal = document.getElementById('logoModal');
  const form = document.getElementById('logoForm');
  const fileIn = document.getElementById('logoFileInput');
  const urlIn = document.getElementById('logoUrlInput');

  document.getElementById('logoStripTypeSelect')?.addEventListener('change', renderAdminLogos);

  fileIn?.addEventListener('change', (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      uploadedLogoDataUrl = reader.result;
      if (urlIn) urlIn.value = '';
    };
    reader.readAsDataURL(file);
  });

  document.getElementById('openAddLogoModalBtn')?.addEventListener('click', () => {
    form?.reset();
    uploadedLogoDataUrl = '';
    document.getElementById('editLogoId').value = '';
    document.getElementById('logoOrderInput').value = getLogoListByType().length + 1;
    document.getElementById('logoActiveCheckbox').checked = true;
    modal?.classList.add('open');
  });

  document.getElementById('closeLogoModalBtn')?.addEventListener('click', () => modal?.classList.remove('open'));

  window.toggleLogoActive = function(id) {
    const list = getLogoListByType();
    const item = list.find(x => x.id === id);
    if (!item) return;
    item.active = (item.active === false);
    saveLogoListByType(list);
    renderAdminLogos();
  };

  window.openEditLogo = function(id) {
    const item = getLogoListByType().find(x => x.id === id);
    if (!item) return;
    uploadedLogoDataUrl = item.logoUrl && item.logoUrl.startsWith('data:') ? item.logoUrl : '';
    document.getElementById('editLogoId').value = item.id;
    document.getElementById('logoNameInput').value = item.name || '';
    document.getElementById('logoOrderInput').value = item.order || 1;
    urlIn.value = item.logoUrl && !item.logoUrl.startsWith('data:') ? item.logoUrl : '';
    document.getElementById('logoLinkInput').value = item.link || '';
    document.getElementById('logoTaglineInput').value = item.tagline || '';
    document.getElementById('logoActiveCheckbox').checked = (item.active !== false);
    modal?.classList.add('open');
  };

  window.deleteLogoItem = function(id) {
    if (!confirm('Remove this manufacturer logo from the storefront strip?')) return;
    const list = getLogoListByType().filter(x => x.id !== id);
    saveLogoListByType(list);
    renderAdminLogos();
  };

  form?.addEventListener('submit', (e) => {
    e.preventDefault();
    const editId = document.getElementById('editLogoId').value;
    const name = document.getElementById('logoNameInput').value.trim();
    const order = parseInt(document.getElementById('logoOrderInput').value, 10) || 1;
    const urlVal = urlIn.value.trim();
    const finalLogo = uploadedLogoDataUrl || urlVal;
    const linkVal = document.getElementById('logoLinkInput').value.trim();
    const taglineVal = document.getElementById('logoTaglineInput').value.trim();
    const activeVal = document.getElementById('logoActiveCheckbox').checked;

    const list = getLogoListByType();
    if (editId) {
      const idx = list.findIndex(x => x.id === editId);
      if (idx !== -1) {
        list[idx] = {
          ...list[idx],
          name,
          order,
          logoUrl: finalLogo || list[idx].logoUrl || '',
          link: linkVal,
          tagline: taglineVal,
          active: activeVal
        };
      }
    } else {
      list.push({
        id: 'logo_' + Date.now(),
        name,
        slug: name.toLowerCase().replace(/[^a-z0-9]+/g, '-'),
        order,
        logoUrl: finalLogo,
        link: linkVal || `manufacturer.html?name=${encodeURIComponent(name)}`,
        tagline: taglineVal,
        active: activeVal
      });
    }
    saveLogoListByType(list);
    modal?.classList.remove('open');
    renderAdminLogos();
  });
}

function populateAdminCategorySelects() {
  const filterSel = document.getElementById('filterCategoryAdmin');
  const prodSel = document.getElementById('prodCategory');
  if (filterSel) {
    filterSel.innerHTML = CATEGORIES.map(c => `<option value="${c.id}">${c.name}</option>`).join('');
  }
  if (prodSel) {
    prodSel.innerHTML = CATEGORIES.filter(c => c.id !== 'all').map(c => `<option value="${c.id}">${c.name}</option>`).join('');
  }
}

function init() {
  populateAdminCategorySelects();
  loginForm.addEventListener('submit', handleLogin);
  logoutBtn.addEventListener('click', handleLogout);

  document.getElementById('adminOrderStatusFilter')?.addEventListener('change', renderAdminOrders);
  document.getElementById('anRecalcBtn')?.addEventListener('click', renderAdminAnalytics);
  document.getElementById('adminCustomerSearch')?.addEventListener('input', renderAdminCustomers);

  document.getElementById('exportOrdersCsvBtn')?.addEventListener('click', () => {
    const orders = getOrdersList();
    const rows = [['OrderID', 'Customer', 'Phone', 'Vehicle', 'Total', 'Payment', 'Status', 'Courier', 'AWB', 'Date']];
    orders.forEach(o => rows.push([o.id, o.customerName, o.phone, o.vehicle, o.total, o.paymentMethod, o.status || 'Confirmed', o.courier || '', o.awb || '', new Date(o.timestamp).toISOString()]));
    downloadCsv(`xeroparts_orders_${Date.now()}.csv`, rows);
  });

  document.getElementById('exportProfitCsvBtn')?.addEventListener('click', () => {
    const rows = [['ProductID', 'Name', 'Brand', 'CostPrice', 'SellingPrice', 'Stock', 'UnitMargin']];
    products.forEach(p => {
      const cp = p.costPrice || Math.round(p.price * 0.7);
      rows.push([p.id, p.name, p.brand, cp, p.price, p.stock, p.price - cp]);
    });
    downloadCsv(`xeroparts_profit_catalog_${Date.now()}.csv`, rows);
  });

  document.getElementById('cmsSettingsForm')?.addEventListener('submit', (e) => {
    e.preventDefault();
    const cfg = {
      noticeText: document.getElementById('cmsNoticeText').value.trim(),
      heroTitle: document.getElementById('cmsHeroTitle').value.trim(),
      heroSubtitle: document.getElementById('cmsHeroSubtitle').value.trim(),
      whatsapp: document.getElementById('cmsWhatsapp').value.trim(),
      email: document.getElementById('cmsEmail').value.trim(),
      instagram: document.getElementById('cmsInstagram').value.trim(),
      youtube: document.getElementById('cmsYoutube').value.trim(),
      ga4Id: document.getElementById('cmsGa4Id').value.trim(),
      gtmId: document.getElementById('cmsGtmId').value.trim(),
      googleAdsId: document.getElementById('cmsGoogleAdsId').value.trim()
    };
    localStorage.setItem(STORAGE_SITE_CONFIG, JSON.stringify(cfg));
    alert('Website CMS settings saved! Live storefront will reflect these updates immediately.');
  });

  document.getElementById('cmsResetBtn')?.addEventListener('click', () => {
    localStorage.removeItem(STORAGE_SITE_CONFIG);
    loadCmsSettings();
    alert('Website CMS settings reset to defaults.');
  });

  // Logo Strips Manager
  initLogoManager();

  if (checkAuth()) {
    loadData();
    renderAll();
  }
}

window.addEventListener('DOMContentLoaded', init);

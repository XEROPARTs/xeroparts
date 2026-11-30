/* ==========================================================================
   XEROPARTS - CUSTOMER ACCOUNT & GARAGE CONTROLLER
   ========================================================================== */

import { INITIAL_PRODUCTS } from './data.js';
import { escapeHtml } from './tracking.js';
import {
  getVehicleBrands,
  getModelsForBrand,
  getYearsForModel,
  getFuelsForModelYear
} from './vehicles-db.js';
import {
  getActiveCustomer,
  loginCustomer,
  registerCustomer,
  logoutCustomer,
  updateCustomerProfile,
  addSavedVehicle,
  removeSavedVehicle,
  addSavedAddress,
  removeSavedAddress,
  getCustomerOrders,
  STORAGE_WISHLIST,
  STORAGE_RECENT
} from './customer-service.js';

const STORAGE_PRODUCTS = 'xeroparts_products_v1';
const STORAGE_THEME = 'xeroparts_theme_v1';
const OWNER_WHATSAPP_NUMBER = '919711120134';
const FALLBACK_IMG = 'https://images.unsplash.com/photo-1486006920555-c77dce18193b?auto=format&fit=crop&w=600&q=80';

function applyTheme() {
  const t = localStorage.getItem(STORAGE_THEME) || 'light';
  document.documentElement.setAttribute('data-theme', t);
}

function getProducts() {
  try {
    const raw = localStorage.getItem(STORAGE_PRODUCTS);
    return raw ? JSON.parse(raw) : [...INITIAL_PRODUCTS];
  } catch (e) {
    return [...INITIAL_PRODUCTS];
  }
}

function showAuthError(msg) {
  const el = document.getElementById('accAuthError');
  if (el) {
    el.textContent = msg;
    el.style.display = 'block';
  }
}

function renderAccountState() {
  const user = getActiveCustomer();
  const authSec = document.getElementById('accAuthSection');
  const dashSec = document.getElementById('accDashboardSection');
  const logoutBtn = document.getElementById('accLogoutBtn');

  if (!user) {
    authSec.style.display = 'flex';
    dashSec.style.display = 'none';
    logoutBtn.style.display = 'none';
    return;
  }

  authSec.style.display = 'none';
  dashSec.style.display = 'block';
  logoutBtn.style.display = 'inline-flex';

  document.getElementById('accWelcomeName').textContent = `Hello, ${user.name}`;
  document.getElementById('accWelcomeMeta').textContent = `+91 ${user.phone}${user.email ? ' • ' + user.email : ''}${user.garageName ? ' • ' + user.garageName : ''}`;
  document.getElementById('accTypeBadge').innerHTML = user.isGarage
    ? `<i class="fa-solid fa-wrench"></i> Verified Garage / Workshop`
    : `<i class="fa-solid fa-user-check"></i> Verified Customer`;

  document.getElementById('profName').value = user.name || '';
  document.getElementById('profEmail').value = user.email || '';
  document.getElementById('profGarage').value = user.garageName || '';
  document.getElementById('profGstin').value = user.gstin || '';

  renderOrders(user);
  renderVehicles(user);
  renderAddresses(user);
  renderSavedProducts();
}

function renderOrders(user) {
  const container = document.getElementById('accOrdersList');
  const orders = getCustomerOrders(user);

  if (orders.length === 0) {
    container.innerHTML = `
      <div class="prod-spec-card" style="text-align: center; padding: 40px;">
        <i class="fa-solid fa-box-open" style="font-size: 2.4rem; color: var(--text-muted); margin-bottom: 10px;"></i>
        <h3 style="margin-bottom: 6px;">No Orders Placed Yet</h3>
        <p style="color: var(--text-muted); margin-bottom: 16px;">Orders placed using +91 ${user.phone} will appear here with GST invoices and tracking.</p>
        <a href="index.html" class="plate-search-btn" style="display: inline-flex; text-decoration: none;">Browse Auto Parts</a>
      </div>
    `;
    return;
  }

  container.innerHTML = orders.map(o => {
    const returnMsg = encodeURIComponent(`Hello XeroParts Team,\nI want to request a Return / Replacement for Order ${o.id} (Vehicle: ${o.vehicle || 'N/A'}).`);
    return `
      <div class="prod-spec-card">
        <div class="acc-order-head">
          <div>
            <span style="font-family: monospace; font-weight: 800; color: var(--primary); font-size: 1rem;">${o.id}</span>
            <span style="font-size: 0.8rem; color: var(--text-muted); margin-left: 10px;">${new Date(o.timestamp).toLocaleString('en-IN')}</span>
          </div>
          <span class="badge badge-green">${o.status || 'Confirmed'}</span>
        </div>
        <div style="font-size: 0.86rem; color: var(--text-muted); margin: 8px 0 12px;">
          <strong>Vehicle:</strong> ${o.vehicle || 'Standard'} • <strong>Payment:</strong> ${(o.paymentMethod || 'UPI').toUpperCase()}
          ${o.couponCode ? ` • <strong>Coupon:</strong> ${o.couponCode}` : ''}
        </div>
        <div class="acc-order-items">
          ${(o.items || []).map(i => `
            <div style="display:flex; justify-content:space-between; font-size:0.88rem; padding: 4px 0;">
              <span>${i.name} × ${i.quantity}</span>
              <strong>₹${(i.price * i.quantity).toLocaleString('en-IN')}</strong>
            </div>
          `).join('')}
        </div>
        <div class="acc-order-foot">
          <div style="font-size: 1.05rem; font-weight: 800; color: var(--text-heading);">
            Total Paid: ₹${(o.total || 0).toLocaleString('en-IN')}
          </div>
          <div style="display: flex; gap: 8px; flex-wrap: wrap;">
            <button class="action-btn" onclick="window.openInvoice('${o.id}')"><i class="fa-solid fa-file-invoice"></i> GST Invoice</button>
            <a href="https://wa.me/${OWNER_WHATSAPP_NUMBER}?text=${returnMsg}" target="_blank" class="action-btn" style="color: #ef4444;">
              <i class="fa-brands fa-whatsapp"></i> Return / Help
            </a>
          </div>
        </div>
      </div>
    `;
  }).join('');
}

window.openInvoice = function(orderId) {
  const user = getActiveCustomer();
  const orders = getCustomerOrders(user);
  const o = orders.find(x => x.id === orderId);
  if (!o) return;

  const gstAmt = Math.round((o.total * 18) / 118);
  const baseAmt = o.total - gstAmt;

  document.getElementById('invoicePrintArea').innerHTML = `
    <div style="background: #ffffff; color: #0f172a; padding: 24px; border-radius: 10px; border: 1px solid #cbd5e1;">
      <div style="display:flex; justify-content:space-between; align-items:flex-start; border-bottom:2px solid #0a0a5f; padding-bottom:14px; margin-bottom:16px;">
        <div>
          <img src="assets/images/logo.png" alt="XeroParts" style="height: 40px; margin-bottom: 6px;">
          <div style="font-size: 0.78rem; color: #475569;">XeroParts Technologies India • support@xeroparts.com • +91 97111 20134</div>
        </div>
        <div style="text-align: right;">
          <div style="font-weight: 900; font-size: 1.1rem; color: #0a0a5f;">TAX INVOICE</div>
          <div style="font-size: 0.82rem;">Order: <strong>${o.id}</strong></div>
          <div style="font-size: 0.78rem; color: #64748b;">${new Date(o.timestamp).toLocaleDateString('en-IN')}</div>
        </div>
      </div>
      <div style="font-size: 0.85rem; margin-bottom: 14px;">
        <strong>Billed To:</strong> ${escapeHtml(o.customerName)} (+91 ${escapeHtml(o.phone)})<br>
        <strong>Vehicle:</strong> ${escapeHtml(o.vehicle || 'N/A')}
        ${user?.gstin ? `<br><strong>Customer GSTIN:</strong> ${escapeHtml(user.gstin)}` : ''}
      </div>
      <table style="width:100%; border-collapse:collapse; font-size:0.84rem; margin-bottom:14px;">
        <thead>
          <tr style="background:#f1f5f9; text-align:left;">
            <th style="padding:8px; border-bottom:1px solid #cbd5e1;">Part</th>
            <th style="padding:8px; border-bottom:1px solid #cbd5e1;">Qty</th>
            <th style="padding:8px; border-bottom:1px solid #cbd5e1; text-align:right;">Amount</th>
          </tr>
        </thead>
        <tbody>
          ${(o.items || []).map(i => `
            <tr>
              <td style="padding:8px; border-bottom:1px solid #e2e8f0;">${i.name}</td>
              <td style="padding:8px; border-bottom:1px solid #e2e8f0;">${i.quantity}</td>
              <td style="padding:8px; border-bottom:1px solid #e2e8f0; text-align:right;">₹${(i.price * i.quantity).toLocaleString('en-IN')}</td>
            </tr>
          `).join('')}
        </tbody>
      </table>
      <div style="text-align: right; font-size: 0.85rem;">
        <div>Taxable Value: ₹${baseAmt.toLocaleString('en-IN')}</div>
        <div>GST (18% Included): ₹${gstAmt.toLocaleString('en-IN')}</div>
        ${o.discount ? `<div style="color:#16a34a;">Coupon Discount (${o.couponCode || ''}): -₹${o.discount.toLocaleString('en-IN')}</div>` : ''}
        <div style="font-size: 1.1rem; font-weight: 900; color: #0a0a5f; margin-top: 6px;">Grand Total: ₹${o.total.toLocaleString('en-IN')}</div>
      </div>
    </div>
  `;
  document.getElementById('invoiceModal').classList.add('open');
};

function renderVehicles(user) {
  const grid = document.getElementById('accVehiclesGrid');
  const list = user.savedVehicles || [];
  if (list.length === 0) {
    grid.innerHTML = `<div style="color: var(--text-muted); font-size: 0.9rem;">No cars saved yet. Add your car above for 1-click compatibility shopping!</div>`;
    return;
  }
  grid.innerHTML = list.map(v => {
    const shopUrl = `index.html?brand=${encodeURIComponent(v.brand)}&model=${encodeURIComponent(v.model)}&year=${encodeURIComponent(v.year)}&fuel=${encodeURIComponent(v.fuel)}`;
    return `
      <div class="prod-spec-card">
        <div style="display:flex; justify-content:space-between; align-items:flex-start;">
          <div>
            <h4 style="color: var(--text-heading); font-weight:800;">${v.brand} ${v.model}</h4>
            <p style="font-size:0.84rem; color: var(--text-muted); margin-top:4px;">${v.year} • ${v.fuel}${v.plate ? ` • Reg: ${v.plate}` : ''}</p>
          </div>
          <button class="action-btn" style="padding:5px 8px; color:#ef4444;" onclick="window.deleteSavedVeh('${v.id}')"><i class="fa-solid fa-trash"></i></button>
        </div>
        <a href="${shopUrl}" class="btn-buy-now" style="margin-top: 14px; text-decoration:none; justify-content:center;">
          <i class="fa-solid fa-magnifying-glass"></i> Shop Compatible Parts
        </a>
      </div>
    `;
  }).join('');
}

window.deleteSavedVeh = function(id) {
  removeSavedVehicle(id);
  renderAccountState();
};

function renderAddresses(user) {
  const grid = document.getElementById('accAddressesGrid');
  const list = user.savedAddresses || [];
  if (list.length === 0) {
    grid.innerHTML = `<div style="color: var(--text-muted); font-size: 0.9rem;">No saved addresses yet.</div>`;
    return;
  }
  grid.innerHTML = list.map(a => `
    <div class="prod-spec-card">
      <div style="display:flex; justify-content:space-between; align-items:flex-start;">
        <div>
          <span class="badge badge-blue" style="margin-bottom:6px;">${escapeHtml(a.label)}</span>
          <h4 style="color: var(--text-heading);">${escapeHtml(a.name)}</h4>
          <p style="font-size:0.84rem; color: var(--text-muted); margin-top:4px;">${escapeHtml(a.address)}, ${escapeHtml(a.city)} - ${escapeHtml(a.pincode)}</p>
          <p style="font-size:0.82rem; color: var(--text-main); margin-top:4px;">Phone: ${escapeHtml(a.phone)}</p>
        </div>
        <button class="action-btn" style="padding:5px 8px; color:#ef4444;" onclick="window.deleteSavedAddr('${a.id}')"><i class="fa-solid fa-trash"></i></button>
      </div>
    </div>
  `).join('');
}

window.deleteSavedAddr = function(id) {
  removeSavedAddress(id);
  renderAccountState();
};

function renderSavedProducts() {
  const products = getProducts();
  const wishIds = JSON.parse(localStorage.getItem(STORAGE_WISHLIST) || '[]');
  const recentIds = JSON.parse(localStorage.getItem(STORAGE_RECENT) || '[]');

  const renderMiniGrid = (ids, elId, emptyMsg) => {
    const el = document.getElementById(elId);
    const items = ids.map(id => products.find(p => p.id === id)).filter(Boolean);
    if (items.length === 0) {
      el.innerHTML = `<div style="color: var(--text-muted); font-size: 0.88rem;">${emptyMsg}</div>`;
      return;
    }
    el.innerHTML = items.map(p => `
      <a href="product.html?id=${encodeURIComponent(p.id)}" class="product-card" style="text-decoration:none;">
        <div class="product-image-wrap">
          <img src="${p.image || FALLBACK_IMG}" alt="${p.name}" onerror="this.onerror=null;this.src='${FALLBACK_IMG}';">
        </div>
        <div class="product-info">
          <div class="product-oem-tag">OEM: ${p.oemNumber || 'N/A'}</div>
          <h3 class="product-name">${p.name}</h3>
          <div class="price-row"><span class="current-price">₹${p.price.toLocaleString('en-IN')}</span></div>
        </div>
      </a>
    `).join('');
  };

  renderMiniGrid(wishIds, 'accWishlistGrid', 'Your wishlist is empty.');
  renderMiniGrid(recentIds, 'accRecentGrid', 'No recently viewed parts yet.');
}

function initGarageCascadingSelects() {
  const bSel = document.getElementById('accVehBrand');
  const mSel = document.getElementById('accVehModel');
  const ySel = document.getElementById('accVehYear');
  const fSel = document.getElementById('accVehFuel');
  if (!bSel) return;

  bSel.innerHTML = '<option value="">Select Brand...</option>' +
    getVehicleBrands().map(b => `<option value="${b.brand}">${b.brand}</option>`).join('');

  bSel.addEventListener('change', () => {
    mSel.innerHTML = '<option value="">Select Model...</option>';
    ySel.innerHTML = '<option value="">Select Year...</option>';
    fSel.innerHTML = '<option value="">Select Fuel...</option>';
    ySel.disabled = true;
    fSel.disabled = true;
    if (!bSel.value) { mSel.disabled = true; return; }
    mSel.innerHTML = '<option value="">Select Model...</option>' +
      getModelsForBrand(bSel.value).map(m => `<option value="${m.name}">${m.name}</option>`).join('');
    mSel.disabled = false;
  });

  mSel.addEventListener('change', () => {
    ySel.innerHTML = '<option value="">Select Year...</option>';
    fSel.innerHTML = '<option value="">Select Fuel...</option>';
    fSel.disabled = true;
    if (!mSel.value) { ySel.disabled = true; return; }
    ySel.innerHTML = '<option value="">Select Year...</option>' +
      getYearsForModel(bSel.value, mSel.value).map(y => `<option value="${y}">${y}</option>`).join('');
    ySel.disabled = false;
  });

  ySel.addEventListener('change', () => {
    fSel.innerHTML = '<option value="">Select Fuel...</option>';
    if (!ySel.value) { fSel.disabled = true; return; }
    fSel.innerHTML = '<option value="">Select Fuel...</option>' +
      getFuelsForModelYear(bSel.value, mSel.value, ySel.value).map(f => `<option value="${f}">${f}</option>`).join('');
    fSel.disabled = false;
  });
}

function init() {
  applyTheme();
  initGarageCascadingSelects();
  renderAccountState();

  // Auth tab toggles
  document.getElementById('showLoginTabBtn')?.addEventListener('click', () => {
    document.getElementById('showLoginTabBtn').classList.add('active');
    document.getElementById('showRegisterTabBtn').classList.remove('active');
    document.getElementById('accLoginForm').style.display = 'block';
    document.getElementById('accRegisterForm').style.display = 'none';
    document.getElementById('accAuthError').style.display = 'none';
  });
  document.getElementById('showRegisterTabBtn')?.addEventListener('click', () => {
    document.getElementById('showRegisterTabBtn').classList.add('active');
    document.getElementById('showLoginTabBtn').classList.remove('active');
    document.getElementById('accRegisterForm').style.display = 'block';
    document.getElementById('accLoginForm').style.display = 'none';
    document.getElementById('accAuthError').style.display = 'none';
  });

  document.getElementById('regIsGarage')?.addEventListener('change', (e) => {
    document.getElementById('regGarageFields').style.display = e.target.checked ? 'grid' : 'none';
  });

  document.getElementById('accLoginForm')?.addEventListener('submit', async (e) => {
    e.preventDefault();
    try {
      await loginCustomer(
        document.getElementById('loginIdentifier').value,
        document.getElementById('loginPassword').value
      );
      renderAccountState();
    } catch (err) {
      showAuthError(err.message);
    }
  });

  document.getElementById('accRegisterForm')?.addEventListener('submit', async (e) => {
    e.preventDefault();
    try {
      await registerCustomer({
        name: document.getElementById('regName').value,
        phone: document.getElementById('regPhone').value,
        email: document.getElementById('regEmail').value,
        password: document.getElementById('regPassword').value,
        isGarage: document.getElementById('regIsGarage').checked,
        garageName: document.getElementById('regGarageName').value,
        gstin: document.getElementById('regGstin').value
      });
      renderAccountState();
    } catch (err) {
      showAuthError(err.message);
    }
  });

  document.getElementById('accLogoutBtn')?.addEventListener('click', () => {
    logoutCustomer();
    renderAccountState();
  });

  // Dashboard sub-tabs
  document.querySelectorAll('[data-acc-tab]').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('[data-acc-tab]').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      const target = btn.dataset.accTab;
      document.querySelectorAll('.acc-tab-panel').forEach(p => {
        p.style.display = p.id === target ? 'block' : 'none';
      });
    });
  });

  document.getElementById('addVehicleForm')?.addEventListener('submit', (e) => {
    e.preventDefault();
    addSavedVehicle({
      brand: document.getElementById('accVehBrand').value,
      model: document.getElementById('accVehModel').value,
      year: parseInt(document.getElementById('accVehYear').value, 10),
      fuel: document.getElementById('accVehFuel').value,
      plate: document.getElementById('accVehPlate').value
    });
    e.target.reset();
    renderAccountState();
  });

  document.getElementById('addAddressForm')?.addEventListener('submit', (e) => {
    e.preventDefault();
    addSavedAddress({
      label: document.getElementById('addrLabel').value,
      name: document.getElementById('addrName').value,
      phone: document.getElementById('addrPhone').value,
      pincode: document.getElementById('addrPin').value,
      address: document.getElementById('addrStreet').value,
      city: document.getElementById('addrCity').value
    });
    e.target.reset();
    renderAccountState();
  });

  document.getElementById('updateProfileForm')?.addEventListener('submit', (e) => {
    e.preventDefault();
    updateCustomerProfile({
      name: document.getElementById('profName').value.trim(),
      email: document.getElementById('profEmail').value.trim(),
      garageName: document.getElementById('profGarage').value.trim(),
      gstin: document.getElementById('profGstin').value.trim().toUpperCase()
    });
    alert('Profile updated successfully!');
    renderAccountState();
  });

  document.getElementById('closeInvoiceModalBtn')?.addEventListener('click', () => {
    document.getElementById('invoiceModal').classList.remove('open');
  });
  document.getElementById('printInvoiceBtn')?.addEventListener('click', () => {
    window.print();
  });
}

window.addEventListener('DOMContentLoaded', init);

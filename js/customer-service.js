/* ==========================================================================
   XEROPARTS - CUSTOMER ACCOUNT, AUTH & ORDER SERVICE
   Centralized customer profile, saved vehicles, addresses, orders & coupons.
   ========================================================================== */

export const STORAGE_CUSTOMERS = 'xeroparts_customers_v1';
export const STORAGE_ACTIVE_CUSTOMER = 'xeroparts_active_customer_v1';
export const STORAGE_ORDERS = 'xeroparts_orders_v1';
export const STORAGE_WISHLIST = 'xeroparts_wishlist_v1';
export const STORAGE_RECENT = 'xeroparts_recent_v1';

// Verified transparent coupon registry
export const VALID_COUPONS = {
  'WELCOME100': { code: 'WELCOME100', type: 'flat', value: 100, minOrder: 999, label: '₹100 OFF on orders ₹999+' },
  'XERO10': { code: 'XERO10', type: 'percent', value: 10, maxDiscount: 500, minOrder: 1499, label: '10% OFF (up to ₹500) on ₹1,499+' },
  'GARAGE15': { code: 'GARAGE15', type: 'percent', value: 15, maxDiscount: 1200, minOrder: 3000, label: '15% Workshop Discount on ₹3,000+' }
};

export async function hashPassword(pwd) {
  const buf = new TextEncoder().encode(pwd);
  const hash = await crypto.subtle.digest('SHA-256', buf);
  return Array.from(new Uint8Array(hash)).map(b => b.toString(16).padStart(2, '0')).join('');
}

export function getAllCustomers() {
  try {
    const raw = localStorage.getItem(STORAGE_CUSTOMERS);
    return raw ? JSON.parse(raw) : [];
  } catch (e) {
    return [];
  }
}

function saveAllCustomers(list) {
  localStorage.setItem(STORAGE_CUSTOMERS, JSON.stringify(list));
}

export function getActiveCustomer() {
  try {
    const id = localStorage.getItem(STORAGE_ACTIVE_CUSTOMER);
    if (!id) return null;
    const customers = getAllCustomers();
    return customers.find(c => c.id === id) || null;
  } catch (e) {
    return null;
  }
}

export function logoutCustomer() {
  localStorage.removeItem(STORAGE_ACTIVE_CUSTOMER);
}

export async function registerCustomer({ name, phone, email, password, isGarage = false, garageName = '', gstin = '' }) {
  const cleanPhone = (phone || '').replace(/[\s\-\+]/g, '').replace(/^91(?=\d{10}$)/, '');
  if (!name || !/^[6-9]\d{9}$/.test(cleanPhone)) {
    throw new Error('Please enter a valid name and 10-digit Indian mobile number.');
  }
  if (!password || password.length < 6) {
    throw new Error('Password must be at least 6 characters.');
  }

  const customers = getAllCustomers();
  if (customers.some(c => c.phone === cleanPhone || (email && c.email && c.email.toLowerCase() === email.toLowerCase()))) {
    throw new Error('An account with this mobile number or email already exists. Please login.');
  }

  const pwdHash = await hashPassword(password);
  const newCustomer = {
    id: 'CUST-' + Date.now(),
    name: name.trim(),
    phone: cleanPhone,
    email: (email || '').trim(),
    passwordHash: pwdHash,
    isGarage: !!isGarage,
    garageName: garageName.trim(),
    gstin: gstin.trim().toUpperCase(),
    savedVehicles: [],
    savedAddresses: [],
    createdAt: Date.now()
  };

  customers.push(newCustomer);
  saveAllCustomers(customers);
  localStorage.setItem(STORAGE_ACTIVE_CUSTOMER, newCustomer.id);
  return newCustomer;
}

export async function loginCustomer(identifier, password) {
  const cleanId = (identifier || '').trim().toLowerCase().replace(/[\s\-\+]/g, '').replace(/^91(?=\d{10}$)/, '');
  const pwdHash = await hashPassword(password);
  const customers = getAllCustomers();
  const user = customers.find(c =>
    (c.phone === cleanId || (c.email && c.email.toLowerCase() === identifier.trim().toLowerCase())) &&
    c.passwordHash === pwdHash
  );
  if (!user) {
    throw new Error('Invalid mobile/email or password.');
  }
  localStorage.setItem(STORAGE_ACTIVE_CUSTOMER, user.id);
  return user;
}

export function updateCustomerProfile(updates) {
  const active = getActiveCustomer();
  if (!active) return null;
  const customers = getAllCustomers();
  const idx = customers.findIndex(c => c.id === active.id);
  if (idx === -1) return null;

  customers[idx] = { ...customers[idx], ...updates };
  saveAllCustomers(customers);
  return customers[idx];
}

export function addSavedVehicle(vehicle) {
  const active = getActiveCustomer();
  if (!active) return null;
  const list = Array.isArray(active.savedVehicles) ? [...active.savedVehicles] : [];
  list.unshift({
    id: 'VEH-' + Date.now(),
    brand: vehicle.brand,
    model: vehicle.model,
    year: vehicle.year,
    fuel: vehicle.fuel,
    engine: vehicle.engine || '',
    plate: (vehicle.plate || '').toUpperCase()
  });
  return updateCustomerProfile({ savedVehicles: list });
}

export function removeSavedVehicle(vehId) {
  const active = getActiveCustomer();
  if (!active) return null;
  const list = (active.savedVehicles || []).filter(v => v.id !== vehId);
  return updateCustomerProfile({ savedVehicles: list });
}

export function addSavedAddress(addr) {
  const active = getActiveCustomer();
  if (!active) return null;
  const list = Array.isArray(active.savedAddresses) ? [...active.savedAddresses] : [];
  list.unshift({
    id: 'ADDR-' + Date.now(),
    label: addr.label || 'Home / Garage',
    name: addr.name,
    phone: addr.phone,
    address: addr.address,
    city: addr.city,
    pincode: addr.pincode
  });
  return updateCustomerProfile({ savedAddresses: list });
}

export function removeSavedAddress(addrId) {
  const active = getActiveCustomer();
  if (!active) return null;
  const list = (active.savedAddresses || []).filter(a => a.id !== addrId);
  return updateCustomerProfile({ savedAddresses: list });
}

export function getAllOrders() {
  try {
    const saved = localStorage.getItem(STORAGE_ORDERS);
    const parsed = saved ? JSON.parse(saved) : [];
    return Array.isArray(parsed) ? parsed : [];
  } catch (e) {
    return [];
  }
}

export function getCustomerOrders(customer) {
  const orders = getAllOrders();
  if (!customer) return [];
  return orders.filter(o => o.customerId === customer.id || o.phone === customer.phone);
}

export function validateCoupon(rawCode, subtotal) {
  const code = (rawCode || '').trim().toUpperCase();
  if (!code) return { valid: false, discount: 0, message: 'Enter a coupon code.' };
  const coupon = VALID_COUPONS[code];
  if (!coupon) {
    return { valid: false, discount: 0, message: `Coupon "${code}" is invalid or expired.` };
  }
  if (subtotal < coupon.minOrder) {
    return {
      valid: false,
      discount: 0,
      message: `Minimum order of ₹${coupon.minOrder.toLocaleString('en-IN')} required for ${code}.`
    };
  }
  let discount = 0;
  if (coupon.type === 'flat') {
    discount = coupon.value;
  } else {
    discount = Math.round((subtotal * coupon.value) / 100);
    if (coupon.maxDiscount) discount = Math.min(discount, coupon.maxDiscount);
  }
  return {
    valid: true,
    code: coupon.code,
    discount,
    message: `Applied ${coupon.code}: You save ₹${discount.toLocaleString('en-IN')}!`
  };
}

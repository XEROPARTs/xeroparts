/* ==========================================================================
   XEROPARTS - VERIFIED SPARE PARTS & CAR MANUFACTURERS REGISTRY
   Managed via Owner Studio (/admin/) with localStorage persistence.
   ========================================================================== */

export const STORAGE_PARTS_MAKERS = 'xeroparts_parts_makers_v1';
export const STORAGE_CAR_BRANDS = 'xeroparts_car_brands_v1';

// Only manufacturers with verified products in XeroParts catalog
export const DEFAULT_PARTS_MAKERS = [
  { id: 'pm_bosch', name: 'Bosch', slug: 'bosch', country: 'Germany / India', tagline: 'Braking, Wipers & Sensors', description: 'Genuine Bosch braking pads, frameless wiper blades, and ABS wheel speed sensors engineered for Indian road conditions.', logoUrl: '', order: 1, active: true, link: 'manufacturer.html?name=Bosch' },
  { id: 'pm_valeo', name: 'Valeo', slug: 'valeo', country: 'France / India', tagline: 'Clutch & Transmission', description: 'OE-grade Valeo clutch plates, pressure plates, and transmission kits for Indian passenger cars.', logoUrl: '', order: 2, active: true, link: 'manufacturer.html?name=Valeo' },
  { id: 'pm_ngk', name: 'NGK', slug: 'ngk', country: 'Japan', tagline: 'Laser Iridium Spark Plugs', description: 'High-ignitability NGK Laser Iridium spark plugs for improved throttle response and fuel efficiency.', logoUrl: '', order: 3, active: true, link: 'manufacturer.html?name=NGK' },
  { id: 'pm_monroe', name: 'Monroe', slug: 'monroe', country: 'USA / India', tagline: 'Heavy-Duty Shock Absorbers', description: 'Gas-charged Monroe shock absorbers and struts tuned for Indian highways and rough terrain.', logoUrl: '', order: 4, active: true, link: 'manufacturer.html?name=Monroe' },
  { id: 'pm_castrol', name: 'Castrol', slug: 'castrol', country: 'UK / India', tagline: 'Synthetic Engine Oils', description: 'Sealed genuine Castrol EDGE synthetic lubricants for petrol, diesel, and turbo engines.', logoUrl: '', order: 5, active: true, link: 'manufacturer.html?name=Castrol' },
  { id: 'pm_philips', name: 'Philips Automotive', slug: 'philips', country: 'Netherlands', tagline: 'LED Headlamps & Bulbs', description: 'Philips Ultinon Pro9000 automotive LED and halogen lighting with sharp beam cut-off.', logoUrl: '', order: 6, active: true, link: 'manufacturer.html?name=Philips' },
  { id: 'pm_mann', name: 'Mann-Filter', slug: 'mann-filter', country: 'Germany', tagline: 'Cabin, Air & Oil Filters', description: 'Carbon-activated cabin AC filters and engine air filtration trapping 99.5% PM2.5 particles.', logoUrl: '', order: 7, active: true, link: 'manufacturer.html?name=Mann-Filter' },
  { id: 'pm_amaron', name: 'Amaron', slug: 'amaron', country: 'India', tagline: 'Maintenance-Free Batteries', description: 'Amaron Hi-Life Pro 12V car batteries with Silven-X alloy for high heat tolerance.', logoUrl: '', order: 8, active: true, link: 'manufacturer.html?name=Amaron' },
  { id: 'pm_subros', name: 'Subros', slug: 'subros', country: 'India', tagline: 'Radiators & AC Thermal', description: 'OEM automotive radiators and thermal cooling assemblies built for Indian summers.', logoUrl: '', order: 9, active: true, link: 'manufacturer.html?name=Subros' },
  { id: 'pm_minda', name: 'Uno Minda', slug: 'minda', country: 'India', tagline: 'Switches, Motors & Electricals', description: 'Factory-tested power window switches, relays, and automotive electrical assemblies.', logoUrl: '', order: 10, active: true, link: 'manufacturer.html?name=Minda' },
  { id: 'pm_rane', name: 'Rane TRW', slug: 'rane-trw', country: 'India', tagline: 'Steering & Suspension', description: 'Precision forged tie rod ends, ball joints, and steering components.', logoUrl: '', order: 11, active: true, link: 'manufacturer.html?name=Rane' },
  { id: 'pm_gates', name: 'Gates', slug: 'gates', country: 'USA / India', tagline: 'Belts & Hoses', description: 'EPDM Micro-V serpentine belts and timing drive components.', logoUrl: '', order: 12, active: true, link: 'manufacturer.html?name=Gates' },
  { id: 'pm_skf', name: 'SKF', slug: 'skf', country: 'Sweden / India', tagline: 'Wheel Hubs & Bearings', description: 'Factory-sealed double-row wheel hub assemblies and ABS encoder bearings.', logoUrl: '', order: 13, active: true, link: 'manufacturer.html?name=SKF' }
];

export const DEFAULT_CAR_BRANDS = [
  { id: 'cb_maruti', name: 'Maruti Suzuki', logoUrl: '', badge: 'MS', order: 1, active: true, link: '' },
  { id: 'cb_hyundai', name: 'Hyundai', logoUrl: '', badge: 'HY', order: 2, active: true, link: '' },
  { id: 'cb_tata', name: 'Tata Motors', logoUrl: '', badge: 'TT', order: 3, active: true, link: '' },
  { id: 'cb_mahindra', name: 'Mahindra', logoUrl: '', badge: 'MH', order: 4, active: true, link: '' },
  { id: 'cb_toyota', name: 'Toyota', logoUrl: '', badge: 'TY', order: 5, active: true, link: '' },
  { id: 'cb_kia', name: 'Kia', logoUrl: '', badge: 'KIA', order: 6, active: true, link: '' },
  { id: 'cb_honda', name: 'Honda', logoUrl: '', badge: 'HN', order: 7, active: true, link: '' },
  { id: 'cb_vw', name: 'Volkswagen', logoUrl: '', badge: 'VW', order: 8, active: true, link: '' },
  { id: 'cb_skoda', name: 'Skoda', logoUrl: '', badge: 'SK', order: 9, active: true, link: '' },
  { id: 'cb_renault', name: 'Renault', logoUrl: '', badge: 'RN', order: 10, active: true, link: '' },
  { id: 'cb_nissan', name: 'Nissan', logoUrl: '', badge: 'NS', order: 11, active: true, link: '' },
  { id: 'cb_ford', name: 'Ford', logoUrl: '', badge: 'FD', order: 12, active: true, link: '' },
  { id: 'cb_mg', name: 'MG Motor', logoUrl: '', badge: 'MG', order: 13, active: true, link: '' },
  { id: 'cb_jeep', name: 'Jeep', logoUrl: '', badge: 'JP', order: 14, active: true, link: '' },
  { id: 'cb_bmw', name: 'BMW', logoUrl: '', badge: 'BMW', order: 15, active: true, link: '' },
  { id: 'cb_merc', name: 'Mercedes-Benz', logoUrl: '', badge: 'MB', order: 16, active: true, link: '' },
  { id: 'cb_audi', name: 'Audi', logoUrl: '', badge: 'AU', order: 17, active: true, link: '' },
  { id: 'cb_volvo', name: 'Volvo', logoUrl: '', badge: 'VL', order: 18, active: true, link: '' }
];

export function getPartsMakers() {
  try {
    const raw = localStorage.getItem(STORAGE_PARTS_MAKERS);
    const list = raw ? JSON.parse(raw) : DEFAULT_PARTS_MAKERS;
    return [...list].sort((a, b) => (a.order || 999) - (b.order || 999));
  } catch (e) {
    return [...DEFAULT_PARTS_MAKERS];
  }
}

export function savePartsMakers(list) {
  localStorage.setItem(STORAGE_PARTS_MAKERS, JSON.stringify(list));
}

export function getCarBrandsStrip() {
  try {
    const raw = localStorage.getItem(STORAGE_CAR_BRANDS);
    const list = raw ? JSON.parse(raw) : DEFAULT_CAR_BRANDS;
    return [...list].sort((a, b) => (a.order || 999) - (b.order || 999));
  } catch (e) {
    return [...DEFAULT_CAR_BRANDS];
  }
}

export function saveCarBrandsStrip(list) {
  localStorage.setItem(STORAGE_CAR_BRANDS, JSON.stringify(list));
}

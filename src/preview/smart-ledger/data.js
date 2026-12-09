// Dummy data for the Smart Ledger preview. Everything here is invented.

export const COMPANY = {
  name: 'Sakura Auto Trade K.K.',
  username: 'admin',
  email: 'info@example.com',
  phone: '03-0000-0000',
  website: 'www.example.com',
  address: '1-2-3 Minato Mirai, Nishi-ku, Yokohama, Kanagawa',
  registration: 'T0000000000000',
  taxRate: 10,
};

export const MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
export const MONTHS_SHORT = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

// 14 fee and tax fields on every invoice line (same order as the app)
export const FEE_FIELDS = [
  { key: 'vehicle_price', label: 'Vehicle Price', type: 'price' },
  { key: 'vehicle_price_tax', label: 'Vehicle Price Tax', type: 'tax' },
  { key: 'recycle_fee', label: 'Recycle Fee', type: 'fee' },
  { key: 'listing_fee', label: 'Listing Fee', type: 'fee' },
  { key: 'listing_fee_tax', label: 'Listing Fee Tax', type: 'tax' },
  { key: 'successful_bid', label: 'Successful Bid', type: 'price' },
  { key: 'successful_bid_tax', label: 'Successful Bid Tax', type: 'tax' },
  { key: 'commission_fee', label: 'Commission Fee', type: 'fee' },
  { key: 'commission_fee_tax', label: 'Commission Fee Tax', type: 'tax' },
  { key: 'transport_fee', label: 'Transport Fee', type: 'fee' },
  { key: 'transport_fee_tax', label: 'Transport Fee Tax', type: 'tax' },
  { key: 'registration_fee', label: 'Registration Fee', type: 'fee' },
  { key: 'registration_fee_tax', label: 'Registration Fee Tax', type: 'tax' },
  { key: 'canceling_fee', label: 'Canceling Fee', type: 'fee' },
];

// (+)/(−) sign of each fee per invoice type, as in the app
export function fieldSign(type, key) {
  if (type === 'purchase') return '+';
  const pos = {
    sale: ['vehicle_price', 'vehicle_price_tax', 'recycle_fee', 'transport_fee', 'transport_fee_tax', 'registration_fee', 'registration_fee_tax', 'canceling_fee'],
    nagare: ['vehicle_price', 'vehicle_price_tax', 'recycle_fee', 'listing_fee', 'listing_fee_tax', 'canceling_fee'],
    auction: ['vehicle_price', 'vehicle_price_tax', 'recycle_fee', 'canceling_fee'],
  }[type] || [];
  return pos.includes(key) ? '+' : '-';
}

export function itemTotal(type, item) {
  return FEE_FIELDS.reduce((sum, f) => {
    const v = Number(item[f.key] || 0);
    return sum + (fieldSign(type, f.key) === '+' ? v : -v);
  }, 0);
}

export const CAR_NAMES = [
  { id: 1, company: 'Toyota', model: 'Prius', description: 'Hybrid hatchback' },
  { id: 2, company: 'Toyota', model: 'Aqua', description: 'Compact hybrid' },
  { id: 3, company: 'Toyota', model: 'Land Cruiser Prado', description: 'Mid-size SUV' },
  { id: 4, company: 'Toyota', model: 'HiAce Van', description: 'Commercial van' },
  { id: 5, company: 'Honda', model: 'Vezel', description: 'Compact crossover' },
  { id: 6, company: 'Honda', model: 'Fit', description: 'Subcompact hatchback' },
  { id: 7, company: 'Nissan', model: 'Note e-Power', description: 'Series hybrid' },
  { id: 8, company: 'Nissan', model: 'X-Trail', description: 'Crossover SUV' },
  { id: 9, company: 'Suzuki', model: 'Hustler', description: 'Kei crossover' },
  { id: 10, company: 'Mazda', model: 'CX-5', description: 'Crossover SUV' },
  { id: 11, company: 'Daihatsu', model: 'Tanto', description: 'Kei tall wagon' },
];

export const AUCTIONS = [
  { id: 1, name: 'USS Tokyo', type: 'USS', description: 'Weekly Thursday auction, Noda venue' },
  { id: 2, name: 'USS Yokohama', type: 'USS', description: 'Saturday lanes, export-friendly stock' },
  { id: 3, name: 'TAA Kinki', type: 'TAA', description: 'Toyota Auto Auction, Osaka region' },
  { id: 4, name: 'JU Aichi', type: 'JU', description: 'Dealer union auction, Nagoya' },
  { id: 5, name: 'CAA Chubu', type: 'CAA', description: 'Chubu auction, Tuesday lanes' },
  { id: 6, name: 'Aucnet Online', type: 'Online', description: 'Live online bidding' },
];

export const CUSTOMERS = [
  { id: 1, name: 'Al Noor Motors FZE', email: 'sales@example.com', phone: '+971-4-000-0000', bank: 'Emirates NBD', account: '****4821', branch: '012' },
  { id: 2, name: 'Mombasa Auto Hub Ltd', email: 'import@example.com', phone: '+254-20-000-0000', bank: 'KCB Bank', account: '****7730', branch: '104' },
  { id: 3, name: 'Gulf Star Trading LLC', email: 'buy@example.com', phone: '+968-24-000-000', bank: 'Bank Muscat', account: '****1902', branch: '220' },
  { id: 4, name: 'Colombo Car Centre', email: 'info@example.com', phone: '+94-11-000-0000', bank: 'Commercial Bank', account: '****5518', branch: '031' },
  { id: 5, name: 'Lahore Auto Imports', email: 'orders@example.com', phone: '0300-0000000', bank: 'Meezan Bank', account: '****9044', branch: '0211' },
  { id: 6, name: 'Tanaka Shoji Co.', email: 'tanaka@example.com', phone: '045-000-0000', bank: 'Yokohama Bank', account: '****3316', branch: '410' },
];

export const SALERS = [
  { id: 1, name: 'Yamamoto Motors', email: 'y.motors@example.com', phone: '03-0000-1111', bank: 'MUFG Bank', account: '****2210', branch: '120' },
  { id: 2, name: 'Kanto Used Car Center', email: 'kanto@example.com', phone: '048-000-2222', bank: 'Saitama Resona', account: '****8104', branch: '302' },
  { id: 3, name: 'Hokuto Auto Sales', email: 'hokuto@example.com', phone: '011-000-3333', bank: 'Hokkaido Bank', account: '****6650', branch: '015' },
];

export const ACCOUNTS = [
  { id: 1, bank: 'MUFG Bank', holder: 'Sakura Auto Trade K.K.', number: '0012345', branch: '251', swift: 'BOTKJPJT' },
  { id: 2, bank: 'SMBC', holder: 'Sakura Auto Trade K.K.', number: '0098765', branch: '637', swift: 'SMBCJPJT' },
  { id: 3, bank: 'Japan Post Bank', holder: 'Sakura Auto Trade K.K.', number: '1234000', branch: '018', swift: 'JPPSJPJ1' },
];

// ── Invoices ───────────────────────────────────────
const t10 = (v) => Math.round(v * 0.1);

function saleItem(carId, chassis, year, price, transport = 38000, reg = 0) {
  return { carId, chassis, year, venue: '', vehicle_price: price, vehicle_price_tax: t10(price), recycle_fee: 12340, transport_fee: transport, transport_fee_tax: t10(transport), registration_fee: reg, registration_fee_tax: t10(reg) };
}
function purchaseItem(carId, chassis, year, venue, bid) {
  return { carId, chassis, year, venue, successful_bid: bid, successful_bid_tax: t10(bid), recycle_fee: 11820, listing_fee: 0, commission_fee: 22000, commission_fee_tax: 2200, transport_fee: 18000, transport_fee_tax: 1800 };
}
function nagareItem(carId, chassis, year, venue, listing = 11000) {
  return { carId, chassis, year, venue, vehicle_price: 0, listing_fee: listing, listing_fee_tax: t10(listing), commission_fee: 0, transport_fee: 16000, transport_fee_tax: 1600 };
}

const rawInvoices = [
  { no: 'INV-2026-0148', type: 'sale', category: 'foreign', date: '2026-11-22', party: 'Al Noor Motors FZE', auction: '', status: 'pending', method: 'Bank', account: 1, items: [saleItem(3, 'TRJ150-0123456', 2019, 3150000, 52000), saleItem(8, 'T32-5038871', 2018, 1280000, 52000)] },
  { no: 'INV-2026-0147', type: 'purchase', category: 'local', date: '2026-11-20', party: 'Yamamoto Motors', auction: 'USS Tokyo', status: 'completed', method: 'Bank', account: 1, items: [purchaseItem(1, 'ZVW51-6123987', 2018, 'USS Tokyo', 1120000), purchaseItem(2, 'NHP10-2745501', 2017, 'USS Tokyo', 645000)] },
  { no: 'INV-2026-0146', type: 'sale', category: 'foreign', date: '2026-11-18', party: 'Mombasa Auto Hub Ltd', auction: '', status: 'completed', method: 'Bank', account: 2, items: [saleItem(1, 'ZVW51-6098312', 2018, 1390000, 48000), saleItem(6, 'GK3-1342210', 2017, 720000, 48000), saleItem(7, 'HE12-2310976', 2019, 865000, 48000)] },
  { no: 'INV-2026-0145', type: 'nagare', category: 'local', date: '2026-11-15', party: '', auction: 'TAA Kinki', status: 'completed', method: 'Bank', account: 1, items: [nagareItem(10, 'KF2P-301877', 2018, 'TAA Kinki')] },
  { no: 'INV-2026-0144', type: 'sale', category: 'local', date: '2026-11-12', party: 'Tanaka Shoji Co.', auction: '', status: 'completed', method: 'Cash', account: 3, items: [saleItem(9, 'MR52S-118734', 2021, 1080000, 0, 26000)] },
  { no: 'INV-2026-0143', type: 'purchase', category: 'local', date: '2026-11-09', party: 'Kanto Used Car Center', auction: 'JU Aichi', status: 'completed', method: 'Bank', account: 2, items: [purchaseItem(5, 'RU3-1205543', 2016, 'JU Aichi', 980000), purchaseItem(11, 'LA650S-0045112', 2020, 'JU Aichi', 760000), purchaseItem(4, 'TRH200-0298814', 2015, 'JU Aichi', 1540000)] },
  { no: 'INV-2026-0142', type: 'sale', category: 'foreign', date: '2026-11-05', party: 'Gulf Star Trading LLC', auction: '', status: 'pending', method: 'Bank', account: 1, items: [saleItem(4, 'TRH200-0287760', 2016, 2240000, 55000)] },
  { no: 'INV-2026-0141', type: 'sale', category: 'foreign', date: '2026-10-30', party: 'Lahore Auto Imports', auction: '', status: 'completed', method: 'Bank', account: 1, items: [saleItem(2, 'NHP10-2690044', 2017, 790000, 46000), saleItem(11, 'LA650S-0039980', 2020, 840000, 46000)] },
  { no: 'INV-2026-0140', type: 'purchase', category: 'local', date: '2026-10-27', party: 'Hokuto Auto Sales', auction: 'CAA Chubu', status: 'completed', method: 'Bank', account: 2, items: [purchaseItem(3, 'TRJ150-0119902', 2019, 'CAA Chubu', 2780000)] },
  { no: 'INV-2026-0139', type: 'sale', category: 'foreign', date: '2026-10-24', party: 'Colombo Car Centre', auction: '', status: 'failed', method: 'Bank', account: 1, items: [saleItem(7, 'HE12-2287713', 2018, 820000, 50000)] },
  { no: 'INV-2026-0138', type: 'purchase', category: 'local', date: '2026-10-21', party: 'Yamamoto Motors', auction: 'Aucnet Online', status: 'completed', method: 'Bank', account: 1, items: [purchaseItem(8, 'T32-5021145', 2018, 'Aucnet Online', 1060000), purchaseItem(6, 'GK3-1330987', 2017, 'Aucnet Online', 520000)] },
  { no: 'INV-2026-0137', type: 'sale', category: 'foreign', date: '2026-10-18', party: 'Al Noor Motors FZE', auction: '', status: 'completed', method: 'Bank', account: 2, items: [saleItem(10, 'KF2P-298810', 2018, 1650000, 52000), saleItem(5, 'RU3-1198032', 2016, 1240000, 52000)] },
  { no: 'INV-2026-0136', type: 'nagare', category: 'local', date: '2026-10-14', party: '', auction: 'USS Yokohama', status: 'completed', method: 'Bank', account: 1, items: [nagareItem(1, 'ZVW51-6077120', 2018, 'USS Yokohama'), nagareItem(9, 'MR52S-109876', 2020, 'USS Yokohama')] },
  { no: 'INV-2026-0135', type: 'sale', category: 'foreign', date: '2026-10-10', party: 'Mombasa Auto Hub Ltd', auction: '', status: 'completed', method: 'Bank', account: 1, items: [saleItem(2, 'NHP10-2701265', 2017, 760000, 48000)] },
];

export const INVOICES = rawInvoices.map((inv, i) => ({
  id: 148 - i,
  ...inv,
  highlighted: i === 2 || i === 6,
  total: inv.items.reduce((s, it) => s + itemTotal(inv.type, it), 0),
}));

export const carLabel = (id) => {
  const c = CAR_NAMES.find((x) => x.id === id);
  return c ? `${c.company} - ${c.model}` : 'Unknown';
};

// ── Expenses ───────────────────────────────────────
export const EXPENSE_CATEGORIES = [
  { id: 1, name: 'Auction Fees', description: 'Membership and lane fees at auction houses' },
  { id: 2, name: 'Transport', description: 'Carrier trucks and port delivery' },
  { id: 3, name: 'Spare Parts', description: 'Parts and repairs before export' },
  { id: 4, name: 'Meals & Entertainment', description: 'Client meetings and staff meals' },
  { id: 5, name: 'Office Rent', description: 'Yard and office lease' },
  { id: 6, name: 'Utilities', description: 'Electricity, water and internet' },
  { id: 7, name: 'Shipping & Customs', description: 'RoRo freight, inspection and customs agents' },
  { id: 8, name: 'Fuel', description: 'Fuel for yard and delivery vehicles' },
];

export const SHOPS = ['Autobacs Kohoku', 'Yellow Hat Tsuzuki', 'Kanagawa Parts Center', 'Monotaro'];
export const RESTAURANTS = ['Tokyo Ramen Ichiban', 'Sushi Zanmai Yokohama', 'Gyukaku Shin-Yokohama'];

const ex = (id, date, title, cat, amount, opts = {}) => ({ id, date, title, category: cat, amount, description: opts.desc || '', shop: opts.shop || '', restaurant: opts.restaurant || '', cash: !!opts.cash, highlighted: !!opts.hl, taxes: opts.taxes || [{ name: 'Tax 1', rate: 10, category: 'exclusive' }], tx: opts.tx || '' });

export const EXPENSES = [
  ex(318, '2026-11-24', 'USS Tokyo lane fee', 'Auction Fees', 33000, { taxes: [{ name: 'Tax 1', rate: 10, category: 'inclusive' }], tx: 'TX-88412' }),
  ex(317, '2026-11-22', 'Carrier truck Yokohama port', 'Transport', 64000, { tx: 'TX-88398' }),
  ex(316, '2026-11-21', 'Brake pads x4 sets', 'Spare Parts', 28600, { shop: 'Autobacs Kohoku', taxes: [{ name: 'Tax 1', rate: 10, category: 'inclusive' }], cash: true }),
  ex(315, '2026-11-19', 'Client lunch (Gulf Star)', 'Meals & Entertainment', 18400, { restaurant: 'Sushi Zanmai Yokohama', taxes: [{ name: 'Food', rate: 8, category: 'inclusive' }, { name: 'Drinks', rate: 10, category: 'inclusive' }], cash: true, hl: true }),
  ex(314, '2026-11-18', 'Pre-export inspection (JEVIC)', 'Shipping & Customs', 45000, { tx: 'TX-88371' }),
  ex(313, '2026-11-15', 'Yard electricity November', 'Utilities', 21780, { taxes: [{ name: 'Tax 1', rate: 10, category: 'inclusive' }], tx: 'TX-88350' }),
  ex(312, '2026-11-12', 'Office & yard rent', 'Office Rent', 280000, { tx: 'TX-88329' }),
  ex(311, '2026-11-10', 'Diesel for loader', 'Fuel', 9850, { cash: true, taxes: [{ name: 'Tax 1', rate: 10, category: 'inclusive' }] }),
  ex(310, '2026-11-08', 'Headlight assembly (Prado)', 'Spare Parts', 36500, { shop: 'Kanagawa Parts Center' }),
  ex(309, '2026-11-06', 'RoRo freight deposit', 'Shipping & Customs', 150000, { taxes: [], tx: 'TX-88301', desc: 'Export freight, no consumption tax' }),
  ex(308, '2026-11-04', 'Staff ramen dinner', 'Meals & Entertainment', 7260, { restaurant: 'Tokyo Ramen Ichiban', cash: true, taxes: [{ name: 'Reduced', rate: 8, category: 'inclusive' }] }),
  ex(307, '2026-11-02', 'TAA membership renewal', 'Auction Fees', 55000, { tx: 'TX-88276' }),
  ex(306, '2026-10-30', 'Battery 80D23L x2', 'Spare Parts', 31200, { shop: 'Yellow Hat Tsuzuki', cash: true }),
  ex(305, '2026-10-28', 'Internet & phone', 'Utilities', 12100, { taxes: [{ name: 'Tax 1', rate: 10, category: 'inclusive' }], tx: 'TX-88240' }),
];

export function expenseTax(e) {
  let base = 0;
  let tax = 0;
  if (!e.taxes.length) return { base: e.amount, tax: 0, total: e.amount, kind: 'none' };
  // Inclusive taxes are carved out of the amount; exclusive taxes are added on top.
  const incl = e.taxes.filter((t) => t.category === 'inclusive');
  const excl = e.taxes.filter((t) => t.category === 'exclusive');
  if (incl.length) {
    const share = e.amount / incl.length;
    incl.forEach((t) => { const b = share / (1 + t.rate / 100); base += b; tax += share - b; });
  } else base = e.amount;
  excl.forEach((t) => { tax += base * (t.rate / 100); });
  const kind = e.taxes.length > 1 && incl.length && excl.length ? 'mixed' : e.taxes.length > 1 ? 'mixed' : incl.length ? 'inclusive' : 'exclusive';
  return { base: Math.round(base), tax: Math.round(tax), total: Math.round(base + tax), kind };
}

// ── Transactions ───────────────────────────────────
export const TRANSACTIONS = [
  { id: 'TX-88412', date: '2026-11-24', desc: 'USS TOKYO LANE FEE', withdraw: 33000, deposit: 0, balance: 18452310, account: 1, notes: '' },
  { id: 'TX-88405', date: '2026-11-23', desc: 'TT REMIT AL NOOR MOTORS', withdraw: 0, deposit: 2400000, balance: 18485310, account: 1, notes: 'Part payment INV-2026-0148' },
  { id: 'TX-88398', date: '2026-11-22', desc: 'KANAGAWA CARRIER', withdraw: 70400, deposit: 0, balance: 16085310, account: 1, notes: '' },
  { id: 'TX-88380', date: '2026-11-20', desc: 'YAMAMOTO MOTORS', withdraw: 1998940, deposit: 0, balance: 16155710, account: 1, notes: 'INV-2026-0147' },
  { id: 'TX-88371', date: '2026-11-18', desc: 'JEVIC INSPECTION', withdraw: 49500, deposit: 0, balance: 18154650, account: 2, notes: '' },
  { id: 'TX-88362', date: '2026-11-18', desc: 'TT REMIT MOMBASA AUTO HUB', withdraw: 0, deposit: 3473840, balance: 18204150, account: 2, notes: 'INV-2026-0146' },
  { id: 'TX-88350', date: '2026-11-15', desc: 'TEPCO ELECTRIC', withdraw: 21780, deposit: 0, balance: 14730310, account: 1, notes: '' },
  { id: 'TX-88329', date: '2026-11-12', desc: 'RENT MINATO MIRAI YARD', withdraw: 308000, deposit: 0, balance: 14752090, account: 1, notes: 'November rent' },
  { id: 'TX-88315', date: '2026-11-10', desc: 'SALARY NOVEMBER', withdraw: 1684210, deposit: 0, balance: 15060090, account: 2, notes: '6 employees' },
  { id: 'TX-88301', date: '2026-11-06', desc: 'NYK RORO FREIGHT', withdraw: 150000, deposit: 0, balance: 16744300, account: 1, notes: '' },
  { id: 'TX-88290', date: '2026-11-05', desc: 'TT REMIT LAHORE AUTO', withdraw: 0, deposit: 1890000, balance: 16894300, account: 1, notes: 'INV-2026-0141' },
  { id: 'TX-88276', date: '2026-11-02', desc: 'TAA MEMBERSHIP', withdraw: 60500, deposit: 0, balance: 15004300, account: 2, notes: '' },
];

// ── HR ─────────────────────────────────────────────
export const EMPLOYEES = [
  { id: 1, name: 'Kenji Sato', email: 'k.sato@example.com', phone: '+81 90-0000-0001', role: 'Manager', start: '2019-04', basic: 420000, hours: 8, commute: 15000, dependents: 2, status: 'active' },
  { id: 2, name: 'Yui Nakamura', email: 'y.nakamura@example.com', phone: '+81 90-0000-0002', role: 'Accountant', start: '2021-01', basic: 310000, hours: 8, commute: 12400, dependents: 0, status: 'active' },
  { id: 3, name: 'Ayaka Kobayashi', email: 'a.kobayashi@example.com', phone: '+81 90-0000-0003', role: 'Export Coordinator', start: '2022-06', basic: 280000, hours: 8, commute: 9800, dependents: 1, status: 'active' },
  { id: 4, name: 'Imran Qureshi', email: 'i.qureshi@example.com', phone: '+81 90-0000-0004', role: 'Sales Agent', start: '2023-03', basic: 260000, hours: 8, commute: 8600, dependents: 3, status: 'active' },
  { id: 5, name: 'Daisuke Ito', email: 'd.ito@example.com', phone: '+81 90-0000-0005', role: 'Driver', start: '2020-09', basic: 240000, hours: 8, commute: 6200, dependents: 1, status: 'active' },
  { id: 6, name: 'Ryo Takahashi', email: 'r.takahashi@example.com', phone: '+81 90-0000-0006', role: 'Mechanic', start: '2024-02', basic: 250000, hours: 7.5, commute: 7000, dependents: 0, status: 'inactive' },
];

// Simplified statutory calculation (health 4.99%, pension 9.15%, employment 0.6%)
export function calcSalary(emp, { overtimeHours = 0, allowances = 0, leaveDeduction = 0, other = 0, residentTax = 0 } = {}) {
  const hourly = emp.basic / (21 * emp.hours);
  const overtime = Math.round(hourly * 1.25 * overtimeHours);
  const taxable = emp.basic + overtime + allowances;
  const gross = taxable + emp.commute;
  const health = Math.round(taxable * 0.0499);
  const pension = Math.round(taxable * 0.0915);
  const employment = Math.round(gross * 0.006);
  const social = health + pension + employment;
  const base = taxable - social;
  const income = Math.max(0, Math.round((base - 88000 - emp.dependents * 32000) * 0.05));
  const total = social + income + residentTax + leaveDeduction + other;
  return { basic: emp.basic, commute: emp.commute, overtime, allowances, taxable, gross, health, pension, employment, social, base, income, resident: residentTax, leaveDeduction, other, total, net: gross - total };
}

export const SALARIES = [
  ...EMPLOYEES.filter((e) => e.status === 'active').map((e, i) => ({
    id: 40 - i, emp: e, month: '2026-11', paid: '2026-11-25', status: i < 3 ? 'paid' : 'unpaid',
    att: { days: 21, req: 21 * e.hours, worked: 21 * e.hours + [6, 0, 4, 10, 12][i], ot: [6, 0, 4, 10, 12][i], holiday: [0, 0, 0, 4, 0][i], midnight: [0, 0, 0, 0, 2][i], paidLeave: [1, 0, 0, 1, 0][i], off: 9, absence: 0, late: [0, 1, 0, 0, 2][i] },
    calc: calcSalary(e, { overtimeHours: [6, 0, 4, 10, 12][i], allowances: [30000, 10000, 15000, 20000, 5000][i], residentTax: [21500, 14200, 11800, 9600, 8900][i] }),
  })),
  ...EMPLOYEES.filter((e) => e.status === 'active').slice(0, 3).map((e, i) => ({
    id: 35 - i, emp: e, month: '2026-10', paid: '2026-10-25', status: 'paid',
    att: { days: 22, req: 22 * e.hours, worked: 22 * e.hours, ot: 0, holiday: 0, midnight: 0, paidLeave: 0, off: 9, absence: 0, late: 0 },
    calc: calcSalary(e, { allowances: [30000, 10000, 15000][i], residentTax: [21500, 14200, 11800][i] }),
  })),
];

// ── Dashboard ──────────────────────────────────────
export const DASHBOARD = {
  approved: 48612400,
  pending: 9874500,
  invoiceTotal: 58486900,
  invoiceCount: 142,
  invoiceTax: 5316990,
  expense: 6248300,
  expenseCount: 318,
  expenseTax: 571480,
  expenseWithTax: 6819780,
  purchase: 31905200,
  monthly: [
    { rev: 3120000, exp: 2480000 },
    { rev: 2860000, exp: 2310000 },
    { rev: 4450000, exp: 3420000 },
    { rev: 3980000, exp: 3190000 },
    { rev: 4720000, exp: 3610000 },
    { rev: 2540000, exp: 3080000 },
    { rev: 3890000, exp: 2950000 },
    { rev: 4310000, exp: 3340000 },
    { rev: 3760000, exp: 2870000 },
    { rev: 5120000, exp: 3720000 },
    { rev: 5610000, exp: 3940000 },
    { rev: 4252400, exp: 3243500 },
  ],
};

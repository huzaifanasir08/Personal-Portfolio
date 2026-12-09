// Dummy data for the Talha Traders preview. Every name, number and phone here is invented.

export const COMPANY = 'Talha Traders';

export const CITIES = ['Sambrial', 'Daska', 'Bhopalwala', 'Dhilam Balagan'];

export const initialCategories = [
  { id: 1, name: 'Rice & Grains', details: 'Basmati, sella and broken rice in 25 kg bags' },
  { id: 2, name: 'Flour & Sugar', details: 'Chakki atta, maida, besan and white sugar' },
  { id: 3, name: 'Edible Oil & Ghee', details: 'Cooking oil tins and banaspati ghee' },
  { id: 4, name: 'Pulses', details: 'Daal chana, masoor, moong and mash' },
  { id: 5, name: 'Spices & Salt', details: 'Ground spices, whole spices and iodized salt' },
  { id: 6, name: 'Tea & Beverages', details: 'Loose black tea, green tea and drink powders' },
  { id: 7, name: 'Cleaning & Detergents', details: 'Washing powder, dishwash bars and soaps' },
];

// sale = sale price, cost = purchase price, qty = stock on hand
export const initialProducts = [
  { id: 1, code: 'TT0001', name: 'Super Kernel Basmati Rice 25kg', categoryId: 1, brand: 'Punjab Harvest', sale: 8450, cost: 7900, qty: 64, expiry: '2026-09-30', details: 'New crop, 25 kg bag', added: '2025-11-22' },
  { id: 2, code: 'TT0002', name: 'Sella Rice 25kg', categoryId: 1, brand: 'Punjab Harvest', sale: 7200, cost: 6750, qty: 48, expiry: '2026-08-31', details: 'Golden sella, 25 kg bag', added: '2025-10-02' },
  { id: 3, code: 'TT0003', name: 'Chakki Atta 20kg', categoryId: 2, brand: 'Chenab Foods', sale: 2650, cost: 2480, qty: 120, expiry: '2026-02-15', details: 'Fine chakki flour, 20 kg', added: '2025-11-20' },
  { id: 4, code: 'TT0004', name: 'White Sugar 50kg', categoryId: 2, brand: 'Sunehri', sale: 7350, cost: 7050, qty: 35, expiry: '2027-01-31', details: 'Refined sugar, 50 kg sack', added: '2025-09-18' },
  { id: 5, code: 'TT0005', name: 'Cooking Oil 5L Tin', categoryId: 3, brand: 'Al-Barkat', sale: 2890, cost: 2700, qty: 86, expiry: '2026-06-30', details: 'Canola blend, 5 litre tin', added: '2025-11-17' },
  { id: 6, code: 'TT0006', name: 'Banaspati Ghee 16kg Tin', categoryId: 3, brand: 'Al-Barkat', sale: 8950, cost: 8500, qty: 22, expiry: '2026-04-30', details: 'Vitamin enriched ghee', added: '2025-08-30' },
  { id: 7, code: 'TT0007', name: 'Daal Chana 5kg', categoryId: 4, brand: 'Zaiqa', sale: 1450, cost: 1320, qty: 74, expiry: '2026-03-31', details: 'Cleaned, polished, 5 kg', added: '2025-10-11' },
  { id: 8, code: 'TT0008', name: 'Daal Masoor 5kg', categoryId: 4, brand: 'Zaiqa', sale: 1600, cost: 1460, qty: 18, expiry: '2025-11-10', details: 'Red lentils, 5 kg', added: '2025-06-14' },
  { id: 9, code: 'TT0009', name: 'Red Chilli Powder 1kg', categoryId: 5, brand: 'Zaiqa', sale: 980, cost: 860, qty: 55, expiry: '2025-11-05', details: 'Kutti mirch, 1 kg pack', added: '2025-05-21' },
  { id: 10, code: 'TT0010', name: 'Black Tea 950g', categoryId: 6, brand: 'Chai Ghar', sale: 1720, cost: 1580, qty: 92, expiry: '2026-12-31', details: 'Strong blend, 950 g pouch', added: '2025-11-24' },
  { id: 11, code: 'TT0011', name: 'Washing Powder 4kg', categoryId: 7, brand: 'Safa Clean', sale: 1240, cost: 1110, qty: 40, expiry: '2027-05-31', details: 'Surf type, 4 kg bag', added: '2025-09-02' },
  { id: 12, code: 'TT0012', name: 'Dishwash Bar (12 pack)', categoryId: 7, brand: 'Safa Clean', sale: 840, cost: 740, qty: 9, expiry: '2027-03-31', details: 'Lemon, carton of 12', added: '2025-07-19' },
  { id: 13, code: 'TT0013', name: 'Iodized Salt 800g (24 pack)', categoryId: 5, brand: 'Sunehri', sale: 960, cost: 850, qty: 30, expiry: '2025-10-28', details: 'Carton of 24 packets', added: '2025-04-08' },
  { id: 14, code: 'TT0014', name: 'Besan 5kg', categoryId: 2, brand: 'Chenab Foods', sale: 1350, cost: 1220, qty: 6, expiry: '2025-11-18', details: 'Gram flour, 5 kg', added: '2025-06-25' },
];

export const initialCustomers = [
  { id: 1, name: 'Bismillah Karyana Store', contact: '0300-0000101', city: 'Sambrial', address: 'Main Bazar, Sambrial', description: 'Weekly rice and oil order' },
  { id: 2, name: 'Al-Madina General Store', contact: '0300-0000102', city: 'Daska', address: 'Sialkot Road, Daska', description: 'Credit customer, 30 days' },
  { id: 3, name: 'Rehman Traders', contact: '0300-0000103', city: 'Bhopalwala', address: 'Chowk Bhopalwala', description: 'Ghee and pulses' },
  { id: 4, name: 'Usman Kiryana', contact: '0300-0000104', city: 'Dhilam Balagan', address: 'Near Jamia Masjid, Dhilam Balagan', description: 'Small retail shop' },
  { id: 5, name: 'Ghulam Rasool & Sons', contact: '0300-0000105', city: 'Daska', address: 'Grain Market, Daska', description: 'Bulk rice buyer' },
  { id: 6, name: 'Haji Akram Store', contact: '0300-0000106', city: 'Sambrial', address: 'Wazirabad Road, Sambrial', description: 'Tea and sugar' },
  { id: 7, name: 'Shaheen Super Mart', contact: '0300-0000107', city: 'Daska', address: 'College Road, Daska', description: 'Monthly bulk order' },
  { id: 8, name: 'Ali Brothers', contact: '0300-0000108', city: 'Bhopalwala', address: 'Adda Bhopalwala', description: 'Cash buyer' },
];

export const initialSuppliers = [
  { id: 1, name: 'Chenab Flour Mills', contact: '0300-0000201', city: 'Daska', address: 'Industrial Area, Daska', description: 'Atta and besan' },
  { id: 2, name: 'Punjab Rice Traders', contact: '0300-0000202', city: 'Sambrial', address: 'Rice Mandi, Sambrial', description: 'Basmati and sella rice' },
  { id: 3, name: 'Al-Barkat Oil Distributors', contact: '0300-0000203', city: 'Sambrial', address: 'GT Road, Sambrial', description: 'Cooking oil and ghee' },
  { id: 4, name: 'Sunehri Sugar Agency', contact: '0300-0000204', city: 'Daska', address: 'Pasrur Road, Daska', description: 'Sugar and salt' },
  { id: 5, name: 'Zaiqa Foods Wholesale', contact: '0300-0000205', city: 'Bhopalwala', address: 'Main Chowk, Bhopalwala', description: 'Pulses and spices' },
  { id: 6, name: 'Safa Distributors', contact: '0300-0000206', city: 'Dhilam Balagan', address: 'Bypass Road, Dhilam Balagan', description: 'Detergents and soaps' },
];

// items: [productId, qty, unitPrice]
export const initialSales = [
  { id: 1001, customerId: 1, date: '2025-11-03', items: [[1, 4, 8450], [5, 6, 2890], [10, 5, 1720]], discount: 740, paid: 59000, completed: true },
  { id: 1002, customerId: 2, date: '2025-11-05', items: [[3, 10, 2650], [4, 2, 7350]], discount: 200, paid: 25000, completed: true },
  { id: 1003, customerId: 3, date: '2025-11-08', items: [[6, 3, 8950], [7, 8, 1450], [9, 5, 980]], discount: 350, paid: 43000, completed: true },
  { id: 1004, customerId: 4, date: '2025-11-11', items: [[11, 10, 1240], [12, 6, 840], [13, 4, 960]], discount: 280, paid: 10000, completed: false },
  { id: 1005, customerId: 5, date: '2025-11-14', items: [[2, 6, 7200], [8, 5, 1600]], discount: 1200, paid: 50000, completed: true },
  { id: 1006, customerId: 6, date: '2025-11-17', items: [[10, 12, 1720], [4, 1, 7350]], discount: 0, paid: 20000, completed: true },
  { id: 1007, customerId: 7, date: '2025-11-19', items: [[1, 8, 8450], [5, 12, 2890], [14, 6, 1350]], discount: 1380, paid: 80000, completed: false },
  { id: 1008, customerId: 8, date: '2025-11-21', items: [[3, 15, 2650], [9, 10, 980]], discount: 550, paid: 49000, completed: true },
  { id: 1009, customerId: 1, date: '2025-11-23', items: [[6, 2, 8950], [7, 4, 1450]], discount: 0, paid: 23700, completed: true },
  { id: 1010, customerId: 2, date: '2025-11-24', items: [[11, 5, 1240], [10, 4, 1720]], discount: 80, paid: 0, completed: false },
];

export const purchases = [
  { ref: 'PT001', supplierId: 1, date: '2025-11-02', status: 'Received', total: 248000, paid: 248000 },
  { ref: 'PT002', supplierId: 2, date: '2025-11-04', status: 'Received', total: 395000, paid: 300000 },
  { ref: 'PT003', supplierId: 3, date: '2025-11-06', status: 'Received', total: 182500, paid: 182500 },
  { ref: 'PT004', supplierId: 4, date: '2025-11-10', status: 'Pending', total: 211500, paid: 0 },
  { ref: 'PT005', supplierId: 5, date: '2025-11-13', status: 'Received', total: 96400, paid: 50000 },
  { ref: 'PT006', supplierId: 6, date: '2025-11-16', status: 'Ordered', total: 74000, paid: 0 },
  { ref: 'PT007', supplierId: 1, date: '2025-11-20', status: 'Received', total: 124000, paid: 124000 },
  { ref: 'PT008', supplierId: 2, date: '2025-11-22', status: 'Ordered', total: 162000, paid: 40000 },
].map((p) => {
  const due = p.total - p.paid;
  return { ...p, due, payment: due === 0 ? 'Paid' : p.paid === 0 ? 'Unpaid' : 'Partial' };
});

// Monthly sales vs purchases in thousands of rupees (for the dashboard chart).
export const chartData = {
  2025: { sales: [520, 480, 610, 690, 560, 505, 640, 720, 580, 655, 742, 610], purchase: [410, 365, 520, 560, 430, 390, 540, 600, 470, 515, 590, 480] },
  2024: { sales: [430, 410, 505, 560, 470, 440, 520, 610, 500, 560, 620, 650], purchase: [350, 330, 420, 470, 380, 360, 450, 510, 410, 470, 530, 560] },
  2023: { sales: [360, 340, 420, 470, 400, 380, 450, 500, 430, 470, 520, 540], purchase: [300, 280, 350, 400, 330, 310, 380, 420, 360, 400, 440, 470] },
};

export const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

// ---- helpers ----
export const num = (n, dp = 0) =>
  Number(n || 0).toLocaleString('en-US', { minimumFractionDigits: dp, maximumFractionDigits: dp });
export const rs = (n, dp = 2) => `Rs. ${num(n, dp)}`;

export function fmtDate(iso) {
  if (!iso) return '';
  const [y, m, d] = iso.split('-').map(Number);
  return `${String(d).padStart(2, '0')} ${MONTHS[m - 1]} ${y}`;
}

export const invoiceNo = (id) => `TT32${id}S3`;

export function saleTotals(sale) {
  const total = sale.items.reduce((s, [, q, p]) => s + q * p, 0);
  const payable = total - (sale.discount || 0);
  const due = Math.max(0, payable - (sale.paid || 0));
  return { total, payable, due };
}

export function initials(name = '') {
  return name
    .replace(/[^A-Za-z ]/g, ' ')
    .split(' ')
    .filter(Boolean)
    .slice(0, 2)
    .map((w) => w[0].toUpperCase())
    .join('');
}

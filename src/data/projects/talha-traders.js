// Case study: Talha Traders, inventory and sales ledger for a wholesale trader in the Sialkot area.
const project = {
  id: 'talha-traders',
  year: '2025',
  categoryKey: 'inventory',
  accent: '#ff9f43',
  stack: ['Django 5.1', 'Python', 'SQLite', 'Django REST Framework', 'Bootstrap 5', 'jQuery', 'DataTables', 'ApexCharts'],
  en: {
    title: 'Talha Traders',
    tagline: 'Stock, sales and customer credit in one place',
    client: 'Talha Traders (wholesale trading, Sialkot)',
    platform: 'Web App · Back Office',
    summary:
      'An inventory and sales-ledger system for a wholesale trader. It tracks stock, records sales against customers, and shows who still owes money.',
    overview:
      'Talha Traders supplies groceries and household goods to small shops in towns around Sialkot. The owner uses this Django web app to keep a product catalogue with purchase and sale prices, stock and expiry dates, and to keep registers of customers and suppliers. Sales are entered on a cart-style screen: pick the customer, add products with quantities checked against stock, apply a discount and record how much was paid. The app saves the sale, reduces stock, and keeps the unpaid balance on the sales ledger and the dashboard.',
    challenge:
      'Sales on credit were tracked in registers and memory, so it was hard to see which shops still owed money and how much stock was actually left. Selling more than was in stock, or forgetting a discount, caused disputes at month end.',
    solution:
      'We built a Django back office with separate modules for products, customers, suppliers, sales and purchases. The Add Sale screen validates every quantity against live stock, works out payable and due amounts as you type, and deducts stock when the sale is saved. Every sale gets an invoice view with customer info, line items and payment status.',
    impact: [
      { label: 'Django modules', value: '5', desc: 'Products, customers, suppliers, sales and purchases are separate apps' },
      { label: 'Data models', value: '7', desc: 'Categories, brands, products, customers, suppliers, sales and purchases' },
      { label: 'Stock updates', value: 'Auto', desc: 'Each saved sale deducts its quantities from product stock' },
    ],
    features: [
      { title: 'Business dashboard', desc: 'Total sale amount, outstanding sales due, customer and supplier counts, and a monthly sales vs purchase chart.' },
      { title: 'Cart-style sale entry', desc: 'Search products, click to select, and add lines. Quantities over the available stock are blocked.' },
      { title: 'Discount, payable and due', desc: 'Discount is checked against the total, and payable and due amounts update live before saving.' },
      { title: 'Automatic stock deduction', desc: 'Saving a sale reduces each product’s quantity, so stock stays accurate without manual edits.' },
      { title: 'Sales ledger', desc: 'Every sale with total, discount, paid and due amounts, a Completed/Processing status and a Paid/Due flag.' },
      { title: 'Invoice view', desc: 'Per-sale invoice with customer info, payment and order status, line items and a totals block.' },
      { title: 'Product catalogue', desc: 'Category, brand, purchase and sale price, quantity and expiry date for every item.' },
      { title: 'Customer & supplier registers', desc: 'Contact, city and address for every shop and supplier, filtered by the towns the business serves.' },
    ],
    tags: ['Inventory', 'Sales Ledger', 'Credit Tracking', 'Django', 'Wholesale'],
  },
  ur: {
    title: 'Talha Traders',
    tagline: 'اسٹاک، سیل اور ادھار ایک جگہ',
    client: 'Talha Traders (ہول سیل کاروبار، سیالکوٹ)',
    platform: 'ویب ایپ · بیک آفس',
    summary:
      'ایک ہول سیل تاجر کے لیے انوینٹری اور سیل لیجر سسٹم۔ یہ اسٹاک کا حساب رکھتا ہے، ہر گاہک کی سیل درج کرتا ہے اور بتاتا ہے کہ کس کے ذمے کتنی رقم باقی ہے۔',
    overview:
      'Talha Traders سیالکوٹ کے آس پاس کے قصبوں میں چھوٹی دکانوں کو راشن اور گھریلو سامان سپلائی کرتا ہے۔ مالک اس Django ویب ایپ میں ہر پروڈکٹ کی خرید اور فروخت قیمت، اسٹاک اور ایکسپائری تاریخ رکھتا ہے، اور گاہکوں اور سپلائرز کا ریکارڈ بھی۔ سیل ایک کارٹ جیسی اسکرین پر درج ہوتی ہے: گاہک چنیں، اسٹاک کے مطابق مقدار کے ساتھ پروڈکٹس شامل کریں، ڈسکاؤنٹ لگائیں اور وصول شدہ رقم لکھیں۔ ایپ سیل محفوظ کرتی ہے، اسٹاک کم کرتی ہے اور باقی رقم سیل لیجر اور Dashboard پر دکھاتی ہے۔',
    challenge:
      'ادھار کی سیل رجسٹر اور یادداشت پر چلتی تھی، اس لیے یہ دیکھنا مشکل تھا کہ کون سی دکان پر کتنا ادھار ہے اور گودام میں اصل اسٹاک کتنا ہے۔ اسٹاک سے زیادہ مال بیچ دینا یا ڈسکاؤنٹ بھول جانا مہینے کے آخر میں جھگڑے کا سبب بنتا تھا۔',
    solution:
      'ہم نے Django میں بیک آفس بنایا جس میں پروڈکٹس، گاہک، سپلائر، سیل اور خریداری کے الگ ماڈیول ہیں۔ نئی سیل کی اسکرین ہر مقدار کو موجودہ اسٹاک سے چیک کرتی ہے، لکھتے ہی قابلِ ادائیگی اور باقی رقم نکالتی ہے، اور سیل محفوظ ہوتے ہی اسٹاک کم کر دیتی ہے۔ ہر سیل کا انوائس پیج گاہک کی معلومات، آئٹمز اور ادائیگی کی صورتحال دکھاتا ہے۔',
    impact: [
      { label: 'Django ماڈیول', value: '5', desc: 'پروڈکٹس، گاہک، سپلائر، سیل اور خریداری الگ الگ ایپس ہیں' },
      { label: 'ڈیٹا ماڈل', value: '7', desc: 'کیٹیگری، برانڈ، پروڈکٹ، گاہک، سپلائر، سیل اور خریداری' },
      { label: 'اسٹاک اپڈیٹ', value: 'خودکار', desc: 'ہر محفوظ سیل اپنی مقدار پروڈکٹ کے اسٹاک سے کم کر دیتی ہے' },
    ],
    features: [
      { title: 'کاروباری Dashboard', desc: 'کل سیل، باقی ادھار، گاہکوں اور سپلائرز کی تعداد، اور ماہانہ سیل بمقابلہ خریداری چارٹ۔' },
      { title: 'کارٹ جیسی سیل انٹری', desc: 'پروڈکٹ تلاش کریں، کلک کر کے چنیں اور لائن شامل کریں۔ اسٹاک سے زیادہ مقدار نہیں لی جا سکتی۔' },
      { title: 'ڈسکاؤنٹ، قابلِ ادائیگی اور باقی', desc: 'ڈسکاؤنٹ کل رقم سے زیادہ نہیں ہو سکتا، اور محفوظ کرنے سے پہلے ہی قابلِ ادائیگی اور باقی رقم نظر آتی ہے۔' },
      { title: 'خودکار اسٹاک کٹوتی', desc: 'سیل محفوظ ہوتے ہی ہر پروڈکٹ کی مقدار کم ہو جاتی ہے، ہاتھ سے کچھ بدلنے کی ضرورت نہیں۔' },
      { title: 'سیل لیجر', desc: 'ہر سیل کی کل رقم، ڈسکاؤنٹ، وصولی اور باقی، مکمل/زیرِ عمل اسٹیٹس اور ادا/باقی کا نشان۔' },
      { title: 'انوائس پیج', desc: 'ہر سیل کا انوائس جس میں گاہک کی معلومات، ادائیگی اور آرڈر اسٹیٹس، آئٹمز اور ٹوٹل ہیں۔' },
      { title: 'پروڈکٹ کیٹلاگ', desc: 'ہر آئٹم کی کیٹیگری، برانڈ، خرید و فروخت قیمت، مقدار اور ایکسپائری تاریخ۔' },
      { title: 'گاہک اور سپلائر رجسٹر', desc: 'ہر دکان اور سپلائر کا رابطہ نمبر، شہر اور پتہ، کاروبار کے قصبوں کے مطابق فلٹر کے ساتھ۔' },
    ],
    tags: ['انوینٹری', 'سیل لیجر', 'ادھار کا حساب', 'Django', 'ہول سیل'],
  },
  pages: [
    {
      path: '',
      en: { name: 'Dashboard', desc: 'Sales and purchase totals, outstanding dues, counts, a monthly sales vs purchase chart, recent and expired products.' },
      ur: { name: 'Dashboard', desc: 'سیل اور خریداری کا ٹوٹل، باقی ادھار، گنتی، ماہانہ سیل بمقابلہ خریداری چارٹ، نئی اور ایکسپائر پروڈکٹس۔' },
    },
    {
      path: 'sales/new',
      en: { name: 'Add Sale', desc: 'Pick a customer, click products, enter quantities checked against stock, then apply discount and paid amount.' },
      ur: { name: 'نئی سیل', desc: 'گاہک چنیں، پروڈکٹس پر کلک کریں، اسٹاک کے مطابق مقدار لکھیں، پھر ڈسکاؤنٹ اور وصول شدہ رقم درج کریں۔' },
    },
    {
      path: 'sales',
      en: { name: 'Sales List', desc: 'The sales ledger with total, discount, paid and due per sale, order status and payment flag.' },
      ur: { name: 'سیل لسٹ', desc: 'سیل لیجر: ہر سیل کی کل رقم، ڈسکاؤنٹ، وصولی اور باقی، آرڈر اسٹیٹس اور ادائیگی کا نشان۔' },
    },
    {
      path: 'sales/1001',
      en: { name: 'Sale Invoice', desc: 'Invoice view for one sale: customer info, payment status, line items and the totals block.' },
      ur: { name: 'سیل انوائس', desc: 'ایک سیل کا انوائس: گاہک کی معلومات، ادائیگی کی صورتحال، آئٹمز اور ٹوٹل۔' },
    },
    {
      path: 'products',
      en: { name: 'Product List', desc: 'Catalogue with category, brand, sale and purchase price and stock, with filters and search.' },
      ur: { name: 'پروڈکٹ لسٹ', desc: 'کیٹیگری، برانڈ، فروخت اور خرید قیمت اور اسٹاک کے ساتھ کیٹلاگ، فلٹر اور سرچ سمیت۔' },
    },
    {
      path: 'products/add',
      en: { name: 'Add Product', desc: 'Form for a new item: name, category, brand, expiry, quantity and both prices.' },
      ur: { name: 'نئی پروڈکٹ', desc: 'نئے آئٹم کا فارم: نام، کیٹیگری، برانڈ، ایکسپائری، مقدار اور دونوں قیمتیں۔' },
    },
    {
      path: 'categories',
      en: { name: 'Category List', desc: 'Product categories with descriptions, and a quick form to add a new one.' },
      ur: { name: 'کیٹیگری لسٹ', desc: 'پروڈکٹ کیٹیگریز اور ان کی تفصیل، نئی کیٹیگری شامل کرنے کے فارم کے ساتھ۔' },
    },
    {
      path: 'customers',
      en: { name: 'Customer List', desc: 'Register of shops the business sells to, with contact, city and address.' },
      ur: { name: 'گاہکوں کی لسٹ', desc: 'ان دکانوں کا رجسٹر جنہیں مال بیچا جاتا ہے، رابطہ نمبر، شہر اور پتے کے ساتھ۔' },
    },
    {
      path: 'purchases',
      en: { name: 'Purchase List', desc: 'Purchases from suppliers with reference, status, grand total, paid, due and payment status.' },
      ur: { name: 'خریداری لسٹ', desc: 'سپلائرز سے خریداری: ریفرنس، اسٹیٹس، کل رقم، ادا شدہ، باقی اور ادائیگی کی صورتحال۔' },
    },
  ],
};

export default project;

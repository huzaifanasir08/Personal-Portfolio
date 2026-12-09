// Site copy for the Mazher Hussnain land-records preview (Urdu default + English).
// Contact details are placeholders; the map is a static illustration.

export const CONTACT = {
  phoneDisplay: '0300-0000000',
  phoneIntl: '+923000000000',
};

export const SECTIONS = ['services', 'process', 'documents', 'faq', 'contact'];

const ur = {
  dir: 'rtl',
  name: 'مظہر حسنین',
  role: 'منظور شدہ اراضی معاون',
  role2: 'رجسٹرڈ وثیقہ نویس',
  switchTo: 'English',
  menu: 'مینو',
  nav: [
    { id: 'services', label: 'سہولیات' },
    { id: 'process', label: 'طریقہ کار' },
    { id: 'documents', label: 'ضروری کاغذات' },
    { id: 'faq', label: 'سوالات' },
    { id: 'contact', label: 'رابطہ' },
  ],
  cta: { call: 'ابھی کال کریں', whatsapp: 'واٹس ایپ کریں', directions: 'نقشے میں دیکھیں' },
  hero: {
    eyebrow: 'اولڈ کچہری کمپاؤنڈ، سمبڑیال',
    title: 'زمین کے ریکارڈ کا ہر کام — ایک ہی جگہ',
    lead: 'فرد کا حصول ہو یا ای رجسٹری، اراضی ریکارڈ سے متعلق ہر کام میں درست، تیز اور قابلِ اعتماد رہنمائی۔',
    badges: ['منظور شدہ اراضی معاون', 'رجسٹرڈ وثیقہ نویس', 'ہر قسم کی فرد و ای رجسٹری'],
  },
  glance: { title: 'سہولیات' },
  services: {
    kicker: 'ہماری خدمات',
    title: 'سہولیات',
    lead: 'اراضی ریکارڈ اور رجسٹری سے متعلق تمام کام ایک چھت تلے۔',
    items: [
      { id: 'fard', title: 'فرد کا حصول', desc: 'اراضی ریکارڈ سینٹر سے اپنی زمین کی فرد (ملکیتی ریکارڈ) آسانی سے حاصل کریں۔', featured: true },
      { id: 'sale', title: 'فرد برائے بیع', desc: 'زمین کی خرید و فروخت اور انتقال کے لیے درکار فرد۔' },
      { id: 'personal', title: 'فرد برائے ذاتی ریکارڈ', desc: 'اپنے ذاتی ریکارڈ اور ملکیت کی تصدیق کے لیے فرد۔' },
      { id: 'surety', title: 'فرد برائے ضمانت', desc: 'عدالتی ضمانت (زرِ ضمانت) میں پیش کرنے کے لیے فرد۔' },
      { id: 'other', title: 'دیگر ہر قسم کے فرد', desc: 'رہن، وراثت اور دیگر مقاصد کے لیے ہر قسم کی فرد۔' },
      { id: 'eregistry', title: 'ای رجسٹری — ہر قسم', desc: 'بیع نامہ، ہبہ نامہ اور دیگر وثیقہ جات کی تیاری اور ای رجسٹریشن۔', featured: true },
      { id: 'info', title: 'معلومات', desc: 'خسرہ، کھیوٹ، انتقال اور رجسٹری سے متعلق درست معلومات اور رہنمائی۔' },
    ],
  },
  process: {
    kicker: 'آسان طریقہ',
    title: 'کام کیسے ہوتا ہے؟',
    steps: [
      { title: 'رابطہ کریں', desc: 'کال یا واٹس ایپ پر اپنا کام بتائیں، یا دفتر تشریف لائیں۔' },
      { title: 'کاغذات دیں', desc: 'شناختی کارڈ اور زمین کی تفصیل (موضع، کھیوٹ / خسرہ نمبر) فراہم کریں۔' },
      { title: 'کارروائی', desc: 'درخواست یا وثیقہ تیار کر کے متعلقہ سینٹر میں کارروائی مکمل کروائی جاتی ہے۔' },
      { title: 'کام مکمل', desc: 'فرد یا رجسٹری کے کاغذات آپ کے حوالے۔' },
    ],
  },
  documents: {
    kicker: 'تیاری',
    title: 'ساتھ کیا لائیں؟',
    note: 'ضروری کاغذات کام کی نوعیت کے مطابق مختلف ہو سکتے ہیں — آنے سے پہلے کال کر کے تصدیق کر لیں۔',
    groups: [
      {
        title: 'فرد کے لیے',
        items: [
          'مالک کا اصل شناختی کارڈ',
          'موضع / گاؤں کا نام',
          'کھیوٹ، کھتونی یا خسرہ نمبر (اگر معلوم ہو)',
          'فرد کا مقصد (بیع، ضمانت، ذاتی ریکارڈ وغیرہ)',
        ],
      },
      {
        title: 'ای رجسٹری کے لیے',
        items: [
          'خریدار اور فروخت کنندہ کے اصل شناختی کارڈ',
          'فرد برائے بیع',
          'گواہان کے شناختی کارڈ',
          'جائیداد کی مکمل تفصیل اور طے شدہ رقم',
        ],
      },
    ],
  },
  faq: {
    kicker: 'عام سوالات',
    title: 'اکثر پوچھے جانے والے سوالات',
    items: [
      {
        q: 'فرد کیا ہوتی ہے؟',
        a: 'فرد اراضی ریکارڈ کی مصدقہ نقل ہے جس میں زمین کے مالک، اس کے حصے اور رقبے کی تفصیل درج ہوتی ہے۔ یہ خرید و فروخت، ضمانت، قرض اور دیگر سرکاری کاموں میں درکار ہوتی ہے۔',
      },
      {
        q: 'ای رجسٹری کیا ہے؟',
        a: 'ای رجسٹری جائیداد کے وثیقہ جات (مثلاً بیع نامہ، ہبہ نامہ) کی کمپیوٹرائزڈ رجسٹریشن کا نظام ہے۔ وثیقہ کی تیاری سے رجسٹری مکمل ہونے تک ہر مرحلے میں رہنمائی دی جاتی ہے۔',
      },
      {
        q: 'کیا آپ وکیل ہیں؟',
        a: 'نہیں۔ ہم منظور شدہ اراضی معاون اور رجسٹرڈ وثیقہ نویس ہیں۔ عدالتی مقدمات یا قانونی مشورے کے لیے کسی وکیل سے رجوع کریں۔',
      },
      {
        q: 'کیا واٹس ایپ پر رابطہ ہو سکتا ہے؟',
        a: 'جی ہاں، اسی نمبر پر واٹس ایپ کر کے اپنا کام اور سوال بتا دیں، جواب دے دیا جائے گا۔',
      },
    ],
  },
  contact: {
    kicker: 'رابطہ',
    title: 'تشریف لائیں یا کال کریں',
    lead: 'کسی بھی فرد یا رجسٹری کے کام کے لیے ابھی رابطہ کریں۔',
    phone: 'فون',
    whatsapp: 'واٹس ایپ',
    address: 'پتہ',
    addressText: 'اولڈ کچہری کمپاؤنڈ، سمبڑیال، ضلع سیالکوٹ',
    mapPlace: 'اولڈ کچہری کمپاؤنڈ',
    mapTown: 'سمبڑیال',
    mapRoad: 'سیالکوٹ روڈ',
    mapNote: 'نقشہ (ڈیمو)',
  },
  footer: {
    disclaimer:
      'یہ ایک نجی خدمت کی ویب سائٹ ہے، پنجاب لینڈ ریکارڈ اتھارٹی یا کسی سرکاری ادارے کی سرکاری ویب سائٹ نہیں۔ یہاں دی گئی معلومات عمومی رہنمائی کے لیے ہیں، قانونی مشورہ نہیں۔',
    rights: 'جملہ حقوق محفوظ ہیں۔',
  },
  floating: { call: 'کال کریں', whatsapp: 'واٹس ایپ' },
  toast: {
    call: 'ڈیمو: کال کا بٹن فون ایپ کھولتا ہے',
    whatsapp: 'ڈیمو: واٹس ایپ پر پیغام کھلتا ہے',
    map: 'ڈیمو: گوگل میپس میں مقام کھلتا ہے',
  },
};

const en = {
  dir: 'ltr',
  name: 'Mazher Hussnain',
  role: 'Approved Land Record Assistant',
  role2: 'Registered Deed Writer',
  switchTo: 'اردو',
  menu: 'Menu',
  nav: [
    { id: 'services', label: 'Services' },
    { id: 'process', label: 'Process' },
    { id: 'documents', label: 'Documents' },
    { id: 'faq', label: 'FAQ' },
    { id: 'contact', label: 'Contact' },
  ],
  cta: { call: 'Call Now', whatsapp: 'WhatsApp', directions: 'Open in Maps' },
  hero: {
    eyebrow: 'Old Kachehri Compound, Sambrial',
    title: 'Every land record task — in one place',
    lead: 'From obtaining a Fard to e-Registry, get accurate, quick and reliable help with all your land record work.',
    badges: ['Approved Land Record Assistant', 'Registered Deed Writer', 'All types of Fard & e-Registry'],
  },
  glance: { title: 'Services' },
  services: {
    kicker: 'What we do',
    title: 'Services',
    lead: 'All land record and registry work under one roof.',
    items: [
      { id: 'fard', title: 'Obtaining Fard', desc: 'Get the Fard (ownership record) of your land from the Land Record Centre without the hassle.', featured: true },
      { id: 'sale', title: 'Fard for Sale', desc: 'The Fard required for selling or transferring land.' },
      { id: 'personal', title: 'Fard for Personal Record', desc: 'A Fard for your own records and to verify ownership.' },
      { id: 'surety', title: 'Fard for Surety (Zamanat)', desc: 'A Fard to submit when standing surety in court matters.' },
      { id: 'other', title: 'All Other Types of Fard', desc: 'Fard for mortgage, inheritance and any other purpose.' },
      { id: 'eregistry', title: 'e-Registry — All Types', desc: 'Drafting and e-registration of sale deeds, gift deeds and other deeds.', featured: true },
      { id: 'info', title: 'Information', desc: 'Accurate information and guidance on khasra, khewat, mutation (intiqal) and registry.' },
    ],
  },
  process: {
    kicker: 'Simple process',
    title: 'How it works',
    steps: [
      { title: 'Get in touch', desc: 'Call or WhatsApp to explain your work, or visit the office.' },
      { title: 'Share documents', desc: 'Provide your CNIC and land details (mauza, khewat / khasra number).' },
      { title: 'Processing', desc: 'The application or deed is prepared and processed at the relevant centre.' },
      { title: 'Done', desc: 'Your Fard or registry papers are handed over to you.' },
    ],
  },
  documents: {
    kicker: 'Be prepared',
    title: 'What to bring',
    note: 'Required documents vary by task — please call to confirm before you visit.',
    groups: [
      {
        title: 'For a Fard',
        items: [
          "Owner's original CNIC",
          'Name of the mauza / village',
          'Khewat, khatooni or khasra number (if known)',
          'Purpose of the Fard (sale, surety, personal record, etc.)',
        ],
      },
      {
        title: 'For e-Registry',
        items: [
          'Original CNICs of buyer and seller',
          'Fard for sale',
          "Witnesses' CNICs",
          'Full property details and the agreed amount',
        ],
      },
    ],
  },
  faq: {
    kicker: 'Common questions',
    title: 'Frequently asked questions',
    items: [
      {
        q: 'What is a Fard?',
        a: 'A Fard is a certified copy of the land record showing the owner, their share and the area of the land. It is needed for sales, surety, loans and other official work.',
      },
      {
        q: 'What is e-Registry?',
        a: 'e-Registry is the computerised system for registering property deeds (such as sale or gift deeds). You get guidance at every step, from drafting the deed to completing the registry.',
      },
      {
        q: 'Are you a lawyer?',
        a: 'No. We are an approved land record assistant and registered deed writer. For court cases or legal advice, please consult a lawyer.',
      },
      {
        q: 'Can I contact you on WhatsApp?',
        a: 'Yes — send a WhatsApp message on the same number with your work or question and you will get a reply.',
      },
    ],
  },
  contact: {
    kicker: 'Contact',
    title: 'Visit or call us',
    lead: 'Get in touch now for any Fard or registry work.',
    phone: 'Phone',
    whatsapp: 'WhatsApp',
    address: 'Address',
    addressText: 'Old Kachehri Compound, Sambrial, District Sialkot',
    mapPlace: 'Old Kachehri Compound',
    mapTown: 'Sambrial',
    mapRoad: 'Sialkot Road',
    mapNote: 'Map (demo)',
  },
  footer: {
    disclaimer:
      'This is a private service website — not an official website of the Punjab Land Record Authority or any government body. Information here is general guidance, not legal advice.',
    rights: 'All rights reserved.',
  },
  floating: { call: 'Call', whatsapp: 'WhatsApp' },
  toast: {
    call: 'Demo: the call button opens the phone dialer',
    whatsapp: 'Demo: opens a pre-filled WhatsApp chat',
    map: 'Demo: opens the office location in Google Maps',
  },
};

export const content = { ur, en };

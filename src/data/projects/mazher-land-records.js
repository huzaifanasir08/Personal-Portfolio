const project = {
  id: 'mazher-land-records',
  year: '2026',
  categoryKey: 'web',
  accent: '#0f7a3b',
  stack: ['React 18', 'Vite 5', 'CSS Custom Properties', 'RTL Layout', 'Noto Nastaliq Urdu', 'IntersectionObserver', 'Google Maps Embed', 'WhatsApp Click-to-Chat'],
  en: {
    title: 'Mazher Hussnain Land Records',
    tagline: 'Every land record task, in one place',
    client: 'Mazher Hussnain · Land Record Services, Sambrial',
    platform: 'Bilingual Website (Urdu / English)',
    summary:
      'An Urdu-first, right-to-left website for an approved land record assistant and deed writer, built so local landowners can call or WhatsApp in one tap.',
    overview:
      'Mazher Hussnain is an approved land record assistant and registered deed writer at Old Kachehri Compound, Sambrial. He helps people get a Fard (certified land ownership record), complete e-Registry of property deeds and understand their land records. The website opens in Urdu with Nastaliq script and a full right-to-left layout, and switches to English with one button. It explains every service in plain words, shows the four-step process and the documents to bring, answers common questions, and puts the call, WhatsApp and map links on every screen.',
    challenge:
      'Most of his clients are landowners, buyers and sellers who read Urdu, use their phones and want to talk to a person, not fill in forms. His only marketing was a printed banner, and land record terms like Fard, khewat and intiqal confuse first-time visitors. The site had to feel familiar, be easy to read in Nastaliq and turn every visit into a call or a WhatsApp message.',
    solution:
      'We built a fast single-page React site that carries over the green and yellow look and the chevron arrows from his banner. All copy lives in one Urdu and English content file. The language choice is remembered and can be set from the URL. Sticky call and WhatsApp buttons, a pre-filled WhatsApp message, a "what to bring" checklist and a Google Maps embed take visitors from reading to contacting in seconds.',
    impact: [
      { label: 'Languages', value: '2', desc: 'Urdu (right-to-left, Nastaliq) by default and English with one toggle; the choice is remembered.' },
      { label: 'Services', value: '7', desc: 'Every Fard type, e-Registry and land record information, each explained in simple words.' },
      { label: 'Runtime deps', value: '2', desc: 'Only React and React DOM. No UI kit, router or i18n library, so the site loads fast on mobile data.' },
    ],
    features: [
      { title: 'Urdu-first RTL layout', desc: 'The site opens in Urdu with Noto Nastaliq Urdu, a full right-to-left layout and line heights tuned so the script never clips.' },
      { title: 'One-tap language switch', desc: 'A header toggle swaps every string, the page direction and the document title. The choice is saved, and ?lang=en can be added to share an English link.' },
      { title: 'Call and WhatsApp everywhere', desc: 'Click-to-call buttons, a WhatsApp link with a pre-filled greeting and floating action buttons that stay on screen while scrolling.' },
      { title: 'Banner-inspired "Services" card', desc: 'The hero recreates the client\'s printed banner: a yellow heading, lime service pills and the phone number underneath.' },
      { title: 'Step-by-step process', desc: 'Four numbered steps (shown in Urdu digits in Urdu) explain how a Fard or registry job moves from first contact to handover.' },
      { title: 'Documents checklist', desc: 'Separate lists of what to bring for a Fard and for e-Registry, plus a reminder to call before visiting.' },
      { title: 'Plain-language FAQ', desc: 'An accordion explains what a Fard and e-Registry are, and clearly says the service is not a law office.' },
      { title: 'Map and directions', desc: 'An embedded office map with an "Open in Maps" button, plus a footer disclaimer saying this is not a government website.' },
    ],
    tags: ['Bilingual', 'Urdu RTL', 'Local Business', 'Land Records', 'React'],
  },
  ur: {
    title: 'Mazher Hussnain Land Records',
    tagline: 'زمین کے ریکارڈ کا ہر کام، ایک ہی جگہ',
    client: 'Mazher Hussnain · لینڈ ریکارڈ سروسز، سمبڑیال',
    platform: 'دو زبانوں والی ویب سائٹ (اردو / انگریزی)',
    summary:
      'منظور شدہ اراضی معاون اور وثیقہ نویس کے لیے اردو میں، دائیں سے بائیں چلنے والی ویب سائٹ، جہاں سے مقامی لوگ ایک کلک میں کال یا واٹس ایپ کر سکتے ہیں۔',
    overview:
      'Mazher Hussnain اولڈ کچہری کمپاؤنڈ سمبڑیال میں منظور شدہ اراضی معاون اور رجسٹرڈ وثیقہ نویس ہیں۔ وہ لوگوں کو فرد (زمین کا مصدقہ ملکیتی ریکارڈ) دلوانے، جائیداد کی ای رجسٹری کروانے اور زمین کے ریکارڈ کی معلومات دینے کا کام کرتے ہیں۔ ویب سائٹ نستعلیق اردو میں، دائیں سے بائیں ترتیب کے ساتھ کھلتی ہے اور ایک بٹن سے انگریزی میں بدل جاتی ہے۔ اس میں ہر سہولت آسان الفاظ میں بتائی گئی ہے، کام کے چار مراحل اور ساتھ لانے والے کاغذات درج ہیں، عام سوالوں کے جواب ہیں، اور کال، واٹس ایپ اور نقشے کے بٹن ہر جگہ موجود ہیں۔',
    challenge:
      'ان کے زیادہ تر گاہک زمین کے مالک، خریدار اور بیچنے والے ہیں جو اردو پڑھتے ہیں، موبائل استعمال کرتے ہیں اور فارم بھرنے کے بجائے سیدھی بات کرنا چاہتے ہیں۔ ان کی واحد تشہیر ایک چھپا ہوا بینر تھا، اور فرد، کھیوٹ اور انتقال جیسے الفاظ نئے لوگوں کو الجھا دیتے ہیں۔ ویب سائٹ کو جانی پہچانی لگنا تھا، نستعلیق میں آسانی سے پڑھی جانی تھی اور ہر وزٹ کو کال یا واٹس ایپ میں بدلنا تھا۔',
    solution:
      'ہم نے ایک تیز، ایک صفحے والی React ویب سائٹ بنائی جس میں بینر کا سبز اور پیلا رنگ اور تیر کے نشان شامل ہیں۔ اردو اور انگریزی کا سارا متن ایک ہی فائل میں ہے۔ زبان کا انتخاب یاد رکھا جاتا ہے اور لنک سے بھی بدلا جا سکتا ہے۔ کال اور واٹس ایپ کے ہمیشہ نظر آنے والے بٹن، پہلے سے لکھا واٹس ایپ پیغام، کاغذات کی فہرست اور گوگل میپ کی مدد سے لوگ چند سیکنڈ میں رابطہ کر لیتے ہیں۔',
    impact: [
      { label: 'زبانیں', value: '2', desc: 'پہلے اردو (دائیں سے بائیں، نستعلیق) اور ایک بٹن سے انگریزی؛ انتخاب یاد رہتا ہے۔' },
      { label: 'سہولیات', value: '7', desc: 'ہر قسم کی فرد، ای رجسٹری اور اراضی ریکارڈ کی معلومات، سب آسان الفاظ میں۔' },
      { label: 'لائبریریاں', value: '2', desc: 'صرف React اور React DOM۔ کوئی اضافی لائبریری نہیں، اس لیے موبائل ڈیٹا پر بھی سائٹ جلدی کھلتی ہے۔' },
    ],
    features: [
      { title: 'اردو اور دائیں سے بائیں ترتیب', desc: 'سائٹ Noto Nastaliq Urdu فونٹ میں کھلتی ہے، پوری ترتیب دائیں سے بائیں ہے اور لائنوں میں اتنی جگہ ہے کہ حروف نہیں کٹتے۔' },
      { title: 'ایک کلک میں زبان کی تبدیلی', desc: 'ہیڈر کا بٹن سارا متن، صفحے کی سمت اور عنوان بدل دیتا ہے۔ انتخاب محفوظ رہتا ہے اور ?lang=en سے انگریزی لنک بھیجا جا سکتا ہے۔' },
      { title: 'ہر جگہ کال اور واٹس ایپ', desc: 'کال کے بٹن، پہلے سے لکھے سلام والا واٹس ایپ لنک اور اسکرول کے دوران ساتھ رہنے والے بٹن۔' },
      { title: 'بینر جیسا "سہولیات" کارڈ', desc: 'ہیرو میں گاہک کے چھپے ہوئے بینر جیسا ڈیزائن: پیلی سرخی، ہلکے سبز خانوں میں سہولیات اور نیچے فون نمبر۔' },
      { title: 'کام کا طریقہ', desc: 'چار مراحل (اردو میں اردو ہندسوں کے ساتھ) بتاتے ہیں کہ فرد یا رجسٹری کا کام رابطے سے کاغذات ملنے تک کیسے ہوتا ہے۔' },
      { title: 'ضروری کاغذات کی فہرست', desc: 'فرد اور ای رجسٹری کے لیے الگ الگ فہرست، اور آنے سے پہلے کال کر کے تصدیق کرنے کی یاد دہانی۔' },
      { title: 'آسان سوال و جواب', desc: 'اکارڈین میں بتایا گیا ہے کہ فرد اور ای رجسٹری کیا ہیں، اور صاف لکھا ہے کہ یہ وکیل کا دفتر نہیں۔' },
      { title: 'نقشہ اور راستہ', desc: 'دفتر کا نقشہ اور "نقشے میں دیکھیں" کا بٹن، اور فوٹر میں وضاحت کہ یہ سرکاری ویب سائٹ نہیں۔' },
    ],
    tags: ['دو زبانیں', 'اردو RTL', 'مقامی کاروبار', 'اراضی ریکارڈ', 'React'],
  },
  pages: [
    {
      path: '',
      en: { name: 'Home (Urdu)', desc: 'The default Urdu, right-to-left home page: hero with call and WhatsApp buttons and the banner-style "Services" card.' },
      ur: { name: 'ہوم (اردو)', desc: 'اردو میں دائیں سے بائیں کھلنے والا مرکزی صفحہ: کال اور واٹس ایپ کے بٹن اور بینر جیسا "سہولیات" کارڈ۔' },
    },
    {
      path: 'en',
      en: { name: 'Home (English)', desc: 'The same page in English after one tap on the language toggle, with Poppins type and a left-to-right layout.' },
      ur: { name: 'ہوم (انگریزی)', desc: 'زبان کا بٹن دبانے پر یہی صفحہ انگریزی میں، Poppins فونٹ اور بائیں سے دائیں ترتیب کے ساتھ۔' },
    },
    {
      path: 'services',
      en: { name: 'Services', desc: 'Seven service cards. "Obtaining Fard" and "e-Registry" are highlighted as the main services.' },
      ur: { name: 'سہولیات', desc: 'سات سہولیات کے کارڈ، جن میں "فرد کا حصول" اور "ای رجسٹری" نمایاں ہیں۔' },
    },
    {
      path: 'process',
      en: { name: 'How it works', desc: 'Four numbered steps on a green band, from first contact to receiving the Fard or registry papers.' },
      ur: { name: 'طریقہ کار', desc: 'سبز پٹی پر چار مراحل، رابطے سے لے کر فرد یا رجسٹری کے کاغذات ملنے تک۔' },
    },
    {
      path: 'en/documents',
      en: { name: 'What to bring', desc: 'Checklists of documents needed for a Fard and for e-Registry, with a reminder to call first.' },
      ur: { name: 'ضروری کاغذات', desc: 'فرد اور ای رجسٹری کے لیے ضروری کاغذات کی فہرستیں، اور پہلے کال کرنے کی یاد دہانی۔' },
    },
    {
      path: 'en/faq',
      en: { name: 'FAQ', desc: 'An accordion that explains Fard and e-Registry in plain words and makes clear this is not a law office.' },
      ur: { name: 'سوالات', desc: 'اکارڈین جس میں فرد اور ای رجسٹری آسان الفاظ میں بتائی گئی ہیں، اور واضح ہے کہ یہ وکیل کا دفتر نہیں۔' },
    },
    {
      path: 'contact',
      en: { name: 'Contact & map', desc: 'Phone, WhatsApp and address cards beside the office map, followed by the footer and its disclaimer.' },
      ur: { name: 'رابطہ اور نقشہ', desc: 'فون، واٹس ایپ اور پتے کے کارڈ، ساتھ دفتر کا نقشہ، اور نیچے فوٹر اور وضاحت۔' },
    },
  ],
};

export default project;

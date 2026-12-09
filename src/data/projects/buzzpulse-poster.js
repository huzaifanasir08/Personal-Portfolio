// Case study: BuzzPulsePoster, a bulk Instagram scheduling and auto-publishing platform.
const project = {
  id: 'buzzpulse-poster',
  year: '2025',
  categoryKey: 'saas',
  accent: '#2b69e9',
  stack: ['React 19', 'Tailwind CSS', 'Recharts', 'Django 5 · DRF', 'Celery + Redis', 'MySQL', 'Instagram Graph API', 'Google Cloud Storage', 'Docker'],
  en: {
    title: 'BuzzPulsePoster',
    tagline: 'Bulk Instagram scheduling on autopilot',
    client: 'Social media agency (Instagram growth)',
    platform: 'Web App + Background Workers',
    summary:
      'A scheduling platform that turns a batch of photos and reels into a paced posting queue and publishes it to many Instagram accounts through the official Graph API.',
    overview:
      'BuzzPulsePoster is an internal tool for a team that runs many Instagram Business and Creator accounts. An operator uploads a batch of photos or videos, writes one caption and a set of hashtags, picks an account and chooses how to pace the batch: a fixed gap of 1 to 36 hours between posts, or one post every day at a set time. Each file becomes its own scheduled post. A Celery worker then publishes due posts through the Instagram Graph API, routes every call through that account\'s own proxy, records what happened, and cleans the media out of cloud storage. A statistics screen shows each account\'s scheduled, posted and failed counts and a 7-day breakdown.',
    challenge:
      'Posting daily content by hand across several Instagram accounts is slow and error-prone. Posting in bursts from one IP also looks like spam. Long-lived access tokens expire after 60 days, and video uploads need polling before they can be published, so a simple cron script kept breaking.',
    solution:
      'We built a React dashboard for uploading, validating and scheduling media, backed by a Django REST API, MySQL and Google Cloud Storage. A Redis-locked Celery task publishes one due post per run with retries and status polling for reels. It refreshes tokens older than 50 days, adds random jitter to every slot, and emails the admin when something fails.',
    impact: [
      { label: 'Pacing modes', value: '2 modes', desc: 'Space posts 1–36 hours apart, or publish one per day at a chosen time.' },
      { label: 'Random jitter', value: '1–15 min', desc: 'Every scheduled slot gets a random offset so the posting pattern looks natural.' },
      { label: 'Token refresh', value: '50 days', desc: 'Long-lived Instagram tokens are refreshed automatically before they expire.' },
    ],
    features: [
      { title: 'Bulk media upload', desc: 'Pick many photos and videos at once, preview them in a grid, remove any, and watch a progress bar for each file.' },
      { title: 'Instagram spec checks', desc: 'Size, width, aspect ratio and video length are checked in the browser before upload, and each bad file is explained in its own message.' },
      { title: 'Post or Reels mode', desc: 'A toggle switches between feed posts and Reels. The server also detects the type of each file from its extension.' },
      { title: 'Smart pacing', desc: 'Choose a safety delay between posts or a daily time slot. Times are worked out in Eastern Time, and a slot that has already passed moves to the next day.' },
      { title: 'Per-account proxies', desc: 'Each connected account stores its own proxy, and every Graph API call for that account goes through it.' },
      { title: 'Reliable background publisher', desc: 'A Redis lock stops two workers from posting at once. Uploads are retried, and the worker polls the status of each reel until it is ready to publish.' },
      { title: 'Statistics dashboard', desc: 'Four donut summaries (tried, post types, posted vs failed, files cleaned) and a 7-day grouped bar chart for any account.' },
      { title: 'Post queue and cleanup', desc: 'Every post is tracked with tried, posted and file-deleted flags plus a log line. Media is deleted from cloud storage after publishing.' },
    ],
    tags: ['Instagram API', 'Scheduling', 'Automation', 'Celery', 'Dashboard'],
  },
  ur: {
    title: 'BuzzPulsePoster',
    tagline: 'انسٹاگرام پوسٹس کی بلک شیڈولنگ، خود بخود',
    client: 'سوشل میڈیا ایجنسی (Instagram growth)',
    platform: 'Web App + Background Workers',
    summary:
      'ایک شیڈولنگ پلیٹ فارم جو تصویروں اور ریلز کے بیچ کو وقت کے حساب سے قطار میں لگاتا ہے اور آفیشل Graph API کے ذریعے کئی انسٹاگرام اکاؤنٹس پر خود پوسٹ کرتا ہے۔',
    overview:
      'BuzzPulsePoster ان ٹیموں کا اندرونی ٹول ہے جو کئی انسٹاگرام بزنس اور کریئیٹر اکاؤنٹس چلاتی ہیں۔ آپریٹر تصویروں یا ویڈیوز کا بیچ اپ لوڈ کرتا ہے، ایک کیپشن اور ہیش ٹیگز لکھتا ہے، اکاؤنٹ چنتا ہے اور طے کرتا ہے کہ پوسٹس کیسے لگیں: ہر پوسٹ کے درمیان 1 سے 36 گھنٹے کا فاصلہ، یا روزانہ ایک مقررہ وقت پر ایک پوسٹ۔ ہر فائل الگ شیڈول پوسٹ بن جاتی ہے۔ پھر ایک Celery ورکر وقت آنے پر Instagram Graph API سے پوسٹ کرتا ہے، ہر کال اسی اکاؤنٹ کی اپنی پراکسی سے بھیجتا ہے، نتیجہ محفوظ کرتا ہے اور کلاؤڈ اسٹوریج سے میڈیا صاف کر دیتا ہے۔ Statistics اسکرین پر ہر اکاؤنٹ کی شیڈول، پوسٹ ہونے والی اور ناکام پوسٹس اور پچھلے 7 دن کا حساب نظر آتا ہے۔',
    challenge:
      'کئی انسٹاگرام اکاؤنٹس پر روزانہ ہاتھ سے پوسٹ کرنا وقت لیتا ہے اور غلطیاں ہوتی ہیں۔ ایک ہی IP سے ایک ساتھ بہت سی پوسٹس اسپام جیسی لگتی ہیں۔ ایکسیس ٹوکن 60 دن میں ختم ہو جاتے ہیں، اور ویڈیو شائع کرنے سے پہلے اس کا اسٹیٹس بار بار دیکھنا پڑتا ہے، اس لیے سادہ cron اسکرپٹ بار بار ٹوٹ جاتا تھا۔',
    solution:
      'ہم نے React ڈیش بورڈ بنایا جس میں میڈیا اپ لوڈ، جانچ اور شیڈولنگ ہوتی ہے، اور پیچھے Django REST API، MySQL اور Google Cloud Storage ہیں۔ Redis لاک والا Celery ٹاسک ہر بار ایک پوسٹ شائع کرتا ہے، ناکامی پر دوبارہ کوشش کرتا ہے اور ریلز کا اسٹیٹس چیک کرتا ہے۔ یہ 50 دن سے پرانے ٹوکن خود ریفریش کرتا ہے، ہر وقت میں تھوڑا رینڈم فرق ڈالتا ہے اور کچھ غلط ہو تو ایڈمن کو ای میل بھیجتا ہے۔',
    impact: [
      { label: 'پوسٹنگ کے طریقے', value: '2 modes', desc: 'پوسٹس کے درمیان 1 سے 36 گھنٹے کا فاصلہ، یا روزانہ مقررہ وقت پر ایک پوسٹ۔' },
      { label: 'رینڈم فرق', value: '1–15 min', desc: 'ہر شیڈول وقت میں تھوڑا رینڈم فرق ڈالا جاتا ہے تاکہ پوسٹنگ قدرتی لگے۔' },
      { label: 'ٹوکن ریفریش', value: '50 دن', desc: 'انسٹاگرام کے لمبی مدت والے ٹوکن ختم ہونے سے پہلے خود ریفریش ہو جاتے ہیں۔' },
    ],
    features: [
      { title: 'بلک میڈیا اپ لوڈ', desc: 'ایک ساتھ کئی تصویریں اور ویڈیوز چنیں، گرڈ میں دیکھیں، جو چاہیں ہٹا دیں اور ہر فائل کا پروگریس بار دیکھیں۔' },
      { title: 'انسٹاگرام کے اصولوں کی جانچ', desc: 'اپ لوڈ سے پہلے براؤزر میں ہی سائز، چوڑائی، تناسب اور ویڈیو کی لمبائی چیک ہوتی ہے، اور ہر غلط فائل کی وجہ الگ پیغام میں بتائی جاتی ہے۔' },
      { title: 'پوسٹ یا ریلز موڈ', desc: 'ایک بٹن سے فیڈ پوسٹ اور ریلز میں بدلیں۔ سرور بھی ہر فائل کی ایکسٹینشن سے اس کی قسم پہچانتا ہے۔' },
      { title: 'سمجھدار شیڈولنگ', desc: 'پوسٹس کے درمیان فاصلہ یا روزانہ کا وقت چنیں۔ وقت Eastern Time میں نکالا جاتا ہے، اور گزرا ہوا وقت اگلے دن پر چلا جاتا ہے۔' },
      { title: 'ہر اکاؤنٹ کی اپنی پراکسی', desc: 'ہر جڑے ہوئے اکاؤنٹ کی اپنی پراکسی ہوتی ہے، اور اس اکاؤنٹ کی ہر Graph API کال اسی سے جاتی ہے۔' },
      { title: 'قابلِ بھروسہ بیک گراؤنڈ ورکر', desc: 'Redis لاک دو ورکرز کو ایک ساتھ پوسٹ کرنے سے روکتا ہے۔ اپ لوڈ دوبارہ کوشش کرتا ہے اور ہر ریل کا اسٹیٹس تب تک دیکھا جاتا ہے جب تک وہ شائع ہونے کے لیے تیار نہ ہو۔' },
      { title: 'Statistics ڈیش بورڈ', desc: 'کسی بھی اکاؤنٹ کے لیے چار ڈونٹ چارٹ (کوشش، پوسٹ کی قسم، کامیاب یا ناکام، صاف شدہ فائلیں) اور 7 دن کا بار چارٹ۔' },
      { title: 'پوسٹ قطار اور صفائی', desc: 'ہر پوسٹ کی کوشش، کامیابی اور فائل ڈیلیٹ ہونے کی معلومات اور لاگ محفوظ رہتی ہے۔ شائع ہونے کے بعد میڈیا کلاؤڈ اسٹوریج سے ڈیلیٹ ہو جاتا ہے۔' },
    ],
    tags: ['Instagram API', 'شیڈولنگ', 'آٹومیشن', 'Celery', 'Dashboard'],
  },
  pages: [
    {
      path: '',
      en: { name: 'Add Post', desc: 'Upload a batch of photos or reels, write the caption and hashtags, pick an account and choose a delay or daily schedule. "Post now" uploads each file with a progress bar and queues it.' },
      ur: { name: 'نئی پوسٹ', desc: 'تصویروں یا ریلز کا بیچ اپ لوڈ کریں، کیپشن اور ہیش ٹیگز لکھیں، اکاؤنٹ چنیں اور فاصلہ یا روزانہ کا وقت طے کریں۔ "Post now" ہر فائل پروگریس بار کے ساتھ اپ لوڈ کر کے قطار میں لگا دیتا ہے۔' },
    },
    {
      path: 'queue',
      en: { name: 'Post Queue', desc: 'Every scheduled post with its account, type, time, tried/posted/file-deleted flags, status badge and publish log. You can search, filter by date and bulk-delete.' },
      ur: { name: 'پوسٹ قطار', desc: 'ہر شیڈول پوسٹ: اکاؤنٹ، قسم، وقت، کوشش/کامیابی/فائل ڈیلیٹ کی معلومات، اسٹیٹس اور لاگ۔ سرچ، تاریخ کا فلٹر اور ایک ساتھ ڈیلیٹ کرنے کی سہولت۔' },
    },
    {
      path: 'statistics',
      en: { name: 'Statistics', desc: 'Pick an account and a date to see four donut summaries and a 7-day grouped bar chart of scheduled, posted and failed posts.' },
      ur: { name: 'Statistics', desc: 'اکاؤنٹ اور تاریخ چنیں اور چار ڈونٹ چارٹ اور 7 دن کا بار چارٹ دیکھیں: شیڈول، کامیاب اور ناکام پوسٹس۔' },
    },
    {
      path: 'add-account',
      en: { name: 'Add Account', desc: 'Connect an Instagram Business account with its account ID, access token and a dedicated proxy, and see which accounts are free for posting.' },
      ur: { name: 'اکاؤنٹ شامل کریں', desc: 'انسٹاگرام بزنس اکاؤنٹ کو اس کی اکاؤنٹ ID، ایکسیس ٹوکن اور الگ پراکسی کے ساتھ جوڑیں، اور دیکھیں کون سے اکاؤنٹس پوسٹنگ کے لیے فارغ ہیں۔' },
    },
    {
      path: 'profile',
      en: { name: 'Profile', desc: 'Update the operator\'s name shown in the top bar and open the password manager.' },
      ur: { name: 'پروفائل', desc: 'ٹاپ بار میں نظر آنے والا نام بدلیں اور پاس ورڈ مینیجر کھولیں۔' },
    },
    {
      path: 'login',
      en: { name: 'Login', desc: 'Token-based sign-in screen on the brand\'s blue gradient.' },
      ur: { name: 'لاگ اِن', desc: 'نیلے گریڈینٹ پر ٹوکن والی لاگ اِن اسکرین۔' },
    },
  ],
};

export default project;

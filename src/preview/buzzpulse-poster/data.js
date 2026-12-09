// Dummy data for the BuzzPulsePoster preview. Every account, caption and log line is invented.

export const BRAND = {
  primary: '#2b69e9',
  primaryDark: '#003569',
  bg: '#f8f8f8',
  text: '#212121',
  muted: '#9b9b9b',
  border: '#e6e6e6',
};

export const LOGO = '/projects/buzzpulse-poster/assets/main_icon.png';
export const PHOTO_ICON = '/projects/buzzpulse-poster/assets/photo.png';

// "Now" for the demo, in the scheduler's timezone (America/New_York).
export const DEMO_NOW = new Date('2025-06-12T14:30:00');

export const USER = { username: 'admin', first_name: 'Ayesha', last_name: 'Rahman' };

export const ACCOUNTS = [
  { id: 1, username: 'urbanthreads.pk', account_id: '17841400000000101', proxy: 'proxyuser:••••@pk-res-01.proxy.example:8000', free_for_posting: true },
  { id: 2, username: 'chai.corner.lhr', account_id: '17841400000000102', proxy: 'proxyuser:••••@pk-res-02.proxy.example:8000', free_for_posting: true },
  { id: 3, username: 'glowskin.studio', account_id: '17841400000000103', proxy: 'proxyuser:••••@ae-res-01.proxy.example:8000', free_for_posting: true },
  { id: 4, username: 'sialkot.sportsgear', account_id: '17841400000000104', proxy: 'proxyuser:••••@pk-res-03.proxy.example:8000', free_for_posting: true },
  { id: 5, username: 'desi.bites.daily', account_id: '17841400000000105', proxy: 'proxyuser:••••@pk-res-04.proxy.example:8000', free_for_posting: true },
  { id: 6, username: 'homedecor.karachi', account_id: '17841400000000106', proxy: 'proxyuser:••••@pk-res-05.proxy.example:8000', free_for_posting: false },
  { id: 7, username: 'techdeals.pk', account_id: '17841400000000107', proxy: 'proxyuser:••••@uk-res-01.proxy.example:8000', free_for_posting: true },
  { id: 8, username: 'wanderlust.northpk', account_id: '17841400000000108', proxy: 'proxyuser:••••@pk-res-06.proxy.example:8000', free_for_posting: true },
];

const u = (id, w = 600) => `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${w}&q=70`;

// Sample media the "Choose files" button adds. Images become posts, videos become reels.
export const SAMPLE_MEDIA = [
  { name: 'summer_drop_01.jpg', type: 'image', url: u('1515886657613-9f3515b0c78f'), resolution: '1080x1350' },
  { name: 'sneaker_red.jpg', type: 'image', url: u('1542291026-7eec264c27ff'), resolution: '1080x1080' },
  { name: 'store_walkthrough.mp4', type: 'video', url: u('1441986300917-64674bd600d8'), duration: '0:24', resolution: '1080x1350' },
  { name: 'watch_flatlay.jpg', type: 'image', url: u('1523275335684-37898b6baf30'), resolution: '1080x1080' },
  { name: 'coffee_pour.mp4', type: 'video', url: u('1495474472287-4d71bcdd2085'), duration: '0:15', resolution: '1080x1350' },
  { name: 'headphones_studio.jpg', type: 'image', url: u('1505740420928-5e560c06d30e'), resolution: '1080x1350' },
  { name: 'rack_new_arrivals.jpg', type: 'image', url: u('1490481651871-ab68de25d43d'), resolution: '1080x1350' },
  { name: 'shopping_bags.mp4', type: 'video', url: u('1483985988355-763728e1935b'), duration: '0:31', resolution: '1080x1080' },
  { name: 'brunch_table.jpg', type: 'image', url: u('1504674900247-0877df9cc836'), resolution: '1080x1080' },
  { name: 'cafe_evening.mp4', type: 'video', url: u('1517248135467-4c7edcad34c4'), duration: '0:42', resolution: '1080x1350' },
  { name: 'closet_edit.jpg', type: 'image', url: u('1512436991641-6745cdb1723f'), resolution: '1080x1350' },
  { name: 'valley_drone.mp4', type: 'video', url: u('1506744038136-46273834b3fb'), duration: '0:58', resolution: '1080x1350' },
];

// Files that fail the client-side Instagram spec checks, shown as error toasts.
export const REJECTED_SAMPLES = [
  '❌ banner_wide.jpg - Invalid image aspect ratio (2.35)',
  '❌ teaser_9x16.mov - Invalid aspect ratio (0.5625). Allowed range is 0.8 (4:5) to 1.91 (approx 16:9). Consider cropping or padding the video.',
  '❌ raw_shoot.jpg - File too large (max 8MB)',
];

export const SAFETY_DELAYS = Array.from({ length: 36 }, (_, i) => {
  const h = i + 1;
  return { value: h, label: h === 24 ? '1 day' : h === 1 ? '1 hour' : `${h} hours` };
});

/* ---------- deterministic pseudo-random ---------- */
function mulberry32(seed) {
  let a = seed >>> 0;
  return () => {
    a |= 0; a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export const ymd = (d) => {
  const m = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${d.getFullYear()}-${m}-${day}`;
};

const STATS_START = new Date('2025-05-01T12:00:00');
const STATS_END = new Date('2025-06-18T12:00:00');

/** Mirrors GET /api/statistics?id= → { total_rec, graph_data } */
export function getStatistics(accountId) {
  const rnd = mulberry32(accountId * 7919);
  const graph_data = [];
  const todayKey = ymd(DEMO_NOW);
  for (let d = new Date(STATS_START); d <= STATS_END; d.setDate(d.getDate() + 1)) {
    const key = ymd(d);
    if (rnd() < 0.12) continue; // some days have nothing scheduled
    const total = 1 + Math.floor(rnd() * (accountId % 3 === 0 ? 3 : 4));
    const reel_count = Math.floor(rnd() * (total + 1) * 0.6);
    const post_count = total - reel_count;
    const past = key < todayKey;
    const has_tried = past ? total : key === todayKey ? Math.min(total, 1) : 0;
    const failed = has_tried > 0 && rnd() < 0.18 ? 1 : 0;
    const has_posted = has_tried - failed;
    const deleted = has_posted - (has_posted > 0 && rnd() < 0.06 ? 1 : 0);
    graph_data.push({ date: key, total, post_count, reel_count, has_tried, has_posted, failed, deleted });
  }
  const sum = (k) => graph_data.reduce((a, r) => a + r[k], 0);
  const total_rec = [sum('total'), sum('post_count'), sum('reel_count'), sum('has_tried'), sum('has_posted'), sum('failed'), sum('deleted')];
  return { total_rec, graph_data: graph_data.map(({ deleted, ...r }) => r) };
}

/* ---------- post queue (Django-admin MediaPost list, recreated in-app) ---------- */
const CAPTIONS = [
  ['New drop is live 🔥 Linen co-ords in 4 colours.', '#summerstyle #lawnsuits #pkfashion'],
  ['Karak chai + rainy evening = perfect combo ☕', '#chai #lahorefood #rainyday'],
  ['Your 3-step glow routine, simplified ✨', '#skincare #glowup #selfcare'],
  ['Hand-stitched in Sialkot. Match-ready. ⚽', '#football #madeinpakistan #sportsgear'],
  ['Friday special: chicken karahi for two 🍛', '#desifood #karahi #foodie'],
  ['Weekend flash sale: earbuds at 30% off 🎧', '#techdeals #gadgets #sale'],
  ['Sunrise over Hunza. No filter needed. 🏔️', '#hunza #travelpakistan #northernareas'],
  ['Styling the perfect reading corner 🪴', '#homedecor #interiors #karachi'],
];

const LOG_OK = (id, ip) => `Media published successfully. Media id: 1801${id}4472${id}91. Tried proxy: ${ip} `;
const LOG_FAIL = [
  'Container status: ERROR (video processing failed). Tried proxy: ',
  'Error 400: The aspect ratio is not supported. Tried proxy: ',
  'Error 4: Application request limit reached. Tried proxy: ',
  'Error 190: Access token has expired. Tried proxy: ',
];

function buildQueue() {
  const rnd = mulberry32(42);
  const rows = [];
  let id = 1250;
  const start = new Date('2025-06-06T09:00:00');
  for (let i = 0; i < 46; i++) {
    const acc = ACCOUNTS[Math.floor(rnd() * ACCOUNTS.length)];
    const when = new Date(start.getTime() + i * 3.8 * 3600 * 1000 + Math.floor(rnd() * 900) * 1000);
    const isReel = rnd() < 0.4;
    const media = SAMPLE_MEDIA.filter((m) => (isReel ? m.type === 'video' : m.type === 'image'));
    const m = media[Math.floor(rnd() * media.length)];
    const past = when <= DEMO_NOW;
    const failed = past && rnd() < 0.16;
    const ip = `203.0.113.${10 + Math.floor(rnd() * 200)}`;
    const cap = CAPTIONS[(acc.id - 1) % CAPTIONS.length];
    rows.push({
      id: ++id,
      account: acc.username,
      post_type: isReel ? 'reels' : 'post',
      media_url: m.url,
      media_name: m.name,
      caption: cap[0],
      hashtags: cap[1],
      scheduled_time: when.toISOString(),
      has_tried: past,
      has_posted: past && !failed,
      file_deleted: past && rnd() > 0.05,
      logs: !past ? '' : failed ? LOG_FAIL[Math.floor(rnd() * LOG_FAIL.length)] + ip : LOG_OK(id, ip),
    });
  }
  return rows.reverse();
}

export const INITIAL_QUEUE = buildQueue();

export const postStatus = (row) => (!row.has_tried ? 'Scheduled' : row.has_posted ? 'Posted' : 'Failed');

export const fmtDateTime = (iso) => {
  const d = new Date(iso);
  return d.toLocaleString('en-US', { month: 'short', day: 'numeric', year: 'numeric', hour: 'numeric', minute: '2-digit' });
};

/** Same pacing rules as the backend's save_post_details(). Returns Date[] for n items. */
export function computeSchedule(n, mode, delayHours, dailyTime) {
  const rnd = () => Math.floor(Math.random() * 900) + 1;
  const out = [];
  if (mode === 'delay') {
    for (let i = 0; i < n; i++) out.push(new Date(DEMO_NOW.getTime() + (delayHours * i * 3600 + rnd()) * 1000));
  } else {
    const [h, m] = dailyTime.split(':').map(Number);
    const base = new Date(DEMO_NOW);
    base.setHours(h, m, 0, 0);
    if (base <= DEMO_NOW) base.setDate(base.getDate() + 1);
    for (let i = 0; i < n; i++) out.push(new Date(base.getTime() + (i * 86400 + rnd()) * 1000));
  }
  return out;
}

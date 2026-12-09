/**
 * Real Attar Projects case studies.
 *
 * Each project lives in its own file (./<id>.js) with English + Urdu copy and the
 * list of frontend pages that its live preview (src/preview/<id>/) recreates.
 * Screenshots are captured from the previews into public/projects/<id>/.
 */
import tayznfit from './tayznfit.js';
import equimanage from './equimanage.js';
import smartLedger from './smart-ledger.js';
import buzzpulsePoster from './buzzpulse-poster.js';
import talhaTraders from './talha-traders.js';
import privacyShield from './privacy-shield.js';
import mazherLandRecords from './mazher-land-records.js';
import smartLeatherDyeBot from './smart-leatherdyebot.js';

export const projectList = [
  tayznfit,
  equimanage,
  smartLedger,
  buzzpulsePoster,
  talhaTraders,
  privacyShield,
  mazherLandRecords,
  smartLeatherDyeBot,
];

export const categories = {
  ai: { en: 'AI & Machine Learning', ur: 'اے آئی و مشین لرننگ' },
  web: { en: 'Websites & Portfolios', ur: 'ویب سائٹس و پورٹ فولیو' },
  business: { en: 'Business Management', ur: 'بزنس مینجمنٹ' },
  inventory: { en: 'Inventory & POS', ur: 'انوینٹری و پی او ایس' },
  finance: { en: 'Finance & Accounting', ur: 'فنانس و اکاؤنٹنگ' },
  saas: { en: 'SaaS & Automation', ur: 'ساس و آٹومیشن' },
  extension: { en: 'Browser Extensions', ur: 'براؤزر ایکسٹینشنز' },
};

/** File-name slug for a preview page path ('' → 'home', 'a/b' → 'a-b'). */
export function pageSlug(path) {
  return path ? path.replace(/\//g, '-') : 'home';
}

export function screenshotUrl(id, path) {
  return `/projects/${id}/${pageSlug(path)}.jpg`;
}

function localize(project, lang) {
  const text = project[lang] || project.en;
  return {
    ...project,
    ...text,
    category: categories[project.categoryKey]?.[lang] || project.categoryKey,
    image: screenshotUrl(project.id, project.pages?.[0]?.path ?? ''),
    previewUrl: `/preview/${project.id}`,
    pages: (project.pages || []).map((p) => ({
      path: p.path,
      ...(p[lang] || p.en),
      image: screenshotUrl(project.id, p.path),
      previewUrl: p.path ? `/preview/${project.id}/${p.path}` : `/preview/${project.id}`,
    })),
  };
}

export function getProjects(lang = 'en') {
  return projectList.map((p) => localize(p, lang));
}

export function getProject(id, lang = 'en') {
  const project = projectList.find((p) => p.id === id);
  return project ? localize(project, lang) : null;
}

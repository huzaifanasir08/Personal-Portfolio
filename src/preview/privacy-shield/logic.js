// Ported from the extension's content.js / popup.js so the preview blurs the
// same things the real extension does (currency regex + custom selectors).

export const DEMO_HOST = 'aura-portal.example';

export const DEFAULT_CURRENCIES = ['$', '€', '£', '¥', 'Rs', 'PKR', '₹', 'USD', 'EUR', 'GBP'];

export const INITIAL_SETTINGS = {
  enabled: true,
  blurIntensity: 8,
  revealOnHover: true,
  currencies: ['$', '€', '£', 'Rs', 'PKR', '₹', '¥'],
  regexOn: false,
  customRegex: '',
  customSelectors: {
    [DEMO_HOST]: [
      { selector: '[data-testid=text-total-received]', label: 'Total Rec Card', enabled: true },
      { selector: '[data-testid=text-total-hours]', label: 'Hours Card', enabled: true },
      { selector: '[data-testid=text-payment-count]', label: 'Settlement Count', enabled: true },
      { selector: '#credentials-card', label: 'API Secrets Card', enabled: false },
    ],
    'github.com': [
      { selector: '.repo-amount-mock', label: 'Selector 1', enabled: true },
    ],
  },
  excludedSites: ['mail.example.com', 'calendar.example.com'],
  tabCloakingEnabled: false,
};

/** Same pattern as compileRegex() in content.js. */
export function compileRegex({ regexOn, customRegex, currencies }) {
  if (regexOn && customRegex && customRegex.trim() !== '') {
    try {
      return new RegExp(customRegex, 'gi');
    } catch (e) {
      // fall back to the currency list, like the extension
    }
  }
  if (!currencies || currencies.length === 0) return null;
  const escaped = currencies.map((c) => c.replace(/[-/\\^$*+?.()|[\]{}]/g, '\\$&')).join('|');
  const pattern = `(?:(?:-|\\+)?(?:${escaped})\\s?\\d{1,3}(?:[.,]\\d{3})*(?:\\.\\d+)?)|(?:(?:-|\\+)?\\d{1,3}(?:[.,]\\d{3})*(?:\\.\\d+)?\\s?(?:${escaped}))`;
  return new RegExp(pattern, 'gi');
}

/** Splits text into [{ text, hit }] chunks using the compiled regex. */
export function splitMatches(text, regex) {
  if (!regex || !text) return [{ text, hit: false }];
  const re = new RegExp(regex.source, regex.flags.includes('g') ? regex.flags : `${regex.flags}g`);
  const out = [];
  let last = 0;
  let m;
  let guard = 0;
  while ((m = re.exec(text)) !== null && guard++ < 500) {
    if (m[0] === '') {
      re.lastIndex += 1;
      continue;
    }
    if (m.index > last) out.push({ text: text.slice(last, m.index), hit: false });
    out.push({ text: m[0], hit: true });
    last = re.lastIndex;
  }
  if (last < text.length) out.push({ text: text.slice(last), hit: false });
  return out.length ? out : [{ text, hit: false }];
}

export function isExcluded(host, excludedSites) {
  return excludedSites.some((site) => {
    const s = site.trim().toLowerCase();
    return host === s || host.endsWith(`.${s}`);
  });
}

export function normalizeDomain(value) {
  return value.trim().toLowerCase().replace(/^(https?:\/\/)?(www\.)?/, '').split('/')[0];
}

export function regexStatus(pattern, enabled) {
  if (!enabled) return { text: 'Regex disabled', tone: 'idle' };
  if (pattern.trim() === '') return { text: 'Waiting for regex input...', tone: 'idle' };
  try {
    new RegExp(pattern, 'g'); // eslint-disable-line no-new
    return { text: 'Regex syntax valid', tone: 'valid' };
  } catch (e) {
    return { text: 'Invalid regular expression syntax', tone: 'invalid' };
  }
}

/** Rejects anything that is not a plain, parseable CSS selector (we inject it into a <style>). */
export function isSafeSelector(selector) {
  if (!selector || /[{}<>]/.test(selector) || selector.includes('/*')) return false;
  try {
    document.createDocumentFragment().querySelector(selector);
    return true;
  } catch (e) {
    return false;
  }
}

/** Builds the injected <style> text for one rendered site (scoped to its root). */
export function buildSelectorCss(scope, selectors) {
  return selectors
    .filter((s) => s.enabled !== false && isSafeSelector(s.selector))
    .map((s) => `
${scope} :is(${s.selector}) {
  filter: blur(var(--privacy-shield-blur-level, 8px)) !important;
  user-select: none !important;
  transition: filter 0.25s cubic-bezier(0.4, 0, 0.2, 1) !important;
}
${scope}.ps-hover :is(${s.selector}):hover { filter: blur(0px) !important; }`)
    .join('\n');
}

const UTILITY = /^(flex|grid|items-|justify-|p-|m-|text-|font-|border|bg-|rounded|gap-|w-|h-|sm:|md:|lg:|xl:|focus:|hover:|active:|transition|shadow|duration|ease-|relative|absolute|fixed|sticky|overflow|min-|max-|backdrop|z-|top-|left-|right-|bottom-|inset|block|inline|hidden|truncate|uppercase|tracking|leading|whitespace|cursor|select-|opacity|space-|col-|row-|self-|shrink|grow|order|object|ring|outline|pointer|tabular|px-|py-|pt-|pb-|pl-|pr-|mx-|my-|mt-|mb-|ml-|mr-|underline|italic|break-|align-|table|isolate|translate|scale|rotate|blur|filter|sr-only|ps-|group|peer|animate|aspect|placeholder)/;

/** Port of calculateUniqueSelector() from content.js, bounded by the demo page root. */
export function calculateUniqueSelector(el, root) {
  if (!el || el === root) return '';
  const testId = el.getAttribute('data-testid');
  if (testId) {
    return /^[a-zA-Z0-9_-]+$/.test(testId) ? `[data-testid=${testId}]` : `[data-testid="${testId}"]`;
  }
  const stableId = (id) => id && !/^[0-9]/.test(id) && id.length < 32 && !/[_-][0-9a-f]{8,}/i.test(id);
  if (stableId(el.id)) return `#${el.id}`;

  const path = [];
  let current = el;
  while (current && current.nodeType === 1 && current !== root) {
    if (current.getAttribute('data-testid')) {
      path.unshift(`[data-testid="${current.getAttribute('data-testid')}"]`);
      break;
    }
    if (stableId(current.id)) {
      path.unshift(`#${current.id}`);
      break;
    }
    let part = current.tagName.toLowerCase();
    const classes = Array.from(current.classList).filter(
      (c) => !UTILITY.test(c) && !/^[0-9]/.test(c) && c.length < 24 && !/[[\]:/.%#]/.test(c),
    );
    if (classes.length > 0) part += `.${CSS.escape(classes[0])}`;

    let index = 1;
    let sib = current.previousElementSibling;
    while (sib) {
      if (sib.tagName === current.tagName) index += 1;
      sib = sib.previousElementSibling;
    }
    let hasNext = false;
    sib = current.nextElementSibling;
    while (sib) {
      if (sib.tagName === current.tagName) { hasNext = true; break; }
      sib = sib.nextElementSibling;
    }
    if (index > 1 || hasNext) part += `:nth-of-type(${index})`;
    path.unshift(part);

    try {
      if (root.querySelectorAll(path.join(' > ')).length === 1) break;
    } catch (e) {
      // ignore while the path is still being built
    }
    current = current.parentElement;
  }
  return path.join(' > ');
}

export const SEED_TRANSACTIONS = [
  { id: 't1', name: 'Consulting Fee (US Client)', ref: '#TXN-0938', amount: '$ 1,200.00' },
  { id: 't2', name: 'Software Subscription', ref: '#TXN-0937', amount: '$ 49.99' },
  { id: 't3', name: 'Local Freelance Project', ref: '#TXN-0936', amount: '$ 45,500' },
  { id: 't4', name: 'Domain Registration', ref: '#TXN-0935', amount: '$ 1,500' },
  { id: 't5', name: 'Amazon Web Services', ref: '#TXN-0934', amount: '$ 124.50' },
  { id: 't6', name: 'Server Hosting', ref: '#TXN-0933', amount: '$ 8,200' },
];

export const RANDOM_TX = {
  names: ['GitHub Copilot Business', 'Vercel Premium Team Plan', 'Figma Design Professional', 'Slack Enterprise Grid'],
  prices: ['$19.00', '$20.00', '$ 5,600', '$ 3,500'],
};

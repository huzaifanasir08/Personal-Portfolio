import React, { useState } from 'react';
import { useShield } from './state';
import { Switch, ShieldLogo } from './ui';
import { DEFAULT_CURRENCIES, isExcluded, normalizeDomain, regexStatus } from './logic';

const glass = 'bg-[rgba(15,23,42,0.45)] backdrop-blur-[14px] border border-white/[0.08] rounded-xl p-4 mb-3.5 shadow-[0_4px_20px_-2px_rgba(0,0,0,0.3)] transition-all duration-300 hover:border-white/[0.12]';
const btnPrimary = 'bg-gradient-to-br from-[#14b8a6] to-[#6366f1] text-white px-3.5 text-[11px] font-medium rounded-lg flex items-center justify-center shadow-[0_4px_10px_rgba(20,184,166,0.2)] transition-all hover:-translate-y-px hover:brightness-110 active:translate-y-0 disabled:opacity-50 disabled:hover:translate-y-0';
const textInput = 'flex-1 min-w-0 bg-[rgba(15,23,42,0.8)] border border-white/[0.08] px-3 py-2 text-[11px] text-white rounded-lg outline-none transition-all placeholder:text-[#64748b] focus:border-[rgba(20,184,166,0.5)] focus:shadow-[0_0_8px_rgba(20,184,166,0.15)] disabled:opacity-50';

const TrashIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-3.5 h-3.5">
    <polyline points="3 6 5 6 21 6" />
    <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2" />
  </svg>
);

const NAV = [
  {
    id: 'shield', label: 'Shield',
    icon: <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />,
  },
  {
    id: 'selectors', label: 'Selectors',
    icon: (<><rect x="3" y="3" width="18" height="18" rx="2" ry="2" /><line x1="21" y1="9" x2="3" y2="9" /><line x1="9" y1="21" x2="9" y2="9" /></>),
  },
  {
    id: 'currencies', label: 'Currencies',
    icon: (<><line x1="12" y1="1" x2="12" y2="23" /><path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6" /></>),
  },
  {
    id: 'exclusions', label: 'Whitelist',
    icon: <path d="M12 2a10 10 0 1 0 10 10A10 10 0 0 0 12 2zm1 14h-2v-2h2zm0-4h-2V7h2z" />,
  },
];

function SettingInfo({ title, desc, truncate }) {
  return (
    <div className="min-w-0">
      <h3 className="text-[13px] font-medium text-[#f1f5f9] mb-0.5">{title}</h3>
      <p className={`text-[10px] text-[#64748b] ${truncate ? 'truncate max-w-[200px]' : ''}`}>{desc}</p>
    </div>
  );
}

function SectionTitle({ title, desc }) {
  return (
    <div className="mb-4">
      <h2 className="text-[14px] font-semibold text-white mb-0.5">{title}</h2>
      <p className="text-[10px] text-[#64748b] leading-[1.35]">{desc}</p>
    </div>
  );
}

function ShieldTab({ host }) {
  const { settings, update } = useShield();
  const excluded = host ? isExcluded(host, settings.excludedSites) : false;

  const toggleDomain = (enable) => {
    update((s) => ({
      excludedSites: enable
        ? s.excludedSites.filter((d) => d !== host)
        : (s.excludedSites.includes(host) ? s.excludedSites : [...s.excludedSites, host]),
    }));
  };

  return (
    <section className="ps-tab-in">
      <div className={`${glass} flex justify-between items-center gap-3 border-[rgba(99,102,241,0.2)]`}
        style={{ background: 'linear-gradient(135deg, rgba(99,102,241,0.15) 0%, rgba(20,184,166,0.05) 100%), rgba(15,23,42,0.45)' }}>
        <div>
          <h2 className="text-[14px] font-semibold text-white mb-[3px]">Shield Protection</h2>
          <p className="text-[10px] text-[#94a3b8] leading-[1.3]">
            {settings.enabled ? 'Shield is blurring sensitive values.' : 'Shield is inactive. Values are visible.'}
          </p>
        </div>
        <Switch checked={settings.enabled} onChange={(v) => update({ enabled: v })} label="Shield Protection" />
      </div>

      <div className={glass}>
        <div className="flex justify-between items-center mb-3">
          <SettingInfo title="Blur Intensity" desc="Adjust the strength of the blur filter." />
          <span className="text-[11px] font-semibold bg-[rgba(20,184,166,0.15)] border border-[rgba(20,184,166,0.3)] text-[#14b8a6] px-2 py-0.5 rounded-xl">
            {settings.blurIntensity}px
          </span>
        </div>
        <div className="flex items-center gap-2.5">
          <span className="text-[9px] text-[#475569] font-medium">2px</span>
          <input
            type="range" min="2" max="24" step="1" className="ps-range"
            value={settings.blurIntensity}
            onChange={(e) => update({ blurIntensity: parseInt(e.target.value, 10) })}
            aria-label="Blur intensity"
          />
          <span className="text-[9px] text-[#475569] font-medium">24px</span>
        </div>
      </div>

      <div className={`${glass} flex justify-between items-center gap-[15px]`}>
        <SettingInfo title="Reveal on Hover" desc="Temporarily unblurs value on mouse hover." />
        <Switch mini checked={settings.revealOnHover} onChange={(v) => update({ revealOnHover: v })} label="Reveal on Hover" />
      </div>

      <div className={`${glass} flex justify-between items-center gap-[15px]`}>
        <SettingInfo title="Hide Tab (Stealth)" desc='Masks title with "Hidden tab" and changes favicon to shield.' />
        <Switch mini checked={settings.tabCloakingEnabled} onChange={(v) => update({ tabCloakingEnabled: v })} label="Hide Tab" />
      </div>

      {host && (
        <div className={`${glass} flex justify-between items-center gap-[15px] !border-[rgba(244,63,94,0.1)] hover:!border-[rgba(244,63,94,0.25)]`}>
          <SettingInfo title="Enable on this Website" desc={host} truncate />
          <Switch mini danger checked={!excluded} onChange={toggleDomain} label="Enable on this Website" />
        </div>
      )}
    </section>
  );
}

function SelectorsTab({ host, onInspect }) {
  const { settings, update, ask } = useShield();
  const [draft, setDraft] = useState('');
  const list = host ? (settings.customSelectors[host] || []) : [];

  const setList = (next) => update((s) => {
    const all = { ...s.customSelectors };
    if (next.length) all[host] = next; else delete all[host];
    return { customSelectors: all };
  });

  const add = async () => {
    const val = draft.trim();
    if (!val || !host) return;
    if (list.some((i) => i.selector === val)) {
      await ask({ kind: 'alert', message: 'This selector is already added.' });
      return;
    }
    const defaultLabel = `Selector ${list.length + 1}`;
    const label = (await ask({ message: 'Enter a short reference name for this selector:', defaultValue: defaultLabel })) || defaultLabel;
    setList([...list, { selector: val, label: label.trim(), enabled: true }]);
    setDraft('');
  };

  const rename = async (idx) => {
    const name = await ask({ message: 'Enter new reference name for this selector:', defaultValue: list[idx].label });
    if (name !== null && name.trim() !== '') setList(list.map((it, i) => (i === idx ? { ...it, label: name.trim() } : it)));
  };

  return (
    <section className="ps-tab-in">
      <SectionTitle title="Site Specific Selectors" desc="Add custom CSS selectors to immediately blur specific dashboard components before they render." />

      <button type="button" onClick={onInspect} className={`${btnPrimary} w-full mb-3 h-9 gap-2`}>
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-[15px] h-[15px]">
          <circle cx="12" cy="12" r="10" /><line x1="22" y1="12" x2="18" y2="12" /><line x1="6" y1="12" x2="2" y2="12" />
          <line x1="12" y1="6" x2="12" y2="2" /><line x1="12" y1="22" x2="12" y2="18" />
        </svg>
        Select Element on Page
      </button>

      <div className={`${glass} !p-3 !border-[rgba(20,184,166,0.15)]`}>
        <div className="flex justify-between items-center mb-2">
          <span className="text-[10px] font-semibold text-[#14b8a6] bg-[rgba(20,184,166,0.08)] px-1.5 py-0.5 rounded border border-[rgba(20,184,166,0.15)]">
            {host || 'unknown website'}
          </span>
          <span className="text-[9px] text-[#475569]">Target this domain</span>
        </div>
        <div className="flex gap-2">
          <input
            type="text" value={draft} disabled={!host}
            onChange={(e) => setDraft(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && add()}
            placeholder="e.g. [data-testid='balance'] or .amount"
            className={textInput}
          />
          <button type="button" onClick={add} disabled={!host} className={`${btnPrimary} w-10`} aria-label="Add selector">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" className="w-3.5 h-3.5">
              <line x1="12" y1="5" x2="12" y2="19" /><line x1="5" y1="12" x2="19" y2="12" />
            </svg>
          </button>
        </div>
      </div>

      <div className="text-[10px] font-medium text-[#475569] uppercase tracking-[0.5px] mt-[15px] mb-1.5 ml-1">Active selectors for this domain</div>
      <div className="flex flex-col gap-2">
        {!host && <div className="text-[11px] text-[#475569] text-center py-5 italic">Unable to detect host. Selectors disabled.</div>}
        {host && list.length === 0 && <div className="text-[11px] text-[#475569] text-center py-5 italic">No custom selectors added for this site yet.</div>}
        {list.map((item, idx) => {
          const on = item.enabled !== false;
          return (
            <div key={`${item.selector}-${idx}`} className={`flex justify-between items-center px-3 py-2 bg-[rgba(15,23,42,0.3)] border border-white/[0.04] rounded-lg transition-all hover:bg-[rgba(15,23,42,0.55)] hover:border-white/[0.08] ${on ? '' : 'opacity-50'}`}>
              <div className="flex flex-col gap-[3px] max-w-[200px] overflow-hidden">
                <div className="flex items-center gap-1.5">
                  <span title={item.label} className={`text-[11px] font-semibold truncate max-w-[170px] ${on ? 'text-[#f8fafc]' : 'text-[#64748b] line-through'}`}>{item.label}</span>
                  <button type="button" title="Rename reference" onClick={() => rename(idx)} className="text-[#64748b] p-0.5 rounded hover:text-[#14b8a6] hover:bg-[rgba(20,184,166,0.08)]">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-2.5 h-2.5">
                      <path d="M12 20h9M16.5 3.5a2.121 2.121 0 0 1 3 3L7 19l-4 1 1-4L16.5 3.5z" />
                    </svg>
                  </button>
                </div>
                <span title={item.selector} className="text-[9px] text-[#64748b] truncate max-w-[190px]" style={{ fontFamily: "'Courier New', monospace" }}>{item.selector}</span>
              </div>
              <div className="flex items-center gap-2">
                <Switch mini checked={on} onChange={(v) => setList(list.map((it, i) => (i === idx ? { ...it, enabled: v } : it)))} label={`Toggle ${item.label}`} />
                <button type="button" title="Delete selector" onClick={() => setList(list.filter((_, i) => i !== idx))} className="text-[#64748b] p-0.5 rounded hover:text-[#f43f5e] hover:bg-[rgba(244,63,94,0.08)]">
                  <TrashIcon />
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}

function CurrenciesTab() {
  const { settings, update } = useShield();
  const status = regexStatus(settings.customRegex, settings.regexOn);
  const toneColor = { idle: 'text-[#64748b]', valid: 'text-[#10b981]', invalid: 'text-[#f43f5e]' }[status.tone];

  const toggleChip = (symbol) => {
    if (settings.regexOn) return;
    update((s) => ({
      currencies: s.currencies.includes(symbol) ? s.currencies.filter((c) => c !== symbol) : [...s.currencies, symbol],
    }));
  };

  return (
    <section className="ps-tab-in">
      <SectionTitle title="Currency Filters" desc="Toggle default currency symbols or write custom scan patterns." />

      <div className={glass}>
        <h3 className="text-[13px] font-medium text-[#f1f5f9]">Detected Currencies</h3>
        <div className="grid grid-cols-4 gap-2 mt-2">
          {DEFAULT_CURRENCIES.map((symbol) => {
            const active = settings.currencies.includes(symbol);
            return (
              <button
                type="button" key={symbol} onClick={() => toggleChip(symbol)}
                className={`py-2 rounded-lg text-center text-[11px] font-semibold border transition-all select-none ${settings.regexOn ? 'cursor-not-allowed opacity-60' : ''} ${active
                  ? 'bg-gradient-to-br from-[rgba(20,184,166,0.12)] to-[rgba(99,102,241,0.12)] border-[rgba(20,184,166,0.4)] text-[#14b8a6] shadow-[0_0_10px_rgba(20,184,166,0.08)]'
                  : 'bg-[rgba(30,41,59,0.4)] border-white/[0.05] text-[#64748b] hover:border-white/[0.12] hover:text-[#94a3b8]'}`}
              >
                {symbol}
              </button>
            );
          })}
        </div>
      </div>

      <div className={glass}>
        <div className="flex justify-between items-center mb-1">
          <h3 className="text-[13px] font-medium text-[#f1f5f9]">Custom Regular Expression</h3>
          <Switch mini checked={settings.regexOn} onChange={(v) => update({ regexOn: v })} label="Custom Regular Expression" />
        </div>
        <p className="text-[9px] text-[#475569] mb-2.5">Overrides currency chips. Warning: advanced users only.</p>
        <textarea
          value={settings.customRegex}
          disabled={!settings.regexOn}
          onChange={(e) => update({ customRegex: e.target.value })}
          placeholder="e.g. \b(balance|total|salary)\b"
          className={`${textInput} w-full h-[60px] resize-none leading-[1.4] px-2.5 disabled:!opacity-[0.35] disabled:cursor-not-allowed`}
          style={{ fontFamily: "'Courier New', monospace" }}
        />
        <span className={`block text-[9px] mt-1 text-right ${toneColor}`}>{status.text}</span>
      </div>
    </section>
  );
}

function WhitelistTab() {
  const { settings, update } = useShield();
  const [draft, setDraft] = useState('');

  const add = () => {
    const d = normalizeDomain(draft);
    if (!d) return;
    if (!settings.excludedSites.includes(d)) update((s) => ({ excludedSites: [...s.excludedSites, d] }));
    setDraft('');
  };

  return (
    <section className="ps-tab-in">
      <SectionTitle title="Whitelisted Domains" desc="Management list of domains where the Privacy Shield is completely suspended." />
      <div className={glass}>
        <div className="flex gap-2">
          <input
            type="text" value={draft} onChange={(e) => setDraft(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && add()}
            placeholder="e.g. paypal.com or bank.com" className={textInput}
          />
          <button type="button" onClick={add} className={`${btnPrimary} h-[34px]`}>Add Domain</button>
        </div>
      </div>
      <div className="flex flex-col gap-2">
        {settings.excludedSites.length === 0 && (
          <div className="text-[11px] text-[#475569] text-center py-5 italic">No websites are whitelisted. Protection is active everywhere.</div>
        )}
        {settings.excludedSites.map((site) => (
          <div key={site} className="flex justify-between items-center px-3 py-2 bg-[rgba(15,23,42,0.3)] border border-white/[0.04] rounded-lg text-[11px] hover:bg-[rgba(15,23,42,0.5)] hover:border-white/[0.08]">
            <span className="text-[10px] text-[#94a3b8] font-medium">{site}</span>
            <button
              type="button" title="Remove domain"
              onClick={() => update((s) => ({ excludedSites: s.excludedSites.filter((x) => x !== site) }))}
              className="text-[#64748b] p-0.5 rounded hover:text-[#f43f5e] hover:bg-[rgba(244,63,94,0.08)]"
            >
              <TrashIcon />
            </button>
          </div>
        ))}
      </div>
    </section>
  );
}

/** The 380×520 extension popup (popup.html), wired to the shared demo state. */
export default function Popup({ host, onInspect, initialTab = 'shield', className = '' }) {
  const { settings } = useShield();
  const [tab, setTab] = useState(initialTab);
  const suspended = !settings.enabled;

  return (
    <div
      className={`relative w-[380px] max-w-[calc(100vw-16px)] h-[520px] overflow-hidden bg-[#020617] text-[#f8fafc] ${className}`}
      style={{ fontFamily: "'Outfit', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif" }}
    >
      <div className="absolute w-[120px] h-[120px] rounded-full bg-[#6366f1] -top-5 -right-5 blur-[60px] opacity-50 pointer-events-none" />
      <div className="absolute w-[150px] h-[150px] rounded-full bg-[#14b8a6] bottom-5 -left-10 blur-[60px] opacity-50 pointer-events-none" />

      <div
        className="relative z-[1] flex flex-col h-full"
        style={{ background: 'radial-gradient(circle at top right, rgba(99,102,241,0.08), transparent 40%), radial-gradient(circle at bottom left, rgba(20,184,166,0.08), transparent 40%)' }}
      >
        <header className="relative z-10 px-5 py-[18px] flex justify-between items-center border-b border-white/[0.06]">
          <div className="flex items-center gap-2.5">
            <ShieldLogo suspended={suspended} />
            <div>
              <h1 className="text-[15px] font-semibold tracking-[-0.3px] text-[#f8fafc] leading-tight">Privacy Shield</h1>
              <span className="block text-[9px] text-[#64748b] -mt-px">v1.0.3</span>
            </div>
          </div>
          <div className="flex items-center gap-1.5 bg-[rgba(15,23,42,0.6)] border border-white/[0.06] px-2.5 py-1 rounded-[20px]">
            <span
              className="w-1.5 h-1.5 rounded-full transition-all"
              style={suspended ? { background: '#ef4444', boxShadow: '0 0 8px #ef4444' } : { background: '#10b981', boxShadow: '0 0 8px #10b981' }}
            />
            <span className="text-[10px] font-medium text-[#e2e8f0]">{suspended ? 'Suspended' : 'Active'}</span>
          </div>
        </header>

        <main className="ps-scroll relative z-[5] flex-1 overflow-y-auto p-5">
          {tab === 'shield' && <ShieldTab host={host} />}
          {tab === 'selectors' && <SelectorsTab host={host} onInspect={onInspect} />}
          {tab === 'currencies' && <CurrenciesTab />}
          {tab === 'exclusions' && <WhitelistTab />}
        </main>

        <nav className="relative z-10 h-[58px] shrink-0 border-t border-white/[0.06] flex justify-around items-center bg-[rgba(15,23,42,0.85)] backdrop-blur-[10px]">
          {NAV.map((n) => {
            const active = tab === n.id;
            return (
              <button
                type="button" key={n.id} onClick={() => setTab(n.id)}
                className={`relative flex-1 h-full flex flex-col items-center justify-center gap-1 transition-all ${active ? 'text-[#14b8a6]' : 'text-[#64748b] hover:text-[#94a3b8]'}`}
              >
                <span className={`absolute top-0 h-0.5 rounded-sm bg-gradient-to-r from-[#14b8a6] to-[#6366f1] transition-all ${active ? 'w-1/2' : 'w-0'}`} />
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-[18px] h-[18px]">{n.icon}</svg>
                <span className="text-[9px] font-medium tracking-[0.1px]">{n.label}</span>
              </button>
            );
          })}
        </nav>
      </div>
    </div>
  );
}

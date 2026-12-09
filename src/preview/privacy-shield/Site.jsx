import React, { createContext, forwardRef, useContext, useMemo, useState } from 'react';
import { useShield } from './state';
import { useDemoToast } from '../kit';
import { DEMO_HOST, buildSelectorCss, splitMatches } from './logic';

const SiteCtx = createContext({ active: false, regex: null });

/** Text that the "content script" scans: currency matches render as blurred spans. */
export function T({ children }) {
  const { active, regex } = useContext(SiteCtx);
  const text = String(children ?? '');
  if (!active || !regex) return text;
  const parts = splitMatches(text, regex);
  if (parts.length === 1 && !parts[0].hit) return text;
  return parts.map((p, i) => (p.hit ? <span key={i} className="ps-blur">{p.text}</span> : <React.Fragment key={i}>{p.text}</React.Fragment>));
}

const C = {
  sky: '#0ea5e9', emerald: '#10b981', violet: '#8b5cf6', rose: '#f43f5e',
};

const card = 'bg-[rgba(17,24,39,0.65)] backdrop-blur-[12px] border border-white/[0.07]';

function Sparkline({ id, color, d }) {
  return (
    <div className="absolute bottom-0 left-0 w-full h-[45px] pointer-events-none opacity-85">
      <svg className="w-full h-full" viewBox="0 0 100 30" preserveAspectRatio="none">
        <defs>
          <linearGradient id={id} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor={color} stopOpacity="0.18" />
            <stop offset="100%" stopColor={color} stopOpacity="0" />
          </linearGradient>
        </defs>
        <path d={`${d} L100 30 L0 30 Z`} fill={`url(#${id})`} />
        <path d={d} fill="none" stroke={color} strokeWidth="1.5" strokeLinecap="round" vectorEffect="non-scaling-stroke" />
      </svg>
    </div>
  );
}

function StatCard({ siteId, title, icon, color, value, testId, trend, trendClass, footer, spark }) {
  return (
    <div className={`card-stat relative overflow-hidden rounded-2xl p-6 transition-all duration-300 hover:-translate-y-1 hover:border-[rgba(14,165,233,0.3)] hover:shadow-[0_12px_20px_-8px_rgba(14,165,233,0.2)] ${card}`}>
      <div className="card-stat-header flex justify-between items-center mb-3">
        <div className="card-title text-[13px] font-semibold text-[#9ca3af] uppercase tracking-[0.75px]"><T>{title}</T></div>
        <svg width="16" height="16" fill="none" stroke={color} strokeWidth="2.5" viewBox="0 0 24 24"><path d={icon} /></svg>
      </div>
      <div data-testid={testId} className="card-value text-[30px] font-bold text-[#f9fafb] mb-3 w-fit" style={{ fontFamily: "'Outfit', sans-serif" }}>
        <T>{value}</T>
      </div>
      <div className="card-footer relative z-[1] flex items-center gap-1.5 text-[12px] text-[#9ca3af]">
        <span className={trendClass}>{trend}</span> {footer}
      </div>
      <Sparkline id={`${siteId}-${testId}`} color={color} d={spark} />
    </div>
  );
}

const NAV = [
  { id: 'overview', label: 'Overview', d: 'M4 6a2 2 0 012-2h2a2 2 0 012 2v4a2 2 0 01-2 2H6a2 2 0 01-2-2V6zM14 6a2 2 0 012-2h2a2 2 0 012 2v4a2 2 0 01-2 2h-2a2 2 0 01-2-2V6zM4 16a2 2 0 012-2h2a2 2 0 012 2v4a2 2 0 01-2 2H6a2 2 0 01-2-2v-4zM14 16a2 2 0 012-2h2a2 2 0 012 2v4a2 2 0 01-2 2h-2a2 2 0 01-2-2v-4z' },
  { id: 'transactions', label: 'Transactions', d: 'M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-3 7h3m-3 4h3m-6-4h.01M9 16h.01' },
  { id: 'credentials', label: 'Credentials', d: 'M15 7a2 2 0 012 2v12a2 2 0 01-2 2H7a2 2 0 01-2-2V9a2 2 0 012-2h8zM12 12a1 1 0 100-2 1 1 0 000 2zM9 15h6' },
  { id: 'settings', label: 'Settings', d: 'M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065zM15 12a3 3 0 11-6 0 3 3 0 016 0z' },
];

/**
 * The "Aura Finance" sandbox dashboard (mock_dashboard.html) with the extension's
 * effect applied. `forceActive` lets the before/after page pin protection on/off.
 */
const Site = forwardRef(function Site({ siteId = 'live', forceActive, compact = false }, ref) {
  const { settings, regex, hostActive, transactions, addTransaction, updateFirstPrice } = useShield();
  const toast = useDemoToast();
  const [nav, setNav] = useState('overview');
  const active = forceActive ?? hostActive;
  const scope = `[data-preview="privacy-shield"] .ps-site[data-site="${siteId}"]`;

  const selectorCss = useMemo(
    () => (active ? buildSelectorCss(scope, settings.customSelectors[DEMO_HOST] || []) : ''),
    [active, scope, settings.customSelectors],
  );

  const go = (id, root) => {
    setNav(id);
    if (id === 'settings') {
      toast('Settings is not part of this sandbox.', 'info');
      return;
    }
    const target = root?.querySelector(`[data-section="${id}"]`);
    target?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <SiteCtx.Provider value={{ active, regex }}>
      <style>{selectorCss}</style>
      <div
        ref={ref}
        data-site={siteId}
        className={`ps-site relative flex min-h-full bg-[#030712] text-[#f9fafb] overflow-hidden ${active && settings.revealOnHover ? 'ps-hover' : ''}`}
        style={{ fontFamily: "'Inter', sans-serif", '--privacy-shield-blur-level': `${settings.blurIntensity}px` }}
      >
        <div className="absolute w-[400px] h-[400px] rounded-full -top-[100px] -right-[100px] pointer-events-none" style={{ background: 'radial-gradient(circle, rgba(14,165,233,0.15) 0%, rgba(3,7,18,0) 70%)' }} />
        <div className="absolute w-[500px] h-[500px] rounded-full -bottom-[150px] -left-[150px] pointer-events-none" style={{ background: 'radial-gradient(circle, rgba(139,92,246,0.08) 0%, rgba(3,7,18,0) 70%)' }} />

        <aside className={`sidebar ${compact ? 'flex' : 'hidden lg:flex'} w-[260px] shrink-0 flex-col p-6 bg-[#0b0f19] border-r border-white/[0.07] relative z-10`}>
          <div className="brand flex items-center gap-3 mb-9">
            <div className="brand-icon w-8 h-8 rounded-lg flex items-center justify-center text-white text-[15px] shadow-[0_4px_12px_rgba(14,165,233,0.3)]" style={{ background: `linear-gradient(135deg, ${C.sky}, ${C.violet})` }}>🛡️</div>
            <div className="brand-name text-[20px] font-bold bg-gradient-to-r from-white to-[#94a3b8] bg-clip-text text-transparent" style={{ fontFamily: "'Outfit', sans-serif" }}>Aura Portal</div>
          </div>
          <ul className="nav-list flex flex-col gap-2">
            {NAV.map((n) => (
              <li key={n.id} className="nav-item">
                <button
                  type="button"
                  onClick={(e) => go(n.id, e.currentTarget.closest('.ps-site'))}
                  className={`w-full flex items-center gap-3 py-3 rounded-lg text-[14px] font-medium transition-all hover:bg-white/[0.02] hover:text-[#f9fafb] hover:translate-x-1 ${nav === n.id
                    ? 'bg-white/[0.04] text-[#f9fafb] border-l-[3px] border-[#0ea5e9] pl-[13px] pr-4'
                    : 'text-[#9ca3af] px-4'}`}
                >
                  <svg width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path d={n.d} /></svg>
                  {n.label}
                </button>
              </li>
            ))}
          </ul>
        </aside>

        <main className="main-content relative z-[1] flex-1 min-w-0 px-5 py-8 sm:p-10 max-w-[1200px] mx-auto">
          <header data-section="overview" className="flex flex-wrap gap-4 justify-between items-center mb-9">
            <div>
              <h1 className="text-[24px] sm:text-[28px] font-bold tracking-[-0.5px]" style={{ fontFamily: "'Outfit', sans-serif" }}><T>Financial Command Center</T></h1>
              <p className="tagline text-[14px] text-[#9ca3af] mt-1"><T>Real-time balances & secure developer sandbox.</T></p>
            </div>
            <div className="system-status flex items-center gap-3 bg-[rgba(16,185,129,0.06)] border border-[rgba(16,185,129,0.15)] px-4 py-2 rounded-full text-[13px] font-semibold text-[#10b981]">
              <div className="w-2 h-2 rounded-full bg-[#10b981] shadow-[0_0_10px_#10b981]" style={{ animation: 'ps-dot 2s infinite' }} />
              🛡️ SECURED PANEL
            </div>
          </header>

          <div className={`grid-3 grid ${compact ? 'grid-cols-3' : 'grid-cols-1 md:grid-cols-3'} gap-6 mb-8`}>
            <StatCard
              siteId={siteId} title="Total Received" color={C.emerald} icon="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6"
              value="$ 24,768.28" testId="text-total-received" trend="↑ 12.4%" trendClass="text-[#10b981] font-semibold" footer="vs last month"
              spark="M0 25 C15 18, 30 22, 45 10 C60 20, 75 14, 90 2 C95 1, 100 3, 100 3"
            />
            <StatCard
              siteId={siteId} title="Hours Tracked" color={C.sky} icon="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"
              value="847.1h" testId="text-total-hours" trend="↑ 3.2%" trendClass="text-[#10b981] font-semibold" footer="vs last week"
              spark="M0 20 C15 22, 30 15, 45 18 C60 12, 75 5, 90 8 C95 9, 100 4, 100 4"
            />
            <StatCard
              siteId={siteId} title="Completed Settlements" color={C.violet} icon="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
              value={String(transactions.length)} testId="text-payment-count" trend="Stable" trendClass="text-[#6b7280] font-medium" footer="billing status"
              spark="M0 15 C15 15, 30 15, 45 15 C60 15, 75 15, 90 15 C95 15, 100 15, 100 15"
            />
          </div>

          <div className={`dashboard-body grid ${compact ? 'grid-cols-[1.8fr_1.2fr]' : 'grid-cols-1 xl:grid-cols-[1.8fr_1.2fr]'} gap-7`}>
            <div data-section="transactions" className={`panel rounded-[18px] p-5 sm:p-7 flex flex-col ${card}`}>
              <div className="panel-title-container flex justify-between items-center mb-5">
                <h2 className="panel-title text-[18px] font-semibold" style={{ fontFamily: "'Outfit', sans-serif" }}><T>Recent Transactions</T></h2>
              </div>
              <div className="table-container overflow-x-auto">
                <table className="w-full min-w-[520px] border-collapse text-left">
                  <thead>
                    <tr>
                      {['Service / Client', 'Reference', 'Status', 'Amount'].map((h, i) => (
                        <th key={h} className={`border-b border-white/[0.07] px-4 py-3.5 font-semibold text-[#9ca3af] text-[12px] uppercase tracking-[0.5px] ${i === 3 ? 'text-right' : ''}`} style={{ width: ['45%', '20%', '15%', '20%'][i] }}>{h}</th>
                      ))}
                    </tr>
                  </thead>
                  <tbody id="transaction-rows">
                    {transactions.map((t, i) => (
                      <tr key={t.id} className={`group ${t.fresh ? 'ps-row-in' : ''}`}>
                        <td className={`p-4 text-[14px] font-medium text-[#f9fafb] group-hover:bg-white/[0.015] ${i === transactions.length - 1 ? '' : 'border-b border-white/[0.03]'}`}><T>{t.name}</T></td>
                        <td className={`p-4 group-hover:bg-white/[0.015] ${i === transactions.length - 1 ? '' : 'border-b border-white/[0.03]'}`}>
                          <span className="ref-code text-[13px] text-[#6b7280]" style={{ fontFamily: "'Fira Code', monospace" }}>{t.ref}</span>
                        </td>
                        <td className={`p-4 group-hover:bg-white/[0.015] ${i === transactions.length - 1 ? '' : 'border-b border-white/[0.03]'}`}>
                          <span className="status-badge inline-flex items-center px-2.5 py-1 rounded-full text-[12px] font-semibold bg-[rgba(16,185,129,0.1)] text-[#10b981] border border-[rgba(16,185,129,0.2)]">Completed</span>
                        </td>
                        <td className={`amount-text p-4 text-[14px] font-semibold text-right text-[#f9fafb] whitespace-nowrap group-hover:bg-white/[0.015] ${i === transactions.length - 1 ? '' : 'border-b border-white/[0.03]'}`} style={{ fontFamily: "'Fira Code', monospace" }}>
                          <T>{t.amount}</T>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            <div className="sandbox-sec flex flex-col gap-7">
              <div className={`panel rounded-[18px] p-5 sm:p-7 flex flex-col ${card}`}>
                <div className="sandbox-header flex items-center gap-2.5 border-b border-white/[0.07] pb-4 mb-4">
                  <span className="text-[18px]">⚙️</span>
                  <h3 className="sandbox-title text-[16px] font-semibold text-[#0ea5e9] uppercase tracking-[1px]" style={{ fontFamily: "'Outfit', sans-serif" }}>Simulator Controls</h3>
                </div>
                <div className="form-group flex flex-col gap-2.5 mb-5">
                  <label htmlFor={`${siteId}-notes`} className="text-[12px] font-semibold text-[#6b7280] uppercase tracking-[0.5px]">Protected Notes Input (Exempt from blur)</label>
                  <input
                    id={`${siteId}-notes`} type="text" defaultValue="Received payment of $1,200.00 today" placeholder="Enter notes..."
                    className="w-full px-4 py-3 bg-[rgba(3,7,18,0.5)] border border-white/[0.07] rounded-lg text-[#f9fafb] text-[14px] outline-none transition-all focus:border-[#0ea5e9] focus:shadow-[0_0_0_2px_rgba(14,165,233,0.15)]"
                  />
                </div>
                <button
                  type="button" onClick={() => toast('Metadata saved in local cache successfully.')}
                  className="mb-4 w-full flex items-center justify-center gap-2 px-5 py-3 rounded-lg text-[14px] font-semibold text-white bg-gradient-to-br from-[#0ea5e9] to-[#0284c7] shadow-[0_4px_12px_rgba(14,165,233,0.15)] transition-all hover:-translate-y-px hover:to-[#0369a1]"
                >
                  Save Notes (No-op)
                </button>
                <div className="border-t border-white/[0.07] pt-4">
                  <div className="text-[12px] font-semibold text-[#6b7280] uppercase tracking-[0.5px] mb-3">Dynamic Actions Simulator</div>
                  <div className="grid gap-3">
                    <button type="button" onClick={addTransaction} className="secondary flex items-center justify-center gap-2 px-5 py-3 rounded-lg text-[14px] font-semibold text-[#f9fafb] bg-white/5 border border-white/[0.07] hover:bg-white/[0.08] hover:border-white/15 transition-all">
                      <svg width="14" height="14" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path d="M12 4v16m8-8H4" /></svg>
                      Add Transaction
                    </button>
                    <button type="button" onClick={updateFirstPrice} className="secondary flex items-center justify-center gap-2 px-5 py-3 rounded-lg text-[14px] font-semibold text-[#f9fafb] bg-white/5 border border-white/[0.07] hover:bg-white/[0.08] hover:border-white/15 transition-all">
                      <svg width="14" height="14" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path d="M4 4v5h.582m15.356 2A8.001 8.001 0 1121.21 8H17" /></svg>
                      Update Price
                    </button>
                  </div>
                </div>
              </div>

              <div id="credentials-card" data-section="credentials" className="credential-card rounded-xl p-5 bg-[rgba(244,63,94,0.02)] border border-[rgba(244,63,94,0.12)]">
                <div className="credential-header flex items-center gap-2 text-[13px] font-bold text-[#f43f5e] uppercase tracking-[0.5px] mb-3" style={{ fontFamily: "'Outfit', sans-serif" }}>
                  <span>🚨</span> Sensitive Data (To protect)
                </div>
                {[
                  ['Secret Key:', 'sk_test_DEMO_not_a_real_key_0000'],
                  ['DB URI:', 'postgresql://demo_user:demo-pass@db.example.com:5432/sandbox'],
                  ['Admin Email:', 'admin@example.com'],
                ].map(([k, v]) => (
                  <div key={k} className="credential-item text-[12px] px-3 py-2 mb-2 last:mb-0 bg-[rgba(3,7,18,0.4)] rounded-md border border-white/[0.04] text-[#e2e8f0] break-all" style={{ fontFamily: "'Fira Code', monospace" }}>
                    <span className="text-[#6b7280] font-medium">{k}</span> <T>{v}</T>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </main>
      </div>
    </SiteCtx.Provider>
  );
});

export default Site;

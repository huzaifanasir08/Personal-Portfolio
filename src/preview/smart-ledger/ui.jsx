import React, { createContext, useContext, useEffect, useRef, useState } from 'react';
import { Building2, Calendar, ChevronLeft, ChevronRight, Lock, Menu, MoreVertical, X } from 'lucide-react';
import { PLink } from '../kit';
import { COMPANY } from './data';

export const ASSET = (f) => `/projects/smart-ledger/assets/${f}`;
export const yen = (n) => { const v = Math.round(Number(n) || 0); return `${v < 0 ? "-" : ""}¥${Math.abs(v).toLocaleString("en-US")}`; };
export const num = (n) => Math.round(Number(n) || 0).toLocaleString('en-US');

// Shared shell state: sidebar + screen lock
export const ShellContext = createContext({ lock: () => {}, toggleSidebar: () => {} });
export const useShell = () => useContext(ShellContext);

// Scoped CSS for things Tailwind cannot express neatly (row-card tables, selects, scrollbars)
export function SLStyles() {
  return (
    <style>{`
[data-preview="smart-ledger"] h1,[data-preview="smart-ledger"] h2,[data-preview="smart-ledger"] h3,[data-preview="smart-ledger"] h4{font-family:'Plus Jakarta Sans','Inter',sans-serif;letter-spacing:-0.02em;color:#18181c}
[data-preview="smart-ledger"] .sl-table{width:100%;border-collapse:separate;border-spacing:0 7px;font-size:14px}
[data-preview="smart-ledger"] .sl-table thead th{background:rgba(241,245,249,.75);padding:.65rem 1.15rem;text-align:left;font-weight:750;color:#475569;font-size:11.5px;text-transform:uppercase;letter-spacing:.06em;white-space:nowrap}
[data-preview="smart-ledger"] .sl-table thead th:first-child{border-radius:10px 0 0 10px}
[data-preview="smart-ledger"] .sl-table thead th:last-child{border-radius:0 10px 10px 0}
[data-preview="smart-ledger"] .sl-table td{padding:.8rem 1.15rem;background:#fff;border-top:1px solid rgba(226,232,240,.95);border-bottom:1px solid rgba(226,232,240,.95);vertical-align:middle;color:#18191d;box-shadow:0 2px 5px -1px rgba(15,23,42,.03)}
[data-preview="smart-ledger"] .sl-table td:first-child{border-left:1px solid rgba(226,232,240,.95);border-radius:12px 0 0 12px}
[data-preview="smart-ledger"] .sl-table td:last-child{border-right:1px solid rgba(226,232,240,.95);border-radius:0 12px 12px 0}
[data-preview="smart-ledger"] .sl-table.sl-first-center td:first-child,[data-preview="smart-ledger"] .sl-table.sl-first-center th:first-child{text-align:center;width:64px}
[data-preview="smart-ledger"] .sl-table.sl-first-center td:first-child{color:#6b7080;font-weight:600;font-size:13px}
[data-preview="smart-ledger"] .sl-table tbody tr:hover td{background:#fbfdf1}
[data-preview="smart-ledger"] .sl-table.sl-compact td{padding:.7rem .7rem}
[data-preview="smart-ledger"] .sl-table.sl-compact thead th{padding:.6rem .7rem}
[data-preview="smart-ledger"] .sl-table tr.sl-hl td{background:#fefce8}
[data-preview="smart-ledger"] .sl-input,[data-preview="smart-ledger"] .sl-select{width:100%;height:44px;padding:0 .9rem;border:1px solid #e4e7ec;border-radius:12px;font-size:14px;background:#fff;color:#18191d;outline:none}
[data-preview="smart-ledger"] textarea.sl-input{height:auto;padding:.7rem .9rem}
[data-preview="smart-ledger"] .sl-select{appearance:none;padding-right:2.2rem;cursor:pointer;background-image:url("data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='14' height='14' viewBox='0 0 24 24' fill='none' stroke='%2364748b' stroke-width='2'><path d='m6 9 6 6 6-6'/></svg>");background-repeat:no-repeat;background-position:right .85rem center}
[data-preview="smart-ledger"] .sl-input:focus,[data-preview="smart-ledger"] .sl-select:focus{border-color:#18181c;box-shadow:0 0 0 3.5px rgba(215,242,75,.35)}
[data-preview="smart-ledger"] .sl-scroll::-webkit-scrollbar{width:6px;height:6px}
[data-preview="smart-ledger"] .sl-scroll::-webkit-scrollbar-thumb{background:rgba(15,23,42,.16);border-radius:99px}
[data-preview="smart-ledger"] .sl-modal-bg{background:url('${ASSET('wm-ledger.svg')}') no-repeat right 1.6rem bottom 5rem/250px auto,radial-gradient(circle at 0% 100%,rgba(236,252,203,.55) 0%,transparent 35%),radial-gradient(circle at 100% 30%,rgba(204,251,241,.45) 0%,transparent 30%),url('${ASSET('pattern-dots.svg')}') repeat 0 0/26px 26px,linear-gradient(180deg,#fff 0%,#fbfcfe 100%)}
[data-preview="smart-ledger"] .sl-modal-bg.sl-wm-expense{background:url('${ASSET('wm-expense.svg')}') no-repeat right 1.6rem bottom 5rem/250px auto,radial-gradient(circle at 0% 100%,rgba(254,243,199,.6) 0%,transparent 35%),url('${ASSET('pattern-dots.svg')}') repeat 0 0/26px 26px,linear-gradient(180deg,#fff 0%,#fffdf7 100%)}
[data-preview="smart-ledger"] .sl-invoice-bg{background:url('${ASSET('wm-invoice.svg')}') no-repeat right 1.25rem top 1rem/400px auto,url('${ASSET('pattern-dots.svg')}') repeat 0 0/26px 26px,rgba(255,255,255,.94)}
@media print{[data-preview="smart-ledger"] .sl-noprint{display:none!important}}
`}</style>
  );
}

// ── Brand ──────────────────────────────────────────
export function BrandLogo({ collapsed, subtitle = 'JPN Auto Trade Accounting' }) {
  if (collapsed) {
    return (
      <div className="mx-auto font-[800] text-[1.3rem] tracking-[-0.04em] text-[#0f172a]" style={{ fontFamily: "'Plus Jakarta Sans'" }}>
        S<span className="bg-gradient-to-br from-[#65a30d] to-[#059669] bg-clip-text text-transparent">L</span>
      </div>
    );
  }
  return (
    <div className="min-w-0 leading-[1.15]">
      <div className="flex items-center gap-[0.3rem] text-[1.2rem] font-[800] tracking-[-0.03em]" style={{ fontFamily: "'Plus Jakarta Sans'" }}>
        <span className="text-[#0f172a]">Smart</span>
        <span className="bg-gradient-to-br from-[#65a30d] to-[#059669] bg-clip-text text-transparent">Ledger</span>
      </div>
      <div className="mt-[3px] text-[0.62rem] font-bold uppercase tracking-[0.1em] text-[#4d7c0f]/90 truncate">{subtitle}</div>
    </div>
  );
}

// ── Page header (glass banner) ─────────────────────
export function PageHeader({ title, subtitle, actions, tabs }) {
  const { lock, toggleSidebar } = useShell();
  const date = new Date(2026, 10, 25).toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric', year: 'numeric' });
  return (
    <div className="relative z-30 mb-7 rounded-[24px] border-[1.5px] border-[#e2e8f0]/85 bg-white/95 px-5 py-5 shadow-[0_10px_30px_-6px_rgba(15,23,42,0.05),0_4px_12px_rgba(0,0,0,0.02)] sm:px-7">
      <div className="flex flex-wrap items-center justify-between gap-5">
        <div className="flex min-w-0 flex-wrap items-center gap-[1.15rem]">
          <button onClick={toggleSidebar} className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#e4e7ec] bg-white shadow-sm lg:hidden" aria-label="Open Navigation Menu">
            <Menu size={20} />
          </button>
          <div className="flex flex-wrap items-center gap-[0.65rem]">
            <Building2 size={20} className="shrink-0 text-[#059669]" />
            <h1 className="m-0 text-[1.45rem] font-[850] leading-tight">{COMPANY.name}</h1>
            <span className="rounded-md bg-[#10b981] px-[7.5px] py-[2.5px] text-[0.65rem] font-[800] uppercase tracking-[0.05em] text-white shadow-[0_2px_6px_rgba(16,185,129,0.25)]">Active</span>
          </div>
          <div className="inline-flex items-center gap-2 rounded-[10px] border-[1.5px] border-[#cbd5e1]/85 bg-gradient-to-br from-[#f1f5f9] to-[#e2e8f0]/85 px-[0.85rem] py-[0.35rem] text-[0.8rem] font-bold text-[#334155]">
            <span className="h-[7px] w-[7px] rounded-full bg-[#D7F24B] shadow-[0_0_6px_rgba(215,242,75,0.9)]" />
            {title}
          </div>
        </div>
        <div className="flex flex-wrap items-center gap-[0.85rem]">
          <div className="hidden items-center gap-2 rounded-xl border border-[#3b82f6]/30 bg-gradient-to-br from-[#eff6ff] to-[#e0f2fe] px-[0.9rem] py-[0.45rem] text-[0.82rem] font-semibold text-[#1e40af] sm:flex">
            <Calendar size={14} /> {date}
          </div>
          <button onClick={lock} title="Lock screen now (Ctrl + Q)" className="flex items-center gap-[0.45rem] rounded-xl border border-[#e4e7ec] bg-white px-[0.85rem] py-[0.45rem] text-[0.78rem] font-semibold text-[#6b7080] hover:border-[#18181c] hover:text-[#18181c]">
            <Lock size={13} /> Lock (Ctrl+Q)
          </button>
          <PLink to="settings" className="flex items-center gap-[0.6rem] rounded-[14px] border border-[#a855f7]/30 bg-gradient-to-br from-[#fdf4ff] to-[#fae8ff] py-[0.35rem] pl-[0.4rem] pr-[0.85rem]">
            <span className="flex h-8 w-8 items-center justify-center rounded-full bg-gradient-to-br from-[#8b5cf6] to-[#6d28d9] text-[0.85rem] font-[800] text-white shadow-[0_2px_6px_rgba(109,40,217,0.35)]">S</span>
            <span className="text-[0.82rem] font-bold text-[#701a75]">{COMPANY.username}</span>
          </PLink>
        </div>
      </div>
      {(subtitle || actions || tabs) && (
        <div className="mt-[0.85rem] flex flex-wrap items-center justify-between gap-5 border-t border-[#e2e8f0]/70 pt-[0.85rem]">
          <div className="min-w-0 flex-[1_1_300px]">
            {tabs}
            {subtitle && <p className="m-0 text-[0.825rem] font-medium leading-snug text-[#6b7080]">{subtitle}</p>}
          </div>
          {actions && <div className="flex flex-wrap items-center gap-[0.65rem]">{actions}</div>}
        </div>
      )}
    </div>
  );
}

// ── Buttons ────────────────────────────────────────
export function Btn({ variant = 'primary', className = '', children, ...rest }) {
  const base = 'inline-flex items-center justify-center gap-2 rounded-xl px-5 h-11 text-[0.875rem] font-semibold whitespace-nowrap transition-all disabled:opacity-50';
  const v = variant === 'primary'
    ? 'bg-[#18181c] text-white shadow-[0_4px_12px_rgba(24,24,28,0.1)] hover:bg-[#D7F24B] hover:text-[#18181c] hover:-translate-y-px'
    : variant === 'danger'
      ? 'bg-[#e5484d] text-white hover:bg-[#c9363b]'
      : 'bg-white text-[#18191d] border border-[#e4e7ec] hover:border-[#18181c]';
  return <button type="button" className={`${base} ${v} ${className}`} {...rest}>{children}</button>;
}

// ── Stat cards (list pages) ────────────────────────
const STAT_TONES = {
  blue: { card: 'from-white to-[#eff6ff] border-[#3b82f6]/25', bar: '#3b82f6', icon: 'bg-[#dbeafe] text-[#1d4ed8]' },
  emerald: { card: 'from-white to-[#ecfdf5] border-[#10b981]/25', bar: '#10b981', icon: 'bg-[#d1fae5] text-[#047857]' },
  amber: { card: 'from-white to-[#fffbeb] border-[#f59e0b]/25', bar: '#f59e0b', icon: 'bg-[#fef3c7] text-[#b45309]' },
  purple: { card: 'from-white to-[#faf5ff] border-[#a855f7]/25', bar: '#a855f7', icon: 'bg-[#f3e8ff] text-[#7e22ce]' },
  rose: { card: 'from-white to-[#fff1f2] border-[#f43f5e]/25', bar: '#f43f5e', icon: 'bg-[#ffe4e6] text-[#be123c]' },
  lime: { card: 'from-white to-[#f7fee7] border-[#D7F24B]/40', bar: '#D7F24B', icon: 'bg-[#ecfccb] text-[#3f6212]' },
};

export function StatCards({ items }) {
  return (
    <div className="mb-7 grid gap-[1.15rem]" style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(210px, 1fr))' }}>
      {items.map((s) => {
        const tone = STAT_TONES[s.color] || STAT_TONES.blue;
        const Icon = s.icon;
        return (
          <div
            key={s.label}
            onClick={s.onClick}
            className={`relative flex items-start justify-between gap-2 overflow-hidden rounded-[20px] border bg-gradient-to-br px-5 py-5 shadow-[0_4px_18px_-4px_rgba(18,18,22,0.05)] transition-all hover:-translate-y-[3px] hover:shadow-[0_14px_30px_-8px_rgba(18,18,22,0.12)] ${tone.card} ${s.onClick ? 'cursor-pointer' : ''}`}
          >
            <span className="absolute inset-x-0 top-0 h-[3.5px] opacity-85" style={{ background: `linear-gradient(90deg, ${tone.bar} 0%, transparent 100%)` }} />
            <div className="min-w-0">
              <div className="mb-[0.35rem] text-[0.72rem] font-bold uppercase tracking-[0.06em] text-[#6b7080]">{s.label}</div>
              <div className={`${(s.isCurrency ? yen(s.value) : String(s.value)).length > 9 ? 'text-[1.22rem]' : 'text-[1.55rem]'} whitespace-nowrap font-[800] leading-tight tracking-[-0.03em] text-[#18181c] tabular-nums`} style={{ fontFamily: "'Plus Jakarta Sans'" }}>
                {s.isCurrency ? yen(s.value) : typeof s.value === 'number' ? num(s.value) : s.value}
              </div>
              {s.subtext && <div className="mt-[0.35rem] text-[0.78rem] text-[#6b7080]">{s.subtext}</div>}
            </div>
            {Icon && <div className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl ${tone.icon}`}><Icon size={20} /></div>}
          </div>
        );
      })}
    </div>
  );
}

export function Section({ title, action, children, className = '' }) {
  return (
    <div className={`mb-8 rounded-[24px] border-[1.5px] border-[#e2e8f0]/85 bg-white/95 p-5 shadow-[0_10px_30px_-6px_rgba(15,23,42,0.05)] backdrop-blur-xl transition-colors hover:border-[#D7F24B]/50 sm:p-7 ${className}`}>
      {(title || action) && (
        <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
          {typeof title === 'string' ? <h3 className="m-0 text-[1.35rem] font-bold">{title}</h3> : title}
          {action}
        </div>
      )}
      {children}
    </div>
  );
}

export function TableWrap({ children }) {
  return <div className="sl-scroll min-h-[260px] overflow-x-auto rounded-[20px] border border-[#e4e7ec] bg-[#f8fafc]/55 px-3 pb-2 pt-1">{children}</div>;
}

export function Filters({ children }) {
  return <div className="mb-5 flex flex-wrap items-center gap-3">{children}</div>;
}

export function Pagination({ total, pageSize = 10 }) {
  const pages = Math.max(1, Math.ceil(total / pageSize));
  const [page, setPage] = useState(1);
  return (
    <div className="mt-5 flex flex-wrap items-center justify-between gap-3 text-[0.82rem] text-[#6b7080]">
      <div className="flex items-center gap-2">
        Rows per page
        <select className="sl-select !h-9 !w-[84px] !text-[13px]" defaultValue={pageSize}>
          {[10, 50, 100, 200].map((n) => <option key={n}>{n}</option>)}
        </select>
        <span className="ml-2">Showing 1-{Math.min(pageSize, total)} of {total}</span>
      </div>
      <div className="flex items-center gap-1.5">
        <button onClick={() => setPage(Math.max(1, page - 1))} className="flex h-9 items-center gap-1 rounded-[10px] border border-[#e4e7ec] bg-white px-3 font-semibold text-[#18191d]"><ChevronLeft size={14} /> Previous</button>
        {Array.from({ length: Math.min(pages, 4) }, (_, i) => i + 1).map((n) => (
          <button key={n} onClick={() => setPage(n)} className={`h-9 w-9 rounded-[10px] text-[13px] font-bold ${page === n ? 'bg-[#18181c] text-[#D7F24B]' : 'border border-[#e4e7ec] bg-white text-[#18191d]'}`}>{n}</button>
        ))}
        <button onClick={() => setPage(Math.min(pages, page + 1))} className="flex h-9 items-center gap-1 rounded-[10px] border border-[#e4e7ec] bg-white px-3 font-semibold text-[#18191d]">Next <ChevronRight size={14} /></button>
      </div>
    </div>
  );
}

// ── Row "⋮" menu ───────────────────────────────────
export function RowMenu({ items }) {
  const [open, setOpen] = useState(false);
  const ref = useRef(null);
  useEffect(() => {
    if (!open) return undefined;
    const close = (e) => { if (ref.current && !ref.current.contains(e.target)) setOpen(false); };
    document.addEventListener('mousedown', close);
    return () => document.removeEventListener('mousedown', close);
  }, [open]);
  return (
    <div ref={ref} className="relative inline-block">
      <button onClick={() => setOpen(!open)} className={`flex h-8 w-8 items-center justify-center rounded-lg border ${open ? 'border-[#18181c] bg-[#18181c] text-[#D7F24B]' : 'border-[#e4e7ec] bg-white text-[#475569]'}`}>
        <MoreVertical size={15} />
      </button>
      {open && (
        <div className="absolute right-0 top-9 z-40 min-w-[190px] overflow-hidden rounded-xl border border-[#e4e7ec] bg-white py-1 shadow-[0_10px_40px_-10px_rgba(0,0,0,0.25)]">
          {items.map((it) => (
            <button
              key={it.label}
              onClick={() => { setOpen(false); it.onClick?.(); }}
              className={`block w-full px-4 py-2 text-left text-[13px] font-medium hover:bg-[#f7fee7] ${it.danger ? 'text-[#e11d48]' : 'text-[#18191d]'}`}
            >
              {it.label}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}

// ── Modal + FormHero ───────────────────────────────
const HERO_TONES = {
  amber: { from: '#fffbeb', to: '#fde68a', accent: '#b45309', chip: 'rgba(251,191,36,0.25)' },
  violet: { from: '#f5f3ff', to: '#ddd6fe', accent: '#6d28d9', chip: 'rgba(139,92,246,0.16)' },
  emerald: { from: '#ecfdf5', to: '#bbf7d0', accent: '#047857', chip: 'rgba(16,185,129,0.16)' },
  indigo: { from: '#eef2ff', to: '#c7d2fe', accent: '#4338ca', chip: 'rgba(99,102,241,0.16)' },
  green: { from: '#f0fdf4', to: '#bae6fd', accent: '#15803d', chip: 'rgba(34,197,94,0.16)' },
  sky: { from: '#f0f9ff', to: '#bae6fd', accent: '#0369a1', chip: 'rgba(14,165,233,0.16)' },
  rose: { from: '#fff1f2', to: '#fecdd3', accent: '#be123c', chip: 'rgba(244,63,94,0.14)' },
  slate: { from: '#f8fafc', to: '#e2e8f0', accent: '#334155', chip: 'rgba(100,116,139,0.14)' },
};

export function FormHero({ tone = 'slate', eyebrow, title, subtitle, icon: Icon, onClose, actions, compact }) {
  const t = HERO_TONES[tone] || HERO_TONES.slate;
  return (
    <div
      className={`relative flex items-center justify-between gap-4 overflow-hidden ${compact ? 'rounded-t-[28px] px-6 py-5' : 'mb-6 rounded-[24px] px-7 py-6'}`}
      style={{ background: `linear-gradient(120deg, ${t.from} 0%, ${t.to} 100%)` }}
    >
      <div className="relative z-10 min-w-0">
        {eyebrow && (
          <span className="mb-2 inline-flex items-center gap-1.5 rounded-full px-[0.65rem] py-1 text-[0.7rem] font-bold uppercase tracking-[0.06em]" style={{ background: t.chip, color: t.accent }}>
            {Icon && <Icon size={12} />} {eyebrow}
          </span>
        )}
        <h2 className="m-0 text-[1.4rem] font-[800] leading-tight tracking-[-0.03em] text-[#0f172a]">{title}</h2>
        {subtitle && <p className="m-0 mt-1 max-w-[520px] text-[0.83rem] text-[#475569]">{subtitle}</p>}
        {actions && <div className="mt-3 flex gap-2">{actions}</div>}
      </div>
      {Icon && (
        <div className="relative hidden h-[88px] w-[110px] shrink-0 sm:block" aria-hidden="true">
          <span className="absolute right-2 top-1 h-[70px] w-[84px] rotate-[8deg] rounded-2xl bg-white/50" />
          <span className="absolute right-5 top-3 h-[70px] w-[84px] rotate-[-4deg] rounded-2xl bg-white/70" />
          <span className="absolute right-8 top-4 flex h-[70px] w-[84px] items-center justify-center rounded-2xl bg-white shadow-[0_12px_24px_-10px_rgba(15,23,42,0.35)]" style={{ color: t.accent }}>
            <Icon size={32} strokeWidth={2} />
          </span>
          <span className="absolute bottom-0 right-1 flex h-8 w-8 items-center justify-center rounded-full bg-gradient-to-br from-[#fde68a] to-[#f59e0b] text-[13px] font-[800] text-[#92400e] shadow">¥</span>
        </div>
      )}
      {onClose && (
        <button onClick={onClose} className="absolute right-4 top-4 z-20 flex h-8 w-8 items-center justify-center rounded-full bg-white/80 text-[#334155] hover:bg-white">
          <X size={16} />
        </button>
      )}
    </div>
  );
}

export function Modal({ open, onClose, children, width = 640, watermark = '' }) {
  useEffect(() => {
    if (!open) return undefined;
    const onKey = (e) => { if (e.key === 'Escape') onClose?.(); };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onClose]);
  if (!open) return null;
  return (
    <div className="fixed inset-0 z-[1000] flex items-start justify-center overflow-y-auto bg-[#0f172a]/35 p-4 py-8 backdrop-blur-[10px]" onMouseDown={(e) => { if (e.target === e.currentTarget) onClose?.(); }}>
      <div className={`sl-modal-bg ${watermark} w-full rounded-[28px] border border-white shadow-[0_40px_90px_-28px_rgba(15,23,42,0.45)]`} style={{ maxWidth: width }}>
        {children}
      </div>
    </div>
  );
}

export function Field({ label, children, hint, className = '' }) {
  return (
    <label className={`block ${className}`}>
      <span className="mb-[0.4rem] block text-[0.78rem] font-bold text-[#334155]">{label}</span>
      {children}
      {hint && <span className="mt-1 block text-[0.72rem] text-[#64748b]">{hint}</span>}
    </label>
  );
}

export function ConfirmDelete({ open, onClose, title, message, onConfirm }) {
  return (
    <Modal open={open} onClose={onClose} width={440}>
      <div className="p-7 text-center">
        <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-[#ffe4e6] text-[26px]">🗑️</div>
        <h3 className="m-0 text-[1.2rem] font-[800]">{title}</h3>
        <p className="mt-2 text-[0.88rem] text-[#6b7080]">{message}</p>
        <div className="mt-6 flex justify-center gap-3">
          <Btn variant="secondary" onClick={onClose}>Cancel</Btn>
          <Btn variant="danger" onClick={() => { onConfirm?.(); onClose(); }}>Delete</Btn>
        </div>
      </div>
    </Modal>
  );
}

export function Toggle({ on, onChange, onLabel = 'Yes', offLabel = 'No', color = '#18181c' }) {
  return (
    <button type="button" onClick={() => onChange(!on)} className="inline-flex items-center gap-2">
      <span className="relative inline-block h-[22px] w-[40px] rounded-full transition-colors" style={{ background: on ? color : '#cbd5e1' }}>
        <span className={`absolute top-[3px] h-4 w-4 rounded-full bg-white shadow transition-all ${on ? 'left-[21px]' : 'left-[3px]'}`} />
      </span>
      <span className="text-[0.85rem] font-semibold" style={{ color: on ? color : '#6b7080' }}>{on ? onLabel : offLabel}</span>
    </button>
  );
}

// ── Chips & badges ─────────────────────────────────
export function TypeChip({ type }) {
  const map = {
    sale: ['bg-[#10b981]/[0.12] text-[#047857]', '🏷️', 'Sale'],
    purchase: ['bg-[#3b82f6]/[0.12] text-[#1d4ed8]', '🚗', 'Purchase'],
    auction: ['bg-[#f59e0b]/[0.12] text-[#b45309]', '🧾', 'Auction'],
    nagare: ['bg-[#94a3b8]/15 text-[#475569]', '↩', 'Nagare'],
  };
  const [c, ic, l] = map[type] || map.nagare;
  return <span className={`inline-flex items-center gap-1 rounded-lg px-2 py-[3px] text-[12px] font-bold ${c}`}><span className="text-[11px]">{ic}</span>{l}</span>;
}

export function StatusBadge({ status }) {
  const map = {
    completed: 'bg-[#dcfce7] text-[#15803d]',
    paid: 'bg-[#dcfce7] text-[#15803d]',
    pending: 'bg-[#fef3c7] text-[#b45309]',
    unpaid: 'bg-[#fef3c7] text-[#b45309]',
    failed: 'bg-[#ffe4e6] text-[#be123c]',
    active: 'bg-[#dcfce7] text-[#15803d]',
    inactive: 'bg-[#f1f5f9] text-[#64748b]',
  };
  return <span className={`inline-block rounded-full px-2.5 py-[3px] text-[12px] font-bold capitalize ${map[status] || map.inactive}`}>{status}</span>;
}

export function TaxChip({ kind, label }) {
  const map = {
    inclusive: 'bg-[#e0f2fe] text-[#0369a1]',
    exclusive: 'bg-[#ede9fe] text-[#6d28d9]',
    mixed: 'bg-[#fef3c7] text-[#b45309]',
    none: 'bg-[#f1f5f9] text-[#64748b]',
  };
  const text = label || { inclusive: 'Tax Inclusive', exclusive: 'Tax Exclusive', mixed: 'Tax Mixed', none: 'No Tax' }[kind];
  return <span className={`inline-block whitespace-nowrap rounded-md px-2 py-[2px] text-[11px] font-bold ${map[kind] || map.none}`}>{text}</span>;
}

// ── Page background (orbs, waves, Fuji) ────────────
export function GlassBackground() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
      style={{
        background: 'radial-gradient(circle at 85% 15%, rgba(215,242,75,0.22) 0%, transparent 45%), radial-gradient(circle at 15% 45%, rgba(14,165,233,0.16) 0%, transparent 40%), radial-gradient(circle at 55% 85%, rgba(139,92,246,0.14) 0%, transparent 50%), radial-gradient(circle at 85% 75%, rgba(16,185,129,0.16) 0%, transparent 45%), linear-gradient(135deg, #f4fbf7 0%, #f1f5f9 25%, #f0f7ff 55%, #faf5ff 85%, #f7fee7 100%)',
      }}
    >
      <div className="absolute right-[2%] top-[-100px] h-[580px] w-[580px] rounded-full opacity-75 blur-[85px]" style={{ background: 'radial-gradient(circle, rgba(215,242,75,0.45) 0%, rgba(16,185,129,0.25) 50%, transparent 75%)' }} />
      <div className="absolute bottom-0 left-[15%] h-[540px] w-[540px] rounded-full opacity-75 blur-[85px]" style={{ background: 'radial-gradient(circle, rgba(6,182,212,0.32) 0%, rgba(59,130,246,0.22) 50%, transparent 75%)' }} />
      <div className="absolute left-[40%] top-[30%] h-[480px] w-[480px] rounded-full opacity-75 blur-[85px]" style={{ background: 'radial-gradient(circle, rgba(168,85,247,0.25) 0%, rgba(236,72,153,0.16) 50%, transparent 75%)' }} />
      <div className="absolute bottom-[15%] right-[15%] h-[460px] w-[460px] rounded-full opacity-75 blur-[85px]" style={{ background: 'radial-gradient(circle, rgba(16,185,129,0.35) 0%, rgba(215,242,75,0.18) 50%, transparent 75%)' }} />
      <svg className="absolute inset-0 h-full w-full opacity-95" viewBox="0 0 1600 900" fill="none" preserveAspectRatio="xMidYMid slice">
        <defs>
          <linearGradient id="slWave1" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#10B981" stopOpacity="0.7" /><stop offset="45%" stopColor="#D7F24B" stopOpacity="0.85" />
            <stop offset="85%" stopColor="#10B981" stopOpacity="0.6" /><stop offset="100%" stopColor="#06B6D4" stopOpacity="0.4" />
          </linearGradient>
          <linearGradient id="slWave2" x1="0%" y1="100%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#3B82F6" stopOpacity="0.65" /><stop offset="50%" stopColor="#06B6D4" stopOpacity="0.75" /><stop offset="100%" stopColor="#10B981" stopOpacity="0.5" />
          </linearGradient>
          <linearGradient id="slWave3" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#8B5CF6" stopOpacity="0.5" /><stop offset="50%" stopColor="#EC4899" stopOpacity="0.45" /><stop offset="100%" stopColor="#F59E0B" stopOpacity="0.4" />
          </linearGradient>
          <linearGradient id="slFujiBody" x1="50%" y1="0%" x2="50%" y2="100%">
            <stop offset="0%" stopColor="#64748B" stopOpacity="0.45" /><stop offset="40%" stopColor="#94A3B8" stopOpacity="0.35" /><stop offset="100%" stopColor="#CBD5E1" stopOpacity="0.1" />
          </linearGradient>
          <linearGradient id="slFujiSun" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#D7F24B" stopOpacity="0.45" /><stop offset="100%" stopColor="#10B981" stopOpacity="0.1" />
          </linearGradient>
        </defs>
        <g opacity="0.65" stroke="#CBD5E1" strokeDasharray="4 6">
          {[200, 350, 500, 650].map((y) => <line key={y} x1="100" y1={y} x2="1500" y2={y} opacity="0.4" />)}
          {[400, 800, 1200].map((x) => <line key={x} x1={x} y1="100" x2={x} y2="750" opacity="0.3" />)}
        </g>
        <g>
          <circle cx="1230" cy="140" r="130" fill="url(#slFujiSun)" />
          <path d="M930 310 L1185 85 L1275 85 L1530 310 Z" fill="url(#slFujiBody)" />
          <path d="M1180 88 L1280 88 L1305 138 L1275 125 L1250 152 L1225 130 L1200 145 L1160 132 Z" fill="#FFFFFF" fillOpacity="0.85" stroke="#E2E8F0" strokeWidth="1.5" />
          <path d="M1230 88 L1225 210" stroke="#FFFFFF" strokeWidth="1.8" strokeOpacity="0.6" />
          <path d="M1255 90 L1270 220" stroke="#CBD5E1" strokeWidth="1.4" strokeOpacity="0.5" />
          <g transform="translate(1250, 195) scale(0.95)" opacity="0.65">
            <ellipse cx="140" cy="85" rx="135" ry="8" fill="#1E293B" fillOpacity="0.25" />
            <path d="M15 76 C 25 76, 35 72, 45 64 C 62 48, 85 28, 125 24 C 175 19, 215 22, 235 34 C 250 43, 260 52, 275 56 C 285 58, 290 64, 290 70 C 290 76, 280 80, 265 80 L 250 80 M 30 80 L 65 80 M 115 80 L 195 80 M 245 80 L 265 80" stroke="#475569" strokeWidth="2.5" fill="rgba(255,255,255,0.45)" />
            <circle cx="90" cy="78" r="18" fill="#334155" stroke="#CBD5E1" strokeWidth="2.5" /><circle cx="90" cy="78" r="7" fill="#D7F24B" />
            <circle cx="225" cy="78" r="18" fill="#334155" stroke="#CBD5E1" strokeWidth="2.5" /><circle cx="225" cy="78" r="7" fill="#D7F24B" />
            <path d="M95 55 L 128 32 C 160 28, 195 30, 215 42 L 230 55 Z" fill="#94A3B8" fillOpacity="0.35" stroke="#64748B" strokeWidth="1.5" />
            <path d="M285 64 L 320 66" stroke="#D7F24B" strokeWidth="3" strokeLinecap="round" />
          </g>
        </g>
        <path d="M-50 430 C 220 320, 460 540, 780 420 C 1100 300, 1360 480, 1680 360" stroke="url(#slWave1)" strokeWidth="4" strokeLinecap="round" />
        <path d="M-50 500 C 240 580, 540 370, 880 480 C 1220 590, 1440 380, 1680 460" stroke="url(#slWave2)" strokeWidth="3.2" strokeLinecap="round" />
        <path d="M-50 360 C 300 260, 580 450, 920 330 C 1260 210, 1480 370, 1680 290" stroke="url(#slWave3)" strokeWidth="2.4" strokeDasharray="8 6" strokeLinecap="round" />
        <path d="M-50 580 C 350 510, 650 630, 1020 540 C 1350 460, 1550 560, 1680 520" stroke="url(#slWave1)" strokeWidth="2" strokeOpacity="0.5" strokeLinecap="round" />
      </svg>
    </div>
  );
}

// Small glass strip under the sidebar wordmark
export function SidebarScene() {
  return (
    <div aria-hidden="true" className="relative z-[2] -mt-[0.85rem] mb-[0.9rem] h-16 shrink-0 overflow-hidden rounded-2xl border border-white/90 shadow-[0_8px_20px_-12px_rgba(15,23,42,0.3)]">
      <svg viewBox="0 0 210 64" className="block h-full w-full" fill="none" preserveAspectRatio="xMidYMid slice">
        <defs>
          <linearGradient id="sbSky" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="#dbeafe" /><stop offset="55%" stopColor="#f0f9ff" /><stop offset="100%" stopColor="#fef9c3" /></linearGradient>
          <radialGradient id="sbSun" cx="50%" cy="50%" r="50%"><stop offset="0%" stopColor="#fff1f2" /><stop offset="45%" stopColor="#fb7185" /><stop offset="100%" stopColor="#e11d48" /></radialGradient>
          <radialGradient id="sbSunGlow" cx="50%" cy="50%" r="50%"><stop offset="0%" stopColor="#fda4af" stopOpacity="0.6" /><stop offset="100%" stopColor="#fda4af" stopOpacity="0" /></radialGradient>
          <linearGradient id="sbFujiL" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="#6366f1" /><stop offset="100%" stopColor="#a5b4fc" stopOpacity="0.5" /></linearGradient>
          <linearGradient id="sbFujiR" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="#4338ca" /><stop offset="100%" stopColor="#818cf8" stopOpacity="0.5" /></linearGradient>
          <linearGradient id="sbSnow" x1="0" y1="0" x2="1" y2="0"><stop offset="0%" stopColor="#ffffff" /><stop offset="100%" stopColor="#e0e7ff" /></linearGradient>
          <linearGradient id="sbBar" x1="0" y1="0" x2="1" y2="0"><stop offset="0%" stopColor="#d9f99d" /><stop offset="55%" stopColor="#84cc16" /><stop offset="100%" stopColor="#4d7c0f" /></linearGradient>
          <linearGradient id="sbLine" x1="0" y1="0" x2="1" y2="0"><stop offset="0%" stopColor="#0ea5e9" /><stop offset="100%" stopColor="#16a34a" /></linearGradient>
          <radialGradient id="sbCoin" cx="38%" cy="32%" r="75%"><stop offset="0%" stopColor="#fff7d1" /><stop offset="40%" stopColor="#fcd34d" /><stop offset="80%" stopColor="#f59e0b" /><stop offset="100%" stopColor="#b45309" /></radialGradient>
          <filter id="sbShadow" x="-30%" y="-30%" width="160%" height="170%"><feDropShadow dx="0" dy="1.5" stdDeviation="1.5" floodColor="#0f172a" floodOpacity="0.22" /></filter>
        </defs>
        <rect width="210" height="64" fill="url(#sbSky)" />
        <circle cx="150" cy="22" r="20" fill="url(#sbSunGlow)" />
        <circle cx="150" cy="22" r="10" fill="url(#sbSun)" />
        <path d="M100 64 L136 26 L142 26 L142 64 Z" fill="url(#sbFujiL)" />
        <path d="M142 64 L142 26 L148 26 L190 64 Z" fill="url(#sbFujiR)" />
        <path d="M129 34 L136 26 L148 26 L156 34 C151 37 147 32 142.5 36 C138 32 134 37 129 34 Z" fill="url(#sbSnow)" />
        <rect y="54" width="210" height="10" fill="#ffffff" fillOpacity="0.45" />
        <g filter="url(#sbShadow)">
          {[[16, 40], [31, 32], [46, 24], [61, 16]].map(([x, y]) => (
            <g key={x}>
              <rect x={x} y={y} width="10" height={64 - y} rx="2.5" fill="url(#sbBar)" />
              <rect x={x + 1.5} y={y + 1.5} width="2.2" height={60 - y} rx="1.1" fill="#ffffff" fillOpacity="0.45" />
            </g>
          ))}
        </g>
        <path d="M14 36 L36 26 L51 20 L74 8" stroke="url(#sbLine)" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
        <circle cx="74" cy="8" r="3.4" fill="#16a34a" stroke="#ffffff" strokeWidth="1.4" filter="url(#sbShadow)" />
        <g filter="url(#sbShadow)">
          <circle cx="188" cy="47.5" r="10" fill="#92400e" />
          <circle cx="188" cy="46" r="10" fill="url(#sbCoin)" />
          <circle cx="188" cy="46" r="7.2" fill="none" stroke="#b45309" strokeOpacity="0.45" />
          <text x="188" y="50" textAnchor="middle" fontSize="11" fontWeight="800" fill="#92400e" fontFamily="'Plus Jakarta Sans', sans-serif">¥</text>
        </g>
        <path d="M92 12 l1.8 4 l4 1.8 l-4 1.8 l-1.8 4 l-1.8 -4 l-4 -1.8 l4 -1.8 Z" fill="#a78bfa" />
        <circle cx="196" cy="14" r="2" fill="#7dd3fc" />
      </svg>
    </div>
  );
}

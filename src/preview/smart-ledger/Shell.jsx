import React, { useCallback, useEffect, useRef, useState } from 'react';
import { Outlet, useLocation, useNavigate } from 'react-router-dom';
import {
  LayoutDashboard, FileText, Users, Gavel, Wallet, Car, Receipt, UtensilsCrossed, Store, Landmark,
  ArrowLeftRight, BriefcaseBusiness, BadgeDollarSign, Calculator, FileSignature, Settings, LogOut,
  ChevronLeft, ChevronRight, Globe,
} from 'lucide-react';
import { PNavLink, usePreviewPath } from '../kit';
import { BrandLogo, GlassBackground, ShellContext, SidebarScene } from './ui';
import { COMPANY } from './data';

const SECTIONS = [
  { tone: 'lime', items: [{ to: '', label: 'Dashboard', icon: LayoutDashboard }] },
  { title: 'Sales', tone: 'violet', items: [
    { to: 'invoices', label: 'Invoices', icon: FileText },
    { to: 'customers', label: 'Customers', icon: Users },
    { to: 'auctions', label: 'Auctions', icon: Gavel },
  ] },
  { title: 'Vehicles', tone: 'sky', items: [
    { to: 'cars', label: 'Collection', icon: Wallet },
    { to: 'categories', label: 'Cars', icon: Car },
  ] },
  { title: 'Expenses', tone: 'amber', items: [
    { to: 'expenses', label: 'Expenses', icon: Receipt },
    { to: 'restaurants', label: 'Restaurants', icon: UtensilsCrossed },
    { to: 'spare-parts', label: 'Shops', icon: Store },
  ] },
  { title: 'Banking', tone: 'emerald', items: [
    { to: 'company-accounts', label: 'Accounts', icon: Landmark },
    { to: 'transactions', label: 'Transactions', icon: ArrowLeftRight },
  ] },
  { title: 'HR', tone: 'rose', items: [
    { to: 'employees', label: 'Employees', icon: BriefcaseBusiness },
    { to: 'salaries', label: 'Salaries', icon: BadgeDollarSign },
  ] },
  { title: 'Reports', tone: 'indigo', items: [
    { to: 'tax-reports', label: 'Tax Reports', icon: Calculator },
    { to: 'financial-statements', label: 'Financial Statements', icon: FileText },
  ] },
  { title: 'System', tone: 'slate', items: [
    { to: 'letterhead', label: 'Letterhead', icon: FileSignature },
    { to: 'settings', label: 'Settings', icon: Settings },
  ] },
];

const TONES = {
  lime: ['linear-gradient(135deg,#ecfccb,#d9f99d)', '#4d7c0f'],
  violet: ['linear-gradient(135deg,#ede9fe,#ddd6fe)', '#6d28d9'],
  sky: ['linear-gradient(135deg,#e0f2fe,#bae6fd)', '#0369a1'],
  amber: ['linear-gradient(135deg,#fef3c7,#fde68a)', '#b45309'],
  emerald: ['linear-gradient(135deg,#d1fae5,#a7f3d0)', '#047857'],
  rose: ['linear-gradient(135deg,#ffe4e6,#fecdd3)', '#be123c'],
  indigo: ['linear-gradient(135deg,#e0e7ff,#c7d2fe)', '#4338ca'],
  slate: ['linear-gradient(135deg,#f1f5f9,#e2e8f0)', '#475569'],
};

function LockScreen({ onUnlock }) {
  const [pin, setPin] = useState('');
  const ref = useRef(null);
  const onChange = (e) => {
    const v = e.target.value.replace(/\D/g, '').slice(0, 6);
    setPin(v);
    if (v.length === 6) setTimeout(onUnlock, 250);
  };
  return (
    <div className="fixed inset-0 z-[100000] flex items-center justify-center bg-[#0b0b0f]">
      <form onSubmit={(e) => e.preventDefault()} className="text-center">
        <input
          ref={ref}
          autoFocus
          type="password"
          inputMode="numeric"
          maxLength={6}
          value={pin}
          onChange={onChange}
          onBlur={() => setTimeout(() => ref.current?.focus(), 0)}
          placeholder="••••••"
          aria-label="Enter 6 digit PIN"
          className="w-44 rounded-[10px] border border-[#2a2a35] bg-[#16161d] px-4 py-3 text-center text-2xl tracking-[0.5rem] text-[#e5e7eb] outline-none"
        />
        <div className="mt-3 h-5 text-[0.8rem] text-[#6b7280]">Demo: any 6 digits unlock</div>
      </form>
    </div>
  );
}

export default function Shell() {
  const [open, setOpen] = useState(() => (typeof window === 'undefined' ? true : window.innerWidth > 1024));
  const [locked, setLocked] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();
  const p = usePreviewPath();

  const lock = useCallback(() => setLocked(true), []);
  const toggleSidebar = useCallback(() => setOpen((o) => !o), []);

  useEffect(() => {
    const onKey = (e) => {
      if (e.ctrlKey && !e.shiftKey && !e.altKey && e.key.toLowerCase() === 'q') {
        e.preventDefault();
        setLocked(true);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  useEffect(() => {
    if (window.innerWidth <= 1024) setOpen(false);
  }, [location.pathname]);

  const isMobile = typeof window !== 'undefined' && window.innerWidth <= 1024;

  return (
    <ShellContext.Provider value={{ lock, toggleSidebar }}>
      <GlassBackground />
      {locked && <LockScreen onUnlock={() => setLocked(false)} />}
      {open && isMobile && <div className="fixed inset-0 z-[90] bg-black/40" onClick={() => setOpen(false)} />}

      <aside
        className={`fixed left-4 top-4 z-[100] flex h-[calc(100vh-2rem)] flex-col overflow-hidden rounded-[24px] border border-white/75 transition-all duration-300 ${open ? 'w-[248px] px-5 py-6' : 'w-[76px] px-3 py-6 max-lg:-translate-x-[120%]'}`}
        style={{
          background: isMobile
            ? 'linear-gradient(160deg, rgba(255,255,255,0.86) 0%, rgba(255,255,255,0.74) 100%)'
            : 'linear-gradient(160deg, rgba(255,255,255,0.58) 0%, rgba(255,255,255,0.34) 45%, rgba(255,255,255,0.22) 100%)',
          backdropFilter: 'blur(26px) saturate(180%)',
          WebkitBackdropFilter: 'blur(26px) saturate(180%)',
          boxShadow: '0 24px 60px -16px rgba(15,23,42,0.22), 0 2px 6px rgba(15,23,42,0.04), inset 0 1px 0 rgba(255,255,255,0.95), inset 1px 0 0 rgba(255,255,255,0.6)',
        }}
      >
        <div className="pointer-events-none absolute inset-0" style={{ background: 'radial-gradient(circle at 0% 100%, rgba(190,242,100,0.22) 0%, transparent 45%), radial-gradient(circle at 100% 55%, rgba(167,139,250,0.14) 0%, transparent 40%), radial-gradient(circle at 10% 35%, rgba(56,189,248,0.12) 0%, transparent 40%)' }} />

        <div className="relative z-[2] mb-[1.6rem] flex items-center justify-between px-2">
          <BrandLogo collapsed={!open} subtitle={COMPANY.name} />
          <button
            onClick={toggleSidebar}
            className={`flex h-[26px] w-[26px] shrink-0 items-center justify-center rounded-[9px] border border-white/95 bg-white/70 text-[#334155] shadow-[0_4px_12px_-4px_rgba(15,23,42,0.18)] hover:border-[#D7F24B] hover:bg-[#D7F24B] ${open ? 'ml-2' : 'absolute -right-0 top-8'}`}
          >
            {open ? <ChevronLeft size={14} /> : <ChevronRight size={14} />}
          </button>
        </div>

        {open && <SidebarScene />}

        <nav className="sl-scroll relative z-[2] flex flex-1 flex-col gap-1 overflow-y-auto overflow-x-hidden pr-1.5">
          {SECTIONS.map((s, i) => {
            const [bg, fg] = TONES[s.tone];
            return (
              <div key={s.title || 'main'}>
                {i > 0 && (open && s.title ? (
                  <div className="mb-1 mt-3 flex items-center gap-2 px-2 text-[0.64rem] font-[800] uppercase tracking-[0.12em]" style={{ color: fg }}>
                    <span className="h-1.5 w-1.5 rounded-full" style={{ background: fg }} />
                    {s.title}
                    <span className="h-px flex-1" style={{ background: `linear-gradient(90deg, ${fg}55, transparent)` }} />
                  </div>
                ) : <div className="mx-2 my-2 h-px bg-[#0f172a]/[0.07]" />)}
                {s.items.map((it) => {
                  const Icon = it.icon;
                  return (
                    <PNavLink
                      key={it.to}
                      to={it.to}
                      title={it.label}
                      className={({ isActive }) => {
                        const active = isActive || (it.to === 'invoices' && location.pathname.includes('/invoices'));
                        return `group mb-0.5 flex items-center gap-3 rounded-xl px-2 py-[0.45rem] text-[0.86rem] font-semibold transition-colors ${active ? 'sl-active bg-[#D7F24B] text-[#18181c] shadow-[0_6px_16px_-8px_rgba(132,204,22,0.8)]' : 'text-[#334155] hover:bg-white/60 hover:text-[#0f172a]'} ${open ? '' : 'justify-center'}`;
                      }}
                    >
                      {({ isActive }) => {
                        const active = isActive || (it.to === 'invoices' && location.pathname.includes('/invoices'));
                        return (
                          <>
                            <span className="flex h-[30px] w-[30px] shrink-0 items-center justify-center rounded-[9px]" style={active ? { background: '#18181c', color: '#D7F24B' } : { background: bg, color: fg }}>
                              <Icon size={16} />
                            </span>
                            {open && <span className="truncate">{it.label}</span>}
                          </>
                        );
                      }}
                    </PNavLink>
                  );
                })}
              </div>
            );
          })}
        </nav>

        <div className="relative z-[2] mt-3 border-t border-[#0f172a]/[0.07] pt-3">
          {open && (
            <div className="mb-2 flex items-center gap-2 rounded-xl border border-white/80 bg-white/60 px-3 py-2 text-[0.8rem] font-semibold text-[#334155]">
              <Globe size={14} className="text-[#059669]" />
              <select className="flex-1 bg-transparent outline-none" defaultValue="en">
                <option value="en">English</option>
                <option value="ja">日本語</option>
              </select>
            </div>
          )}
          <button onClick={() => navigate(p('login'))} className={`flex w-full items-center gap-3 rounded-xl px-2 py-[0.45rem] text-[0.86rem] font-semibold text-[#334155] hover:bg-white/60 ${open ? '' : 'justify-center'}`} title="Logout">
            <span className="flex h-[30px] w-[30px] items-center justify-center rounded-[9px] bg-gradient-to-br from-[#fee2e2] to-[#fecaca] text-[#b91c1c]"><LogOut size={16} /></span>
            {open && 'Logout'}
          </button>
        </div>
      </aside>

      <main className={`relative z-[1] min-h-screen px-4 pb-24 pt-4 transition-all duration-300 sm:px-6 ${open ? 'lg:pl-[calc(248px+2.5rem)]' : 'lg:pl-[calc(76px+2.5rem)]'}`}>
        <Outlet />
      </main>
    </ShellContext.Provider>
  );
}

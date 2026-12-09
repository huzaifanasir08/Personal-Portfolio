import React, { useEffect, useRef, useState } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import { ArrowRight, ChevronDown, ExternalLink, FileText, LayoutDashboard, LogOut, Menu, MessageSquare, Newspaper, Settings, X } from 'lucide-react';
import { PLink, PNavLink } from '../kit';
import { A, CONTACT, leads } from './data';
import { Wrap } from './ui';

const navItems = [
  ['Catalogue', 'catalogue'],
  ['Manufacturing', 'manufacturing'],
  ['Private Label', 'custom-private-label'],
  ['About Us', 'about'],
  ['Contact', 'contact'],
];
const productLinks = [['All products', 'catalogue'], ['Activewear', 'products/activewear'], ['Sportswear & Teamwear', 'products/sportswear'], ['Gloves', 'products/gloves']];

const navCls = ({ isActive }) => `relative flex h-full items-center whitespace-nowrap text-[12px] font-semibold transition-colors ${isActive ? 'text-white after:absolute after:inset-x-0 after:bottom-0 after:h-[2px] after:bg-[#e11d2e]' : 'text-[#d7dce0] hover:text-white'}`;

function Header() {
  const { pathname } = useLocation();
  const [open, setOpen] = useState(false);
  const [menu, setMenu] = useState(false);
  const ref = useRef(null);
  useEffect(() => { setOpen(false); setMenu(false); window.scrollTo(0, 0); }, [pathname]);
  useEffect(() => {
    const close = (e) => { if (ref.current && !ref.current.contains(e.target)) setMenu(false); };
    document.addEventListener('mousedown', close);
    return () => document.removeEventListener('mousedown', close);
  }, []);
  const productsActive = pathname.includes('/products');
  return (
    <header className="sticky top-0 z-50 h-[78px] border-b border-white/[.12] bg-[rgba(5,11,17,.97)] text-white backdrop-blur-md">
      <div className="mx-auto flex h-full w-[min(1360px,calc(100%-32px))] items-center justify-between sm:w-[min(1360px,calc(100%-56px))]">
        <PLink to="" aria-label="TayznFIT home"><img src={A('logo.png')} alt="TayznFIT — Push Further" className="h-[58px] w-[170px] object-contain object-left" /></PLink>
        <nav className="hidden h-full items-center gap-[clamp(15px,2.2vw,32px)] lg:flex">
          <PNavLink to="" className={navCls}>Home</PNavLink>
          <div ref={ref} className="group relative flex h-full items-center" onMouseLeave={() => setMenu(false)}>
            <button onMouseEnter={() => setMenu(true)} onClick={() => setMenu((v) => !v)} className={`relative flex h-full items-center gap-[7px] text-[12px] font-semibold ${productsActive ? 'text-white after:absolute after:inset-x-0 after:bottom-0 after:h-[2px] after:bg-[#e11d2e]' : 'text-[#d7dce0] hover:text-white'}`}>
              Products <ChevronDown size={14} />
            </button>
            {menu && (
              <div className="absolute left-0 top-full min-w-[225px] border border-white/[.14] bg-[#050b11] p-2 shadow-[0_16px_28px_#0005]">
                {productLinks.map(([l, to]) => (
                  <PLink key={l} to={to} className="block border-l-2 border-transparent py-3 pl-2.5 pr-3 text-[12px] text-[#d7dce0] hover:border-[#e11d2e] hover:text-white">{l}</PLink>
                ))}
              </div>
            )}
          </div>
          {navItems.map(([l, to]) => <PNavLink key={to} to={to} className={navCls}>{l}</PNavLink>)}
          <PLink to="request-a-quote" className="tz-btn inline-flex min-h-[42px] items-center gap-2.5 border border-[#e11d2e] bg-[#e11d2e] px-4 text-[10px] font-bold uppercase tracking-[.1em] text-white hover:bg-[#b7122a]">Request a Quote <ArrowRight size={14} /></PLink>
        </nav>
        <button onClick={() => setOpen(!open)} className="flex h-[42px] w-11 items-center justify-center border border-white/25 lg:hidden" aria-label="Open navigation">{open ? <X size={20} /> : <Menu size={20} />}</button>
      </div>
      {open && (
        <nav className="grid gap-1 border-t border-white/10 bg-[#050b11] px-5 py-4 text-[14px] lg:hidden">
          <PLink to="" className="py-2">Home</PLink>
          {productLinks.slice(1).map(([l, to]) => <PLink key={to} to={to} className="py-2 pl-3 text-[#c3cbd2]">{l}</PLink>)}
          {navItems.map(([l, to]) => <PLink key={to} to={to} className="py-2">{l}</PLink>)}
          <PLink to="request-a-quote" className="mt-2 inline-flex min-h-[46px] items-center justify-center gap-2 bg-[#e11d2e] text-[11px] font-bold uppercase tracking-[.1em]">Request a Quote <ArrowRight size={15} /></PLink>
        </nav>
      )}
    </header>
  );
}

function Footer() {
  const col = (title, links) => (
    <div>
      <h3 className="mb-[17px] mt-2 text-[11px] font-bold uppercase tracking-[.12em]">{title}</h3>
      <div className="grid gap-[11px]">{links.map(([l, to]) => <PLink key={l} to={to} className="text-[12px] text-[#b7c0c6] hover:text-white">{l}</PLink>)}</div>
    </div>
  );
  return (
    <footer className="border-t border-white/[.08] bg-[#050b11] pb-[22px] pt-[55px] text-white">
      <Wrap>
        <div className="grid gap-10 border-b border-white/[.13] pb-[45px] sm:grid-cols-2 lg:grid-cols-[1.5fr_1fr_1fr_1fr]">
          <div>
            <PLink to=""><img src={A('logo.png')} alt="TayznFIT — Push Further" className="h-[68px] w-[175px] object-contain object-left" /></PLink>
            <p className="max-w-[280px] text-[12px] leading-[1.75] text-[#aeb8c0]">TayznFIT · Part of Tayzn Global · Sialkot, Pakistan. Custom sportswear, activewear and gloves, made to your design.</p>
            <div className="mt-4 grid gap-2 text-[12px] text-[#aeb8c0]">
              <span>{CONTACT.location}</span>
              <span className="text-[#d7dee3]">{CONTACT.email}</span>
              <span className="text-[#d7dee3]">WhatsApp</span>
            </div>
          </div>
          {col('Products', [['Activewear', 'products/activewear'], ['Sportswear & Teamwear', 'products/sportswear'], ['Gloves', 'products/gloves']])}
          {col('Company', [['Manufacturing', 'manufacturing'], ['Private Label', 'custom-private-label'], ['About Us', 'about'], ['Contact', 'contact']])}
          {col('Explore', [['Catalogue', 'catalogue'], ['Request a Quote', 'request-a-quote'], ['FAQs', ''], ['Home', '']])}
        </div>
        <div className="flex justify-between pt-[18px] text-[10px] uppercase tracking-[.12em] text-[#87929a]"><span>© 2026 TayznFIT</span><span>Custom manufacturing · Pakistan</span></div>
      </Wrap>
    </footer>
  );
}

function WhatsAppFloat() {
  return (
    <a href="#whatsapp" onClick={(e) => e.preventDefault()} title="Chat with TayznFIT on WhatsApp" className="group fixed bottom-[96px] right-6 z-40 flex h-[58px] w-[58px] items-center justify-center rounded-full bg-[#25d366] text-white shadow-[0_10px_25px_rgba(37,211,102,.4)]">
      <span className="tz-wa-pulse absolute inset-0 rounded-full bg-[#25d366]" />
      <span className="absolute right-1 top-1 h-3 w-3 rounded-full border-2 border-white bg-[#e11d2e]" />
      <svg viewBox="0 0 24 24" width="30" height="30" fill="currentColor" className="relative"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" /></svg>
      <span className="pointer-events-none absolute right-[70px] whitespace-nowrap rounded bg-[#081420] px-3 py-1.5 text-[12px] font-semibold opacity-0 transition group-hover:opacity-100">Chat on WhatsApp</span>
    </a>
  );
}

export function SiteShell() {
  return (
    <div className="min-h-screen bg-[#f3f5f7] text-[#081420]">
      <Header />
      <Outlet />
      <Footer />
      <WhatsAppFloat />
    </div>
  );
}

/* ------------------------------ Admin shell ------------------------------ */
export function AdminShell() {
  const pendingQuotes = leads.filter((l) => l.type === 'quote' && l.status === 'pending').length;
  const pendingInquiries = leads.filter((l) => l.type === 'inquiry' && l.status === 'pending').length;
  const items = [
    ['admin', 'Overview', LayoutDashboard, 0, true],
    ['admin/quotes', 'Quote Requests', FileText, pendingQuotes],
    ['admin/inquiries', 'Inquiries', MessageSquare, pendingInquiries],
    ['admin/content', 'Content', Newspaper, 0],
    ['admin/settings', 'Settings', Settings, 0],
  ];
  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 lg:flex" style={{ fontFamily: "'DM Sans', sans-serif" }}>
      <aside className="border-b-[3px] border-[#e11d2e] bg-[#050b11] text-white shadow-sm lg:sticky lg:top-0 lg:flex lg:h-screen lg:w-64 lg:shrink-0 lg:flex-col lg:border-b-0 lg:border-r-[3px]">
        <div className="flex items-center justify-between gap-4 border-b border-white/10 px-4 py-4 lg:px-5 lg:py-6">
          <div>
            <PLink to="admin" className="block"><img src={A('logo.png')} alt="TAYZNFIT admin" className="h-10 w-auto object-contain" /></PLink>
            <div className="mt-1 hidden lg:block">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-500/15 px-2 py-0.5 text-[11px] font-medium text-emerald-300">
                <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-emerald-400" /> Database Connected
              </span>
            </div>
          </div>
        </div>
        <div className="px-3 py-4 lg:flex-1">
          <div className="mb-2 hidden px-3 text-[11px] font-bold uppercase tracking-wider text-slate-400 lg:block">Workspace</div>
          <nav className="flex gap-1 overflow-x-auto lg:flex-col">
            {items.map(([to, label, Icon, pending, end]) => (
              <PNavLink key={to} to={to} end={!!end} className={({ isActive }) => `group flex shrink-0 items-center gap-3 rounded-lg px-3.5 py-2.5 text-sm font-medium transition ${isActive ? 'bg-white/15 font-semibold text-white shadow-sm ring-1 ring-white/10' : 'text-slate-300 hover:bg-white/[.08] hover:text-white'}`}>
                {({ isActive }) => (<>
                  <Icon size={18} className={isActive ? 'text-[#e11d2e]' : 'text-slate-400 group-hover:text-slate-200'} />
                  <span className="flex-1 whitespace-nowrap">{label}</span>
                  {pending > 0 && <span className="inline-flex animate-pulse items-center justify-center rounded-full bg-[#e11d2e] px-2 py-0.5 text-[11px] font-bold text-white">{pending}</span>}
                </>)}
              </PNavLink>
            ))}
          </nav>
        </div>
        <div className="hidden space-y-2 border-t border-white/10 px-3 py-4 lg:block">
          <PLink to="admin/settings" className="group flex items-center gap-3 rounded-lg bg-white/5 px-3 py-2 transition hover:bg-white/10">
            <div className="flex h-8 w-8 items-center justify-center rounded-full bg-[#e11d2e] text-xs font-bold text-white">A</div>
            <div className="min-w-0 flex-1">
              <div className="flex items-center justify-between truncate text-xs font-semibold text-white"><span>Administrator</span><span className="text-[10px] text-slate-400">Settings →</span></div>
              <div className="truncate text-[11px] text-slate-400">admin@example.com</div>
            </div>
          </PLink>
          <PLink to="" className="flex items-center gap-3 rounded-lg px-3 py-2 text-sm text-slate-300 transition hover:bg-white/5 hover:text-white"><ExternalLink size={16} /> View live site</PLink>
          <PLink to="admin/login" className="flex items-center gap-3 rounded-lg px-3 py-2 text-sm text-slate-300 transition hover:bg-white/5 hover:text-white"><LogOut size={16} /> Sign out</PLink>
        </div>
      </aside>
      <main className="min-w-0 flex-1 px-4 py-6 pb-24 sm:px-8 lg:px-10 lg:py-10">
        <Outlet />
      </main>
    </div>
  );
}

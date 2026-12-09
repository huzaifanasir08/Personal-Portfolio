import React, { useEffect, useRef, useState } from 'react';
import { Outlet, useLocation, useNavigate } from 'react-router-dom';
import {
  Bell,
  Box,
  ChevronRight,
  ChevronsLeft,
  LayoutGrid,
  LogOut,
  Menu,
  Search,
  Settings,
  ShoppingBag,
  ShoppingCart,
  User,
  Users,
  X,
} from 'lucide-react';
import { PLink, PNavLink, useDemoToast, usePreviewPath } from '../kit';

// Same group structure as common/sidebar.html, trimmed to the screens in this preview.
const MENU = [
  { label: 'Dashboard', icon: LayoutGrid, to: '' },
  {
    label: 'Product',
    icon: Box,
    children: [
      { label: 'Product List', to: 'products' },
      { label: 'Add Product', to: 'products/add' },
      { label: 'Category List', to: 'categories' },
    ],
  },
  {
    label: 'Sales',
    icon: ShoppingCart,
    children: [
      { label: 'Sales List', to: 'sales' },
      { label: 'Add New Sale', to: 'sales/new' },
    ],
  },
  { label: 'Purchase', icon: ShoppingBag, children: [{ label: 'Purchase List', to: 'purchases' }] },
  {
    label: 'People',
    icon: Users,
    children: [
      { label: 'Customer List', to: 'customers' },
      { label: 'Supplier List', to: 'suppliers' },
    ],
  },
];

/** Which menu link a relative path belongs to ('sales/1001' -> 'sales'). */
function activeLink(rel) {
  const all = MENU.flatMap((g) => (g.children ? g.children.map((c) => c.to) : [g.to]));
  if (all.includes(rel)) return rel;
  return all.filter((t) => t && rel.startsWith(`${t}/`)).sort((a, b) => b.length - a.length)[0] ?? '';
}

function Logo({ small }) {
  return (
    <span className="flex items-center gap-2 select-none">
      <span className="w-9 h-9 rounded-[8px] bg-[#ff9f43] flex items-center justify-center shrink-0">
        <ShoppingBag size={20} color="#fff" strokeWidth={2.4} />
      </span>
      {!small && (
        <span className="leading-none">
          <span className="text-[22px] font-extrabold text-[#1b2850] tracking-tight">Talha</span>
          <span className="text-[22px] font-extrabold text-[#ff9f43] tracking-tight"> Traders</span>
        </span>
      )}
    </span>
  );
}

const NOTIFICATIONS = [
  { who: 'Stock alert', what: 'Besan 5kg is down to 6 bags', time: '4 mins ago' },
  { who: 'Admin', what: 'added sale TT321010S3 for Al-Madina General Store', time: '1 hour ago' },
  { who: 'Purchase', what: 'PT008 ordered from Punjab Rice Traders', time: '3 hours ago' },
  { who: 'Payment', what: 'Rs. 20,000 received from Haji Akram Store', time: '2 days ago' },
];

function useOutside(ref, onOut) {
  useEffect(() => {
    const h = (e) => ref.current && !ref.current.contains(e.target) && onOut();
    document.addEventListener('mousedown', h);
    return () => document.removeEventListener('mousedown', h);
  }, [ref, onOut]);
}

function Header({ collapsed, setCollapsed, setMobileOpen }) {
  const [menu, setMenu] = useState(null);
  const ref = useRef(null);
  const toast = useDemoToast();
  const close = React.useCallback(() => setMenu(null), []);
  useOutside(ref, close);

  return (
    <header className="fixed top-0 inset-x-0 h-[60px] bg-white z-[999] shadow-[0_0_15px_0_rgba(0,0,0,0.05)] flex items-center">
      <div
        className={`relative hidden lg:flex items-center h-full border-r border-[#e8ebed] px-5 transition-all duration-200 ${
          collapsed ? 'w-[80px] justify-center px-0' : 'w-[260px]'
        }`}
      >
        <PLink to="">
          <Logo small={collapsed} />
        </PLink>
        <button
          type="button"
          onClick={() => setCollapsed((v) => !v)}
          className="absolute -right-[11px] top-1/2 -translate-y-1/2 w-[22px] h-[22px] rounded-full bg-[#ff9f43] text-white flex items-center justify-center shadow"
          title="Toggle sidebar"
        >
          <ChevronsLeft size={14} strokeWidth={2.5} className={collapsed ? 'rotate-180' : ''} />
        </button>
      </div>

      <button type="button" onClick={() => setMobileOpen(true)} className="lg:hidden ml-4 text-[#1b2850]" title="Menu">
        <Menu size={24} />
      </button>
      <div className="lg:hidden ml-3">
        <Logo />
      </div>

      <div ref={ref} className="ml-auto flex items-center gap-1 pr-4 sm:pr-6">
        <div className="relative hidden md:block mr-3">
          <input
            placeholder="Search Here ..."
            className="w-[230px] h-[35px] rounded-[5px] border border-[rgba(145,158,171,.32)] pl-2.5 pr-9 text-[14px] text-[#637381] outline-none focus:border-[#ff9f43]"
          />
          <Search size={16} className="absolute right-3 top-1/2 -translate-y-1/2 text-[#637381]" />
        </div>

        <div className="relative">
          <button
            type="button"
            onClick={() => setMenu(menu === 'noti' ? null : 'noti')}
            className="relative w-10 h-10 flex items-center justify-center text-[#637381] hover:text-[#ff9f43]"
            title="Notifications"
          >
            <Bell size={21} strokeWidth={1.8} />
            <span className="absolute top-1 right-0.5 min-w-[17px] h-[17px] rounded-full bg-[#ff9f43] text-white text-[10px] font-bold flex items-center justify-center px-1">
              4
            </span>
          </button>
          {menu === 'noti' && (
            <div className="absolute right-0 top-12 w-[320px] bg-white rounded-[6px] shadow-[0_5px_30px_rgba(0,0,0,0.12)] border border-[#e8ebed] overflow-hidden">
              <div className="flex items-center justify-between px-4 py-3 border-b border-[#e8ebed]">
                <span className="font-bold text-[#212b36]">Notifications</span>
                <button type="button" className="text-[13px] text-[#ff9f43] font-semibold" onClick={() => toast('Notifications cleared', 'info')}>
                  Clear All
                </button>
              </div>
              <ul>
                {NOTIFICATIONS.map((n) => (
                  <li key={n.what} className="flex gap-3 px-4 py-3 border-b border-[#f1f1f1] hover:bg-[#fafbfe]">
                    <span className="w-9 h-9 shrink-0 rounded-full bg-[#ffebd8] text-[#ff9f43] text-[12px] font-bold flex items-center justify-center">
                      {n.who[0]}
                    </span>
                    <div className="text-[13px]">
                      <p className="text-[#637381]">
                        <span className="font-semibold text-[#212b36]">{n.who}</span> {n.what}
                      </p>
                      <p className="text-[12px] text-[#9aa5b1] mt-0.5">{n.time}</p>
                    </div>
                  </li>
                ))}
              </ul>
              <div className="text-center py-2.5 text-[13px] font-semibold text-[#ff9f43]">View all Notifications</div>
            </div>
          )}
        </div>

        <div className="relative ml-2">
          <button type="button" onClick={() => setMenu(menu === 'user' ? null : 'user')} className="relative" title="Account">
            <span className="w-10 h-10 rounded-full bg-[#1b2850] text-white font-bold flex items-center justify-center">A</span>
            <span className="absolute bottom-0 right-0 w-[11px] h-[11px] rounded-full bg-[#28c76f] border-2 border-white" />
          </button>
          {menu === 'user' && (
            <div className="absolute right-0 top-12 w-[220px] bg-white rounded-[6px] shadow-[0_5px_30px_rgba(0,0,0,0.12)] border border-[#e8ebed] p-2.5">
              <div className="flex items-center gap-3 px-2 py-2">
                <span className="w-10 h-10 rounded-full bg-[#1b2850] text-white font-bold flex items-center justify-center">A</span>
                <div>
                  <h6 className="text-[15px] font-bold text-[#212b36]">Admin</h6>
                  <h5 className="text-[13px] text-[#637381]">Owner</h5>
                </div>
              </div>
              <hr className="my-1.5 border-[#e8ebed]" />
              {[
                [User, 'My Profile'],
                [Settings, 'Settings'],
              ].map(([Icon, label]) => (
                <button
                  key={label}
                  type="button"
                  onClick={() => toast(`${label} is not part of this preview.`, 'info')}
                  className="w-full flex items-center gap-2 px-2 py-2 text-[14px] text-[#212b36] hover:text-[#ff9f43]"
                >
                  <Icon size={16} /> {label}
                </button>
              ))}
              <hr className="my-1.5 border-[#e8ebed]" />
              <button
                type="button"
                onClick={() => toast('Logged out (demo)', 'info')}
                className="w-full flex items-center gap-2 px-2 py-2 text-[14px] text-[#ea5455]"
              >
                <LogOut size={16} /> Logout
              </button>
            </div>
          )}
        </div>
      </div>
    </header>
  );
}

function Sidebar({ collapsed, mobileOpen, setMobileOpen }) {
  const { pathname } = useLocation();
  const p = usePreviewPath();
  const navigate = useNavigate();
  const base = p('');
  const rel = pathname.startsWith(base) ? pathname.slice(base.length).replace(/^\/+|\/+$/g, '') : '';
  const current = activeLink(rel);
  const currentGroup = MENU.find((g) => g.children?.some((c) => c.to === current))?.label;
  const [open, setOpen] = useState(currentGroup);

  useEffect(() => {
    setOpen(currentGroup);
    setMobileOpen(false);
  }, [currentGroup, rel, setMobileOpen]);

  const mini = collapsed && !mobileOpen;

  return (
    <>
      {mobileOpen && <div className="fixed inset-0 bg-black/40 z-[1000] lg:hidden" onClick={() => setMobileOpen(false)} />}
      <aside
        className={`fixed left-0 bottom-0 bg-white border-r border-[#e8ebed] overflow-y-auto transition-all duration-200 z-[1001]
          top-0 lg:top-[60px] ${mobileOpen ? 'translate-x-0' : '-translate-x-full'} lg:translate-x-0
          ${mini ? 'lg:w-[80px]' : 'lg:w-[260px]'} w-[260px]`}
      >
        <div className="lg:hidden flex items-center justify-between h-[60px] px-5 border-b border-[#e8ebed]">
          <Logo />
          <button type="button" onClick={() => setMobileOpen(false)} className="text-[#637381]">
            <X size={20} />
          </button>
        </div>
        <ul className="p-5 space-y-1">
          {MENU.map((g) => {
            const Icon = g.icon;
            const groupActive = g.children ? g.label === currentGroup : current === g.to;
            const top = `w-full flex items-center rounded-[5px] px-[15px] py-2.5 text-[15px] font-medium transition-colors group ${
              groupActive ? 'bg-[#1b2850] text-white' : 'text-[#637381] hover:bg-[#1b2850] hover:text-white'
            } ${mini ? 'justify-center px-0' : ''}`;

            if (!g.children) {
              return (
                <li key={g.label}>
                  <PNavLink to={g.to} className={top} title={g.label}>
                    <Icon size={19} strokeWidth={1.9} />
                    {!mini && <span className="ml-2.5">{g.label}</span>}
                  </PNavLink>
                </li>
              );
            }
            const isOpen = open === g.label && !mini;
            return (
              <li key={g.label}>
                <button
                  type="button"
                  title={g.label}
                  className={top}
                  onClick={() => (mini ? navigate(p(g.children[0].to)) : setOpen(isOpen ? null : g.label))}
                >
                  <Icon size={19} strokeWidth={1.9} />
                  {!mini && (
                    <>
                      <span className="ml-2.5">{g.label}</span>
                      <ChevronRight size={15} className={`ml-auto transition-transform ${isOpen ? 'rotate-90' : ''}`} />
                    </>
                  )}
                </button>
                {isOpen && (
                  <ul className="bg-[#fafbfe] rounded-[5px] py-2.5 mt-1">
                    {g.children.map((c) => {
                      const on = c.to === current;
                      return (
                        <li key={c.to}>
                          <PLink
                            to={c.to}
                            className={`relative block py-2 pr-2 pl-10 text-[14px] font-medium group/item ${
                              on ? 'text-[#092c4c] font-semibold' : 'text-[#212b36] hover:text-[#ff9f43]'
                            }`}
                          >
                            <span
                              className={`absolute left-4 top-1/2 -translate-y-1/2 w-2.5 h-2.5 rounded-full border ${
                                on ? 'bg-[#092c4c] border-[#092c4c]' : 'border-[#a1a1a1] group-hover/item:bg-[#ff9f43] group-hover/item:border-[#ff9f43]'
                              }`}
                            />
                            {c.label}
                          </PLink>
                        </li>
                      );
                    })}
                  </ul>
                )}
              </li>
            );
          })}
        </ul>
      </aside>
    </>
  );
}

export default function Shell() {
  const [collapsed, setCollapsed] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return (
    <div className="min-h-screen bg-[#fafbfe]">
      <Header collapsed={collapsed} setCollapsed={setCollapsed} setMobileOpen={setMobileOpen} />
      <Sidebar collapsed={collapsed} mobileOpen={mobileOpen} setMobileOpen={setMobileOpen} />
      <main className={`pt-[60px] transition-all duration-200 ${collapsed ? 'lg:pl-[80px]' : 'lg:pl-[260px]'}`}>
        <div className="p-4 sm:p-[25px] pb-24">
          <Outlet />
        </div>
      </main>
    </div>
  );
}

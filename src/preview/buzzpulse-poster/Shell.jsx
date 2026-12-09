import React, { useMemo, useState } from 'react';
import { Outlet, useLocation, useNavigate } from 'react-router-dom';
import { BarChart3, Instagram, Menu, Network, Plus, Trash2, X } from 'lucide-react';
import { PLink, PNavLink, usePreviewPath } from '../kit';
import { LOGO } from './data';
import { useApp } from './ui';

const NAV = [
  { to: '', label: 'Add Post', icon: Plus },
  { to: 'add-account', label: 'Add Account', tip: 'Accounts', icon: Instagram },
  { to: 'statistics', label: 'Statistics', icon: BarChart3 },
  { to: 'profile', label: 'Profile', icon: Network, special: true },
  { to: 'queue', label: 'Cleaner', tip: 'Cleaner · Post Queue', icon: Trash2 },
];

const TITLES = { '': 'Add Post', 'add-account': 'Add Account', statistics: 'Statistics', profile: 'Profile', queue: 'Post Queue' };

function NavItem({ item, mobile, onClick }) {
  const Icon = item.icon;
  const { pathname } = useLocation();
  const p = usePreviewPath();
  const forceActive = item.to === '' && pathname.replace(/\/+$/, '') === p('');
  return (
    <li className="relative group">
      <PNavLink
        to={item.to}
        onClick={onClick}
        className={({ isActive: a }) => {
          const isActive = a || forceActive;
          return `relative flex items-center ${mobile ? 'gap-3 px-6' : 'justify-center'} h-[52px] transition-colors ${
            isActive ? 'text-[#2b69e9]' : 'text-[#3c3c3c] hover:text-[#2b69e9]'
          }`;
        }}
      >
        {({ isActive: a }) => {
          const isActive = a || forceActive;
          return (
          <>
            {item.special ? (
              <span className={`inline-flex items-center justify-center w-[30px] h-[30px] rounded-[5px] bg-white border ${isActive ? 'border-[#2b69e9]/40' : 'border-[#e6e6e6]'}`}>
                <Icon size={18} strokeWidth={1.75} />
              </span>
            ) : (
              <Icon size={22} strokeWidth={1.5} />
            )}
            {mobile && <span className="text-[14px]">{item.label}</span>}
            {isActive && !mobile && <span className="absolute right-0 top-0 h-full w-1 bg-[#2b69e9]" />}
          </>
          );
        }}
      </PNavLink>
      {!mobile && (
        <span className="pointer-events-none absolute left-[62px] top-1/2 -translate-y-1/2 whitespace-nowrap rounded bg-[#212121] text-white text-[12px] px-2 py-1 opacity-0 group-hover:opacity-100 transition-opacity z-50">
          {item.tip || item.label}
        </span>
      )}
    </li>
  );
}

export default function Shell() {
  const { user } = useApp();
  const { pathname } = useLocation();
  const navigate = useNavigate();
  const p = usePreviewPath();
  const [drawer, setDrawer] = useState(false);

  const seg = pathname.replace(/\/+$/, '').split('/').pop();
  const title = useMemo(() => TITLES[seg] ?? TITLES[''], [seg]);
  const full = `${user.first_name} ${user.last_name}`;
  const shortName = full.length > 10 ? `${full.slice(0, 10)}.` : full;
  const initials = `${user.first_name[0] || ''}${user.last_name[0] || ''}`.toUpperCase();

  return (
    <div className="min-h-screen bg-[#f8f8f8]">
      {/* Sidebar (desktop) */}
      <nav className="hidden lg:block fixed top-0 left-0 z-[501] w-[69px] h-full bg-white shadow-[0_1px_3px_rgba(0,0,0,0.12),0_1px_2px_rgba(0,0,0,0.24)]">
        <PLink to="" className="block mx-auto mt-[15px] w-[36px] h-[36px]">
          <img src={LOGO} alt="BuzzPulsePoster" className="w-full h-full object-contain" />
        </PLink>
        <ul className="mt-[38px]">
          {NAV.map((item) => (
            <NavItem key={item.label} item={item} />
          ))}
        </ul>
      </nav>

      {/* Drawer (mobile) */}
      {drawer && (
        <div className="lg:hidden fixed inset-0 z-[600]">
          <div className="absolute inset-0 bg-black/30" onClick={() => setDrawer(false)} />
          <nav className="absolute left-0 top-0 h-full w-[260px] bg-white shadow-xl">
            <div className="flex items-center justify-between px-5 h-[60px] border-b border-[#e6e6e6]">
              <div className="flex items-center gap-2">
                <img src={LOGO} alt="" className="w-8 h-8 object-contain" />
                <span className="font-semibold text-[15px]">BuzzPulsePoster</span>
              </div>
              <button onClick={() => setDrawer(false)} className="text-[#666]" aria-label="Close menu">
                <X size={20} />
              </button>
            </div>
            <ul className="py-2">
              {NAV.map((item) => (
                <NavItem key={item.label} item={item} mobile onClick={() => setDrawer(false)} />
              ))}
            </ul>
          </nav>
        </div>
      )}

      {/* Top bar */}
      <header className="fixed top-0 left-0 right-0 z-[500]">
        <div className="flex items-center justify-between h-[60px] pl-4 lg:pl-[100px] pr-4 lg:pr-[30px] bg-[#f8f8f8]/95 backdrop-blur border-b border-[#e6e6e6]">
          <div className="flex items-center gap-3 min-w-0">
            <button className="lg:hidden text-[#3c3c3c]" onClick={() => setDrawer(true)} aria-label="Open menu">
              <Menu size={22} />
            </button>
            <h1 className="text-[18px] font-normal text-[#212121] truncate">{title}</h1>
          </div>
          <div className="flex items-center gap-4 sm:gap-6 text-[14px] text-[#9b9b9b]">
            <button
              onClick={() => navigate(p('login'))}
              className="rounded-lg border border-[#2b69e9] text-[#2b69e9] px-4 py-1 text-[15px] font-medium transition-colors hover:bg-[#2b69e9] hover:text-white"
            >
              Logout
            </button>
            <PLink to="profile" className="flex items-center gap-2.5">
              <span className="hidden sm:inline font-bold text-[#646cff] hover:text-[#535bf2]">{shortName}</span>
              <span className="w-9 h-9 rounded-full bg-gradient-to-br from-[#4b75ce] to-[#143984] text-white text-[13px] font-semibold flex items-center justify-center ring-2 ring-white shadow">
                {initials}
              </span>
            </PLink>
          </div>
        </div>
      </header>

      <main className="pt-[90px] pb-[90px] px-3 sm:px-5 lg:pl-[100px] lg:pr-[30px]">
        <div className="max-w-[1240px] mx-auto">
          <Outlet />
        </div>
      </main>
    </div>
  );
}

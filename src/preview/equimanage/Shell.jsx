import React, { useEffect, useState } from 'react';
import { Outlet, useLocation, useNavigate } from 'react-router-dom';
import {
  ChartPie, GraduationCap, IdCard, BookOpen, ClipboardCheck, Banknote, HardHat, ChartColumn, Settings, LogOut, Menu, X,
} from 'lucide-react';
import { PNavLink, usePreviewPath, useDemoToast } from '../kit';
import { HorseIcon } from './ui';
import { ASSET, SCHOOL, USER, initials } from './data';

const NAV = [
  { to: '', label: 'Dashboard', icon: ChartPie, color: '#3b82f6' },
  { to: 'students', label: 'Students', icon: GraduationCap, color: '#8b5cf6' },
  { to: 'horses', label: 'Horses', icon: HorseIcon, color: '#f97316' },
  { to: 'horse-owners', label: 'Horse Owners', icon: IdCard, color: '#f59e0b' },
  { to: 'courses', label: 'Courses', icon: BookOpen, color: '#a855f7' },
  { to: 'attendance', label: 'Attendance', icon: ClipboardCheck, color: '#0d9488' },
  { to: 'transactions', label: 'Transactions', icon: Banknote, color: '#10b981' },
  { to: 'workers', label: 'Workers', icon: HardHat, color: '#f43f5e' },
  { to: 'reports', label: 'Reports', icon: ChartColumn, color: '#06b6d4' },
];

function titleFor(path) {
  if (path === '') return 'Dashboard';
  const map = {
    students: 'Students', horses: 'Horses', 'horse-owners': 'Horse Owners', courses: 'Courses', attendance: 'Attendance',
    transactions: 'Transactions', reports: 'Reports', settings: 'Settings', workers: 'Workers', 'transactions/new': 'Add Transaction',
  };
  if (map[path]) return map[path];
  if (path.startsWith('students/')) return 'Student Details';
  if (path.startsWith('receipt')) return 'Receipt';
  return 'Overview';
}

function NavItem({ item, onClick }) {
  const Icon = item.icon;
  return (
    <PNavLink
      to={item.to}
      onClick={onClick}
      className={({ isActive }) =>
        `flex items-center gap-2.5 px-3 py-[9px] rounded-[10px] text-[13.5px] font-medium mb-0.5 transition-colors ${isActive ? 'bg-[#1a1f2e] text-white' : 'text-[#4b5563] hover:bg-[#f3f4f6] hover:text-[#1a1f2e]'}`
      }
    >
      {({ isActive }) => (
        <>
          <span className="w-[18px] flex justify-center" style={{ color: isActive ? '#fff' : item.color }}><Icon size={15} /></span>
          {item.label}
        </>
      )}
    </PNavLink>
  );
}

export default function Shell() {
  const [open, setOpen] = useState(false);
  const { pathname } = useLocation();
  const p = usePreviewPath();
  const navigate = useNavigate();
  const toast = useDemoToast();
  const base = p('');
  const path = pathname.slice(base.length).replace(/^\/+|\/+$/g, '');

  useEffect(() => setOpen(false), [pathname]);

  const logout = () => {
    toast('Logged out (demo)', 'info');
    navigate(p('login'));
  };

  return (
    <div className="min-h-screen">
      {open && <div className="fixed inset-0 bg-black/40 z-[99] lg:hidden" onClick={() => setOpen(false)} />}
      <aside className={`fixed top-0 left-0 bottom-0 z-[100] w-[228px] bg-white border-r border-[#e5e7eb] flex flex-col px-3.5 py-6 overflow-y-auto transition-transform duration-200 ${open ? 'translate-x-0' : '-translate-x-full'} lg:translate-x-0`}>
        <div className="flex items-center gap-2.5 px-2.5 pt-1 pb-[26px] border-b border-[#e5e7eb] mb-[18px]">
          <img src={ASSET('logo.png')} alt="EquiManage Logo" className="w-9 h-9 object-contain" />
          <div className="min-w-0">
            <div className="text-[14px] font-bold leading-[1.3]">{SCHOOL.name}</div>
            <div className="text-[10px] text-[#9ca3af]">Riding School System</div>
          </div>
          <button className="ml-auto lg:hidden text-[#9ca3af]" onClick={() => setOpen(false)}><X size={16} /></button>
        </div>
        {NAV.map((item) => <NavItem key={item.label} item={item} />)}
        <div className="mt-auto border-t border-[#e5e7eb] pt-3.5">
          <NavItem item={{ to: 'settings', label: 'Settings', icon: Settings, color: '#6b7280' }} />
          <button onClick={logout} className="w-full flex items-center gap-2.5 px-3 py-[9px] rounded-[10px] text-[13.5px] font-medium text-[#ef4444] hover:bg-[#fef2f2] hover:text-[#dc2626] transition-colors">
            <span className="w-[18px] flex justify-center"><LogOut size={15} /></span> Logout
          </button>
        </div>
      </aside>

      <div className="lg:ml-[228px] flex flex-col min-h-screen">
        <header className="sticky top-0 z-50 bg-white border-b border-[#e5e7eb] h-[70px] px-4 sm:px-8 flex items-center justify-between gap-3.5">
          <div className="flex items-center gap-3 min-w-0">
            <button className="lg:hidden w-9 h-9 rounded-[10px] flex items-center justify-center text-[#4b5563] hover:bg-[#f4f6f9]" onClick={() => setOpen(true)}><Menu size={18} /></button>
            <div className="min-w-0">
              <div className="text-[19px] font-bold truncate">{titleFor(path)}</div>
              <div className="text-[11.5px] text-[#9ca3af] ml-0.5 truncate">Welcome back, {USER.full_name}</div>
            </div>
          </div>
          <div className="flex items-center gap-[9px] px-1.5 py-1 rounded-[10px] hover:bg-[#f4f6f9] cursor-pointer">
            <div className="w-[34px] h-[34px] rounded-full bg-[#1a1f2e] text-white text-[12px] font-semibold flex items-center justify-center border-2 border-[#e5e7eb]">{initials(USER.full_name)}</div>
            <div className="hidden sm:block">
              <div className="text-[12.5px] font-semibold">{USER.full_name}</div>
              <div className="text-[10.5px] text-[#9ca3af]">Administrator</div>
            </div>
          </div>
        </header>
        <Outlet />
      </div>
    </div>
  );
}

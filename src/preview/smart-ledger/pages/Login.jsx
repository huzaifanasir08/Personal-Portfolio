import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowRight, Eye, EyeOff, Wallet } from 'lucide-react';
import { useDemoToast, usePreviewPath } from '../../kit';

export default function Login() {
  const [username, setUsername] = useState('admin');
  const [password, setPassword] = useState('demo-password');
  const [show, setShow] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const navigate = useNavigate();
  const p = usePreviewPath();
  const toast = useDemoToast();

  const submit = (e) => {
    e.preventDefault();
    if (!username || !password) { setError('Invalid credentials'); return; }
    setLoading(true);
    setTimeout(() => { toast('Signed in as ' + username); navigate(p('')); }, 600);
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-[#f4f5f8] p-4 sm:p-8">
      <div className="grid w-full max-w-[1100px] overflow-hidden rounded-[28px] bg-white shadow-[0_40px_90px_-30px_rgba(15,23,42,0.25)] md:min-h-[640px] md:grid-cols-2">
        <div className="flex flex-col p-8 sm:p-12">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#18181c] text-[#D7F24B]"><Wallet size={20} /></div>
            <span className="text-[1.15rem] font-[800] tracking-[-0.02em]" style={{ fontFamily: "'Plus Jakarta Sans'" }}>Smart Ledger</span>
          </div>
          <div className="mx-auto flex w-full max-w-[400px] flex-1 flex-col justify-center py-10">
            <h1 className="m-0 text-[2.2rem] font-[800]">Welcome back</h1>
            <p className="mt-2 text-[0.92rem] text-[#6b7080]">Sign in to manage dealership accounts, expenses, and auctions.</p>
            {error && <div className="mt-5 rounded-xl bg-[#ffe4e6] px-4 py-3 text-[0.85rem] font-semibold text-[#be123c]">{error}</div>}
            <form onSubmit={submit} className="mt-8 space-y-5">
              <label className="block">
                <span className="mb-2 block text-[0.82rem] font-semibold text-[#18181c]">Username</span>
                <input className="h-12 w-full rounded-xl border border-[#e4e7ec] px-4 text-[0.875rem] outline-none focus:border-[#18181c]" value={username} onChange={(e) => setUsername(e.target.value)} placeholder="Enter your username" />
              </label>
              <label className="block">
                <span className="mb-2 block text-[0.82rem] font-semibold text-[#18181c]">Password</span>
                <div className="relative">
                  <input type={show ? 'text' : 'password'} className="h-12 w-full rounded-xl border border-[#e4e7ec] px-4 pr-12 text-[0.875rem] outline-none focus:border-[#18181c]" value={password} onChange={(e) => setPassword(e.target.value)} placeholder="Enter your password" />
                  <button type="button" onClick={() => setShow(!show)} className="absolute right-3 top-1/2 -translate-y-1/2 text-[#6b7080]">{show ? <EyeOff size={18} /> : <Eye size={18} />}</button>
                </div>
              </label>
              <button type="submit" disabled={loading} className="flex h-12 w-full items-center justify-center gap-2 rounded-xl bg-[#18181c] text-[0.875rem] font-semibold text-white transition-colors hover:bg-[#D7F24B] hover:text-[#18181c] disabled:opacity-60">
                {loading ? 'Signing in...' : 'Sign in'} <ArrowRight size={16} />
              </button>
            </form>
          </div>
          <p className="text-center text-[0.78rem] text-[#6b7080]">Admin access only · Smart Ledger</p>
        </div>

        <div className="relative hidden flex-col items-center justify-center overflow-hidden p-12 md:flex" style={{ background: 'linear-gradient(135deg, #F4F2FF 0%, #EEF7D8 50%, #E8F5C8 100%)' }}>
          <div className="absolute -left-20 -top-20 h-80 w-80 rounded-full bg-[#C7B8FF]/40 blur-3xl" />
          <div className="absolute -bottom-24 -right-24 h-96 w-96 rounded-full bg-[#D7F24B]/40 blur-3xl" />
          <div className="relative z-10 w-full max-w-[380px] text-center">
            <p className="text-[0.875rem] font-medium text-[#18181c]/60">Nice to see you again</p>
            <h2 className="m-0 mt-1 text-[3.5rem] font-[800] leading-none !text-[#6B5BD6]">Welcome back</h2>
            <div className="mt-10 rounded-[24px] border border-white bg-white/80 p-6 text-left shadow-[0_24px_50px_-20px_rgba(107,91,214,0.45)] backdrop-blur">
              <div className="flex items-start justify-between">
                <div>
                  <div className="text-[0.75rem] font-semibold text-[#6b7080]">Net Profit</div>
                  <div className="text-[1.7rem] font-[800] tracking-[-0.03em]" style={{ fontFamily: "'Plus Jakarta Sans'" }}>¥1,350,000</div>
                </div>
                <span className="rounded-lg bg-[#D7F24B] px-2 py-1 text-[0.75rem] font-[800] text-[#18181c]">+12.4%</span>
              </div>
              <svg viewBox="0 0 200 60" className="mt-3 h-16 w-full">
                <defs>
                  <linearGradient id="slLoginG" x1="0" x2="0" y1="0" y2="1">
                    <stop offset="0%" stopColor="#C7B8FF" stopOpacity="0.8" />
                    <stop offset="100%" stopColor="#C7B8FF" stopOpacity="0" />
                  </linearGradient>
                </defs>
                <path d="M0,45 C30,35 50,50 80,30 C110,10 140,40 170,20 L200,15 L200,60 L0,60 Z" fill="url(#slLoginG)" />
                <path d="M0,45 C30,35 50,50 80,30 C110,10 140,40 170,20 L200,15" stroke="#6B5BD6" strokeWidth="2" fill="none" />
              </svg>
              <div className="mt-4 grid grid-cols-3 gap-2">
                {[['Sales', '48%'], ['Auctions', '32%'], ['Exports', '20%']].map(([l, v]) => (
                  <div key={l} className="rounded-xl bg-[#f4f5f8] px-3 py-2">
                    <div className="text-[0.7rem] text-[#6b7080]">{l}</div>
                    <div className="text-[0.95rem] font-[800]">{v}</div>
                  </div>
                ))}
              </div>
            </div>
            <p className="mt-8 text-[0.9rem] font-medium text-[#18181c]/70">Manage dealership accounts, expenses &amp; auctions — all in one place.</p>
          </div>
        </div>
      </div>
    </div>
  );
}

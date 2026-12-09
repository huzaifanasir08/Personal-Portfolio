import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Mail, Lock, Eye, EyeOff, ArrowRight, Check, CircleAlert, Loader2 } from 'lucide-react';
import { PLink, usePreviewPath, useDemoToast } from '../../kit';
import { ASSET } from '../data';

export default function Login() {
  const p = usePreviewPath();
  const navigate = useNavigate();
  const toast = useDemoToast();
  const [email, setEmail] = useState('admin@example.com');
  const [pw, setPw] = useState('demo-password');
  const [show, setShow] = useState(false);
  const [remember, setRemember] = useState(true);
  const [errs, setErrs] = useState({});
  const [state, setState] = useState('idle');
  const [shake, setShake] = useState(false);

  const submit = (e) => {
    e.preventDefault();
    const next = {};
    if (!email.trim()) next.email = 'Email is required.';
    else if (!/^\S+@\S+\.\S+$/.test(email)) next.email = 'Enter a valid email address.';
    if (!pw) next.pw = 'Password is required.';
    setErrs(next);
    if (Object.keys(next).length) {
      setShake(true);
      setTimeout(() => setShake(false), 500);
      return;
    }
    setState('loading');
    setTimeout(() => setState('success'), 700);
    setTimeout(() => { toast('Signed in successfully'); navigate(p('')); }, 1200);
  };

  const inputCls = (err) =>
    `w-full h-[52px] pl-[46px] pr-4 rounded-xl border text-[14px] text-[#0f172a] outline-none transition-all placeholder:text-[#94a3b8] focus:border-[#002F24] focus:shadow-[0_0_0_3px_rgba(0,47,36,0.08)] ${err ? 'border-[#ef4444] bg-[#fef2f2]' : 'border-[#cbd5e1] bg-white'}`;

  return (
    <div className="relative min-h-screen w-full flex bg-cover bg-center" style={{ backgroundImage: `url(${ASSET('login-bg.jpg')})` }}>
      <div className="absolute inset-0 bg-white/10" />
      <div className="hidden md:flex relative z-10 flex-[1.25]" />
      <div className="relative z-10 flex-1 md:flex-[0.95] flex items-center justify-center px-4 py-10 md:pl-5 md:pr-[60px]">
        <div className={`w-full max-w-[480px] bg-white rounded-[28px] md:rounded-[36px] shadow-[0_20px_50px_rgba(0,0,0,0.1)] px-6 md:px-10 py-10 md:py-[45px] flex flex-col items-center ${shake ? 'em-shake' : ''}`}>
          <img src={ASSET('logo.png')} alt="Horse Riding School Logo" className="h-[100px] object-contain mb-[25px]" />
          <h2 className="text-[34px] font-bold text-[#002F24] mb-2 text-center" style={{ fontFamily: "'Playfair Display', serif" }}>Welcome Back</h2>
          <p className="text-[14px] text-[#64748b] mb-7 text-center">Sign in to continue to your account</p>

          <form onSubmit={submit} noValidate className="w-full flex flex-col">
            <div className="mb-5">
              <label className="block text-[12.5px] font-bold text-[#1e293b] mb-2" htmlFor="em-email">Email Address</label>
              <div className="relative">
                <Mail size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-[#94a3b8]" />
                <input id="em-email" type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="your@email.com" className={inputCls(errs.email)} />
              </div>
              {errs.email && <div className="text-[#ef4444] text-[12px] mt-1.5 font-medium flex items-center gap-1.5"><CircleAlert size={13} />{errs.email}</div>}
            </div>
            <div className="mb-5">
              <label className="block text-[12.5px] font-bold text-[#1e293b] mb-2" htmlFor="em-pw">Password</label>
              <div className="relative">
                <Lock size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-[#94a3b8]" />
                <input id="em-pw" type={show ? 'text' : 'password'} value={pw} onChange={(e) => setPw(e.target.value)} placeholder="••••••••••••" className={`${inputCls(errs.pw)} pr-12`} />
                <button type="button" onClick={() => setShow(!show)} className="absolute right-4 top-1/2 -translate-y-1/2 text-[#94a3b8] hover:text-[#64748b] p-1">
                  {show ? <EyeOff size={16} /> : <Eye size={16} />}
                </button>
              </div>
              {errs.pw && <div className="text-[#ef4444] text-[12px] mt-1.5 font-medium flex items-center gap-1.5"><CircleAlert size={13} />{errs.pw}</div>}
            </div>
            <div className="flex items-center justify-between mt-2 mb-6">
              <label className="flex items-center gap-2 cursor-pointer select-none" onClick={() => setRemember(!remember)}>
                <span className={`w-[18px] h-[18px] rounded-md border-[1.5px] flex items-center justify-center transition-colors ${remember ? 'bg-[#002F24] border-[#002F24] text-white' : 'border-[#cbd5e1] bg-white'}`}>
                  {remember && <Check size={12} strokeWidth={3} />}
                </span>
                <span className="text-[13px] text-[#475569] font-medium">Remember me</span>
              </label>
              <button type="button" onClick={() => toast('A reset link would be emailed to you.', 'info')} className="text-[13px] font-semibold text-[#002F24] hover:underline">Forgot password?</button>
            </div>
            <button type="submit" disabled={state !== 'idle'}
              className="group w-full h-[52px] rounded-xl bg-[#002F24] hover:bg-[#004838] disabled:bg-[#94a3b8] text-white text-[15px] font-semibold flex items-center justify-center gap-2.5 transition-colors">
              {state === 'loading' && <Loader2 size={16} className="animate-spin" />}
              <span>{state === 'success' ? 'Access Granted...' : state === 'loading' ? 'Logging in...' : 'Sign In'}</span>
              {state === 'idle' && <ArrowRight size={16} className="transition-transform group-hover:translate-x-1" />}
            </button>
          </form>
          <PLink to="" className="mt-5 text-[12px] text-[#94a3b8] hover:text-[#002F24]">Demo: skip to dashboard →</PLink>
        </div>
      </div>
    </div>
  );
}

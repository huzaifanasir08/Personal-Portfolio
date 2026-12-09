import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useDemoToast, usePreviewPath } from '../../kit';
import { LOGO } from '../data';
import { useDyeBot } from '../state';

export default function Login() {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [busy, setBusy] = useState(false);
  const toast = useDemoToast();
  const navigate = useNavigate();
  const p = usePreviewPath();
  const { setLoggedIn } = useDyeBot();

  const handleLogin = (e) => {
    e.preventDefault();
    if (!username || !password) {
      toast('⚠️ Please enter both fields', 'error');
      return;
    }
    setBusy(true);
    setTimeout(() => {
      setBusy(false);
      setLoggedIn(true);
      toast('Login successful!');
      navigate(p(''));
    }, 700);
  };

  const input =
    'px-3.5 py-3 rounded-lg border border-[#d1d5db] text-[15px] outline-none bg-white text-black transition-colors focus:border-[#2563eb]';

  return (
    <div className="min-h-screen flex items-center justify-center px-4">
      <div className="w-full max-w-[400px] bg-white px-[30px] py-10 rounded-2xl shadow-[0_15px_35px_rgba(0,0,0,0.15)] text-center">
        <img src={LOGO} alt="Smart LeatherDyeBot logo" className="h-[200px] mx-auto -mb-[50px]" />
        <h2 className="text-2xl font-bold mb-1.5 text-[#111827]">Smart LeatherDyeBot</h2>
        <p className="text-sm text-[#6b7280] mb-5">Sign in to continue</p>

        <form onSubmit={handleLogin} className="flex flex-col gap-4">
          <input type="text" placeholder="👤 Username" value={username} onChange={(e) => setUsername(e.target.value)} className={input} />
          <input type="password" placeholder="🔑 Password" value={password} onChange={(e) => setPassword(e.target.value)} className={input} />
          <button
            type="submit"
            disabled={busy}
            className="p-3 text-[15px] bg-[#2563eb] hover:bg-[#1d4ed8] text-white font-semibold rounded-lg transition-all disabled:opacity-70"
          >
            {busy ? 'Logging in...' : 'Login'}
          </button>
        </form>
        <p className="text-xs text-[#9ca3af] mt-5">Demo: any username and password signs you in.</p>
      </div>
    </div>
  );
}

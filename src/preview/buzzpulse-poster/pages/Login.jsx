import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useDemoToast, usePreviewPath } from '../../kit';
import { LOGO } from '../data';

export default function Login() {
  const [credentials, setCredentials] = useState({ username: 'admin', password: '' });
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);
  const toast = useDemoToast();
  const navigate = useNavigate();
  const p = usePreviewPath();

  const submit = (e) => {
    e.preventDefault();
    setError('');
    if (credentials.password.length < 4) {
      setError('Invalid username or password');
      toast('Invalid username or password', 'error');
      return;
    }
    setBusy(true);
    toast('Logging in...', 'info');
    setTimeout(() => {
      toast('Login successful!');
      navigate(p(''));
    }, 700);
  };

  const input =
    'w-full p-3 mb-5 rounded-lg border border-[#ccc] text-[16px] text-[#212121] outline-none transition focus:border-[#2a59b7] focus:shadow-[0_0_0_2px_rgba(78,84,200,0.2)]';

  return (
    <div className="min-h-screen w-full flex items-center justify-center bg-gradient-to-r from-[#143984] to-[#4b75ce] px-4">
      <div className="w-full max-w-[400px] bg-white rounded-xl px-[30px] py-10 shadow-[0_10px_25px_rgba(0,0,0,0.15)] text-center">
        <img src={LOGO} alt="BuzzPulsePoster" className="w-14 h-14 mx-auto mb-3 object-contain" />
        <h2 className="mb-2.5 text-[28px] font-semibold text-[#333]">Welcome Back</h2>
        <p className="mb-[30px] text-[#777]">Login to continue to BuzzPulsePoster</p>
        <form onSubmit={submit}>
          <input
            className={input}
            placeholder="Username"
            required
            value={credentials.username}
            onChange={(e) => setCredentials({ ...credentials, username: e.target.value })}
          />
          <input
            className={input}
            type="password"
            placeholder="Password"
            required
            value={credentials.password}
            onChange={(e) => setCredentials({ ...credentials, password: e.target.value })}
          />
          <button
            type="submit"
            disabled={busy}
            className="w-full p-3 rounded-lg bg-[#2b69e9] hover:bg-[#1a4496] text-white text-[16px] transition-colors disabled:opacity-70"
          >
            {busy ? 'Logging in...' : 'Login'}
          </button>
          {error && <p className="mt-[15px] text-[14px] text-red-600">{error}</p>}
        </form>
        <p className="mt-6 text-[12px] text-[#9b9b9b]">Demo: enter any password with 4+ characters.</p>
      </div>
    </div>
  );
}

import React, { useState } from 'react';
import { ExternalLink, Instagram } from 'lucide-react';
import { useDemoToast } from '../../kit';
import { Section, useApp } from '../ui';

const EMPTY = { username: '', account_id: '', access_token: '', proxy: '' };
const PROXY_RE = /^[^:@\s]+:[^@\s]+@[^:@\s]+:\d{2,5}$/;

export default function AddAccount() {
  const { accounts, addAccount } = useApp();
  const toast = useDemoToast();
  const [form, setForm] = useState(EMPTY);

  const change = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const submit = (e) => {
    e.preventDefault();
    if (form.proxy.startsWith('http')) return toast('Proxy should be entered without http:// or https://', 'error');
    if (!PROXY_RE.test(form.proxy)) return toast('Something Went Wrong! Proxy must look like user:password@host:port', 'error');
    if (accounts.some((a) => a.username.toLowerCase() === form.username.trim().toLowerCase())) return toast('Something Went Wrong! Account already exists', 'error');
    toast('Adding Account...', 'info');
    setTimeout(() => {
      addAccount({ username: form.username.trim(), account_id: form.account_id.trim(), proxy: form.proxy.replace(/:[^:@]+@/, ':••••@') });
      toast('Account Added Successfully!');
      setForm(EMPTY);
    }, 600);
  };

  const label = 'block mb-[5px] text-[14px] leading-[17px] text-[#212121]';
  const input =
    'block w-full h-[50px] px-3 text-[14px] text-[#212121] bg-[#eee] border border-[#eee] rounded-[5px] outline-none transition-colors focus:bg-[#e2e2e2] placeholder:text-[#999]';

  return (
    <div className="grid grid-cols-1 gap-6 lg:grid-cols-[minmax(0,380px)_minmax(0,520px)] justify-center items-start pt-2">
      <div className="space-y-5">
        <Section bodyClass="p-6 text-center">
          <div className="w-14 h-14 rounded-2xl mx-auto mb-4 flex items-center justify-center text-white bg-[linear-gradient(45deg,#f9a03f,#e1306c,#833ab4)]">
            <Instagram size={28} />
          </div>
          <p className="text-[14px] text-[#555] mb-5 leading-relaxed">
            Connect an Instagram Business or Creator account. Generate its access token and account ID in the Meta for Developers console, then paste them here.
          </p>
          <button
            type="button"
            onClick={() => toast('Opens the Meta for Developers Instagram API setup page in a new tab.', 'info')}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-[5px] bg-[#007bff] hover:bg-[#0062cc] text-white text-[15px]"
          >
            Get Access Token & Id <ExternalLink size={15} />
          </button>
        </Section>

        <Section title="Connected accounts" bodyClass="p-0">
          <ul className="max-h-[300px] overflow-y-auto divide-y divide-[#f0f0f0]">
            {accounts.map((a) => (
              <li key={a.id} className="flex items-center gap-3 px-5 py-2.5 text-[14px]">
                <span className="w-8 h-8 rounded-full bg-[#eaf0fd] text-[#2b69e9] flex items-center justify-center text-[12px] font-semibold uppercase">
                  {a.username.slice(0, 2)}
                </span>
                <span className="flex-1 min-w-0">
                  <span className="block truncate text-[#212121]">{a.username}</span>
                  <span className="block truncate text-[11.5px] text-[#9b9b9b]">{a.proxy}</span>
                </span>
                <span
                  className={`text-[11.5px] px-2 py-0.5 rounded-full border ${
                    a.free_for_posting ? 'bg-[#e8f7ef] text-[#16a05a] border-[#bfe8d2]' : 'bg-[#f5f5f5] text-[#9b9b9b] border-[#e6e6e6]'
                  }`}
                >
                  {a.free_for_posting ? 'Free for posting' : 'Paused'}
                </span>
              </li>
            ))}
          </ul>
        </Section>
      </div>

      <form onSubmit={submit} autoComplete="off">
        <Section bodyClass="p-0">
          <div className="p-6 text-left space-y-5">
            <div>
              <label className={label}>Username</label>
              <input className={input} name="username" value={form.username} onChange={change} placeholder="Enter username" maxLength={80} required />
            </div>
            <div>
              <label className={label}>Account ID</label>
              <input className={input} name="account_id" value={form.account_id} onChange={change} placeholder="Enter account id" maxLength={80} required />
            </div>
            <div>
              <label className={label}>Access Token</label>
              <input className={input} name="access_token" value={form.access_token} onChange={change} placeholder="Enter Access Token" required />
            </div>
            <div>
              <label className={label}>Proxy</label>
              <input className={input} name="proxy" value={form.proxy} onChange={change} placeholder="Proxy for this account" required />
              <ul className="mt-2.5 pl-5 list-disc text-[12px] text-[#9b9b9b] leading-relaxed">
                <li>
                  Proxy should match following pattern without http:// or https://:
                  <br />
                  Example: {'{username}'}:{'{password}'}@{'{proxy_host}'}:{'{proxy_port}'}
                </li>
              </ul>
            </div>
          </div>
          <button
            type="submit"
            className="w-full py-4 border-t border-[#e6e6e6] text-[13px] uppercase tracking-wide text-[#9b9b9b] hover:text-[#2b69e9] hover:border-[#2b69e9] transition-colors"
          >
            Add account
          </button>
        </Section>
      </form>
    </div>
  );
}

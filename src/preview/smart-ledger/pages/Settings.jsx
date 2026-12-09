import React, { useState } from 'react';
import { Building2, Check, Globe, Hash, KeyRound, Lock, Mail, MapPin, Phone, Settings as SettingsIcon, User } from 'lucide-react';
import { useDemoToast, useDemoSubmit } from '../../kit';
import { Btn, FormHero, PageHeader, RowMenu } from '../ui';
import { COMPANY } from '../data';

function Card({ title, sub, badge, badgeCls, children }) {
  return (
    <div className="mb-6 rounded-[24px] border-[1.5px] border-[#e2e8f0]/85 bg-white/95 p-6 shadow-[0_10px_30px_-6px_rgba(15,23,42,0.05)]">
      <div className="mb-5 flex flex-wrap items-start justify-between gap-3">
        <div><h3 className="m-0 text-[1.15rem] font-[800]">{title}</h3><p className="m-0 mt-1 text-[0.82rem] text-[#6b7080]">{sub}</p></div>
        <span className={`rounded-full px-3 py-1 text-[0.72rem] font-bold ${badgeCls}`}>{badge}</span>
      </div>
      {children}
    </div>
  );
}

const L = ({ icon: I, children }) => <span className="mb-1.5 flex items-center gap-1.5 text-[0.78rem] font-bold text-[#334155]">{I && <I size={13} />}{children}</span>;

export default function Settings() {
  const toast = useDemoToast();
  const [rates, setRates] = useState([{ id: 1, name: 'Standard Rate', rate: '10.00' }, { id: 2, name: 'Reduced Food Rate', rate: '8.00' }, { id: 3, name: 'Zero-Rated Export', rate: '0.00' }]);
  const [newName, setNewName] = useState('');
  const [newRate, setNewRate] = useState('');
  const saveProfile = useDemoSubmit('Settings saved');
  const savePw = useDemoSubmit('Password updated');
  const savePin = useDemoSubmit('Lock PIN saved. Press Ctrl + Q to lock the screen.');

  return (
    <div>
      <PageHeader title="Settings" subtitle="Configure organization branding, lock PIN, tax rate templates, and account credentials" />
      <FormHero tone="indigo" icon={SettingsIcon} eyebrow="Workspace settings" title={`${COMPANY.name} preferences`} subtitle="Keep company details, tax presets, the lock PIN and your password up to date. Changes apply across invoices, expenses and letterheads." />

      <div className="grid gap-6 xl:grid-cols-[1.3fr_1fr]">
        <div>
          <Card title="Account & Company Information" sub="Identity details, business registration, contact and location records" badge="Enterprise Profile" badgeCls="bg-[#d1fae5] text-[#047857]">
            <div className="mb-5 flex items-center gap-3 rounded-2xl bg-gradient-to-r from-[#f5f3ff] to-[#ecfccb] p-4">
              <span className="flex h-12 w-12 items-center justify-center rounded-full bg-gradient-to-br from-[#8b5cf6] to-[#6d28d9] text-[1.1rem] font-[800] text-white">S</span>
              <div><h4 className="m-0 text-[1rem] font-[800]">{COMPANY.name}</h4><span className="rounded-md bg-[#d1fae5] px-2 py-[2px] text-[0.68rem] font-bold text-[#047857]">Active Admin</span></div>
            </div>
            <form onSubmit={saveProfile} className="grid gap-4 sm:grid-cols-2">
              {[[User, 'Username', COMPANY.username], [Mail, 'Personal Email', 'admin@example.com'], [Building2, 'Company Legal Name', COMPANY.name], [Mail, 'Corporate Email', COMPANY.email], [Phone, 'Company Phone', COMPANY.phone], [Globe, 'Company Website', COMPANY.website]].map(([I, l, v]) => (
                <label key={l}><L icon={I}>{l}</L><input className="sl-input" defaultValue={v} /></label>
              ))}
              <label className="sm:col-span-2"><L icon={MapPin}>Company Physical Address</L><textarea rows={2} className="sl-input" defaultValue={COMPANY.address} /></label>
              <label className="sm:col-span-2"><L icon={Hash}>Business Registration / Corporate Number</L><input className="sl-input" defaultValue={COMPANY.registration} /></label>
              <div className="sm:col-span-2"><button type="submit" className="h-11 rounded-xl bg-[#18181c] px-6 text-[0.875rem] font-semibold text-white hover:bg-[#D7F24B] hover:text-[#18181c]">Save Settings</button></div>
            </form>
          </Card>

          <Card title="Tax Settings" sub="Define named consumption tax rates and configure the system-wide default preset" badge="JCT Presets" badgeCls="bg-[#f3e8ff] text-[#7e22ce]">
            <div className="flex flex-wrap items-end gap-3">
              <label className="w-[200px]"><L>Default Tax Rate (%)</L><input className="sl-input" defaultValue="10.00" placeholder="10.00" /></label>
              <Btn onClick={() => toast('Default rate saved')}>Save Default Rate</Btn>
            </div>
            <p className="mt-2 text-[0.75rem] text-[#6b7080]">Standard preset applied automatically when creating new expenses.</p>
            <h4 className="mb-3 mt-5 text-[1rem] font-bold">Saved Tax Rates</h4>
            <div className="sl-scroll overflow-x-auto">
              <table className="sl-table">
                <thead><tr><th>Name</th><th style={{ width: 140 }}>Rate (%)</th><th style={{ width: 90 }}>Actions</th></tr></thead>
                <tbody>
                  {rates.map((r) => (
                    <tr key={r.id}><td className="font-semibold">{r.name}</td><td>{r.rate}%</td><td><RowMenu items={[{ label: '✏️ Edit' }, { label: '🗑️ Delete', danger: true, onClick: () => setRates((l) => l.filter((x) => x.id !== r.id)) }]} /></td></tr>
                  ))}
                </tbody>
              </table>
            </div>
            <div className="mt-4 grid gap-3 rounded-2xl border border-dashed border-[#d8b4fe] bg-[#faf5ff] p-4 sm:grid-cols-[1fr_140px_auto]">
              <label><L>Rate Name</L><input className="sl-input" placeholder="e.g. Reduced Food Rate, Zero-Rated Export" value={newName} onChange={(e) => setNewName(e.target.value)} /></label>
              <label><L>Tax Rate (%)</L><input className="sl-input" placeholder="8.00" value={newRate} onChange={(e) => setNewRate(e.target.value)} /></label>
              <div className="flex items-end"><Btn onClick={() => { if (!newName || !newRate) return; setRates((l) => [...l, { id: Date.now(), name: newName, rate: Number(newRate).toFixed(2) }]); setNewName(''); setNewRate(''); toast('Tax rate added'); }}>Add Tax Rate</Btn></div>
            </div>
          </Card>
        </div>

        <div>
          <Card title="Change Password" sub="Update your account login password with strong authentication" badge="Credentials" badgeCls="bg-[#fef3c7] text-[#b45309]">
            <form onSubmit={savePw} className="space-y-4">
              {[[Lock, 'Current Password'], [KeyRound, 'New Password'], [Check, 'Confirm New Password']].map(([I, l]) => (
                <label key={l} className="block"><L icon={I}>{l}</L><input type="password" className="sl-input" placeholder="••••••••" /></label>
              ))}
              <button type="submit" className="h-11 rounded-xl bg-[#18181c] px-6 text-[0.875rem] font-semibold text-white hover:bg-[#D7F24B] hover:text-[#18181c]">Update Password</button>
            </form>
          </Card>
          <Card title="Screen Lock PIN (Ctrl + Q)" sub="Instantly blank and secure your workstation when away from your desk" badge="Security" badgeCls="bg-[#e0e7ff] text-[#4338ca]">
            <div className="mb-4 rounded-xl border border-[#c7d2fe] bg-[#eef2ff] px-4 py-3 text-[0.82rem] text-[#3730a3]">
              Press <kbd className="rounded-md border border-[#cbd5e1] bg-white px-1.5 py-0.5 font-bold">Ctrl</kbd> + <kbd className="rounded-md border border-[#cbd5e1] bg-white px-1.5 py-0.5 font-bold">Q</kbd> anywhere to lock the screen. The PIN is also required after every login.
            </div>
            <form onSubmit={savePin} className="space-y-4">
              <label className="block"><L icon={Lock}>New PIN (6 digits)</L><input type="password" maxLength={6} className="sl-input" placeholder="6 digits (0-9)" /></label>
              <label className="block"><L icon={Check}>Confirm PIN</L><input type="password" maxLength={6} className="sl-input" placeholder="Repeat 6 digits" /></label>
              <label className="block"><L icon={KeyRound}>Account Password</L><input type="password" className="sl-input" placeholder="Your account password" /></label>
              <button type="submit" className="h-11 rounded-xl bg-[#18181c] px-6 text-[0.875rem] font-semibold text-white hover:bg-[#D7F24B] hover:text-[#18181c]">Update PIN</button>
            </form>
          </Card>
        </div>
      </div>
    </div>
  );
}

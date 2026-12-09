import React, { useState } from 'react';
import { Building, CalendarDays, Lock, Save, Mail, Plus, X, Check, KeyRound, Eye, EyeOff, ShieldCheck, Loader2 } from 'lucide-react';
import { useDemoToast } from '../../kit';
import { Content, PageHeader, Btn, cardCls, Field, Input, inputCls, ICON } from '../ui';
import { settingsDefaults, WEEKDAYS, ASSET } from '../data';

function Section({ icon: Icon, color, title, sub, children }) {
  return (
    <div className={`${cardCls} mb-6`}>
      <div className="flex items-center gap-2.5 px-6 py-5 border-b border-[#e5e7eb]">
        <div className={`w-[38px] h-[38px] rounded-[10px] flex items-center justify-center ${ICON[color]}`}><Icon size={16} /></div>
        <div><div className="text-[15px] font-bold">{title}</div><div className="text-[12px] text-[#9ca3af] mt-px">{sub}</div></div>
      </div>
      <div className="p-6">{children}</div>
    </div>
  );
}

function strength(pw) {
  let s = 0;
  if (pw.length >= 8) s++;
  if (/[A-Z]/.test(pw)) s++;
  if (/[0-9]/.test(pw)) s++;
  if (/[^A-Za-z0-9]/.test(pw)) s++;
  return s;
}
const STRENGTH = [
  { label: 'Too short', color: '#e5e7eb' },
  { label: 'Weak', color: '#ef4444' },
  { label: 'Fair', color: '#f59e0b' },
  { label: 'Good', color: '#3b82f6' },
  { label: 'Strong', color: '#16a34a' },
];

export default function Settings() {
  const toast = useDemoToast();
  const [tab, setTab] = useState('profile');
  const [s, setS] = useState(settingsDefaults);
  const [newHoliday, setNewHoliday] = useState('2026-12-31');
  const [pw, setPw] = useState({ current: '', next: '', confirm: '' });
  const [showPw, setShowPw] = useState(false);
  const [saving, setSaving] = useState(false);
  const set = (k) => (e) => setS((x) => ({ ...x, [k]: e.target.value }));
  const st = strength(pw.next);

  const save = () => { setSaving(true); setTimeout(() => { setSaving(false); toast('Settings saved successfully!'); }, 600); };
  const TABS = [
    { key: 'profile', label: 'School Profile', icon: Building },
    { key: 'attendance', label: 'Attendance Settings', icon: CalendarDays },
    { key: 'security', label: 'Security', icon: Lock },
  ];

  return (
    <Content>
      <PageHeader title="System Settings" sub="Configure your riding school application preferences.">
        <Btn onClick={save} disabled={saving}>{saving ? <Loader2 size={14} className="animate-spin" /> : <Save size={14} />} Save Settings</Btn>
      </PageHeader>

      <div className="grid grid-cols-1 lg:grid-cols-[220px_1fr] gap-6 items-start">
        <div className={`${cardCls} p-2.5 flex lg:flex-col gap-1 overflow-x-auto`}>
          {TABS.map(({ key, label, icon: I }) => (
            <button key={key} type="button" onClick={() => setTab(key)}
              className={`flex items-center gap-2.5 px-3 py-[9px] rounded-[10px] text-[13.5px] font-medium whitespace-nowrap transition-colors ${tab === key ? 'bg-[#1a1f2e] text-white' : 'text-[#4b5563] hover:bg-[#f3f4f6]'}`}>
              <I size={15} /> {label}
            </button>
          ))}
        </div>

        <div>
          {tab === 'profile' && (
            <>
              <Section icon={Building} color="blue" title="School Profile" sub="Update your business information and branding">
                <div className="flex items-center gap-5 mb-6 px-[22px] py-[18px] border-2 border-dashed border-[#e5e7eb] rounded-xl bg-[#f4f6f9] cursor-pointer hover:border-[#9ca3af]" onClick={() => toast('Logo upload is disabled in the demo.', 'info')}>
                  <div className="w-[84px] h-[84px] rounded-xl bg-white border border-[#e5e7eb] p-1.5 flex items-center justify-center shrink-0"><img src={ASSET('logo.png')} alt="School logo" className="max-w-full max-h-full object-contain" /></div>
                  <div>
                    <h4 className="text-[13.5px] font-semibold mb-1">School Logo</h4>
                    <p className="text-[12px] text-[#9ca3af]">Appears on receipts and the sidebar. Click to change. Max 5 MB.</p>
                  </div>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-[18px]">
                  <Field label="School Name" required><Input placeholder="e.g. EquiManage Riding School" value={s.school_name} onChange={set('school_name')} /></Field>
                  <Field label="Contact Email" required><Input placeholder="contact@yourschool.com" value={s.contact_email} onChange={set('contact_email')} /></Field>
                  <Field label="Contact Phone"><Input placeholder="+1 (555) 123-4567" value={s.contact_phone} onChange={set('contact_phone')} /></Field>
                  <Field label="Tax / VAT ID"><Input placeholder="TX-98765432" value={s.tax_vat_id} onChange={set('tax_vat_id')} /></Field>
                  <Field label="Business Address" className="sm:col-span-2"><textarea rows={2} className={inputCls()} placeholder="123 Equestrian Lane, Countryside, State 12345" value={s.business_address} onChange={set('business_address')} /></Field>
                </div>
              </Section>
              <Section icon={Mail} color="purple" title="Email / SMTP Configuration" sub="Used for password resets and all outgoing emails">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-[18px]">
                  <Field label="SMTP Host"><Input placeholder="smtp.gmail.com" value={s.smtp_host} onChange={set('smtp_host')} /></Field>
                  <Field label="SMTP Port"><Input type="number" placeholder="587" value={s.smtp_port} onChange={set('smtp_port')} /></Field>
                  <Field label="SMTP Username"><Input placeholder="your@gmail.com" value={s.smtp_username} onChange={set('smtp_username')} /></Field>
                  <Field label="SMTP Password"><Input type="password" placeholder="••••••••" defaultValue="" /></Field>
                  <Field label="Default From Email"><Input placeholder="noreply@yourschool.com" value={s.default_from_email} onChange={set('default_from_email')} /></Field>
                </div>
                <div className="mt-4 flex items-center gap-2 text-[12px] text-[#16a34a] bg-[#f0fdf4] border border-[#bbf7d0] rounded-[10px] px-3.5 py-2.5">
                  <ShieldCheck size={14} /> The password is securely stored and never returned to the browser.
                </div>
              </Section>
            </>
          )}

          {tab === 'attendance' && (
            <Section icon={CalendarDays} color="teal" title="Attendance Settings" sub="Configure school off days and holidays">
              <h4 className="text-[14px] font-bold mb-1">Weekly Off Days</h4>
              <p className="text-[12.5px] text-[#9ca3af] mb-3.5">Select the days of the week when the riding school is closed. No attendance will be marked on these days.</p>
              <div className="flex flex-wrap gap-2.5 mb-8">
                {WEEKDAYS.map((d) => {
                  const on = s.weekly_off_days.includes(d);
                  return (
                    <label key={d} className={`flex items-center gap-2 px-3.5 py-2 rounded-[10px] border-[1.5px] text-[13px] font-semibold cursor-pointer select-none transition-colors ${on ? 'border-[#1a1f2e] bg-[#1a1f2e] text-white' : 'border-[#e5e7eb] text-[#4b5563] hover:border-[#9ca3af]'}`}>
                      <input type="checkbox" className="hidden" checked={on} onChange={() => setS((x) => ({ ...x, weekly_off_days: on ? x.weekly_off_days.filter((y) => y !== d) : [...x.weekly_off_days, d] }))} />
                      <span className={`w-4 h-4 rounded flex items-center justify-center border ${on ? 'bg-white border-white text-[#1a1f2e]' : 'border-[#d1d5db]'}`}>{on && <Check size={11} strokeWidth={3} />}</span>
                      {d}
                    </label>
                  );
                })}
              </div>

              <h4 className="text-[14px] font-bold mb-1">School Holidays</h4>
              <p className="text-[12.5px] text-[#9ca3af] mb-3.5">Add specific calendar dates to mark them as holidays.</p>
              <div className="flex flex-wrap items-end gap-3 mb-5">
                <Field label="Select Date"><Input type="date" value={newHoliday} onChange={(e) => setNewHoliday(e.target.value)} /></Field>
                <Btn variant="outline" onClick={() => {
                  if (!newHoliday || s.holidays.includes(newHoliday)) return toast('That date is already a holiday.', 'error');
                  setS((x) => ({ ...x, holidays: [...x.holidays, newHoliday].sort() }));
                  toast(`Added ${newHoliday}. Remember to save settings.`);
                }}><Plus size={13} /> Mark as Holiday</Btn>
              </div>
              {s.holidays.length === 0 ? <p className="text-[13px] text-[#9ca3af]">No holidays configured yet.</p> : (
                <div className="flex flex-wrap gap-2">
                  {s.holidays.map((h) => (
                    <span key={h} className="inline-flex items-center gap-2 pl-3 pr-1.5 py-1.5 rounded-lg bg-[#f5f3ff] border border-[#ddd6fe] text-[#7c3aed] text-[12.5px] font-semibold">
                      <CalendarDays size={12} />{h}
                      <button type="button" className="w-5 h-5 rounded flex items-center justify-center hover:bg-[#ede9fe]" onClick={() => { setS((x) => ({ ...x, holidays: x.holidays.filter((y) => y !== h) })); toast(`Removed ${h}. Remember to save settings.`); }}><X size={12} /></button>
                    </span>
                  ))}
                </div>
              )}
            </Section>
          )}

          {tab === 'security' && (
            <Section icon={KeyRound} color="red" title="Change Password" sub="Update your account password">
              <div className="max-w-[460px] flex flex-col gap-[18px]">
                <Field label="Current Password" required><Input type={showPw ? 'text' : 'password'} placeholder="Enter your current password" value={pw.current} onChange={(e) => setPw({ ...pw, current: e.target.value })} /></Field>
                <Field label="New Password" required>
                  <div className="relative">
                    <Input type={showPw ? 'text' : 'password'} placeholder="At least 8 characters" value={pw.next} onChange={(e) => setPw({ ...pw, next: e.target.value })} className="pr-10" />
                    <button type="button" className="absolute right-3 top-1/2 -translate-y-1/2 text-[#9ca3af]" onClick={() => setShowPw(!showPw)}>{showPw ? <EyeOff size={15} /> : <Eye size={15} />}</button>
                  </div>
                  {pw.next && (
                    <div className="flex items-center gap-2.5 mt-1">
                      <div className="flex-1 flex gap-1">
                        {[1, 2, 3, 4].map((i) => <span key={i} className="h-1.5 flex-1 rounded-full" style={{ background: i <= st ? STRENGTH[st].color : '#e5e7eb' }} />)}
                      </div>
                      <span className="text-[11.5px] font-semibold" style={{ color: STRENGTH[st].color === '#e5e7eb' ? '#9ca3af' : STRENGTH[st].color }}>{STRENGTH[st].label}</span>
                    </div>
                  )}
                </Field>
                <Field label="Confirm New Password" required>
                  <Input type={showPw ? 'text' : 'password'} placeholder="Re-enter your new password" value={pw.confirm} onChange={(e) => setPw({ ...pw, confirm: e.target.value })} />
                  {pw.confirm && (pw.confirm === pw.next
                    ? <div className="text-[11.5px] text-[#16a34a] font-semibold flex items-center gap-1"><Check size={12} />Passwords match</div>
                    : <div className="text-[11.5px] text-[#ef4444] font-semibold">Passwords do not match</div>)}
                </Field>
                <div className="flex gap-2.5 pt-1">
                  <Btn variant="outline" onClick={() => setPw({ current: '', next: '', confirm: '' })}>Clear</Btn>
                  <Btn onClick={() => {
                    if (!pw.current || pw.next.length < 8 || pw.next !== pw.confirm) return toast('Please fill all fields correctly.', 'error');
                    setPw({ current: '', next: '', confirm: '' });
                    toast('Password changed successfully!');
                  }}><KeyRound size={13} /> Change Password</Btn>
                </div>
              </div>
            </Section>
          )}
        </div>
      </div>
    </Content>
  );
}

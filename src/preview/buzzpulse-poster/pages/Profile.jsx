import React, { useMemo, useState } from 'react';
import { useDemoToast } from '../../kit';
import { useApp } from '../ui';

export default function Profile() {
  const { user, setUser } = useApp();
  const toast = useDemoToast();
  const [form, setForm] = useState({ first_name: user.first_name, last_name: user.last_name });
  const [changePw, setChangePw] = useState(false);
  const [saving, setSaving] = useState(false);

  const changed = useMemo(() => form.first_name !== user.first_name || form.last_name !== user.last_name, [form, user]);

  const save = (e) => {
    e.preventDefault();
    setSaving(true);
    toast('Saving Details...', 'info');
    setTimeout(() => {
      setUser({ ...user, ...form });
      setChangePw(false);
      setSaving(false);
      toast('Profile updated successfully!');
    }, 700);
  };

  const input = 'w-full mt-2 p-2.5 text-[16px] border border-[#ccc] rounded-[5px] bg-[#f9f9f9] outline-none focus:border-[#2b69e9] focus:bg-white';

  return (
    <div className="flex justify-center">
      <div className="w-full max-w-[400px] bg-white p-[30px] rounded-[10px] shadow-[0_4px_6px_rgba(0,0,0,0.1)] mt-6 lg:mt-[90px]">
        <h2 className="text-center text-[24px] mb-5 text-[#333]">Profile Settings</h2>
        <form className="flex flex-col text-left" onSubmit={save}>
          <div className="mb-5">
            <label className="text-[16px] text-[#333]">Username:</label>
            <input className={`${input} !bg-[#e0e0e0] text-[#777]`} value={user.username} readOnly />
          </div>
          {[
            ['first_name', 'First Name:'],
            ['last_name', 'Last Name:'],
          ].map(([name, lab]) => (
            <div className="mb-5" key={name}>
              <label className="text-[16px] text-[#333]">{lab}</label>
              <input className={input} name={name} value={form[name]} onChange={(e) => setForm({ ...form, [name]: e.target.value })} />
            </div>
          ))}
          <div className="mb-5">
            <label className="inline-flex items-center gap-2 text-[16px] text-[#555] cursor-pointer">
              <input type="checkbox" className="w-[15px] h-[15px] accent-[#4CAF50]" checked={changePw} onChange={() => setChangePw(!changePw)} />
              Change Password
            </label>
          </div>
          {changePw && (
            <div className="mb-5">
              <button
                type="button"
                onClick={() => toast('Opens the secure password manager in a new tab.', 'info')}
                className="text-[16px] text-[#333] hover:text-[#5d5d5d] transition-colors"
              >
                Password Manager →
              </button>
            </div>
          )}
          <button
            type="submit"
            disabled={!changed || saving}
            className="p-3 rounded-[5px] bg-[#4CAF50] hover:bg-[#45a049] text-white text-[16px] transition-colors disabled:bg-[#a5d6a7] disabled:cursor-not-allowed"
          >
            {saving ? 'Saving...' : 'Save Changes'}
          </button>
        </form>
      </div>
    </div>
  );
}

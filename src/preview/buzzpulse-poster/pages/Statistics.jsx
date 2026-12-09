import React, { useEffect, useMemo, useState } from 'react';
import { useDemoToast } from '../../kit';
import { getStatistics, ymd } from '../data';
import { AccountPicker, Donut, GroupedBars, OutlineButton, useApp } from '../ui';

const SERIES = [
  { key: 'total', name: 'Total Scheduled', color: '#8884d8' },
  { key: 'post_count', name: 'Posts', color: '#82ca9d' },
  { key: 'reel_count', name: 'Reels', color: '#ffc658' },
  { key: 'has_tried', name: 'Tried', color: '#d88484' },
  { key: 'has_posted', name: 'Posted', color: '#84d8c4' },
  { key: 'failed', name: 'Failed', color: '#ff6b6b' },
];

const GREEN = '#82ca9d';
const RED = '#ff6b6b';

export default function Statistics() {
  const { accounts } = useApp();
  const toast = useDemoToast();
  const [account, setAccount] = useState(accounts[0]);
  const [date, setDate] = useState('2025-06-14');
  const [stats, setStats] = useState(null);
  const [loadedFor, setLoadedFor] = useState(null);

  const load = (acc, quiet) => {
    const res = getStatistics(acc.id);
    setStats(res);
    setLoadedFor({ account: acc.username, date });
    if (!quiet) {
      toast('Loading statistics...', 'info');
      setTimeout(() => toast(res.total_rec[0] === 0 ? 'No data found for this account' : 'Loading successful!', res.total_rec[0] === 0 ? 'info' : 'success'), 450);
    }
  };

  useEffect(() => {
    load(accounts[0], true);
  }, []); // eslint-disable-line react-hooks/exhaustive-deps

  const getData = () => {
    if (!account) return toast('Please select an account first.', 'error');
    if (!date) return toast('Please select a date.', 'error');
    load(account);
  };

  const t = stats?.total_rec || [0, 0, 0, 0, 0, 0, 0];
  const range = stats?.graph_data.length ? { min: stats.graph_data[0].date, max: stats.graph_data[stats.graph_data.length - 1].date } : {};

  const last7 = useMemo(() => {
    if (!stats || !loadedFor?.date) return [];
    const map = Object.fromEntries(stats.graph_data.map((r) => [r.date, r]));
    const sel = new Date(`${loadedFor.date}T12:00:00`);
    return Array.from({ length: 7 }, (_, i) => {
      const d = new Date(sel);
      d.setDate(d.getDate() - (6 - i));
      const key = ymd(d);
      return map[key] || { date: key, total: 0, post_count: 0, reel_count: 0, has_tried: 0, has_posted: 0, failed: 0 };
    });
  }, [stats, loadedFor]);

  const cards = [
    { title: 'Number of Tried & Remaining', data: [{ name: 'Tried', value: t[3], color: GREEN }, { name: 'Remaining', value: t[0] - t[3], color: RED }], center: { label: 'Scheduled', value: t[1] + t[2] } },
    { title: 'Number of Posts & Reels', data: [{ name: 'Posts', value: t[1], color: '#348368' }, { name: 'Reels', value: t[2], color: GREEN }], center: { label: 'Total', value: t[1] + t[2] } },
    { title: 'Number of Posted & Failed', data: [{ name: 'Posted', value: t[4], color: GREEN }, { name: 'Failed', value: t[5], color: RED }], center: { label: 'Tried', value: t[4] + t[5] } },
    { title: 'Number of Cloud Files Deleted', data: [{ name: 'Deleted', value: t[6], color: GREEN }, { name: 'Failed', value: t[4] - t[6], color: RED }], center: { label: 'Total', value: t[4] } },
  ];

  return (
    <div className="text-left">
      {/* Picker row */}
      <div className="flex flex-wrap items-center justify-around gap-4 bg-white rounded-[6px] px-5 py-4 shadow-[0_1px_3px_rgba(0,0,0,0.12),0_1px_2px_rgba(0,0,0,0.24)]">
        <AccountPicker accounts={accounts} selected={account} onSelect={setAccount} placeholder="Select account..." width="w-[340px]" />
        <label className="flex items-center gap-2.5 text-[14px] text-[#212121]">
          Select a Date:
          <input
            type="date"
            value={date}
            min={range.min}
            max={range.max}
            onChange={(e) => setDate(e.target.value)}
            className="h-[42px] px-2.5 border border-[#7a7a7a] rounded-[3px] text-[#555] outline-none focus:border-[#2b69e9]"
          />
        </label>
        <OutlineButton onClick={getData}>Get Data</OutlineButton>
      </div>

      <h1 className="text-[28px] sm:text-[32px] leading-tight mt-10 text-[#212121]">Overall Statistics For This Account</h1>
      {loadedFor && <p className="text-[14px] text-[#9b9b9b] mt-1">Showing {loadedFor.account} · all scheduled posts</p>}

      <div className="grid grid-cols-1 gap-5 md:grid-cols-2 mt-6">
        {cards.map((c) => (
          <div key={c.title} className="bg-white rounded-[10px] p-5 shadow-[0_2px_10px_rgba(0,0,0,0.1)]">
            <h3 className="text-[18px] font-semibold text-[#333] mb-3">{c.title}</h3>
            <Donut data={c.data} center={c.center} />
          </div>
        ))}
      </div>

      <h1 className="text-[28px] sm:text-[32px] leading-tight mt-12 text-[#212121]">Last 7 Days:</h1>
      <h2 className="text-[20px] mt-2 text-[#212121]">{last7.length ? `From ${last7[0].date} to ${last7[6].date}` : ''}</h2>
      <div className="bg-white rounded-[10px] p-5 mt-5 shadow-[0_2px_10px_rgba(0,0,0,0.1)]">
        <GroupedBars rows={last7} series={SERIES} />
      </div>
    </div>
  );
}

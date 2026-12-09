import React, { useMemo, useState } from 'react';
import { ChevronLeft, ChevronRight, CircleCheck, CircleX, Clapperboard, Image as ImageIcon, Search, Trash2 } from 'lucide-react';
import { useDemoToast } from '../../kit';
import { DEMO_NOW, fmtDateTime, postStatus } from '../data';
import { Section, StatusBadge, useApp } from '../ui';

const PAGE = 12;
const DATE_FILTERS = ['Any date', 'Today', 'Past 7 days', 'This month', 'Upcoming'];

function Bool({ v }) {
  return v ? <CircleCheck size={17} className="text-[#16a05a] mx-auto" /> : <CircleX size={17} className="text-[#c9c9c9] mx-auto" />;
}

function inDateFilter(iso, f) {
  const d = new Date(iso);
  const sod = new Date(DEMO_NOW);
  sod.setHours(0, 0, 0, 0);
  if (f === 'Today') return d >= sod && d < new Date(sod.getTime() + 86400000);
  if (f === 'Past 7 days') return d <= DEMO_NOW && d >= new Date(sod.getTime() - 6 * 86400000);
  if (f === 'This month') return d.getMonth() === DEMO_NOW.getMonth() && d.getFullYear() === DEMO_NOW.getFullYear();
  if (f === 'Upcoming') return d > DEMO_NOW;
  return true;
}

export default function Queue() {
  const { queue, removeFromQueue } = useApp();
  const toast = useDemoToast();
  const [q, setQ] = useState('');
  const [status, setStatus] = useState('All');
  const [dateF, setDateF] = useState('Any date');
  const [page, setPage] = useState(0);
  const [sel, setSel] = useState([]);

  const counts = useMemo(() => {
    const c = { All: queue.length, Scheduled: 0, Posted: 0, Failed: 0 };
    queue.forEach((r) => c[postStatus(r)]++);
    return c;
  }, [queue]);

  const rows = useMemo(
    () =>
      queue.filter(
        (r) =>
          (status === 'All' || postStatus(r) === status) &&
          inDateFilter(r.scheduled_time, dateF) &&
          (!q.trim() || r.account.toLowerCase().includes(q.trim().toLowerCase())),
      ),
    [queue, status, dateF, q],
  );
  const pages = Math.max(1, Math.ceil(rows.length / PAGE));
  const cur = Math.min(page, pages - 1);
  const shown = rows.slice(cur * PAGE, cur * PAGE + PAGE);
  const allOnPage = shown.length > 0 && shown.every((r) => sel.includes(r.id));

  const toggle = (id) => setSel((s) => (s.includes(id) ? s.filter((x) => x !== id) : [...s, id]));
  const toggleAll = () => setSel((s) => (allOnPage ? s.filter((id) => !shown.some((r) => r.id === id)) : [...new Set([...s, ...shown.map((r) => r.id)])]));

  const deleteSelected = () => {
    if (!sel.length) return toast('Items must be selected in order to perform actions on them. No items have been changed.', 'error');
    removeFromQueue(sel);
    toast(`Successfully deleted ${sel.length} media post${sel.length > 1 ? 's' : ''}.`);
    setSel([]);
  };

  const tabs = ['All', 'Scheduled', 'Posted', 'Failed'];

  return (
    <div className="text-left">
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-5">
        {tabs.map((t) => (
          <button
            key={t}
            onClick={() => {
              setStatus(t);
              setPage(0);
            }}
            className={`text-left bg-white rounded-[6px] px-4 py-3 border-l-4 shadow-[0_1px_3px_rgba(0,0,0,0.12),0_1px_2px_rgba(0,0,0,0.18)] transition ${
              status === t ? 'ring-2 ring-[#2b69e9]/40' : 'hover:shadow-md'
            }`}
            style={{ borderLeftColor: { All: '#9b9b9b', Scheduled: '#2b69e9', Posted: '#16a05a', Failed: '#d64535' }[t] }}
          >
            <div className="text-[12px] uppercase tracking-wide text-[#9b9b9b]">{t === 'All' ? 'All media posts' : t}</div>
            <div className="text-[26px] font-semibold text-[#212121] leading-tight">{counts[t]}</div>
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 gap-5 xl:grid-cols-[minmax(0,1fr)_210px] items-start">
        <Section
          title="Select media post to change"
          actions={<span className="text-[12.5px] text-[#9b9b9b]">{rows.length} media posts</span>}
          bodyClass="p-0"
        >
          {/* toolbar */}
          <div className="flex flex-wrap items-center gap-3 px-5 py-3 border-b border-[#f0f0f0] bg-[#fafafa]">
            <div className="relative">
              <Search size={15} className="absolute left-2.5 top-1/2 -translate-y-1/2 text-[#9b9b9b]" />
              <input
                value={q}
                onChange={(e) => {
                  setQ(e.target.value);
                  setPage(0);
                }}
                placeholder="Search by account username"
                className="h-9 w-[250px] max-w-full pl-8 pr-3 border border-[#ccc] rounded-[4px] text-[13.5px] outline-none focus:border-[#2b69e9] bg-white"
              />
            </div>
            <div className="flex items-center gap-2 text-[13px] text-[#555]">
              Action:
              <button
                onClick={deleteSelected}
                className="inline-flex items-center gap-1.5 h-9 px-3 rounded-[4px] border border-[#e6e6e6] bg-white hover:border-[#d64535] hover:text-[#d64535]"
              >
                <Trash2 size={14} /> Delete selected media posts
              </button>
              <span className="text-[#9b9b9b]">
                {sel.length} of {rows.length} selected
              </span>
            </div>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full min-w-[1000px] text-[13px]">
              <thead>
                <tr className="text-[11.5px] uppercase tracking-wide text-[#666] bg-[#f5f7fb] border-b border-[#e6e6e6]">
                  <th className="w-9 px-3 py-2.5">
                    <input type="checkbox" className="accent-[#2b69e9]" checked={allOnPage} onChange={toggleAll} />
                  </th>
                  <th className="px-2 py-2.5 text-left font-semibold">ID</th>
                  <th className="px-2 py-2.5 text-left font-semibold">Instagram account</th>
                  <th className="px-2 py-2.5 text-left font-semibold">Post type</th>
                  <th className="px-2 py-2.5 text-left font-semibold">Scheduled time</th>
                  <th className="px-2 py-2.5 text-center font-semibold">Has tried</th>
                  <th className="px-2 py-2.5 text-center font-semibold">Has posted</th>
                  <th className="px-2 py-2.5 text-center font-semibold">File deleted</th>
                  <th className="px-2 py-2.5 text-left font-semibold">Status</th>
                  <th className="px-2 py-2.5 text-left font-semibold">Logs</th>
                </tr>
              </thead>
              <tbody>
                {shown.map((r) => {
                  const st = postStatus(r);
                  return (
                    <tr key={r.id} className={`border-b border-[#f0f0f0] hover:bg-[#f8faff] ${sel.includes(r.id) ? 'bg-[#fffbe6]' : ''}`}>
                      <td className="px-3 py-2 text-center">
                        <input type="checkbox" className="accent-[#2b69e9]" checked={sel.includes(r.id)} onChange={() => toggle(r.id)} />
                      </td>
                      <td className="px-2 py-2 text-[#2b69e9] font-medium">{r.id}</td>
                      <td className="px-2 py-2">
                        <div className="flex items-center gap-2.5">
                          <img src={r.media_url} alt="" className="w-9 h-9 rounded object-cover bg-[#eee] shrink-0" />
                          <span className="text-[#212121]">{r.account}</span>
                        </div>
                      </td>
                      <td className="px-2 py-2">
                        <span className="inline-flex items-center gap-1.5 text-[#555]">
                          {r.post_type === 'reels' ? <Clapperboard size={14} /> : <ImageIcon size={14} />}
                          {r.post_type}
                        </span>
                      </td>
                      <td className="px-2 py-2 whitespace-nowrap text-[#555]">{fmtDateTime(r.scheduled_time)}</td>
                      <td className="px-2 py-2"><Bool v={r.has_tried} /></td>
                      <td className="px-2 py-2"><Bool v={r.has_posted} /></td>
                      <td className="px-2 py-2"><Bool v={r.file_deleted} /></td>
                      <td className="px-2 py-2"><StatusBadge status={st} /></td>
                      <td className="px-2 py-2 pr-4">
                        <span className={`block truncate max-w-[240px] ${st === 'Failed' ? 'text-[#d64535]' : 'text-[#777]'}`} title={r.logs || '-'}>
                          {r.logs || '-'}
                        </span>
                      </td>
                    </tr>
                  );
                })}
                {shown.length === 0 && (
                  <tr>
                    <td colSpan={10} className="px-5 py-14 text-center text-[#9b9b9b]">
                      0 media posts match these filters.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>

          <div className="flex items-center justify-between px-5 py-3 text-[13px] text-[#777]">
            <span>
              {rows.length ? `${cur * PAGE + 1}–${Math.min(rows.length, (cur + 1) * PAGE)} of ${rows.length}` : '0'} media posts
            </span>
            <div className="flex items-center gap-1">
              <button disabled={cur === 0} onClick={() => setPage(cur - 1)} className="w-8 h-8 rounded border border-[#e6e6e6] flex items-center justify-center disabled:opacity-40">
                <ChevronLeft size={15} />
              </button>
              {Array.from({ length: pages }, (_, i) => (
                <button
                  key={i}
                  onClick={() => setPage(i)}
                  className={`w-8 h-8 rounded text-[13px] ${i === cur ? 'bg-[#2b69e9] text-white' : 'border border-[#e6e6e6] hover:border-[#2b69e9]'}`}
                >
                  {i + 1}
                </button>
              ))}
              <button disabled={cur >= pages - 1} onClick={() => setPage(cur + 1)} className="w-8 h-8 rounded border border-[#e6e6e6] flex items-center justify-center disabled:opacity-40">
                <ChevronRight size={15} />
              </button>
            </div>
          </div>
        </Section>

        <Section title="Filter" bodyClass="p-4">
          <div className="text-[12px] uppercase tracking-wide text-[#9b9b9b] mb-2">By scheduled time</div>
          <ul className="space-y-0.5">
            {DATE_FILTERS.map((f) => (
              <li key={f}>
                <button
                  onClick={() => {
                    setDateF(f);
                    setPage(0);
                  }}
                  className={`w-full text-left px-2 py-1.5 rounded text-[13.5px] ${dateF === f ? 'bg-[#eaf0fd] text-[#2b69e9] font-medium' : 'text-[#555] hover:bg-[#f5f5f5]'}`}
                >
                  {f}
                </button>
              </li>
            ))}
          </ul>
          <p className="mt-4 text-[11.5px] leading-relaxed text-[#9b9b9b]">
            Times are Eastern (ET). The worker picks the oldest due post every run, publishes it through the account's proxy, then deletes the media file from cloud storage.
          </p>
        </Section>
      </div>
    </div>
  );
}

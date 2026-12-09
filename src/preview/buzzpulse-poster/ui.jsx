import React, { createContext, useContext, useMemo, useState } from 'react';
import { RefreshCw } from 'lucide-react';
import { useDemoToast } from '../kit';

/* ---------- shared app state (accounts, queue, user) ---------- */
export const AppState = createContext(null);
export const useApp = () => useContext(AppState);

/* ---------- section card (the template's ".section") ---------- */
export function Section({ title, actions, children, className = '', bodyClass = 'p-5' }) {
  return (
    <section
      className={`bg-white rounded-[6px] shadow-[0_1px_3px_rgba(0,0,0,0.12),0_1px_2px_rgba(0,0,0,0.24)] hover:shadow-[0_10px_24px_rgba(0,0,0,0.14),0_4px_8px_rgba(0,0,0,0.10)] transition-shadow duration-300 ${className}`}
    >
      {title && (
        <div className="flex items-center justify-between px-5 h-[54px] border-b border-[#e6e6e6]">
          <h2 className="text-[16px] font-normal text-[#212121]">{title}</h2>
          {actions}
        </div>
      )}
      <div className={bodyClass}>{children}</div>
    </section>
  );
}

/** Square-bulleted field label ("field-tips-cp"). */
export function Tip({ children, className = '' }) {
  return (
    <div className={`flex items-center gap-2 text-[14px] text-black mt-4 mb-2 ${className}`}>
      <span className="w-[5px] h-[5px] bg-black inline-block" />
      <span>{children}</span>
    </div>
  );
}

export const inputCls =
  'block w-full h-[50px] px-3 text-[14px] text-[#212121] bg-[#eee] border border-[#eee] rounded-[5px] outline-none transition-colors focus:bg-[#e2e2e2] focus:border-[#e2e2e2] placeholder:text-[#999]';

export function PrimaryButton({ children, className = '', ...rest }) {
  return (
    <button
      type="button"
      className={`h-[50px] px-4 rounded-[5px] bg-[#2b69e9] border border-[#2b69e9] text-white text-[13px] font-semibold uppercase tracking-wide transition-colors hover:bg-[#003569] hover:border-[#003569] disabled:opacity-60 disabled:cursor-default ${className}`}
      {...rest}
    >
      {children}
    </button>
  );
}

export function OutlineButton({ children, className = '', ...rest }) {
  return (
    <button
      type="button"
      className={`rounded-lg border border-[#2b69e9] text-[#2b69e9] bg-transparent px-4 py-1.5 text-[15px] font-medium transition-colors hover:bg-[#2b69e9] hover:text-white ${className}`}
      {...rest}
    >
      {children}
    </button>
  );
}

/* ---------- searchable account picker with Refresh ---------- */
export function AccountPicker({ accounts, selected, onSelect, placeholder = 'Select accounts...', width = 'w-[300px]' }) {
  const [query, setQuery] = useState(selected?.username || '');
  const [loading, setLoading] = useState(false);
  const [open, setOpen] = useState(false);
  const toast = useDemoToast();

  const filtered = useMemo(
    () => (query.trim() ? accounts.filter((a) => a.username.toLowerCase().includes(query.toLowerCase())) : accounts),
    [query, accounts],
  );

  const refresh = () => {
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      toast(`${accounts.length} accounts loaded`, 'info');
    }, 700);
  };

  return (
    <div className={`relative ${width} max-w-full`}>
      <div className="flex items-stretch gap-3">
        <div className="relative flex-1">
          <input
            value={query}
            disabled={loading}
            placeholder={loading ? 'Loading accounts...' : placeholder}
            onFocus={() => setOpen(true)}
            onBlur={() => setTimeout(() => setOpen(false), 150)}
            onChange={(e) => {
              setQuery(e.target.value);
              onSelect(null);
              setOpen(true);
            }}
            className="w-full h-[42px] px-2.5 border border-[#7a7a7a] text-[#555] text-[14px] rounded-[3px] outline-none focus:border-[#2b69e9] bg-white disabled:bg-[#fafafa]"
          />
          {loading && (
            <span className="absolute right-2.5 top-1/2 -translate-y-1/2 w-4 h-4 rounded-full border-2 border-[#ddd] border-t-[#2b69e9] animate-spin" />
          )}
        </div>
        <button
          type="button"
          onClick={refresh}
          className="inline-flex items-center gap-1.5 rounded-[5px] bg-[#eeeeee] hover:bg-[#e2e2e2] px-3.5 text-[12.5px] text-[#333]"
        >
          <RefreshCw size={13} className={loading ? 'animate-spin' : ''} /> Refresh
        </button>
      </div>
      {open && !selected && filtered.length > 0 && (
        <ul className="absolute z-20 left-0 right-[92px] bg-white border border-[#ccc] border-t-0 max-h-[220px] overflow-y-auto shadow-md">
          {filtered.map((a) => (
            <li
              key={a.id}
              onMouseDown={() => {
                onSelect(a);
                setQuery(a.username);
                setOpen(false);
              }}
              className="px-2.5 py-2 text-[14px] text-[#212121] cursor-pointer hover:bg-[#f1f5fe]"
            >
              {a.username}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

/* ---------- SVG donut with center label ---------- */
export function Donut({ data, center, size = 230 }) {
  const total = data.reduce((a, d) => a + d.value, 0);
  const r = 78;
  const c = 2 * Math.PI * r;
  let offset = 0;
  return (
    <div className="flex flex-col items-center">
      <svg width={size} height={size} viewBox="0 0 220 220" role="img">
        <circle cx="110" cy="110" r={r} fill="none" stroke="#f0f0f0" strokeWidth="34" />
        {total > 0 &&
          data.map((d) => {
            const len = (d.value / total) * c;
            const el = (
              <circle
                key={d.name}
                cx="110"
                cy="110"
                r={r}
                fill="none"
                stroke={d.color}
                strokeWidth="34"
                strokeDasharray={`${len} ${c - len}`}
                strokeDashoffset={-offset}
                transform="rotate(-90 110 110)"
              >
                <title>{`${d.name}: ${d.value}`}</title>
              </circle>
            );
            offset += len;
            return el;
          })}
        <text x="110" y="106" textAnchor="middle" className="fill-[#212121]" style={{ fontSize: 13, fontWeight: 500 }}>
          {center.label}
        </text>
        <text x="110" y="128" textAnchor="middle" className="fill-[#212121]" style={{ fontSize: 22, fontWeight: 700 }}>
          {center.value}
        </text>
      </svg>
      <div className="flex flex-wrap justify-center gap-x-5 gap-y-1 mt-1 text-[13px]">
        {data.map((d) => (
          <span key={d.name} className="inline-flex items-center gap-1.5" style={{ color: d.color === '#82ca9d' ? '#3f9e6a' : d.color }}>
            <span className="w-3 h-3 inline-block rounded-[2px]" style={{ background: d.color }} />
            {d.name}
            <b className="text-[#212121] font-semibold">{d.value}</b>
            {total > 0 && <span className="text-[#9b9b9b]">({Math.round((d.value / total) * 100)}%)</span>}
          </span>
        ))}
      </div>
    </div>
  );
}

/* ---------- grouped bar chart ---------- */
export function GroupedBars({ rows, series }) {
  const [hover, setHover] = useState(null);
  const W = 1100;
  const H = 360;
  const pad = { l: 44, r: 16, t: 16, b: 40 };
  const max = Math.max(4, ...rows.flatMap((r) => series.map((s) => r[s.key])));
  const niceMax = Math.ceil(max / 2) * 2;
  const ticks = Array.from({ length: 5 }, (_, i) => (niceMax / 4) * i);
  const gw = (W - pad.l - pad.r) / Math.max(rows.length, 1);
  const bw = Math.min(16, (gw * 0.78) / series.length);
  const y = (v) => pad.t + (H - pad.t - pad.b) * (1 - v / niceMax);

  return (
    <div className="relative w-full overflow-x-auto">
      <svg viewBox={`0 0 ${W} ${H}`} className="w-full min-w-[640px] h-auto">
        {ticks.map((t) => (
          <g key={t}>
            <line x1={pad.l} x2={W - pad.r} y1={y(t)} y2={y(t)} stroke="#ccc" strokeDasharray="3 3" />
            <text x={pad.l - 8} y={y(t) + 4} textAnchor="end" fontSize="12" fill="#666">
              {Number.isInteger(t) ? t : t.toFixed(1)}
            </text>
          </g>
        ))}
        {rows.map((r, i) => {
          const gx = pad.l + i * gw;
          const start = gx + (gw - bw * series.length) / 2;
          return (
            <g key={r.date} onMouseEnter={() => setHover(i)} onMouseLeave={() => setHover(null)}>
              <rect x={gx} y={pad.t} width={gw} height={H - pad.t - pad.b} fill={hover === i ? '#f2f2f2' : 'transparent'} />
              {series.map((s, j) => (
                <rect key={s.key} x={start + j * bw} y={y(r[s.key])} width={bw - 2} height={y(0) - y(r[s.key])} fill={s.color} rx="1" />
              ))}
              <text x={gx + gw / 2} y={H - pad.b + 20} textAnchor="middle" fontSize="12" fill="#666">
                {r.date}
              </text>
            </g>
          );
        })}
        <line x1={pad.l} x2={W - pad.r} y1={y(0)} y2={y(0)} stroke="#666" />
      </svg>
      {hover !== null && rows[hover] && (
        <div
          className="pointer-events-none absolute top-4 bg-white border border-[#ccc] px-3 py-2 text-[12.5px] shadow-sm"
          style={{ left: `calc(${((hover + 0.5) / rows.length) * 100}% ${hover > rows.length / 2 ? '- 170px' : '+ 20px'})` }}
        >
          <div className="mb-1 text-[#333]">{rows[hover].date}</div>
          {series.map((s) => (
            <div key={s.key} style={{ color: s.color === '#82ca9d' || s.color === '#84d8c4' ? '#3f9e6a' : s.color }}>
              {s.name} : {rows[hover][s.key]}
            </div>
          ))}
        </div>
      )}
      <div className="flex flex-wrap justify-center gap-x-5 gap-y-1 mt-2 text-[13px]">
        {series.map((s) => (
          <span key={s.key} className="inline-flex items-center gap-1.5" style={{ color: s.color }}>
            <span className="w-3 h-3 inline-block" style={{ background: s.color }} />
            <span className="text-[#555]">{s.name}</span>
          </span>
        ))}
      </div>
    </div>
  );
}

export function StatusBadge({ status }) {
  const map = {
    Scheduled: 'bg-[#eaf0fd] text-[#2b69e9] border-[#c9d8fa]',
    Posted: 'bg-[#e8f7ef] text-[#16a05a] border-[#bfe8d2]',
    Failed: 'bg-[#fdecea] text-[#d64535] border-[#f6c7c1]',
  };
  return <span className={`inline-flex items-center px-2 py-0.5 rounded-full border text-[12px] font-medium ${map[status]}`}>{status}</span>;
}

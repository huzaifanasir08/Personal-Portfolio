import React, { useMemo, useState } from 'react';
import { ArrowUpRight, Car, Clock, Coins, Eye, FileCheck2, Percent, Receipt, TrendingDown, TrendingUp } from 'lucide-react';
import { PLink } from '../../kit';
import { Btn, PageHeader, Section, StatusBadge, TableWrap, TaxChip, TypeChip, yen } from '../ui';
import { DASHBOARD, EXPENSES, INVOICES, MONTHS, MONTHS_SHORT, expenseTax } from '../data';
import InvoiceModal from './InvoiceModal';

const CARDS = [
  { title: 'Approved Amount', key: 'approved', note: 'Completed sales invoices', icon: TrendingUp, badge: 'Completed', trend: '+12.4%', tt: 'positive',
    bg: 'linear-gradient(140deg,#dcfce7 0%,#d7f24b 45%,#bbf7d0 100%)', h: '#065f46', amt: '#064e3b', ib: '#065f46', ic: '#d7f24b', nb: '#047857' },
  { title: 'Pending Amount', key: 'pending', note: 'Awaiting customer payment', icon: Clock, badge: 'Unsettled', trend: 'Pending review', tt: 'warning',
    bg: 'linear-gradient(140deg,#fef3c7 0%,#fde68a 50%,#fef08a 100%)', h: '#92400e', amt: '#78350f', ib: '#b45309', ic: '#fef3c7', nb: '#92400e' },
  { title: 'Total Invoices', key: 'invoiceTotal', note: `${DASHBOARD.invoiceCount} issued transactions`, icon: FileCheck2, badge: `${DASHBOARD.invoiceCount} Invoices`, trend: 'Active ledger', tt: 'neutral',
    bg: 'linear-gradient(140deg,#e0f2fe 0%,#bae6fd 50%,#7dd3fc 100%)', h: '#075985', amt: '#0c4a6e', ib: '#0284c7', ic: '#fff', nb: '#075985' },
  { title: 'Tax on Invoices', key: 'invoiceTax', note: '10% JCT consumption tax', icon: Percent, badge: 'Output Tax', trend: 'Liability', tt: 'neutral',
    bg: 'linear-gradient(140deg,#ede9fe 0%,#ddd6fe 50%,#c4b5fd 100%)', h: '#5b21b6', amt: '#4c1d95', ib: '#7c3aed', ic: '#fff', nb: '#5b21b6' },
  { title: 'Total Expense (excl. tax)', key: 'expense', note: `${DASHBOARD.expenseCount} operational expenses`, icon: TrendingDown, badge: 'Outflows', trend: '-5.2% costs', tt: 'neutral',
    bg: 'linear-gradient(140deg,#ffe4e6 0%,#fecdd3 50%,#fda4af 100%)', h: '#9f1239', amt: '#881337', ib: '#e11d48', ic: '#fff', nb: '#9f1239' },
  { title: 'Tax Paid on Expenses', key: 'expenseTax', note: 'Input tax credit deductible', icon: Coins, badge: 'Tax Credit', trend: 'Deductible', tt: 'positive',
    bg: 'linear-gradient(140deg,#fae8ff 0%,#f5d0fe 50%,#e879f9 100%)', h: '#86198f', amt: '#701a75', ib: '#c026d3', ic: '#fff', nb: '#86198f' },
  { title: 'Total Expense (incl. tax)', key: 'expenseWithTax', note: 'Gross operational disbursements', icon: Receipt, badge: 'Disbursed', trend: 'Total cost', tt: 'neutral',
    bg: 'linear-gradient(140deg,#ffedd5 0%,#fed7aa 50%,#fdba74 100%)', h: '#9a3412', amt: '#7c2d12', ib: '#ea580c', ic: '#fff', nb: '#9a3412' },
  { title: 'Total Purchase', key: 'purchase', note: 'Vehicle auction & stock purchases', icon: Car, badge: 'Inventory Lots', trend: '+5.8% stock', tt: 'positive',
    bg: 'linear-gradient(140deg,#ccfbf1 0%,#99f6e4 50%,#5eead4 100%)', h: '#115e59', amt: '#134e4a', ib: '#0d9488', ic: '#fff', nb: '#115e59' },
];

const TREND = {
  positive: 'bg-[#10b981]/[0.12] text-[#047857]',
  warning: 'bg-[#f59e0b]/[0.12] text-[#b45309]',
  neutral: 'bg-white/50 text-[#475569]',
};

function AreaChart({ data }) {
  const [hover, setHover] = useState(null);
  const W = 640; const H = 240; const pl = 36; const pr = 10; const pt = 12; const pb = 26;
  const max = Math.ceil(Math.max(...data.map((d) => Math.max(d.rev, d.exp))) / 10) * 10 || 10;
  const x = (i) => pl + (i * (W - pl - pr)) / (data.length - 1);
  const y = (v) => pt + (1 - v / max) * (H - pt - pb);
  const path = (k) => data.map((d, i) => {
    if (i === 0) return `M${x(0)},${y(d[k])}`;
    const cx = (x(i - 1) + x(i)) / 2;
    return `C${cx},${y(data[i - 1][k])} ${cx},${y(d[k])} ${x(i)},${y(d[k])}`;
  }).join(' ');
  const area = (k) => `${path(k)} L${x(data.length - 1)},${H - pb} L${x(0)},${H - pb} Z`;
  const ticks = [0, 0.25, 0.5, 0.75, 1].map((f) => Math.round(max * f));
  return (
    <div className="relative">
      <svg viewBox={`0 0 ${W} ${H}`} className="h-[240px] w-full" preserveAspectRatio="none" onMouseLeave={() => setHover(null)}>
        <defs>
          <linearGradient id="slGRev" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="#D7F24B" stopOpacity="0.6" /><stop offset="100%" stopColor="#D7F24B" stopOpacity="0" /></linearGradient>
          <linearGradient id="slGExp" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="#C7B8FF" stopOpacity="0.5" /><stop offset="100%" stopColor="#C7B8FF" stopOpacity="0" /></linearGradient>
        </defs>
        {ticks.map((t) => (
          <g key={t}>
            <line x1={pl} x2={W - pr} y1={y(t)} y2={y(t)} stroke="#e4e7ec" strokeDasharray="3 6" />
            <text x={pl - 8} y={y(t) + 4} textAnchor="end" fontSize="11" fill="#6b7080">{t}</text>
          </g>
        ))}
        <path d={area('rev')} fill="url(#slGRev)" />
        <path d={area('exp')} fill="url(#slGExp)" />
        <path d={path('rev')} fill="none" stroke="#b5d42b" strokeWidth="2.2" />
        <path d={path('exp')} fill="none" stroke="#a593f5" strokeWidth="2.2" />
        {data.map((d, i) => (
          <g key={d.m}>
            <text x={x(i)} y={H - 6} textAnchor="middle" fontSize="11" fill="#6b7080">{d.m}</text>
            <rect x={x(i) - 20} y={pt} width="40" height={H - pt - pb} fill="transparent" onMouseEnter={() => setHover(i)} />
          </g>
        ))}
        {hover !== null && (
          <g>
            <line x1={x(hover)} x2={x(hover)} y1={pt} y2={H - pb} stroke="#cbd5e1" />
            <circle cx={x(hover)} cy={y(data[hover].rev)} r="4.5" fill="#D7F24B" stroke="#18181c" strokeWidth="1.5" />
            <circle cx={x(hover)} cy={y(data[hover].exp)} r="4.5" fill="#C7B8FF" stroke="#18181c" strokeWidth="1.5" />
          </g>
        )}
      </svg>
      {hover !== null && (
        <div className="pointer-events-none absolute top-2 rounded-xl border border-[#e4e7ec] bg-white px-3 py-2 text-[12px] shadow-[0_10px_40px_-10px_rgba(0,0,0,0.15)]" style={{ left: `${Math.min(75, (hover / 11) * 100)}%` }}>
          <div className="mb-1 font-bold">{data[hover].m}</div>
          <div className="text-[#4d7c0f]">Revenue : {yen(data[hover].rawRev)}</div>
          <div className="text-[#6b5bd6]">Expenses : {yen(data[hover].rawExp)}</div>
        </div>
      )}
    </div>
  );
}

function ProfitBars({ data, selected }) {
  const [hover, setHover] = useState(null);
  const max = Math.max(...data.map((d) => Math.abs(d.profit)));
  return (
    <div className="relative flex h-[160px] items-end gap-2 px-1">
      {data.map((d, i) => {
        const deficit = d.profit < 0;
        const sel = selected === i;
        const color = deficit ? '#f43f5e' : sel ? '#10b981' : '#818cf8';
        const h = Math.max(6, (Math.abs(d.profit) / max) * 130);
        return (
          <div key={d.m} className="relative flex flex-1 flex-col items-center justify-end" onMouseEnter={() => setHover(i)} onMouseLeave={() => setHover(null)}>
            {hover === i && (
              <div className="absolute bottom-[calc(100%+4px)] z-10 whitespace-nowrap rounded-xl border border-[#e2e8f0] bg-white px-2.5 py-1.5 text-[11.5px] shadow-lg">
                <div className="font-bold">{d.m}</div>Net Profit : {yen(d.profit)}
              </div>
            )}
            <div className="w-full rounded-t-[4px] transition-all" style={{ height: h, background: color, opacity: hover === null || hover === i ? 1 : 0.75 }} />
            <div className="mt-1.5 text-[10px] text-[#94a3b8]">{d.m}</div>
          </div>
        );
      })}
    </div>
  );
}

export default function Dashboard() {
  const [year, setYear] = useState('');
  const [month, setMonth] = useState('');
  const [viewing, setViewing] = useState(null);
  const filtered = Boolean(year || month);
  const scale = filtered ? (month ? 0.09 : 1) : 1;

  const chart = useMemo(() => DASHBOARD.monthly.map((d, i) => ({
    m: MONTHS_SHORT[i], rev: +(d.rev / 100000).toFixed(1), exp: +(d.exp / 100000).toFixed(1), rawRev: d.rev, rawExp: d.exp, profit: d.rev - d.exp,
  })), []);
  const netProfit = Math.round((DASHBOARD.approved - DASHBOARD.purchase - DASHBOARD.expense) * scale);

  return (
    <div>
      <PageHeader
        title="Executive Dashboard"
        subtitle={filtered ? `Filtered: ${year}${year && month ? ' · ' : ''}${month ? MONTHS[month - 1] : ''}` : 'Unified overview of revenue, operations, cash flow, and enterprise performance'}
        actions={(
          <>
            <select className="sl-select !w-[130px]" value={year} onChange={(e) => setYear(e.target.value)}>
              <option value="">All Years</option>
              {[2026, 2025, 2024].map((y) => <option key={y}>{y}</option>)}
            </select>
            <select className="sl-select !w-[150px]" value={month} onChange={(e) => setMonth(e.target.value)}>
              <option value="">All Months</option>
              {MONTHS.map((m, i) => <option key={m} value={i + 1}>{m}</option>)}
            </select>
            {filtered && <Btn variant="secondary" onClick={() => { setYear(''); setMonth(''); }}>Clear</Btn>}
          </>
        )}
      />

      <div className="mb-7 grid gap-[1.15rem] sm:grid-cols-2 xl:grid-cols-4">
        {CARDS.map((c) => {
          const Icon = c.icon;
          return (
            <div key={c.title} className="flex min-h-[142px] flex-col rounded-[20px] border border-white/70 p-5 shadow-[0_10px_28px_-12px_rgba(15,23,42,0.18)] transition-transform hover:-translate-y-[3px]" style={{ background: c.bg }}>
              <div className="flex items-start justify-between gap-2">
                <div className="min-w-0">
                  <h3 className="m-0 truncate text-[0.82rem] font-bold" style={{ color: c.h }}>{c.title}</h3>
                  <span className="mt-1.5 inline-block rounded-md px-2 py-[2px] text-[0.65rem] font-[800] uppercase tracking-[0.04em]" style={{ background: c.ib, color: c.ic }}>{c.badge}</span>
                </div>
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl" style={{ background: c.ib, color: c.ic }}><Icon size={18} /></div>
              </div>
              <div className="mb-1.5 mt-3.5 text-[1.6rem] font-[800] leading-tight tracking-[-0.025em] tabular-nums" style={{ color: c.amt, fontFamily: "'Plus Jakarta Sans'" }}>
                {yen(DASHBOARD[c.key] * scale)}
              </div>
              <div className="mt-auto flex items-center justify-between gap-2 pt-1.5">
                <div className="truncate text-[0.7rem] font-medium" style={{ color: c.nb }}>{c.note}</div>
                <span className={`shrink-0 rounded-md px-1.5 py-[2px] text-[0.67rem] font-bold ${TREND[c.tt]}`}>{c.trend}</span>
              </div>
            </div>
          );
        })}
      </div>

      <div className="mb-8 grid gap-5 xl:grid-cols-[1.4fr_1fr]">
        <Section className="!mb-0">
          <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
            <div>
              <h3 className="m-0 text-[1.1rem] font-bold">Revenue vs Expenses</h3>
              <p className="m-0 mt-1 text-[0.75rem] text-[#6b7080]">{year || 'Yearly overview'} · in ¥100,000 · expenses excl. tax, incl. purchases</p>
            </div>
            <div className="flex gap-4 text-[0.75rem] font-semibold">
              <span className="flex items-center gap-1"><span className="h-2 w-2 rounded-full bg-[#D7F24B] ring-1 ring-[#b5d42b]" /> Revenue</span>
              <span className="flex items-center gap-1"><span className="h-2 w-2 rounded-full bg-[#C7B8FF]" /> Expenses</span>
            </div>
          </div>
          <AreaChart data={chart} />
        </Section>
        <Section className="!mb-0">
          <div className="mb-2 flex items-center justify-between">
            <div>
              <h3 className="m-0 text-[1.1rem] font-bold">Net Profit</h3>
              <p className="m-0 mt-1 text-[0.75rem] text-[#6b7080]">Approved Revenue - Purchases - Expenses (excl. tax)</p>
            </div>
            <span className={`rounded-lg px-2 py-1 text-[0.75rem] font-[800] ${netProfit >= 0 ? 'bg-[#dcfce7] text-[#15803d]' : 'bg-[#ffe4e6] text-[#be123c]'}`}>{netProfit >= 0 ? '+Active' : '-Deficit'}</span>
          </div>
          <div className="mb-5 text-[1.875rem] font-[800] tracking-[-0.03em]" style={{ fontFamily: "'Plus Jakarta Sans'" }}>{yen(netProfit)}</div>
          <ProfitBars data={chart} selected={month ? Number(month) - 1 : chart.length - 1} />
        </Section>
      </div>

      <Section
        title="Latest Invoices"
        action={<PLink to="invoices" className="inline-flex items-center gap-1 rounded-xl border border-[#e4e7ec] bg-white px-4 py-2 text-[0.82rem] font-semibold hover:border-[#18181c]">View all <ArrowUpRight size={14} /></PLink>}
      >
        <TableWrap>
          <table className="sl-table">
            <thead><tr><th>Date</th><th>Type</th><th>Name</th><th>Status</th><th>Amount</th><th style={{ width: 60 }}>Action</th></tr></thead>
            <tbody>
              {INVOICES.slice(0, 6).map((o) => (
                <tr key={o.id} className="cursor-pointer" onClick={() => setViewing(o)}>
                  <td>{o.date}</td>
                  <td><TypeChip type={o.type} /></td>
                  <td className="font-medium">{o.party || o.auction}</td>
                  <td><StatusBadge status={o.status} /></td>
                  <td className="font-bold tabular-nums">{yen(o.total)}</td>
                  <td><button title="View Invoice Details" className="flex h-8 w-8 items-center justify-center rounded-lg border border-[#e4e7ec] bg-white text-[#475569] hover:border-[#18181c]"><Eye size={15} /></button></td>
                </tr>
              ))}
            </tbody>
          </table>
        </TableWrap>
      </Section>

      <Section
        title="Latest Expenses"
        action={<PLink to="expenses" className="inline-flex items-center gap-1 rounded-xl border border-[#e4e7ec] bg-white px-4 py-2 text-[0.82rem] font-semibold hover:border-[#18181c]">View all <ArrowUpRight size={14} /></PLink>}
      >
        <TableWrap>
          <table className="sl-table">
            <thead><tr><th>Date</th><th>Title</th><th>Category</th><th>Payment</th><th style={{ textAlign: 'right' }}>Amount (excl. tax)</th><th style={{ textAlign: 'right' }}>Tax</th><th style={{ textAlign: 'right' }}>Total</th></tr></thead>
            <tbody>
              {EXPENSES.slice(0, 6).map((e) => {
                const t = expenseTax(e);
                return (
                  <tr key={e.id}>
                    <td>{e.date}</td>
                    <td className="font-medium">{e.title}</td>
                    <td>{e.category}</td>
                    <td>{e.cash ? <span className="rounded-md bg-[#dcfce7] px-2 py-[2px] text-[11px] font-bold text-[#15803d]">💵 Cash</span> : <TaxChip kind="inclusive" label="Bank" />}</td>
                    <td className="text-right tabular-nums">{yen(t.base)}</td>
                    <td className="text-right tabular-nums text-[#6b7080]">{yen(t.tax)}</td>
                    <td className="text-right font-bold tabular-nums">{yen(t.total)}</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </TableWrap>
      </Section>

      <InvoiceModal invoice={viewing} onClose={() => setViewing(null)} />
    </div>
  );
}

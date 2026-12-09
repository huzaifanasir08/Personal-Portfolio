import React, { useMemo, useState } from 'react';
import { CheckSquare, ChevronDown, FileSpreadsheet, Layers, Receipt, RotateCcw, FileText, Square, X } from 'lucide-react';
import { useDemoToast } from '../../kit';
import { Field, Modal, PageHeader, Section, StatusBadge, TableWrap, TaxChip, TypeChip, yen } from '../ui';
import { EXPENSES, EXPENSE_CATEGORIES, FEE_FIELDS, INVOICES, MONTHS, expenseTax } from '../data';

function Chooser({ open, onPick, onClose }) {
  const cards = [
    { k: 'expense', title: 'Expense Tax Report', icon: Receipt, color: '#2563eb', bg: 'from-[#eff6ff] to-[#dbeafe]', desc: 'Comprehensive overview of business expenses, tax-inclusive vs tax-exclusive settlements, and paid consumption tax.' },
    { k: 'invoice', title: 'Invoice Tax Report', icon: FileText, color: '#0284c7', bg: 'from-[#f0f9ff] to-[#e0f2fe]', desc: 'Consumption tax summary on issued customer invoices with customizable checklist for 14 fee and tax categories.' },
  ];
  return (
    <Modal open={open} onClose={onClose} width={760}>
      <div className="relative p-7">
        <button onClick={onClose} title="Close" className="absolute right-5 top-5 flex h-8 w-8 items-center justify-center rounded-full bg-[#f1f5f9]"><X size={16} /></button>
        <h2 className="m-0 text-[1.4rem] font-[800]">Select Tax Report Type</h2>
        <p className="mt-1 text-[0.85rem] text-[#6b7080]">Choose the target accounting module to analyze statutory consumption taxes.</p>
        <div className="mt-6 grid gap-4 sm:grid-cols-2">
          {cards.map((c) => {
            const I = c.icon;
            return (
              <button key={c.k} onClick={() => onPick(c.k)} className={`rounded-[22px] border border-[#e4e7ec] bg-gradient-to-br ${c.bg} p-5 text-left transition-transform hover:-translate-y-1 hover:shadow-lg`}>
                <div className="flex items-center justify-between">
                  <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-white" style={{ color: c.color }}><I size={20} /></span>
                  <span className="rounded-full bg-[#dcfce7] px-2.5 py-1 text-[11px] font-bold text-[#15803d]">Ready</span>
                </div>
                <div className="mt-4 text-[1.05rem] font-[800]">{c.title}</div>
                <div className="mt-1 text-[0.8rem] text-[#475569]">{c.desc}</div>
              </button>
            );
          })}
        </div>
      </div>
    </Modal>
  );
}

function FilterCard({ children, onReset }) {
  return (
    <div className="mb-6 rounded-[22px] border border-[#e4e7ec] bg-white/90 p-5">
      <div className="grid gap-3 sm:grid-cols-3 xl:grid-cols-4">{children}</div>
      <div className="mt-3 flex justify-end"><button onClick={onReset} title="Reset all filters" className="inline-flex items-center gap-1 text-[0.8rem] font-semibold text-[#6b7080] hover:text-[#18181c]"><RotateCcw size={13} /> Reset filters</button></div>
    </div>
  );
}

const TYPE_COLORS = { price: ['#dbeafe', '#1d4ed8'], tax: ['#ede9fe', '#6d28d9'], fee: ['#fef3c7', '#b45309'] };

function InvoiceReport() {
  const [checked, setChecked] = useState(['vehicle_price', 'vehicle_price_tax', 'successful_bid', 'successful_bid_tax']);
  const [type, setType] = useState('');
  const [status, setStatus] = useState('');
  const rows = INVOICES.filter((o) => (!type || o.type === type) && (!status || o.status === status));
  const sums = useMemo(() => Object.fromEntries(FEE_FIELDS.map((f) => [f.key, rows.reduce((s, o) => s + o.items.reduce((a, it) => a + (it[f.key] || 0), 0), 0)])), [rows]);
  const itemCount = rows.reduce((s, o) => s + o.items.length, 0);
  const selected = FEE_FIELDS.filter((f) => checked.includes(f.key));
  const toggle = (k) => setChecked((c) => (c.includes(k) ? c.filter((x) => x !== k) : [...c, k]));
  const set = (pred) => setChecked(FEE_FIELDS.filter(pred).map((f) => f.key));

  return (
    <>
      <FilterCard onReset={() => { setType(''); setStatus(''); }}>
        <Field label="Year"><select className="sl-select" defaultValue="2026"><option value="">All Years</option><option>2026</option></select></Field>
        <Field label="Month"><select className="sl-select" defaultValue=""><option value="">All Months</option>{MONTHS.map((m) => <option key={m}>{m}</option>)}</select></Field>
        <Field label="Date From"><input type="date" className="sl-input" /></Field>
        <Field label="Date To"><input type="date" className="sl-input" /></Field>
        <Field label="Type"><select className="sl-select" value={type} onChange={(e) => setType(e.target.value)}><option value="">All Types</option><option value="purchase">Purchase</option><option value="sale">Sale</option><option value="auction">Auction</option><option value="nagare">Nagare</option></select></Field>
        <Field label="Category"><select className="sl-select"><option value="">All Categories</option><option>Local</option><option>Foreign</option></select></Field>
        <Field label="Payment Status"><select className="sl-select" value={status} onChange={(e) => setStatus(e.target.value)}><option value="">All Statuses</option><option value="completed">Completed</option><option value="pending">Pending</option><option value="failed">Failed</option></select></Field>
        <Field label="Payment Method"><select className="sl-select"><option value="">All Methods</option><option>Cash</option><option>Bank / Transfer</option></select></Field>
      </FilterCard>

      <div className="mb-6 rounded-[22px] border border-[#e4e7ec] bg-white/90 p-5">
        <div className="mb-3 flex flex-wrap items-center justify-between gap-3">
          <h4 className="m-0 text-[0.98rem] font-bold">Fee &amp; Tax Items Checklist <span className="ml-1 text-[0.78rem] font-semibold text-[#6b7080]">({checked.length}/14 selected)</span></h4>
          <div className="flex flex-wrap gap-2 text-[0.78rem] font-semibold">
            <button onClick={() => set((f) => f.key === 'vehicle_price')} title="Show records and card for Vehicle Price only" className="rounded-lg border border-[#e4e7ec] bg-white px-3 py-1.5">Vehicle Price</button>
            <button onClick={() => set(() => true)} title="Select all 14 fee and tax items" className="rounded-lg border border-[#e4e7ec] bg-white px-3 py-1.5">Select All</button>
            <button onClick={() => set((f) => f.type === 'tax')} title="Select only tax fields" className="rounded-lg border border-[#e4e7ec] bg-white px-3 py-1.5">Taxes Only</button>
            <button onClick={() => set((f) => f.type !== 'tax')} title="Select fees and price items" className="rounded-lg border border-[#e4e7ec] bg-white px-3 py-1.5">Fees Only</button>
            <button onClick={() => setChecked([])} title="Deselect all checklist items" className="rounded-lg border border-[#fecdd3] bg-[#fff1f2] px-3 py-1.5 text-[#be123c]">Clear All</button>
          </div>
        </div>
        <div className="grid gap-2 sm:grid-cols-2 lg:grid-cols-4 xl:grid-cols-7">
          {FEE_FIELDS.map((f) => {
            const on = checked.includes(f.key);
            const [bg, fg] = TYPE_COLORS[f.type];
            return (
              <button key={f.key} onClick={() => toggle(f.key)} className={`flex items-center gap-2 rounded-xl border px-3 py-2 text-left text-[0.78rem] font-semibold transition-colors ${on ? 'border-[#18181c] bg-[#f7fee7]' : 'border-[#e4e7ec] bg-white text-[#475569]'}`}>
                {on ? <CheckSquare size={15} className="shrink-0 text-[#4d7c0f]" /> : <Square size={15} className="shrink-0 text-[#cbd5e1]" />}
                <span className="flex-1 leading-tight">{f.label}</span>
                <span className="rounded px-1 text-[9px] font-[800] uppercase" style={{ background: bg, color: fg }}>{f.type}</span>
              </button>
            );
          })}
        </div>
      </div>

      {selected.length === 0 ? (
        <div className="mb-6 rounded-[22px] border border-dashed border-[#cbd5e1] bg-white/70 p-6 text-center text-[0.85rem] text-[#6b7080]">No items selected from the checklist. Check one or more fee / tax items above to see total amount cards.</div>
      ) : (
        <div className="mb-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
          {selected.map((f) => {
            const [bg, fg] = TYPE_COLORS[f.type];
            return (
              <div key={f.key} className="rounded-[18px] border border-[#e4e7ec] bg-white p-4">
                <div className="text-[0.74rem] font-bold uppercase tracking-[0.04em] text-[#6b7080]">{f.label}</div>
                <div className="mt-1 text-[1.3rem] font-[800] tabular-nums" style={{ fontFamily: "'Plus Jakarta Sans'" }}>{yen(sums[f.key])}</div>
                <div className="mt-1 flex justify-between text-[0.7rem]"><span className="rounded px-1.5 font-bold" style={{ background: bg, color: fg }}>{f.type.toUpperCase()} Item</span><span className="text-[#94a3b8]">{rows.length} orders / {itemCount} items</span></div>
              </div>
            );
          })}
          <div className="rounded-[18px] bg-[#18181c] p-4 text-white">
            <div className="text-[0.74rem] font-bold uppercase tracking-[0.04em] text-[#D7F24B]">Selected Items Total</div>
            <div className="mt-1 text-[1.3rem] font-[800] tabular-nums" style={{ fontFamily: "'Plus Jakarta Sans'" }}>{yen(selected.reduce((s, f) => s + sums[f.key], 0))}</div>
            <div className="mt-1 text-[0.7rem] text-white/60">Aggregate total for checked items</div>
          </div>
        </div>
      )}

      <Section className="!p-4 sm:!p-5">
        <TableWrap>
          <table className="sl-table sl-first-center sl-compact">
            <thead>
              <tr>
                <th>#</th><th>Date</th><th>Order #</th><th style={{ textAlign: 'center' }}>Total Items</th><th style={{ textAlign: 'center' }}>Type</th><th style={{ textAlign: 'center' }}>Category</th><th style={{ textAlign: 'center' }}>Payment Status</th><th style={{ textAlign: 'center' }}>Payment Method</th>
                {selected.map((f) => <th key={f.key} style={{ textAlign: 'right', minWidth: 125 }}>{f.label}</th>)}
              </tr>
            </thead>
            <tbody>
              {rows.map((o, i) => (
                <tr key={o.id}>
                  <td>{i + 1}</td><td className="whitespace-nowrap">{o.date}</td><td className="whitespace-nowrap font-mono text-[12.5px]">{o.no}</td>
                  <td className="text-center">{o.items.length}</td><td className="text-center"><TypeChip type={o.type} /></td>
                  <td className="text-center capitalize">{o.category}</td><td className="text-center"><StatusBadge status={o.status} /></td><td className="text-center">{o.method}</td>
                  {selected.map((f) => <td key={f.key} className="text-right tabular-nums">{yen(o.items.reduce((s, it) => s + (it[f.key] || 0), 0))}</td>)}
                </tr>
              ))}
              <tr>
                <td /><td colSpan={7} className="font-[800]">Totals</td>
                {selected.map((f) => <td key={f.key} className="text-right font-[800] tabular-nums">{yen(sums[f.key])}</td>)}
              </tr>
            </tbody>
          </table>
        </TableWrap>
      </Section>
    </>
  );
}

function ExpenseReport() {
  const [taxCat, setTaxCat] = useState('');
  const rows = EXPENSES.map((e) => ({ ...e, t: expenseTax(e) })).filter((e) => !taxCat || e.t.kind === taxCat);
  const all = EXPENSES.map((e) => ({ ...e, t: expenseTax(e) }));
  const sum = (arr, k) => arr.reduce((s, e) => s + e.t[k], 0);
  const by = (k) => all.filter((e) => e.t.kind === k);
  const cards = [
    ['Original / Pre-Tax Amount', sum(rows, 'base'), 'Base Expense Total', 'from-[#eff6ff] to-[#dbeafe]'],
    ['Total Tax Paid', sum(rows, 'tax'), 'Total Tax Accounted', 'from-[#f5f3ff] to-[#ede9fe]'],
    ['Grand Total (With Tax)', sum(rows, 'total'), 'Total Payout', 'from-[#ecfdf5] to-[#d1fae5]'],
    ['Tax-Inclusive Expenses', sum(by('inclusive'), 'total'), `${by('inclusive').length} records`, 'from-[#f0f9ff] to-[#e0f2fe]'],
    ['Tax-Exclusive Expenses', sum(by('exclusive'), 'total'), `${by('exclusive').length} records`, 'from-[#faf5ff] to-[#f3e8ff]'],
    ['Mixed (Multi-Tax) Expenses', sum(by('mixed'), 'total'), `${by('mixed').length} records`, 'from-[#fffbeb] to-[#fef3c7]'],
    ['Non-Taxable Expenses', sum(by('none'), 'total'), 'Zero-Tax / Exempt (0%)', 'from-[#f8fafc] to-[#f1f5f9]'],
  ];
  return (
    <>
      <FilterCard onReset={() => setTaxCat('')}>
        <Field label="Year"><select className="sl-select" defaultValue="2026"><option value="">All Years</option><option>2026</option></select></Field>
        <Field label="Month"><select className="sl-select"><option value="">All Months</option>{MONTHS.map((m) => <option key={m}>{m}</option>)}</select></Field>
        <Field label="Date From"><input type="date" className="sl-input" /></Field>
        <Field label="Date To"><input type="date" className="sl-input" /></Field>
        <Field label="Category"><select className="sl-select"><option value="">All Categories</option>{EXPENSE_CATEGORIES.map((c) => <option key={c.id}>{c.name}</option>)}</select></Field>
        <Field label="Payment Method"><select className="sl-select"><option value="">All Payment Types</option><option>Cash</option><option>Bank / Transfer</option></select></Field>
        <Field label="Tax Category" className="sm:col-span-2"><select className="sl-select" value={taxCat} onChange={(e) => setTaxCat(e.target.value)}><option value="">All Tax Types</option><option value="inclusive">Tax Inclusive</option><option value="exclusive">Tax Exclusive</option><option value="mixed">Tax Mixed (Multi-Tax)</option><option value="none">No Tax (0%)</option></select></Field>
      </FilterCard>
      <div className="mb-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-4 xl:grid-cols-7">
        {cards.map(([l, v, s, bg]) => (
          <div key={l} className={`rounded-[18px] border border-[#e4e7ec] bg-gradient-to-br ${bg} p-4`}>
            <div className="text-[0.72rem] font-bold uppercase tracking-[0.04em] text-[#475569]">{l}</div>
            <div className="mt-1 text-[1.2rem] font-[800] tabular-nums" style={{ fontFamily: "'Plus Jakarta Sans'" }}>{yen(v)}</div>
            <div className="text-[0.7rem] text-[#6b7080]">{s}</div>
          </div>
        ))}
      </div>
      <div className="mb-6 flex flex-wrap items-center gap-2 text-[0.8rem]">
        <span className="font-semibold text-[#475569]">Tax Rate Distribution:</span>
        <span className="rounded-full bg-[#ede9fe] px-3 py-1 font-bold text-[#6d28d9]">10% Standard · 11</span>
        <span className="rounded-full bg-[#dcfce7] px-3 py-1 font-bold text-[#15803d]">8% Reduced · 2</span>
        <span className="rounded-full bg-[#f1f5f9] px-3 py-1 font-bold text-[#475569]">0% Exempt · 1</span>
      </div>
      <Section className="!p-4 sm:!p-5">
        <TableWrap>
          <table className="sl-table sl-first-center sl-compact">
            <thead><tr><th>#</th><th>Date</th><th>Title / Description</th><th>Category</th><th style={{ textAlign: 'center' }}>Payment</th><th style={{ textAlign: 'center' }}>Tax Category</th><th style={{ textAlign: 'center' }}>Tax Rate</th><th style={{ textAlign: 'right' }}>Pre-Tax (¥)</th><th style={{ textAlign: 'right' }}>Tax (¥)</th><th style={{ textAlign: 'right' }}>Total (¥)</th></tr></thead>
            <tbody>
              {rows.map((e, i) => (
                <tr key={e.id}>
                  <td>{i + 1}</td><td className="whitespace-nowrap">{e.date}</td>
                  <td><div className="font-semibold">{e.title}</div>{e.description && <div className="text-[11.5px] text-[#6b7080]">{e.description}</div>}</td>
                  <td>{e.category}</td><td className="text-center">{e.cash ? '💵 Cash' : '🏦 Bank'}</td>
                  <td className="text-center"><TaxChip kind={e.t.kind} /></td>
                  <td className="text-center">{e.taxes.length ? e.taxes.map((x) => `${x.rate}%`).join(' + ') : '0%'}</td>
                  <td className="text-right tabular-nums">{yen(e.t.base)}</td><td className="text-right tabular-nums text-[#6d28d9]">{yen(e.t.tax)}</td><td className="text-right font-bold tabular-nums">{yen(e.t.total)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </TableWrap>
      </Section>
    </>
  );
}

export default function TaxReports() {
  const toast = useDemoToast();
  const [type, setType] = useState('invoice');
  const [chooser, setChooser] = useState(false);
  return (
    <div>
      <PageHeader
        title="Tax Reports"
        subtitle={type === 'invoice' ? 'Invoice Tax Reports · consumption tax and fee totals across sales, purchases and nagare invoices' : 'Expense Tax Reports · tax-inclusive, exclusive and mixed expenses with paid consumption tax'}
        actions={(
          <>
            <button onClick={() => setChooser(true)} title="Switch between Expense and Invoice Tax Reports" className="inline-flex h-11 items-center gap-2 rounded-xl border border-[#bae6fd] bg-[#f0f9ff] px-4 text-[0.85rem] font-semibold text-[#0c4a6e]">
              <Layers size={16} style={{ color: type === 'invoice' ? '#0284c7' : '#2563eb' }} /> Report: {type === 'invoice' ? 'Invoice Tax' : 'Expense Tax'} <ChevronDown size={14} />
            </button>
            <button onClick={() => toast('Excel export with bottom totals downloaded')} title="Export filtered records to Excel with bottom totals" className="inline-flex h-11 items-center gap-2 rounded-xl bg-[#16a34a] px-5 text-[0.85rem] font-semibold text-white hover:bg-[#15803d]">
              <FileSpreadsheet size={16} /> Export to Excel (.xlsx)
            </button>
          </>
        )}
      />
      {type === 'invoice' ? <InvoiceReport /> : <ExpenseReport />}
      <Chooser open={chooser} onClose={() => setChooser(false)} onPick={(k) => { setType(k); setChooser(false); }} />
    </div>
  );
}

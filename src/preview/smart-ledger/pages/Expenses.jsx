import React, { useMemo, useState } from 'react';
import {
  ArrowLeftRight, BadgeDollarSign, CheckCircle2, Copy, FileDown, FileSpreadsheet, Landmark, Plus, Receipt, Rows3, Search, Star, Trash2, UploadCloud, Wallet,
} from 'lucide-react';
import { useDemoToast } from '../../kit';
import {
  Btn, ConfirmDelete, Field, Filters, FormHero, Modal, PageHeader, Pagination, RowMenu, Section, StatCards, TableWrap, TaxChip, Toggle, yen,
} from '../ui';
import { ACCOUNTS, EXPENSES, EXPENSE_CATEGORIES, MONTHS, RESTAURANTS, SHOPS, TRANSACTIONS, expenseTax } from '../data';

function ExpenseModal({ open, onClose, onSave }) {
  const [form, setForm] = useState({ title: '', amount: '', category: '', date: '2026-11-25', restaurant: '', shop: '', description: '', cash: false, highlighted: false, applyTax: true });
  const [taxes, setTaxes] = useState([{ id: 1, name: 'Tax 1', rate: '10', category: 'exclusive' }]);
  const [account, setAccount] = useState('');
  const [tx, setTx] = useState(null);
  const set = (k, v) => setForm((f) => ({ ...f, [k]: v }));

  const calc = useMemo(() => {
    const amount = Number(form.amount || 0);
    if (!form.applyTax || !amount) return { base: amount, lines: [], tax: 0, total: amount };
    const incl = taxes.filter((t) => t.category === 'inclusive');
    let base = amount;
    const lines = [];
    if (incl.length) {
      const share = amount / incl.length;
      base = 0;
      incl.forEach((t) => { const b = share / (1 + Number(t.rate) / 100); base += b; lines.push({ ...t, amount: share - b }); });
    }
    taxes.filter((t) => t.category === 'exclusive').forEach((t) => lines.push({ ...t, amount: base * (Number(t.rate) / 100) }));
    const tax = lines.reduce((s, l) => s + l.amount, 0);
    return { base, lines, tax, total: base + tax };
  }, [form.amount, form.applyTax, taxes]);

  const upd = (id, k, v) => setTaxes((l) => l.map((t) => (t.id === id ? { ...t, [k]: v } : t)));

  return (
    <Modal open={open} onClose={onClose} width={780} watermark="sl-wm-expense">
      <FormHero compact tone="amber" icon={Receipt} eyebrow="New expense" title="Add New Expense" subtitle="Record the amount, category and tax, then link the bank transaction or receipt." onClose={onClose} />
      <form className="p-6" onSubmit={(e) => { e.preventDefault(); onSave({ ...form, taxes, total: calc.total }); }}>
        <div className="grid gap-4 sm:grid-cols-2">
          <Field label="Title"><input required className="sl-input" placeholder="e.g. Carrier truck Yokohama port" value={form.title} onChange={(e) => set('title', e.target.value)} /></Field>
          <Field label="Amount"><input required type="number" className="sl-input" placeholder="Enter amount" value={form.amount} onChange={(e) => set('amount', e.target.value)} /></Field>
          <Field label="Category">
            <select required className="sl-select" value={form.category} onChange={(e) => set('category', e.target.value)}>
              <option value="">Select category</option>
              {EXPENSE_CATEGORIES.map((c) => <option key={c.id}>{c.name}</option>)}
            </select>
          </Field>
          <Field label="Date"><input type="date" className="sl-input" value={form.date} onChange={(e) => set('date', e.target.value)} /></Field>
          <Field label="Restaurant (Optional)">
            <select className="sl-select" value={form.restaurant} onChange={(e) => set('restaurant', e.target.value)}>
              <option value="">Select Restaurant</option>
              <option value="__add_new__">+ Add New Restaurant</option>
              {RESTAURANTS.map((r) => <option key={r}>{r}</option>)}
            </select>
          </Field>
          <Field label="Shop (Optional)">
            <select className="sl-select" value={form.shop} onChange={(e) => set('shop', e.target.value)}>
              <option value="">Select Shop</option>
              {SHOPS.map((r) => <option key={r}>{r}</option>)}
            </select>
          </Field>
        </div>
        <Field label="Description" className="mt-4"><textarea rows={2} className="sl-input" placeholder="Enter description" value={form.description} onChange={(e) => set('description', e.target.value)} /></Field>

        <div className="mt-4 flex items-center justify-between rounded-xl border border-[#e4e7ec] bg-[#f6f7f9] px-4 py-3">
          <div><div className="text-[0.9rem] font-semibold">💵 Paid in Cash</div><div className="text-[0.75rem] text-[#6b7080]">Mark this expense as paid with physical cash</div></div>
          <Toggle on={form.cash} onChange={(v) => set('cash', v)} onLabel="Cash" color="#16a34a" />
        </div>
        <div className="mt-3 flex items-center justify-between rounded-xl border border-[#e4e7ec] bg-[#f6f7f9] px-4 py-3">
          <div><div className="text-[0.9rem] font-semibold">⭐ Highlight</div><div className="text-[0.75rem] text-[#6b7080]">Highlight this expense in the list</div></div>
          <Toggle on={form.highlighted} onChange={(v) => set('highlighted', v)} color="#f59e0b" />
        </div>

        <div className="mt-3 rounded-2xl border border-[#fde68a] bg-[#fffbeb]/70 p-4">
          <div className="flex items-center justify-between gap-3">
            <div><div className="text-[0.95rem] font-bold">🧾 Apply Taxes</div><div className="text-[0.75rem] text-[#6b7080]">Configure multiple taxes (inclusive and exclusive rates like 8% excl, 7% incl, 10% excl)</div></div>
            <Toggle on={form.applyTax} onChange={(v) => set('applyTax', v)} color="#f59e0b" />
          </div>
          {form.applyTax && (
            <>
              <div className="mt-4 space-y-3">
                {taxes.map((t, i) => (
                  <div key={t.id} className="grid items-end gap-3 rounded-xl border border-[#e4e7ec] bg-white p-3 sm:grid-cols-[1fr_1fr_1.2fr_auto]">
                    <Field label="Tax Name"><input className="sl-input !h-10" value={t.name} placeholder={`e.g. Tax ${i + 1}`} onChange={(e) => upd(t.id, 'name', e.target.value)} /></Field>
                    <Field label="Rate (%)">
                      <select className="sl-select !h-10" value={t.rate} onChange={(e) => upd(t.id, 'rate', e.target.value)}>
                        <option value="8">8.00% (Reduced)</option><option value="10">10.00% (Standard)</option><option value="7">7.00%</option>
                      </select>
                    </Field>
                    <Field label="Category">
                      <div className="flex h-10 overflow-hidden rounded-xl border border-[#e4e7ec]">
                        {['exclusive', 'inclusive'].map((c) => (
                          <button type="button" key={c} onClick={() => upd(t.id, 'category', c)} className={`flex-1 text-[12px] font-bold capitalize ${t.category === c ? 'bg-[#18181c] text-[#D7F24B]' : 'bg-white text-[#475569]'}`}>{c}</button>
                        ))}
                      </div>
                    </Field>
                    <button type="button" title="Remove this tax" disabled={taxes.length === 1} onClick={() => setTaxes((l) => l.filter((x) => x.id !== t.id))} className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#ffe4e6] text-[#be123c] disabled:opacity-40"><Trash2 size={15} /></button>
                  </div>
                ))}
              </div>
              <button type="button" onClick={() => setTaxes((l) => [...l, { id: Date.now(), name: `Tax ${l.length + 1}`, rate: '8', category: 'inclusive' }])} className="mt-3 inline-flex items-center gap-1 text-[0.82rem] font-bold text-[#b45309]"><Plus size={14} /> Add another tax</button>
              <div className="mt-3 rounded-xl border border-dashed border-[#fcd34d] bg-white p-3">
                <div className="text-[0.72rem] font-bold text-[#6b7080]">Applied Taxes Breakdown:</div>
                {calc.lines.length === 0 && <div className="mt-1 text-[0.8rem] text-[#94a3b8]">Enter an amount to see the breakdown</div>}
                {calc.lines.map((l) => (
                  <div key={l.id} className="mt-1 flex justify-between text-[0.8rem]"><span>{l.name}: {l.rate}% {l.category === 'inclusive' ? 'Inclusive' : 'Exclusive'}</span><b>{yen(l.amount)}</b></div>
                ))}
                <div className="mt-2 grid grid-cols-3 gap-2 border-t border-[#fde68a] pt-2 text-[0.8rem]">
                  <div>Base<div className="font-bold">{yen(calc.base)}</div></div>
                  <div>Tax<div className="font-bold text-[#b45309]">{yen(calc.tax)}</div></div>
                  <div>Total<div className="font-bold">{yen(calc.total)}</div></div>
                </div>
              </div>
            </>
          )}
        </div>

        <div className="mt-4 rounded-2xl border border-[#e4e7ec] bg-white/90 p-4">
          <h4 className="m-0 mb-3 text-[0.95rem] font-bold">Link Transaction (Optional)</h4>
          <Field label="Company Account">
            <select className="sl-select" value={account} onChange={(e) => { setAccount(e.target.value); setTx(null); }}>
              <option value="">Select Account</option>
              {ACCOUNTS.map((a) => <option key={a.id} value={a.id}>{a.bank} - {a.number}</option>)}
            </select>
          </Field>
          {account && !tx && (
            <div className="mt-3 space-y-2">
              {TRANSACTIONS.filter((t) => t.account === Number(account) && t.withdraw).slice(0, 4).map((t) => (
                <button type="button" key={t.id} onClick={() => setTx(t)} className="flex w-full justify-between rounded-xl border border-[#e4e7ec] bg-white px-3 py-2 text-left text-[0.8rem] hover:border-[#f59e0b]">
                  <span>{t.date} · <b>{t.desc}</b></span><span className="font-bold text-[#be123c]">-{yen(t.withdraw)}</span>
                </button>
              ))}
            </div>
          )}
          {tx && (
            <div className="mt-3 rounded-xl border-2 border-[#fcd34d] bg-[#fffbeb] p-3 text-[0.82rem]">
              <div className="font-bold">Selected Transaction</div>{tx.date} · {tx.desc} · Withdraw {yen(tx.withdraw)}
              <div className="mt-2"><button type="button" onClick={() => setForm((f) => ({ ...f, amount: String(tx.withdraw) }))} className="rounded-lg bg-white px-2 py-1 text-[0.75rem] font-semibold">Apply amount to expense</button></div>
            </div>
          )}
        </div>

        <div className="mt-6 flex justify-end gap-3">
          <Btn variant="secondary" onClick={onClose}>Cancel</Btn>
          <button type="submit" className="h-11 rounded-xl bg-[#18181c] px-5 text-[0.875rem] font-semibold text-white hover:bg-[#D7F24B] hover:text-[#18181c]">Add Expense</button>
        </div>
      </form>
    </Modal>
  );
}

function BulkImportModal({ open, onClose }) {
  const [stage, setStage] = useState('form');
  const [file, setFile] = useState('');
  const close = () => { onClose(); setTimeout(() => { setStage('form'); setFile(''); }, 200); };
  const results = [
    { label: 'Rows in file', value: 86, icon: Rows3, c: 'bg-[#f1f5f9] text-[#334155]' },
    { label: 'Expenses created', value: 61, icon: Receipt, c: 'bg-[#dcfce7] text-[#15803d]' },
    { label: 'Expenses already existing', value: 4, icon: Copy, c: 'bg-[#fef3c7] text-[#b45309]' },
    { label: 'Transactions created', value: 82, icon: ArrowLeftRight, c: 'bg-[#e0f2fe] text-[#0369a1]' },
    { label: 'Transactions already existing', value: 4, icon: Copy, c: 'bg-[#ede9fe] text-[#6d28d9]' },
    { label: 'Deposit rows (no expense)', value: 21, icon: Landmark, c: 'bg-[#f1f5f9] text-[#334155]' },
  ];
  return (
    <Modal open={open} onClose={close} width={720}>
      <FormHero
        compact
        tone="green"
        icon={UploadCloud}
        eyebrow={stage === 'running' ? 'In progress' : stage === 'done' ? 'Import result' : 'Excel upload'}
        title={stage === 'done' ? 'Import Summary' : 'Bulk Import Expenses & Transactions'}
        subtitle={stage === 'done' ? 'bank-statement-nov-2026.xlsx was imported in one database transaction.' : 'Upload a bank statement in Excel. Withdraw rows become expenses, deposits become transactions.'}
        onClose={close}
      />
      <div className="p-6">
        {stage === 'form' && (
          <>
            <div className="rounded-2xl border border-[#bbf7d0] bg-[#f0fdf4] p-4 text-[0.82rem] text-[#334155]">
              <div className="mb-1.5 font-semibold text-[#1e293b]">Excel columns (all required):</div>
              <div className="mb-2 font-mono text-[11.5px] text-[#15803d]">Date, Transaction ID, Withdraw Amount, Deposit Amount, Balance, Description, Notes, Title, Category, Tax Way, Tax Rate</div>
              <ul className="m-0 list-disc space-y-0.5 pl-5">
                <li>Each row needs either a Withdraw Amount or a Deposit Amount, not both.</li>
                <li>Balance is the account balance after the row, as shown on the bank statement. It is saved as-is.</li>
                <li>Withdraw rows create a transaction and an expense. Tax Way is Inclusive or Exclusive.</li>
                <li>The whole file is checked first. If any row is wrong, nothing is imported.</li>
              </ul>
            </div>
            <div className="mt-4 grid gap-4 sm:grid-cols-2">
              <Field label={<>Company Account <span className="text-red-500">*</span></>}>
                <select className="sl-select" defaultValue="1">{ACCOUNTS.map((a) => <option key={a.id} value={a.id}>{a.bank} - {a.number}</option>)}</select>
              </Field>
              <Field label={<>Excel File (.xlsx) <span className="text-red-500">*</span></>}>
                <button type="button" onClick={() => setFile('bank-statement-nov-2026.xlsx')} className="flex h-11 w-full items-center gap-2 rounded-xl border-2 border-dashed border-[#86efac] bg-white px-3 text-left text-[0.84rem] text-[#15803d]">
                  <FileSpreadsheet size={16} /> {file || 'Choose file...'}
                </button>
              </Field>
            </div>
            <div className="mt-6 flex justify-end gap-3">
              <Btn variant="secondary" onClick={close}>Cancel</Btn>
              <Btn disabled={!file} onClick={() => { setStage('running'); setTimeout(() => setStage('done'), 1400); }}><UploadCloud size={16} /> Validate &amp; Import</Btn>
            </div>
          </>
        )}
        {stage === 'running' && (
          <div className="py-8 text-center">
            <div className="mx-auto mb-4 h-2 w-full max-w-[420px] overflow-hidden rounded-full bg-[#e2e8f0]"><div className="h-full w-2/3 animate-pulse rounded-full bg-gradient-to-r from-[#D7F24B] to-[#10b981]" /></div>
            <div className="font-semibold">Importing 86 rows…</div>
            <p className="text-[0.82rem] text-[#6b7080]">You can close this window and keep working. The import continues in the background and its result appears on the Bulk Import button.</p>
          </div>
        )}
        {stage === 'done' && (
          <>
            <div className="mb-4 flex items-center justify-between rounded-xl border border-[#e4e7ec] bg-white px-4 py-3 text-[0.85rem]">
              <span className="flex items-center gap-2 font-semibold"><FileSpreadsheet size={16} className="text-[#16a34a]" /> bank-statement-nov-2026.xlsx</span>
              <span className="flex items-center gap-1 text-[12px] font-bold text-[#15803d]"><CheckCircle2 size={13} /> Completed</span>
            </div>
            <div className="grid gap-3 sm:grid-cols-3">
              {results.map((r) => {
                const I = r.icon;
                return (
                  <div key={r.label} className="flex items-center gap-3 rounded-2xl border border-[#e4e7ec] bg-white p-3">
                    <span className={`flex h-10 w-10 items-center justify-center rounded-xl ${r.c}`}><I size={18} /></span>
                    <div><div className="text-[1.2rem] font-[800]">{r.value}</div><div className="text-[0.72rem] text-[#6b7080]">{r.label}</div></div>
                  </div>
                );
              })}
            </div>
            <div className="mt-4 rounded-xl bg-[#fffbeb] px-4 py-3 text-[0.82rem]"><b>New categories created:</b> Port Charges, Insurance</div>
            <div className="mt-6 flex justify-end gap-3">
              <Btn variant="secondary" onClick={() => { setStage('form'); setFile(''); }}>Import another file</Btn>
              <Btn onClick={close}>Done</Btn>
            </div>
          </>
        )}
      </div>
    </Modal>
  );
}

export default function Expenses() {
  const toast = useDemoToast();
  const [rows, setRows] = useState(EXPENSES);
  const [q, setQ] = useState('');
  const [cat, setCat] = useState('');
  const [cash, setCash] = useState('');
  const [taxType, setTaxType] = useState('');
  const [month, setMonth] = useState('');
  const [showAdd, setShowAdd] = useState(false);
  const [showImport, setShowImport] = useState(false);
  const [deleting, setDeleting] = useState(null);

  const list = rows.filter((e) => {
    const t = expenseTax(e);
    return (!q || `${e.title} ${e.description} ${e.category}`.toLowerCase().includes(q.toLowerCase()))
      && (!cat || e.category === cat) && (!cash || String(e.cash) === cash) && (!taxType || t.kind === taxType)
      && (!month || Number(e.date.slice(5, 7)) === Number(month));
  });

  const stats = [
    { label: 'Total Expenses', value: 318, icon: Receipt, color: 'blue', subtext: 'Recorded expenditures' },
    { label: 'Base Amount', value: 6248300, isCurrency: true, icon: Wallet, color: 'amber', subtext: 'Tax: ¥571,480' },
    { label: 'Grand Total', value: 6819780, isCurrency: true, icon: BadgeDollarSign, color: 'emerald', subtext: 'Net expenditure + tax' },
    { label: 'Cash vs Bank', value: 842350, isCurrency: true, icon: Landmark, color: 'purple', subtext: 'Bank: ¥5,977,430' },
    { label: 'Duplicate Expenses', value: 4, icon: Copy, color: 'rose', subtext: '2 groups · click to review', onClick: () => toast('2 duplicate groups found: review opens here', 'info') },
  ];

  return (
    <div>
      <PageHeader
        title="Expenses"
        subtitle="Track corporate expenditures, tax components, cash vs. bank payments, and receipts"
        actions={(
          <>
            <Btn variant="secondary" onClick={() => toast('expenses-2026.xlsx exported')}><FileSpreadsheet size={16} color="#16a34a" /> Export XLSX</Btn>
            <Btn variant="secondary" onClick={() => toast('expenses-2026.pdf exported')}><FileDown size={16} color="#dc2626" /> Export PDF</Btn>
            <Btn variant="secondary" onClick={() => setShowImport(true)}><UploadCloud size={16} color="#15803d" /> Bulk Import</Btn>
            <Btn onClick={() => setShowAdd(true)} className="min-w-[180px]"><Plus size={16} /> Add Expense</Btn>
          </>
        )}
      />
      <StatCards items={stats} />

      <Section>
        <Filters>
          <div className="relative min-w-[240px] flex-1">
            <Search size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[#94a3b8]" />
            <input className="sl-input !pl-10" placeholder="Search title, description, category..." value={q} onChange={(e) => setQ(e.target.value)} />
          </div>
          <select className="sl-select !w-[170px]" value={cat} onChange={(e) => setCat(e.target.value)}>
            <option value="">All Categories</option>{EXPENSE_CATEGORIES.map((c) => <option key={c.id}>{c.name}</option>)}
          </select>
          <select className="sl-select !w-[120px]" defaultValue="2026"><option value="">All Years</option><option>2026</option><option>2025</option></select>
          <select className="sl-select !w-[140px]" value={month} onChange={(e) => setMonth(e.target.value)}>
            <option value="">All Months</option>{MONTHS.map((m, i) => <option key={m} value={i + 1}>{m}</option>)}
          </select>
          <select className="sl-select !w-[170px]" value={cash} onChange={(e) => setCash(e.target.value)}>
            <option value="">All Payments</option><option value="true">💵 Cash Only</option><option value="false">Non-Cash / Bank</option>
          </select>
          <select className="sl-select !w-[160px]" value={taxType} onChange={(e) => setTaxType(e.target.value)}>
            <option value="">All Tax Types</option><option value="exclusive">🏷️ Tax Exclusive</option><option value="inclusive">🧾 Tax Inclusive</option><option value="mixed">⚡ Tax Mixed</option><option value="none">🚫 No Tax</option>
          </select>
          <Btn variant="secondary" onClick={() => { setQ(''); setCat(''); setCash(''); setTaxType(''); setMonth(''); }}>Clear</Btn>
        </Filters>

        <TableWrap>
          <table className="sl-table sl-first-center sl-compact">
            <thead><tr><th>Sr</th><th>Date</th><th>Title</th><th>Category</th><th>Shop</th><th className="hidden 2xl:table-cell">Description</th><th>Payment / Transaction</th><th style={{ minWidth: 140 }}>Amount</th><th style={{ width: 60 }}>Actions</th></tr></thead>
            <tbody>
              {list.length === 0 && <tr><td colSpan={9} className="!py-14 text-center text-[#6b7080]">No expenses found</td></tr>}
              {list.map((e, i) => {
                const t = expenseTax(e);
                return (
                  <tr key={e.id} className={e.highlighted ? 'sl-hl' : ''}>
                    <td><div className="flex items-center justify-center gap-1"><button onClick={() => setRows((r) => r.map((x) => (x.id === e.id ? { ...x, highlighted: !x.highlighted } : x)))}><Star size={13} className={e.highlighted ? 'fill-[#f59e0b] text-[#f59e0b]' : 'text-[#cbd5e1]'} /></button>{i + 1}</div></td>
                    <td className="whitespace-nowrap">{e.date}</td>
                    <td className="min-w-[150px] font-semibold">{e.title}</td>
                    <td><span className="whitespace-nowrap rounded-md bg-[#fef3c7] px-2 py-[2px] text-[12px] font-semibold text-[#92400e]">{e.category}</span></td>
                    <td className="min-w-[120px]">{e.shop || e.restaurant || <span className="text-[#94a3b8]">—</span>}</td>
                    <td className="hidden max-w-[150px] truncate text-[#6b7080] 2xl:table-cell">{e.description || '—'}</td>
                    <td>
                      {e.cash && <span className="rounded-md bg-[#dcfce7] px-2 py-[2px] text-[11px] font-bold text-[#15803d]">💵 Cash</span>}
                      {e.tx && <span className="rounded-md bg-[#e0f2fe] px-2 py-[2px] font-mono text-[11px] font-bold text-[#0369a1]">🏦 {e.tx}</span>}
                      {!e.cash && !e.tx && <span className="text-[#94a3b8]">—</span>}
                    </td>
                    <td>
                      <div className="font-bold tabular-nums">{yen(t.total)}</div>
                      <div className="mt-1 flex flex-wrap gap-1">
                        {e.taxes.length === 0 ? <TaxChip kind="none" /> : e.taxes.map((x, k) => <TaxChip key={k} kind={x.category} label={`${x.rate}% ${x.category === 'inclusive' ? 'incl' : 'excl'}`} />)}
                      </div>
                      <div className="whitespace-nowrap text-[11px] text-[#6b7080]">Base {yen(t.base)} · Tax {yen(t.tax)}</div>
                    </td>
                    <td>
                      <RowMenu items={[
                        { label: '✏️ Edit', onClick: () => setShowAdd(true) },
                        { label: e.highlighted ? '☆ Remove Highlight' : '⭐ Highlight', onClick: () => setRows((r) => r.map((x) => (x.id === e.id ? { ...x, highlighted: !x.highlighted } : x))) },
                        { label: '📄 Export PDF', onClick: () => toast(`Receipt for "${e.title}" exported`) },
                        { label: '🗑️ Delete', danger: true, onClick: () => setDeleting(e) },
                      ]}
                      />
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </TableWrap>
        <Pagination total={318} />
      </Section>

      <Section title="Categories" action={<Btn onClick={() => toast('Category form opens here', 'info')}>Add Category</Btn>}>
        <TableWrap>
          <table className="sl-table sl-first-center">
            <thead><tr><th>Sr</th><th>Category</th><th>Description</th><th style={{ width: 60 }}>Actions</th></tr></thead>
            <tbody>
              {EXPENSE_CATEGORIES.map((c, i) => (
                <tr key={c.id}>
                  <td>{i + 1}</td><td className="font-semibold">{c.name}</td><td className="text-[#6b7080]">{c.description}</td>
                  <td><RowMenu items={[{ label: '✏️ Edit' }, { label: '🗑️ Delete', danger: true }]} /></td>
                </tr>
              ))}
            </tbody>
          </table>
        </TableWrap>
      </Section>

      <ExpenseModal
        open={showAdd}
        onClose={() => setShowAdd(false)}
        onSave={(f) => {
          setRows((r) => [{
            id: 319 + r.length, date: f.date, title: f.title, category: f.category, amount: Number(f.amount), description: f.description, shop: f.shop, restaurant: f.restaurant === '__add_new__' ? '' : f.restaurant,
            cash: f.cash, highlighted: f.highlighted, taxes: f.applyTax ? f.taxes.map((t) => ({ name: t.name, rate: Number(t.rate), category: t.category })) : [], tx: '',
          }, ...r]);
          setShowAdd(false);
          toast('Expense added successfully');
        }}
      />
      <BulkImportModal open={showImport} onClose={() => setShowImport(false)} />
      <ConfirmDelete open={!!deleting} onClose={() => setDeleting(null)} title="Delete Expense" message={`Are you sure you want to delete "${deleting?.title}"? This action cannot be undone.`} onConfirm={() => { setRows((r) => r.filter((x) => x.id !== deleting.id)); toast('Expense deleted'); }} />
    </div>
  );
}

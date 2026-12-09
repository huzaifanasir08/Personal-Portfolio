import React, { useState } from 'react';
import { CalendarRange, Download, FileSpreadsheet, FileText, Plus, RefreshCw, Save } from 'lucide-react';
import { useDemoToast } from '../../kit';
import { Btn, Field, PageHeader, Section, yen } from '../ui';
import { COMPANY } from '../data';

const TABS = [
  ['year', 'Fiscal year'], ['company', 'Company'], ['inputs', 'Balances & adjustments'], ['tax', 'Tax settings'], ['assets', 'Fixed assets'], ['preview', 'Preview & PDF'],
];

const YEARS = [
  { id: 3, term: 3, start: '2025-04-01', end: '2026-03-31', status: 'final' },
  { id: 4, term: 4, start: '2026-04-01', end: '2027-03-31', status: 'draft' },
];

const READINESS = [
  { s: 'ok', title: 'Company details complete', detail: 'Legal names, corporate number, tax office and representative are filled in.' },
  { s: 'ok', title: 'Sales and purchases linked', detail: '142 invoices and 318 expenses fall inside this fiscal year.' },
  { s: 'check', title: 'Closing inventory', detail: '3 cars bought but not recorded as sold. Confirm the closing inventory value.', tab: 'inputs' },
  { s: 'check', title: 'Entertainment expenses', detail: 'Business meals were auto-summed from Meals & Entertainment. Check against receipts.', tab: 'tax' },
  { s: 'todo', title: 'Interim consumption tax paid', detail: 'Enter the interim national and local consumption tax already paid.', tab: 'tax' },
];

const ASSETS = [
  { name: 'Car carrier trailer', cat: 'Vehicle', acq: '2023-06-12', cost: 2400000, method: 'Straight-line', life: 4, open: 1350000 },
  { name: 'Yard office prefab', cat: 'Building', acq: '2022-04-01', cost: 3800000, method: 'Straight-line', life: 15, open: 3040000 },
  { name: 'Diagnostic scanner', cat: 'Tools, furniture & fixtures', acq: '2025-09-03', cost: 280000, method: 'Lump-sum write-off', life: 3, open: 280000 },
];

function Card({ title, right, children }) {
  return (
    <div className="mb-5 rounded-[22px] border border-[#e4e7ec] bg-white/90 p-5 sm:p-6">
      <div className="mb-4 flex flex-wrap items-center justify-between gap-2"><h3 className="m-0 text-[1.05rem] font-bold">{title}</h3>{right}</div>
      {children}
    </div>
  );
}

function AutoField({ label, value }) {
  const [v, setV] = useState('');
  return (
    <Field label={<span className="flex items-center justify-between">{label}{v === '' ? <span className="rounded bg-[#ecfccb] px-1.5 text-[10px] font-bold text-[#3f6212]">Auto-calculated</span> : <button type="button" onClick={() => setV('')} className="text-[10px] font-bold text-[#be123c]">Reset</button>}</span>}>
      <input type="number" className={`sl-input ${v === '' ? '!border-dashed !bg-[#f7fee7]' : ''}`} placeholder={value.toLocaleString('en-US')} value={v} onChange={(e) => setV(e.target.value)} />
    </Field>
  );
}

export default function FinancialStatements() {
  const toast = useDemoToast();
  const [tab, setTab] = useState('preview');
  const [mode, setMode] = useState('full');
  const [parts, setParts] = useState(['kessan', 'shohizei', 'hojinzei', 'schedules', 'chihozei', 'other']);
  const save = () => toast('Inputs saved');

  return (
    <div>
      <PageHeader title="Financial Statements" subtitle="Financial statements, consumption tax, corporate tax and local taxes. English and Japanese PDFs, full or simple" />
      <Section>
        <div className="mb-5 flex flex-wrap items-center gap-3">
          <CalendarRange size={18} className="text-[#4338ca]" />
          <select className="sl-select !w-[340px]" defaultValue={3}>
            {YEARS.map((y) => <option key={y.id} value={y.id}>Term {y.term}: {y.start} - {y.end}</option>)}
          </select>
          <span className="rounded-full bg-[#dcfce7] px-3 py-1 text-[12px] font-bold text-[#15803d]">Final</span>
        </div>
        <div className="sl-scroll mb-6 flex gap-1 overflow-x-auto rounded-2xl bg-[#f1f5f9] p-1">
          {TABS.map(([k, l]) => (
            <button key={k} onClick={() => setTab(k)} className={`whitespace-nowrap rounded-xl px-4 py-2.5 text-[0.84rem] font-bold ${tab === k ? 'bg-[#18181c] text-[#D7F24B] shadow' : 'text-[#475569] hover:bg-white'}`}>{l}</button>
          ))}
        </div>

        {tab === 'year' && (
          <>
            <Card title="New fiscal year">
              <div className="grid gap-4 sm:grid-cols-4">
                <Field label="Term no."><input className="sl-input" defaultValue={5} /></Field>
                <Field label="Start date"><input type="date" className="sl-input" defaultValue="2027-04-01" /></Field>
                <Field label="End date"><input type="date" className="sl-input" defaultValue="2028-03-31" /></Field>
                <div className="flex items-end"><Btn onClick={() => toast('Fiscal year created')}><Plus size={16} /> Create</Btn></div>
              </div>
            </Card>
            <Card title="Start next term" right={<Btn variant="secondary" onClick={() => toast('Term 5 created with balances carried forward')}>Start next term</Btn>}>
              <p className="m-0 text-[0.85rem] text-[#6b7080]">Starting the next term copies capital, retained earnings, inventory, balance-sheet items, fixed assets and losses carried forward from this term&apos;s closing figures.</p>
            </Card>
          </>
        )}

        {tab === 'company' && (
          <Card title="Company details" right={<Btn onClick={save}><Save size={16} /> Save</Btn>}>
            <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
              {[
                ['Legal name (Japanese)', '株式会社サクラオートトレード'], ['Legal name (English)', COMPANY.name], ['Legal name (kana)', 'サクラオートトレード'],
                ['Representative (Japanese)', '佐藤 健二'], ['Representative (English)', 'Kenji Sato'], ['Corporate number (13 digits)', '0000000000000'],
                ['Capital (¥)', '5,000,000'], ['Address (English)', COMPANY.address], ['Phone', COMPANY.phone], ['Tax office', 'Yokohama-Naka'],
                ['Business description', 'Used vehicle export and auction trading'], ['Tax accountant name', 'Example Tax Office'],
              ].map(([l, v]) => <Field key={l} label={l}><input className="sl-input" defaultValue={v} /></Field>)}
            </div>
            <h4 className="mb-2 mt-6 text-[0.92rem] font-bold">Offices (for local tax allocation)</h4>
            <div className="rounded-xl border border-[#e4e7ec] bg-[#f8fafc] p-3 text-[0.84rem]">Head office · Kanagawa / Yokohama · 6 employees · 12 months</div>
            <h4 className="mb-2 mt-5 text-[0.92rem] font-bold">Shareholders / members (family-company test)</h4>
            <div className="rounded-xl border border-[#e4e7ec] bg-[#f8fafc] p-3 text-[0.84rem]">Kenji Sato · Representative · 70 shares &nbsp;|&nbsp; Yui Nakamura · Director · 30 shares</div>
          </Card>
        )}

        {tab === 'inputs' && (
          <>
            <Card title="Figures derived from your data" right={<Btn onClick={save}><Save size={16} /> Save inputs</Btn>}>
              <p className="mb-4 mt-0 text-[0.84rem] text-[#6b7080]">Each field shows the calculated value. Type a different number to override it, or reset to go back to the auto value.</p>
              <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
                <AutoField label="Sales" value={53169900} />
                <AutoField label="Merchandise purchases" value={29004700} />
                <AutoField label="Cash & deposits" value={49726700} />
                <AutoField label="Opening inventory" value={4120000} />
                <AutoField label="Closing inventory" value={3310000} />
                <AutoField label="Opening retained earnings" value={12840000} />
              </div>
            </Card>
            <Card title="Cars bought but not recorded as sold (reference for closing inventory)">
              <div className="sl-scroll overflow-x-auto">
                <table className="sl-table">
                  <thead><tr><th>Car</th><th>Chassis</th><th>Bought</th><th>Cost excl. tax</th><th>Invoice total</th></tr></thead>
                  <tbody>
                    {[['Toyota - Land Cruiser Prado', 'TRJ150-0119902', '2026-03-12', 2780000, 3105800], ['Honda - Vezel', 'RU3-1205543', '2026-03-20', 980000, 1112620], ['Daihatsu - Tanto', 'LA650S-0045112', '2026-03-27', 760000, 870620]].map((r) => (
                      <tr key={r[1]}><td className="font-semibold">{r[0]}</td><td className="font-mono text-[12.5px]">{r[1]}</td><td>{r[2]}</td><td>{yen(r[3])}</td><td>{yen(r[4])}</td></tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </Card>
          </>
        )}

        {tab === 'tax' && (
          <>
            <Card title="Consumption tax">
              <p className="mb-4 mt-0 text-[0.84rem] text-[#6b7080]">Fields marked auto are estimated from your sales, purchases, expenses and fixed assets. Type a number to override.</p>
              <div className="grid gap-4 sm:grid-cols-3">
                <AutoField label="Non-taxable sales" value={41220000} />
                <Field label="Interim consumption tax paid"><input className="sl-input" placeholder="0" /></Field>
                <Field label="Interim local consumption tax paid"><input className="sl-input" placeholder="0" /></Field>
              </div>
            </Card>
            <Card title="Corporate tax">
              <div className="grid gap-4 sm:grid-cols-3">
                <AutoField label="Entertainment expenses" value={486300} />
                <Field label="Of which business meals"><input className="sl-input" defaultValue="212400" /></Field>
                <Field label="Withholding tax credit"><input className="sl-input" placeholder="0" /></Field>
              </div>
              <div className="mt-4 rounded-xl border border-[#e4e7ec] bg-[#f8fafc] p-3 text-[0.84rem]"><b>Prior-year losses carried forward:</b> FY2024 · ¥0</div>
            </Card>
            <Card title="Local taxes">
              <div className="grid gap-4 sm:grid-cols-4">
                {[['Prefecture', 'Kanagawa'], ['Municipality', 'Yokohama'], ['Employees', '6'], ['Months (per-capita levy)', '12'], ['Prefectural per-capita levy / yr', '20000'], ['Municipal per-capita levy / yr', '60000'], ['Prefectural corporate-tax rate %', '1.8'], ['Municipal corporate-tax rate %', '8.4']].map(([l, v]) => (
                  <Field key={l} label={l}><input className="sl-input" defaultValue={v} /></Field>
                ))}
              </div>
            </Card>
          </>
        )}

        {tab === 'assets' && (
          <Card title="Fixed assets & deferred assets">
            <p className="mb-4 mt-0 text-[0.84rem] text-[#6b7080]">Assets acquired in this fiscal year start at their cost. For older assets enter the book value at the start of the year.</p>
            <div className="sl-scroll overflow-x-auto">
              <table className="sl-table">
                <thead><tr><th>Name</th><th>Category</th><th>Acquired</th><th>Cost</th><th>Method</th><th>Life (yrs)</th><th>Opening book value</th><th /></tr></thead>
                <tbody>
                  {ASSETS.map((a) => (
                    <tr key={a.name}><td className="font-semibold">{a.name}</td><td>{a.cat}</td><td>{a.acq}</td><td>{yen(a.cost)}</td><td>{a.method}</td><td>{a.life}</td><td>{yen(a.open)}</td><td><button className="text-[12px] font-bold text-[#be123c]">Remove</button></td></tr>
                  ))}
                </tbody>
              </table>
            </div>
            <div className="mt-4 grid gap-3 sm:grid-cols-3 xl:grid-cols-7">
              <input className="sl-input" placeholder="Name" />
              <select className="sl-select"><option>Building</option><option>Tools, furniture &amp; fixtures</option><option>Vehicle</option><option>Other tangible</option><option>Deferred asset</option></select>
              <input type="date" className="sl-input" />
              <input className="sl-input" placeholder="Cost" />
              <select className="sl-select"><option>Straight-line</option><option>200% declining</option><option>Lump-sum write-off</option><option>No depreciation</option></select>
              <input className="sl-input" placeholder="Useful life (yrs)" />
              <Btn onClick={() => toast('Asset added')}><Plus size={16} /> Add asset</Btn>
            </div>
          </Card>
        )}

        {tab === 'preview' && (
          <div className="grid gap-5 xl:grid-cols-2">
            <div>
              <Card title="Readiness checklist" right={<span className="text-[0.8rem] text-[#6b7080]">1 to do, 2 to check</span>}>
                <p className="mb-3 mt-0 text-[0.82rem] text-[#6b7080]">Fix the items marked To do, then confirm the ones marked Check against your records.</p>
                <ul className="m-0 list-none space-y-2 p-0">
                  {READINESS.map((r) => (
                    <li key={r.title} className="flex items-start gap-3 rounded-xl border border-[#e4e7ec] bg-white px-3 py-2.5">
                      <span className={`mt-0.5 shrink-0 rounded-md px-2 py-[2px] text-[11px] font-[800] ${r.s === 'ok' ? 'bg-[#dcfce7] text-[#15803d]' : r.s === 'check' ? 'bg-[#fef3c7] text-[#b45309]' : 'bg-[#ffe4e6] text-[#be123c]'}`}>{r.s === 'ok' ? 'OK' : r.s === 'check' ? 'Check' : 'To do'}</span>
                      <div className="flex-1 text-[0.84rem]"><strong>{r.title}</strong><div className="text-[0.78rem] text-[#6b7080]">{r.detail}</div></div>
                      {r.s !== 'ok' && <button onClick={() => setTab(r.tab)} className="rounded-lg border border-[#e4e7ec] px-2.5 py-1 text-[0.75rem] font-semibold">Open</button>}
                    </li>
                  ))}
                </ul>
              </Card>
              <Card title="Download PDF / Excel">
                <p className="mb-4 mt-0 text-[0.82rem] text-[#6b7080]">Each language is a separate file. Excel has one sheet per form with amounts as numbers. Save your inputs first.</p>
                <strong className="text-[0.85rem]">Style</strong>
                <div className="mb-3 mt-1 space-y-1 text-[0.84rem]">
                  {[['full', 'Full — one form per page, like the official layout'], ['simple', 'Simple — condensed, empty lines removed']].map(([k, l]) => (
                    <label key={k} className="flex cursor-pointer items-center gap-2"><input type="radio" checked={mode === k} onChange={() => setMode(k)} className="accent-[#18181c]" /> {l}</label>
                  ))}
                </div>
                <strong className="text-[0.85rem]">Sections</strong>
                <div className="mt-1 grid gap-1 text-[0.84rem] sm:grid-cols-2">
                  {[['kessan', 'Financial statements'], ['shohizei', 'Consumption tax'], ['hojinzei', 'Corporate tax'], ['schedules', 'Account schedules & depreciation'], ['chihozei', 'Local taxes'], ['other', 'Business overview, payments, next year']].map(([k, l]) => (
                    <label key={k} className="flex cursor-pointer items-center gap-2"><input type="checkbox" checked={parts.includes(k)} onChange={() => setParts((p) => (p.includes(k) ? p.filter((x) => x !== k) : [...p, k]))} className="accent-[#18181c]" /> {l}</label>
                  ))}
                </div>
                <div className="mt-4 flex flex-wrap gap-2">
                  <Btn onClick={() => toast('English PDF package generated')}><Download size={15} /> English PDF</Btn>
                  <Btn onClick={() => toast('Japanese PDF package generated')}><FileText size={15} /> Japanese PDF</Btn>
                  <Btn variant="secondary" onClick={() => toast('English Excel generated')}><FileSpreadsheet size={15} color="#16a34a" /> English Excel</Btn>
                  <Btn variant="secondary" onClick={() => toast('Japanese Excel generated')}><FileSpreadsheet size={15} color="#16a34a" /> Japanese Excel</Btn>
                </div>
              </Card>
            </div>
            <Card title="Preview" right={<Btn variant="secondary" className="!h-9" onClick={() => toast('Preview recalculated', 'info')}><RefreshCw size={14} /> Refresh</Btn>}>
              <div className="mb-3 rounded-xl border border-[#fde68a] bg-[#fffbeb] px-3 py-2 text-[0.8rem] text-[#92400e]">Export sales are zero-rated: a consumption tax refund is expected for this term.</div>
              <table className="w-full text-[0.86rem]">
                <tbody>
                  {[
                    ['Sales', 53169900, 'from app data'], ['Gross profit', 23355200], ['Operating income', 10458900], ['Net income', 7642300],
                    ['Total assets', 68410200], ['Total liabilities', 21877900], ['Net assets', 46532300],
                    ['Consumption tax total (payable +, refund -)', -2486400], ['Taxable income / loss', 10120400], ['Corporate tax', 1518060],
                    ['Loss carried forward', 0], ['Local per-capita levies', 70000],
                  ].map(([l, v, src]) => (
                    <tr key={l} className="border-b border-dashed border-[#e4e7ec]">
                      <td className="py-2.5">{l}</td>
                      <td className={`py-2.5 text-right font-bold tabular-nums ${v < 0 ? 'text-[#be123c]' : ''}`}>¥ {v.toLocaleString('en-US')}</td>
                      <td className="py-2.5 pl-3 text-[0.72rem] text-[#94a3b8]">{src || ''}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </Card>
          </div>
        )}
      </Section>
    </div>
  );
}

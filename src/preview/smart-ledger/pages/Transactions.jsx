import React, { useState } from 'react';
import { ArrowDownLeft, ArrowLeftRight, ArrowUpRight, Plus, Scale, Search, UploadCloud } from 'lucide-react';
import { useDemoToast } from '../../kit';
import { Btn, Field, Filters, FormHero, Modal, PageHeader, Pagination, RowMenu, Section, StatCards, TableWrap, yen } from '../ui';
import { ACCOUNTS, TRANSACTIONS } from '../data';

export default function Transactions() {
  const toast = useDemoToast();
  const [rows, setRows] = useState(TRANSACTIONS);
  const [q, setQ] = useState('');
  const [acc, setAcc] = useState('');
  const [showAdd, setShowAdd] = useState(false);
  const [showBulk, setShowBulk] = useState(false);
  const [file, setFile] = useState('');

  const list = rows.filter((t) => (!q || `${t.desc} ${t.notes}`.toLowerCase().includes(q.toLowerCase())) && (!acc || t.account === Number(acc)));
  const dep = rows.reduce((s, t) => s + t.deposit, 0);
  const wd = rows.reduce((s, t) => s + t.withdraw, 0);

  return (
    <div>
      <PageHeader
        title="Transactions"
        subtitle="Record deposits, account withdrawals, bank reconciliations, and bulk statements"
        actions={(
          <>
            <Btn variant="secondary" onClick={() => setShowBulk(true)}><UploadCloud size={16} /> Bulk Import XLSX</Btn>
            <Btn onClick={() => setShowAdd(true)} className="min-w-[200px]"><Plus size={16} /> Add Transaction</Btn>
          </>
        )}
      />
      <StatCards items={[
        { label: 'Total Transactions', value: rows.length + 1268, icon: ArrowLeftRight, color: 'blue', subtext: 'Reconciled banking ledger records' },
        { label: 'Total Deposits (Inflow)', value: dep + 61480000, isCurrency: true, icon: ArrowDownLeft, color: 'emerald', subtext: 'Incoming client and invoice payments' },
        { label: 'Total Withdrawals (Outflow)', value: wd + 47120000, isCurrency: true, icon: ArrowUpRight, color: 'rose', subtext: 'Outgoing supplier and operational debits' },
        { label: 'Net Cash Flow', value: dep + 61480000 - wd - 47120000, isCurrency: true, icon: Scale, color: 'purple', subtext: 'Net treasury movement in period' },
      ]}
      />
      <Section>
        <Filters>
          <div className="relative min-w-[240px] flex-1">
            <Search size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[#94a3b8]" />
            <input className="sl-input !pl-10" placeholder="Search by description, notes..." value={q} onChange={(e) => setQ(e.target.value)} />
          </div>
          <input type="date" className="sl-input !w-[150px]" defaultValue="2026-11-01" />
          <input type="date" className="sl-input !w-[150px]" defaultValue="2026-11-30" />
          <select className="sl-select !w-[210px]" value={acc} onChange={(e) => setAcc(e.target.value)}>
            <option value="">All Accounts</option>{ACCOUNTS.map((a) => <option key={a.id} value={a.id}>{a.bank} - {a.number}</option>)}
          </select>
          <Btn variant="secondary" onClick={() => { setQ(''); setAcc(''); }}>Clear</Btn>
        </Filters>
        <TableWrap>
          <table className="sl-table sl-first-center sl-compact">
            <thead><tr><th>Sr</th><th>Date</th><th>Transaction ID</th><th>Description</th><th>Withdraw</th><th>Deposit</th><th>Balance</th><th>Account</th><th style={{ width: 60 }}>Actions</th></tr></thead>
            <tbody>
              {list.length === 0 && <tr><td colSpan={9} className="!py-14 text-center text-[#6b7080]">No transactions found</td></tr>}
              {list.map((t, i) => {
                const a = ACCOUNTS.find((x) => x.id === t.account);
                return (
                  <tr key={t.id}>
                    <td>{i + 1}</td>
                    <td className="whitespace-nowrap">{t.date}</td>
                    <td className="font-mono text-[12.5px]">{t.id}</td>
                    <td><div className="font-semibold">{t.desc}</div>{t.notes && <div className="text-[11.5px] text-[#6b7080]">{t.notes}</div>}</td>
                    <td className="tabular-nums font-semibold text-[#be123c]">{t.withdraw ? yen(t.withdraw) : '—'}</td>
                    <td className="tabular-nums font-semibold text-[#047857]">{t.deposit ? yen(t.deposit) : '—'}</td>
                    <td className="tabular-nums font-bold">{yen(t.balance)}</td>
                    <td className="whitespace-nowrap text-[13px]">{a.bank}<div className="text-[11px] text-[#94a3b8]">{a.number}</div></td>
                    <td><RowMenu items={[{ label: '✏️ Edit', onClick: () => setShowAdd(true) }, { label: '🗑️ Delete', danger: true, onClick: () => { setRows((r) => r.filter((x) => x.id !== t.id)); toast('Transaction deleted'); } }]} /></td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </TableWrap>
        <Pagination total={1280} />
      </Section>

      <Modal open={showAdd} onClose={() => setShowAdd(false)} width={680}>
        <FormHero compact tone="emerald" icon={ArrowLeftRight} eyebrow="Bank transaction" title="Add New Transaction" subtitle="One deposit or withdrawal on a company bank account." onClose={() => setShowAdd(false)} />
        <form className="grid gap-4 p-6 sm:grid-cols-2" onSubmit={(e) => { e.preventDefault(); setShowAdd(false); toast('Transaction saved'); }}>
          <Field label="Date"><input type="date" className="sl-input" defaultValue="2026-11-25" /></Field>
          <Field label="Transaction ID"><input className="sl-input" placeholder="Optional" /></Field>
          <Field label="Company Account" className="sm:col-span-2"><select required className="sl-select" defaultValue=""><option value="">Select Account</option>{ACCOUNTS.map((a) => <option key={a.id} value={a.id}>{a.bank} - {a.number}</option>)}</select></Field>
          <Field label="Withdraw Amount"><input type="number" className="sl-input" placeholder="0.00" /></Field>
          <Field label="Deposit Amount"><input type="number" className="sl-input" placeholder="0.00" /></Field>
          <Field label={<>Balance <span className="text-red-500">*</span></>} className="sm:col-span-2"><input required type="number" className="sl-input" placeholder="Account balance after this transaction" /></Field>
          <Field label="Description" className="sm:col-span-2"><input className="sl-input" placeholder="Transaction description" /></Field>
          <Field label="Notes" className="sm:col-span-2"><textarea rows={2} className="sl-input" placeholder="Additional notes" /></Field>
          <div className="flex justify-end gap-3 sm:col-span-2">
            <Btn variant="secondary" onClick={() => setShowAdd(false)}>Cancel</Btn>
            <button type="submit" className="h-11 rounded-xl bg-[#18181c] px-5 text-[0.875rem] font-semibold text-white hover:bg-[#D7F24B] hover:text-[#18181c]">Save</button>
          </div>
        </form>
      </Modal>

      <Modal open={showBulk} onClose={() => setShowBulk(false)} width={640}>
        <FormHero compact tone="green" icon={UploadCloud} eyebrow="Excel upload" title="Bulk Import Transactions" subtitle="Upload a bank statement in Excel to add many transactions at once." onClose={() => setShowBulk(false)} />
        <form className="p-6" onSubmit={(e) => { e.preventDefault(); setShowBulk(false); setFile(''); toast('Validated 64 rows and imported 64 transactions'); }}>
          <div className="rounded-2xl border border-[#bbf7d0] bg-[#f0fdf4] p-4 text-[0.82rem]">
            <div className="mb-1 font-semibold text-[#1e293b]">Excel Format Requirements:</div>
            <ul className="m-0 list-disc pl-5 text-[#334155]">
              <li>Columns: Date, Transaction ID, Withdraw, Deposit, Balance, Description, Notes</li>
              <li>Dates as YYYY-MM-DD; amounts as plain numbers</li>
              <li>Each row has a withdraw or a deposit, not both</li>
            </ul>
          </div>
          <div className="mt-4 grid gap-4 sm:grid-cols-2">
            <Field label={<>Company Account <span className="text-red-500">*</span></>}><select className="sl-select" defaultValue="1">{ACCOUNTS.map((a) => <option key={a.id} value={a.id}>{a.bank} - {a.number}</option>)}</select></Field>
            <Field label={<>Excel File (.xlsx / .xls) <span className="text-red-500">*</span></>}>
              <button type="button" onClick={() => setFile('smbc-statement-nov.xlsx')} className="flex h-11 w-full items-center rounded-xl border-2 border-dashed border-[#86efac] bg-white px-3 text-[0.84rem] text-[#15803d]">{file || 'Choose file...'}</button>
            </Field>
          </div>
          <div className="mt-6 flex justify-end gap-3">
            <Btn variant="secondary" onClick={() => setShowBulk(false)}>Cancel</Btn>
            <button type="submit" disabled={!file} className="h-11 rounded-xl bg-[#18181c] px-5 text-[0.875rem] font-semibold text-white hover:bg-[#D7F24B] hover:text-[#18181c] disabled:opacity-50">Validate &amp; Upload</button>
          </div>
        </form>
      </Modal>
    </div>
  );
}

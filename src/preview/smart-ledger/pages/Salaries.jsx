import React, { useMemo, useState } from 'react';
import { BadgeDollarSign, Calculator, FileSpreadsheet, FileText, Info, Plus, Receipt, RotateCcw, Search, Wallet, X } from 'lucide-react';
import { useDemoToast } from '../../kit';
import { Btn, Field, Filters, FormHero, Modal, PageHeader, RowMenu, Section, StatCards, StatusBadge, TableWrap, num, yen } from '../ui';
import { COMPANY, EMPLOYEES, SALARIES, calcSalary } from '../data';

function Payslip({ sal, onClose }) {
  const toast = useDemoToast();
  if (!sal) return null;
  const c = sal.calc;
  const earn = [['Basic Salary', c.basic], ['Overtime Pay', c.overtime], ['Allowances', c.allowances], ['Taxable Payment Total', c.taxable, true], ['Commuting Allowance', c.commute], ['Gross Payment Total', c.gross, true]];
  const ded = [['Health Insurance', c.health], ['Welfare Pension', c.pension], ['Employment Insurance', c.employment], ['Total Social Insurance', c.social, true], ['Withholding Income Tax', c.income], ['Resident Tax', c.resident], ['Leave Deduction', c.leaveDeduction], ['Other Deductions', c.other], ['Total Deductions', c.total, true]];
  const att = [['Working Days', sal.att.days], ['Working Hours', sal.att.worked], ['Regular Overtime', `${sal.att.ot}h`], ['Holiday Overtime', `${sal.att.holiday}h`], ['Midnight Overtime', `${sal.att.midnight}h`], ['Paid Leave', sal.att.paidLeave], ['Scheduled Off Days', sal.att.off], ['Absence', sal.att.absence], ['Late / Early', sal.att.late]];
  const Table = ({ title, rows, tone }) => (
    <div className="overflow-hidden rounded-2xl border border-[#e4e7ec] bg-white">
      <div className={`flex justify-between px-4 py-2.5 text-[0.78rem] font-bold uppercase tracking-[0.05em] ${tone}`}><span>{title}</span><span>Amount (JPY)</span></div>
      <table className="w-full text-[0.84rem]">
        <tbody>
          {rows.map(([l, v, b]) => (
            <tr key={l} className={b ? 'bg-[#f8fafc] font-bold' : ''}><td className="border-t border-[#f1f5f9] px-4 py-2">{l}</td><td className="border-t border-[#f1f5f9] px-4 py-2 text-right tabular-nums">{num(v)}</td></tr>
          ))}
        </tbody>
      </table>
    </div>
  );
  return (
    <Modal open onClose={onClose} width={860}>
      <div className="flex items-center justify-between rounded-t-[28px] border-b border-[#e4e7ec] bg-white/80 px-6 py-4">
        <h3 className="m-0 text-[1.05rem] font-[800]">Payslip · {sal.emp.name} · {sal.month}</h3>
        <div className="flex gap-2">
          <button title="Export to Excel (.xlsx)" onClick={() => toast('Payslip exported to Excel')} className="flex h-9 items-center gap-1.5 rounded-xl border border-[#e4e7ec] bg-white px-3 text-[13px] font-semibold"><FileSpreadsheet size={14} className="text-[#16a34a]" /> Excel</button>
          <button title="Export to PDF (.pdf)" onClick={() => toast('Payslip exported to PDF')} className="flex h-9 items-center gap-1.5 rounded-xl border border-[#e4e7ec] bg-white px-3 text-[13px] font-semibold"><FileText size={14} className="text-[#dc2626]" /> PDF</button>
          <button onClick={onClose} className="flex h-9 w-9 items-center justify-center rounded-full bg-[#f1f5f9]"><X size={16} /></button>
        </div>
      </div>
      <div className="p-6 sm:p-8">
        <div className="flex flex-wrap items-end justify-between gap-3 border-b-2 border-[#18181c] pb-4">
          <div>
            <div className="text-[0.8rem] font-bold uppercase tracking-[0.08em] text-[#6b7080]">{COMPANY.name}</div>
            <h1 className="m-0 mt-1 text-[1.6rem] font-[800]">Salary Payment Statement</h1>
            <p className="m-0 text-[0.82rem] text-[#6b7080]">Monthly Payroll Breakdown</p>
          </div>
          <span className="rounded-lg bg-[#D7F24B] px-3 py-1 text-[0.8rem] font-[800]">給与明細書</span>
        </div>
        <div className="my-5 grid gap-3 sm:grid-cols-4">
          {[['Target Period', sal.month], ['Payment Date', sal.paid], ['Employee Name', sal.emp.name], ['Role / Department', sal.emp.role]].map(([l, v]) => (
            <div key={l} className="rounded-xl bg-[#f8fafc] px-3 py-2"><div className="text-[0.7rem] font-bold uppercase text-[#94a3b8]">{l}</div><div className="font-semibold">{v}</div></div>
          ))}
        </div>
        <div className="grid gap-4 md:grid-cols-2">
          <Table title="Earnings" rows={earn} tone="bg-[#ecfccb] text-[#3f6212]" />
          <Table title="Deductions" rows={ded} tone="bg-[#ffe4e6] text-[#9f1239]" />
        </div>
        <div className="mt-4 flex items-center justify-between rounded-2xl bg-[#18181c] px-5 py-4 text-white">
          <span className="text-[0.85rem] font-bold uppercase tracking-[0.06em] text-[#D7F24B]">Net Take-home Pay</span>
          <span className="text-[1.6rem] font-[800]" style={{ fontFamily: "'Plus Jakarta Sans'" }}>{yen(c.net)}</span>
        </div>
        <div className="mt-4 rounded-2xl border border-[#e4e7ec] bg-white p-4">
          <div className="mb-3 text-[0.8rem] font-bold uppercase tracking-[0.05em] text-[#6b7080]">Attendance &amp; Working Hours</div>
          <div className="grid grid-cols-3 gap-2 sm:grid-cols-5 lg:grid-cols-9">
            {att.map(([l, v]) => <div key={l} className="rounded-lg bg-[#f8fafc] p-2 text-center"><div className="text-[0.65rem] text-[#6b7080]">{l}</div><div className="font-bold">{v}</div></div>)}
          </div>
        </div>
      </div>
    </Modal>
  );
}

function CreateSalary({ open, onClose, onSave }) {
  const [tab, setTab] = useState('earnings');
  const [empId, setEmpId] = useState(EMPLOYEES[0].id);
  const [ot, setOt] = useState(6);
  const [allow, setAllow] = useState(20000);
  const [resident, setResident] = useState(15000);
  const [other, setOther] = useState(0);
  const emp = EMPLOYEES.find((e) => e.id === Number(empId));
  const c = useMemo(() => calcSalary(emp, { overtimeHours: Number(ot), allowances: Number(allow), residentTax: Number(resident), other: Number(other) }), [emp, ot, allow, resident, other]);
  const ro = 'sl-input !bg-[#f8fafc] font-semibold';
  return (
    <Modal open={open} onClose={onClose} width={860}>
      <FormHero compact tone="rose" icon={BadgeDollarSign} eyebrow="Payroll" title="Create Salary Record" subtitle="Pick the employee and month; tax, insurance and net pay are calculated for you." onClose={onClose} />
      <form className="p-6" onSubmit={(e) => { e.preventDefault(); onSave(); }}>
        <div className="grid gap-4 sm:grid-cols-3">
          <Field label="Employee *"><select className="sl-select" value={empId} onChange={(e) => setEmpId(e.target.value)}>{EMPLOYEES.filter((e) => e.status === 'active').map((e) => <option key={e.id} value={e.id}>{e.name} — {e.role}</option>)}</select></Field>
          <Field label="Salary Month *"><input type="month" className="sl-input" defaultValue="2026-12" /></Field>
          <Field label="Payment Date"><input type="date" className="sl-input" defaultValue="2026-12-25" /></Field>
        </div>
        <div className="mt-5 flex gap-1 rounded-2xl bg-[#f1f5f9] p-1">
          {[['earnings', '1. Earnings'], ['deductions', '2. Deductions & Taxes'], ['attendance', '3. Attendance']].map(([k, l]) => (
            <button type="button" key={k} onClick={() => setTab(k)} className={`flex-1 rounded-xl py-2.5 text-[0.84rem] font-bold ${tab === k ? 'bg-white text-[#18181c] shadow' : 'text-[#6b7080]'}`}>{l}</button>
          ))}
        </div>

        <div className="mt-5 min-h-[300px]">
          {tab === 'earnings' && (
            <div className="grid gap-4 sm:grid-cols-2">
              <Field label="Basic Salary (¥) *"><input className={ro} value={num(emp.basic)} readOnly /></Field>
              <Field label="Commuting Allowance (¥)" hint="Non-taxable up to the statutory limit"><input className={ro} value={num(emp.commute)} readOnly /></Field>
              <Field label="Overtime Hours" hint="Overtime pay = hourly wage × 1.25 × hours"><input type="number" className="sl-input" value={ot} onChange={(e) => setOt(e.target.value)} /></Field>
              <Field label="Overtime Pay (¥)"><input className={ro} value={num(c.overtime)} readOnly /></Field>
              <Field label="Other Allowances (¥)"><input type="number" className="sl-input" value={allow} onChange={(e) => setAllow(e.target.value)} /></Field>
              <Field label="Taxable Payment Total (¥)"><input className={ro} value={num(c.taxable)} readOnly /></Field>
              <Field label="Gross Payment Total (¥)" className="sm:col-span-2"><input className={`${ro} !text-[1.05rem]`} value={num(c.gross)} readOnly /></Field>
            </div>
          )}
          {tab === 'deductions' && (
            <>
              <div className="mb-4 rounded-2xl border border-[#c7d2fe] bg-[#eef2ff] p-4 text-[0.8rem]">
                <div className="mb-2 flex items-center justify-between gap-2 font-bold text-[#3730a3]">
                  <span className="flex items-center gap-1.5"><Info size={14} /> Japanese Statutory Social Insurance &amp; Tax Guidelines (2026 Standards)</span>
                  <button type="button" title="Recalculate all insurance and withholding taxes based on statutory rates" className="flex items-center gap-1 rounded-lg bg-white px-2 py-1 text-[0.72rem]"><Calculator size={12} /> Recalculate</button>
                </div>
                <div className="grid gap-2 sm:grid-cols-4">
                  {[['Health Insurance', '4.99%'], ['Welfare Pension', '9.15%'], ['Employment Insurance', '0.6%'], ['Withholding Income Tax', 'NTA Standard']].map(([l, r]) => (
                    <div key={l} className="rounded-lg bg-white px-3 py-2"><div className="text-[#6b7080]">{l}</div><div className="font-bold text-[#4338ca]">{r}</div></div>
                  ))}
                </div>
              </div>
              <div className="grid gap-4 sm:grid-cols-3">
                {[['Health Insurance (¥)', c.health], ['Welfare Pension (¥)', c.pension], ['Employment Insurance (¥)', c.employment]].map(([l, v]) => (
                  <Field key={l} label={<span className="flex items-center justify-between">{l}<RotateCcw size={12} className="text-[#94a3b8]" /></span>}><input className={ro} value={num(v)} readOnly /></Field>
                ))}
                <Field label="Total Social Insurance (¥)" hint="Health + Welfare + Employment Insurance"><input className={ro} value={num(c.social)} readOnly /></Field>
                <Field label="Taxable Income Base (¥)"><input className={ro} value={num(c.base)} readOnly /></Field>
                <Field label={<>Income Tax (¥) <span className="ml-1 rounded bg-[#e0e7ff] px-1.5 text-[10px] text-[#4338ca]">NTA Table</span></>}><input className={ro} value={num(c.income)} readOnly /></Field>
                <Field label="Resident Tax (¥)" hint="Municipal tax notice (Special collection)"><input type="number" className="sl-input" value={resident} onChange={(e) => setResident(e.target.value)} /></Field>
                <Field label="Other Deductions (¥)" hint="Dormitory, company loan, union fees, etc."><input type="number" className="sl-input" value={other} onChange={(e) => setOther(e.target.value)} /></Field>
                <Field label="Total Deductions (¥)"><input className={`${ro} !text-[#be123c]`} value={num(c.total)} readOnly /></Field>
              </div>
            </>
          )}
          {tab === 'attendance' && (
            <>
              <div className="mb-4 grid gap-3 sm:grid-cols-4">
                {[['Required Working Hours', `${21 * emp.hours} h`], ['Hourly Wage Basis', yen(emp.basic / (21 * emp.hours))], ['Overtime Premium Pay', yen(c.overtime)], ['Absence & Leave Deduction', yen(0)]].map(([l, v]) => (
                  <div key={l} className="rounded-2xl border border-[#fecdd3] bg-[#fff1f2] p-3"><div className="text-[0.7rem] font-bold text-[#9f1239]">{l}</div><div className="text-[1.05rem] font-[800]">{v}</div></div>
                ))}
              </div>
              <div className="grid gap-4 sm:grid-cols-3">
                <Field label="Working Days *" hint="Actual scheduled days worked"><input type="number" className="sl-input" defaultValue={21} /></Field>
                <Field label="Req. Hours / Day" hint="Contracted standard daily hours (default: 8.0)"><input className="sl-input" defaultValue={emp.hours} /></Field>
                <Field label="Actual Worked Hours" hint="Total hours on clock (Required + Overtime)"><input className={ro} value={21 * emp.hours + Number(ot)} readOnly /></Field>
                <Field label="Regular Overtime (hrs)" hint="Over 8h/day or 40h/week"><input type="number" className="sl-input" value={ot} onChange={(e) => setOt(e.target.value)} /></Field>
                <Field label="Holiday Overtime (hrs)" hint="Statutory holiday work"><input type="number" className="sl-input" defaultValue={0} /></Field>
                <Field label="Midnight Overtime (hrs)"><input type="number" className="sl-input" defaultValue={0} /></Field>
                <Field label="Paid Leave (days)" hint="Statutory annual paid leave taken"><input type="number" className="sl-input" defaultValue={0} /></Field>
                <Field label="Scheduled Off Days" hint="Weekends and calendar holidays"><input type="number" className="sl-input" defaultValue={9} /></Field>
                <Field label="Absence (days)" hint="Unpaid absent workdays"><input type="number" className="sl-input" defaultValue={0} /></Field>
              </div>
              <Field label="Remarks" className="mt-4"><textarea rows={2} className="sl-input" placeholder="Notes printed on the payslip" /></Field>
            </>
          )}
        </div>

        <div className="mt-6 flex flex-wrap items-center justify-between gap-3 rounded-2xl bg-[#18181c] px-5 py-3 text-white">
          <div className="flex gap-6 text-[0.8rem]">
            <div>Gross<div className="text-[1rem] font-bold">{yen(c.gross)}</div></div>
            <div>Deductions<div className="text-[1rem] font-bold text-[#fda4af]">{yen(c.total)}</div></div>
            <div>Net Pay<div className="text-[1rem] font-bold text-[#D7F24B]">{yen(c.net)}</div></div>
          </div>
          <div className="flex gap-2">
            <button type="button" onClick={onClose} className="h-10 rounded-xl border border-white/20 px-4 text-[0.85rem] font-semibold">Cancel</button>
            <button type="submit" className="h-10 rounded-xl bg-[#D7F24B] px-5 text-[0.85rem] font-bold text-[#18181c]">Save Salary</button>
          </div>
        </div>
      </form>
    </Modal>
  );
}

export default function Salaries() {
  const toast = useDemoToast();
  const [q, setQ] = useState('');
  const [emp, setEmp] = useState('');
  const [status, setStatus] = useState('');
  const [payslip, setPayslip] = useState(null);
  const [create, setCreate] = useState(false);
  const list = SALARIES.filter((s) => (!q || `${s.emp.name} ${s.emp.role}`.toLowerCase().includes(q.toLowerCase())) && (!emp || s.emp.id === Number(emp)) && (!status || s.status === status));
  const gross = SALARIES.reduce((a, s) => a + s.calc.gross, 0);
  const ded = SALARIES.reduce((a, s) => a + s.calc.total, 0);

  return (
    <div>
      <PageHeader
        title="Salaries"
        subtitle="Manage Japanese labor standard payrolls, statutory social insurance, withholding tax, and payslips"
        actions={<Btn onClick={() => setCreate(true)} className="min-w-[200px]"><Plus size={16} /> Add Salary Record</Btn>}
      />
      <StatCards items={[
        { label: 'Total Payroll Records', value: SALARIES.length, icon: Receipt, color: 'blue', subtext: 'Processed pay statements' },
        { label: 'Total Gross Earnings', value: gross, isCurrency: true, icon: Wallet, color: 'emerald', subtext: 'Base, allowances & overtime' },
        { label: 'Statutory Deductions', value: ded, isCurrency: true, icon: Calculator, color: 'rose', subtext: 'Social insurance & income tax' },
        { label: 'Total Net Disbursed', value: gross - ded, isCurrency: true, icon: BadgeDollarSign, color: 'purple', subtext: 'Take-home paid to employees' },
      ]}
      />
      <Section>
        <Filters>
          <div className="relative min-w-[220px] flex-1">
            <Search size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[#94a3b8]" />
            <input className="sl-input !pl-10" placeholder="Search employee or role..." value={q} onChange={(e) => setQ(e.target.value)} />
          </div>
          <select className="sl-select !w-[230px]" value={emp} onChange={(e) => setEmp(e.target.value)}>
            <option value="">All Employees</option>{EMPLOYEES.map((e) => <option key={e.id} value={e.id}>{e.name} ({e.role})</option>)}
          </select>
          <input type="month" className="sl-input !w-[170px]" title="Filter by salary month" defaultValue="2026-11" />
          <select className="sl-select !w-[140px]" value={status} onChange={(e) => setStatus(e.target.value)}>
            <option value="">All Status</option><option value="paid">Paid</option><option value="unpaid">Unpaid</option>
          </select>
        </Filters>
        <TableWrap>
          <table className="sl-table sl-first-center sl-compact">
            <thead><tr><th>#</th><th>Employee</th><th>Salary Month</th><th className="hidden 2xl:table-cell">Payment Date</th><th>Gross Pay</th><th>Social Insurance</th><th>Income Tax</th><th>Total Deductions</th><th>Net Pay</th><th>Status</th><th>Actions</th></tr></thead>
            <tbody>
              {list.length === 0 && <tr><td colSpan={11} className="!py-14 text-center text-[#6b7080]">No salary records found.</td></tr>}
              {list.map((s, i) => (
                <tr key={s.id}>
                  <td>{i + 1}</td>
                  <td><div className="flex items-center gap-2.5"><span className="flex h-8 w-8 items-center justify-center rounded-full bg-gradient-to-br from-[#fecdd3] to-[#fda4af] text-[12px] font-[800] text-[#9f1239]">{s.emp.name.split(' ').map((w) => w[0]).join('')}</span><div className="whitespace-nowrap"><div className="font-semibold">{s.emp.name}</div><div className="text-[11.5px] text-[#6b7080]">{s.emp.role}</div></div></div></td>
                  <td>{s.month}</td>
                  <td className="hidden whitespace-nowrap 2xl:table-cell">{s.paid}</td>
                  <td className="tabular-nums">{yen(s.calc.gross)}</td>
                  <td className="tabular-nums text-[#6b7080]">{yen(s.calc.social)}</td>
                  <td className="tabular-nums text-[#6b7080]">{yen(s.calc.income)}</td>
                  <td className="tabular-nums text-[#be123c]">{yen(s.calc.total)}</td>
                  <td className="font-bold tabular-nums">{yen(s.calc.net)}</td>
                  <td><StatusBadge status={s.status} /></td>
                  <td>
                    <RowMenu items={[
                      { label: '👁️ View Payslip', onClick: () => setPayslip(s) },
                      { label: '📊 Export Excel (.xlsx)', onClick: () => toast('Payslip exported to Excel') },
                      { label: '📄 Export PDF (.pdf)', onClick: () => toast('Payslip exported to PDF') },
                      { label: '✏️ Edit', onClick: () => setCreate(true) },
                      { label: '🗑️ Delete', danger: true, onClick: () => toast('Salary record deleted') },
                    ]}
                    />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </TableWrap>
      </Section>
      <Payslip sal={payslip} onClose={() => setPayslip(null)} />
      <CreateSalary open={create} onClose={() => setCreate(false)} onSave={() => { setCreate(false); toast('Salary record created'); }} />
    </div>
  );
}

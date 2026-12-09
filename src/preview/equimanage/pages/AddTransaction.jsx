import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Check, Loader2, Receipt as ReceiptIcon, Info } from 'lucide-react';
import { usePreviewPath, useDemoToast } from '../../kit';
import { Content, PageHeader, BackBtn, Btn, cardCls, Divider, Field, Input, Select } from '../ui';
import { students, coursesForStudent, MONTHS, STATUSES, METHODS, stuId } from '../data';
import { METHOD_ICON } from './Transactions';

export default function AddTransaction() {
  const p = usePreviewPath();
  const navigate = useNavigate();
  const toast = useDemoToast();
  const [feeType, setFeeType] = useState('Course Fee');
  const [studentQ, setStudentQ] = useState('');
  const [form, setForm] = useState({ student: '1', course: '1', month: 'November', year: '2026', date: '2026-11-25', amount: '8000', status: 'Paid', method: 'Cash', acct: '' });
  const [errors, setErrors] = useState({});
  const [saving, setSaving] = useState(false);
  const enrolled = coursesForStudent(Number(form.student));
  const set = (k) => (e) => setForm((f) => ({ ...f, [k]: e.target.value }));

  const pickStudent = (e) => {
    const sid = e.target.value;
    const first = coursesForStudent(Number(sid))[0];
    setForm((f) => ({ ...f, student: sid, course: first ? String(first.id) : '', amount: feeType === 'Course Fee' && first ? String(first.fee) : f.amount }));
  };
  const pickCourse = (e) => {
    const c = enrolled.find((x) => String(x.id) === e.target.value);
    setForm((f) => ({ ...f, course: e.target.value, amount: c ? String(c.fee) : f.amount }));
  };
  const pickFee = (ft) => {
    setFeeType(ft);
    if (ft === 'Registration Fee') setForm((f) => ({ ...f, amount: '5000' }));
    else { const c = enrolled.find((x) => String(x.id) === form.course) || enrolled[0]; setForm((f) => ({ ...f, amount: c ? String(c.fee) : f.amount })); }
  };

  const submit = (e) => {
    e.preventDefault();
    const er = {};
    if (!form.student) er.student = 'Student is required.';
    if (feeType === 'Course Fee' && !form.course) er.course = 'Course is required when fee type is "Course Fee".';
    if (!form.amount || Number(form.amount) <= 0) er.amount = 'Enter a valid amount.';
    if (form.method !== 'Cash' && !form.acct.trim()) er.acct = 'Account / card number is required for non-cash payment methods.';
    setErrors(er);
    if (Object.keys(er).length) return;
    setSaving(true);
    setTimeout(() => { setSaving(false); toast('Transaction saved successfully!'); navigate(p('receipt/42')); }, 700);
  };

  const filteredStudents = students.filter((s) => s.name.toLowerCase().includes(studentQ.toLowerCase()));

  return (
    <Content>
      <PageHeader title="New Transaction" sub="Record a registration or monthly course fee payment." back={<BackBtn onClick={() => navigate(p('transactions'))} />} />
      <form onSubmit={submit} className={`${cardCls} max-w-[980px]`}>
        <div className="flex items-center gap-2.5 px-6 py-5 border-b border-[#e5e7eb]">
          <div className="w-[38px] h-[38px] rounded-[10px] flex items-center justify-center bg-[#f0fdf4] text-[#22c55e]"><ReceiptIcon size={16} /></div>
          <div>
            <div className="text-[15px] font-bold">Transaction Details</div>
            <div className="text-[12px] text-[#9ca3af]">Fill in the billing information below</div>
          </div>
        </div>
        <div className="p-6">
          <div className="mb-[18px]"><Divider label="Fee Type" /></div>
          <div className="flex flex-col sm:flex-row gap-3.5 mb-6">
            {['Registration Fee', 'Course Fee'].map((ft) => {
              const on = feeType === ft;
              return (
                <label key={ft} onClick={() => pickFee(ft)}
                  className={`flex-1 flex items-center gap-3 px-[18px] py-3.5 rounded-xl border-2 cursor-pointer transition-colors ${on ? 'border-[#1a1f2e] bg-[#f8fafc]' : 'border-[#e5e7eb] bg-white hover:border-[#9ca3af]'}`}>
                  <span className={`w-[18px] h-[18px] rounded-full border-2 flex items-center justify-center ${on ? 'border-[#1a1f2e]' : 'border-[#d1d5db]'}`}>
                    {on && <span className="w-2 h-2 rounded-full bg-[#1a1f2e]" />}
                  </span>
                  <div>
                    <div className="text-[13px] font-bold">{ft}</div>
                    <div className="text-[11px] text-[#9ca3af]">{ft === 'Course Fee' ? 'Linked to a specific course' : 'One-time registration charge'}</div>
                  </div>
                </label>
              );
            })}
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-[18px]">
            <Field label="Student" required error={errors.student}>
              <Input placeholder="Type to search students…" value={studentQ} onChange={(e) => setStudentQ(e.target.value)} className="mb-1.5" />
              <Select value={form.student} onChange={pickStudent} error={errors.student}>
                <option value="">— Select Student —</option>
                {filteredStudents.map((s) => <option key={s.id} value={s.id}>{s.name} ({stuId(s.id)})</option>)}
              </Select>
            </Field>
            {feeType === 'Course Fee' && (
              <Field label="Course" required error={errors.course}>
                <Select value={form.course} onChange={pickCourse} error={errors.course}>
                  {enrolled.length === 0 ? <option value="">— No active enrolled courses —</option> : <option value="">— Select Course —</option>}
                  {enrolled.map((c) => <option key={c.id} value={c.id}>{c.name}</option>)}
                </Select>
                {enrolled.length === 0
                  ? <div className="text-[11.5px] text-[#d97706] font-medium">This student is not enrolled in any active course.</div>
                  : <div className="text-[11.5px] text-[#16a34a] font-medium flex items-center gap-1"><Info size={11} /> Course fee auto-filled from course record.</div>}
              </Field>
            )}
            <Field label="Fee Month" required><Select value={form.month} onChange={set('month')}>{MONTHS.map((m) => <option key={m}>{m}</option>)}</Select></Field>
            <Field label="Year" required><Select value={form.year} onChange={set('year')}>{['2026', '2025', '2024'].map((y) => <option key={y}>{y}</option>)}</Select></Field>
            <Field label="Payment Date" required><Input type="date" value={form.date} onChange={set('date')} /></Field>
            <Field label="Amount (Rs.)" required error={errors.amount}><Input type="number" placeholder="0.00" value={form.amount} onChange={set('amount')} error={errors.amount} /></Field>
            <Field label="Status" required><Select value={form.status} onChange={set('status')}>{STATUSES.map((s) => <option key={s}>{s}</option>)}</Select></Field>
          </div>

          <div className="mt-6 mb-[18px]"><Divider label="Payment Method" /></div>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3 mb-5">
            {METHODS.map((m) => {
              const on = form.method === m;
              const I = METHOD_ICON[m];
              return (
                <label key={m} onClick={() => setForm((f) => ({ ...f, method: m }))}
                  className={`flex items-center gap-2.5 px-3.5 py-3 rounded-xl border-2 cursor-pointer transition-colors ${on ? 'border-[#1a1f2e] bg-[#f8fafc]' : 'border-[#e5e7eb] hover:border-[#9ca3af]'}`}>
                  <span className={`w-8 h-8 rounded-lg flex items-center justify-center ${on ? 'bg-[#1a1f2e] text-white' : 'bg-[#f3f4f6] text-[#6b7280]'}`}><I size={14} /></span>
                  <span className="text-[13px] font-semibold">{m}</span>
                </label>
              );
            })}
          </div>
          {form.method !== 'Cash' && (
            <div className="max-w-[360px]">
              <Field label={form.method === 'Card' ? 'Card Number' : 'Account Number'} required error={errors.acct}>
                <Input error={errors.acct} placeholder={form.method === 'Card' ? 'XXXX-XXXX-XXXX-XXXX' : 'Account number'} value={form.acct} onChange={set('acct')} />
              </Field>
            </div>
          )}

          <div className="flex justify-end gap-2.5 pt-6">
            <Btn variant="outline" onClick={() => navigate(p('transactions'))}>Cancel</Btn>
            <Btn type="submit" disabled={saving}>{saving ? <><Loader2 size={13} className="animate-spin" /> Saving…</> : <><Check size={13} /> Save Transaction</>}</Btn>
          </div>
        </div>
      </form>
    </Content>
  );
}

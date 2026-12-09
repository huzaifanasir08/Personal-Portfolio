import React from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { MapPin, Phone, Receipt as ReceiptIcon, GraduationCap, Banknote, TriangleAlert, Printer, ArrowLeft } from 'lucide-react';
import { PLink, usePreviewPath } from '../../kit';
import { Content, PageHeader, BackBtn, Btn, HorseIcon } from '../ui';
import { transactions, studentOf, courseOf, SCHOOL, ASSET } from '../data';
import { METHOD_ICON } from './Transactions';

const STATUS = {
  Paid: { bg: '#dcfce7', color: '#15803d', label: 'PAID' },
  Pending: { bg: '#fff7ed', color: '#c2410c', label: 'PENDING' },
  Failed: { bg: '#fee2e2', color: '#dc2626', label: 'FAILED' },
};
const fmtDate = (iso) => new Date(`${iso}T00:00:00`).toLocaleDateString('en-PK', { day: '2-digit', month: 'short', year: 'numeric' });

function Heading({ icon: Icon, label }) {
  return (
    <div className="flex items-center gap-2 mb-3 mt-1">
      <span className="w-7 h-7 rounded-lg bg-[#fff7ed] text-[#f97316] flex items-center justify-center"><Icon size={13} /></span>
      <span className="text-[12px] font-bold uppercase tracking-[.08em] text-[#1a1f2e]">{label}</span>
      <span className="flex-1 h-px bg-[#f0f0f0]" />
    </div>
  );
}
function Field({ label, value, muted, pill }) {
  return (
    <div className="py-2.5 border-b border-[#f0f0f0]">
      <div className="text-[10.5px] font-semibold uppercase tracking-[.06em] text-[#9ca3af] mb-1">{label}</div>
      {pill ? (
        <span className="inline-block px-2.5 py-[3px] rounded-full text-[12px] font-semibold" style={{ background: pill[0], color: pill[1] }}>{value}</span>
      ) : (
        <div className={`text-[13.5px] font-semibold ${muted ? 'text-[#9ca3af]' : 'text-[#1a1f2e]'}`}>{value}</div>
      )}
    </div>
  );
}

export default function Receipt() {
  const { id } = useParams();
  const p = usePreviewPath();
  const navigate = useNavigate();
  const txn = transactions.find((t) => String(t.id) === id) || transactions[0];
  const student = studentOf(txn.student_id);
  const course = courseOf(txn.course_id);
  const st = STATUS[txn.status];
  const MI = METHOD_ICON[txn.payment_method];
  const showAcct = txn.payment_method !== 'Cash' && txn.card_or_account_number;
  const receiptNo = `REC-${String(txn.id).padStart(4, '0')}`;

  return (
    <Content>
      <div className="em-noprint">
        <PageHeader title="Payment Receipt" sub={`${receiptNo} · ${student.name}`} back={<BackBtn onClick={() => navigate(p('transactions'))} />}>
          <Btn onClick={() => window.print()}><Printer size={14} /> Print / Save PDF</Btn>
        </PageHeader>
      </div>

      <div className="relative max-w-[800px] mx-auto bg-white rounded-2xl overflow-hidden border border-[#d1d5db] shadow-[0_8px_28px_rgba(0,0,0,.12)]">
        <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 -rotate-[30deg] text-[110px] font-black opacity-[0.04] pointer-events-none whitespace-nowrap z-0" style={{ color: st.color }}>{st.label}</div>

        {/* Header banner */}
        <div className="relative min-h-[170px] overflow-hidden">
          <img src={ASSET('receipt-banner.jpg')} alt="" className="absolute inset-0 w-full h-full object-cover" />
          <div className="absolute inset-0" style={{ background: 'linear-gradient(135deg, rgba(26,21,6,0.9) 0%, rgba(61,46,4,0.85) 40%, rgba(92,66,16,0) 70%, rgba(26,21,6,0.9) 100%)' }} />
          <div className="relative z-10 flex flex-col sm:flex-row justify-between gap-5 px-6 sm:px-8 py-7">
            <div>
              <div className="flex items-center gap-3 mb-3">
                <div className="w-12 h-12 rounded-xl flex items-center justify-center text-white shadow-lg" style={{ background: 'linear-gradient(135deg,#f97316,#d97706)' }}><HorseIcon size={24} /></div>
                <div>
                  <div className="text-[22px] font-black text-[#f6e05e] uppercase tracking-[0.04em] leading-[1.1]">{SCHOOL.short1}</div>
                  <div className="text-[18px] font-black text-[#f6e05e] uppercase tracking-[0.04em] leading-[1.1]">{SCHOOL.short2}</div>
                </div>
              </div>
              <div className="text-[11.5px] text-white/85 leading-[1.8]">
                <div className="flex items-center gap-1.5"><MapPin size={11} className="text-[#f97316]" />{SCHOOL.address}</div>
                <div className="flex items-center gap-1.5"><Phone size={11} className="text-[#f97316]" />{SCHOOL.phones}</div>
              </div>
            </div>
            <div className="sm:text-right flex sm:flex-col sm:items-end gap-2 items-start flex-wrap">
              <span className="inline-flex items-center gap-2 bg-white/10 border border-white/20 backdrop-blur-sm rounded-lg px-3 py-1.5">
                <ReceiptIcon size={14} className="text-[#f97316]" />
                <span className="text-[12px] font-bold uppercase tracking-[.12em] text-white">Payment Receipt</span>
              </span>
              <div className="text-[20px] font-black text-white tracking-wide">{receiptNo}</div>
              <div className="text-[12px] text-white/75">{fmtDate(txn.date)}</div>
              <span className="px-3 py-1 rounded-full text-[11px] font-extrabold tracking-[.1em]" style={{ background: st.bg, color: st.color }}>{st.label}</span>
            </div>
          </div>
        </div>
        <div className="h-1" style={{ background: 'linear-gradient(90deg,#f97316,#d97706,#f97316)' }} />

        {/* Body */}
        <div className="relative z-10 px-6 sm:px-8 py-7">
          <Heading icon={GraduationCap} label="Student Information" />
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 mb-6">
            <Field label="Full Name" value={student.name} />
            <Field label="Age" value={`${student.age} years`} />
            <Field label="Contact Number" value={student.phone_number} />
            <Field label="CNIC Number" value={student.cnic} />
          </div>

          <Heading icon={Banknote} label="Payment Details" />
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 mb-6">
            <div className="py-2.5 border-b border-[#f0f0f0]">
              <div className="text-[10.5px] font-semibold uppercase tracking-[.06em] text-[#9ca3af] mb-1">Payment Method</div>
              <div className="flex items-center gap-2 text-[13.5px] font-semibold">
                <span className="w-6 h-6 rounded-md bg-[#fff7ed] text-[#f97316] flex items-center justify-center"><MI size={12} /></span>{txn.payment_method}
              </div>
            </div>
            {showAcct
              ? <Field label={txn.payment_method === 'Card' ? 'Card Number' : 'Account Number'} value={txn.card_or_account_number} />
              : <Field label="Account / Card No." value="N/A (Cash)" muted />}
            <Field label="Transaction Type" value={txn.fee_type} pill={txn.fee_type === 'Registration Fee' ? ['#eff6ff', '#1d4ed8'] : ['#faf5ff', '#7e22ce']} />
            {course ? <Field label="Course Name" value={course.name} /> : <Field label="Course Name" value="N/A" muted />}
            <Field label="Fee Period" value={`${txn.month} ${txn.year}`} />
            <Field label="Payment Date" value={fmtDate(txn.date)} />
          </div>

          <div className="flex flex-col sm:flex-row items-stretch rounded-xl overflow-hidden border border-[#fed7aa] mb-8">
            <div className="flex-1 bg-[#fff7ed] px-6 py-4">
              <div className="text-[11px] font-bold uppercase tracking-[.1em] text-[#c2410c] mb-1">Amount Paid</div>
              <div className="text-[28px] font-black text-[#1a1f2e]">Rs. {txn.amount.toLocaleString('en-PK', { minimumFractionDigits: 2 })}</div>
            </div>
            <div className="sm:w-[200px] px-6 py-4 flex flex-col justify-center" style={{ background: st.bg }}>
              <div className="text-[11px] font-bold uppercase tracking-[.1em] mb-1" style={{ color: st.color }}>Payment Status</div>
              <div className="text-[20px] font-black" style={{ color: st.color }}>{st.label}</div>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-10 mb-8 pt-6">
            <div className="text-center">
              <div className="h-10 border-b-2 border-dashed border-[#d1d5db] mb-2" />
              <div className="text-[12px] font-bold">Authorised Signature</div>
              <div className="text-[11px] text-[#9ca3af]">{SCHOOL.name}</div>
            </div>
            <div className="text-center">
              <div className="h-10 border-b-2 border-dashed border-[#d1d5db] mb-2" />
              <div className="text-[12px] font-bold">Applicant's Signature</div>
              <div className="text-[11px] text-[#9ca3af]">{student.name}</div>
            </div>
          </div>

          <div className="rounded-xl bg-[#fffbeb] border border-[#fde68a] px-5 py-4 flex gap-3">
            <TriangleAlert size={18} className="text-[#d97706] shrink-0 mt-0.5" />
            <div>
              <div className="text-[12px] font-bold uppercase tracking-[.06em] text-[#92400e] mb-1">Disclaimer / Liability Notice</div>
              <p className="text-[12px] text-[#78350f] leading-relaxed">
                In case of any injury or accident during riding activities, <strong>{SCHOOL.name} is not responsible</strong>. Students/guardians participate at their own risk.
                All fees paid are non-refundable unless otherwise agreed in writing by the school management.
              </p>
            </div>
          </div>
          <div className="flex justify-between text-[10.5px] text-[#9ca3af] mt-5">
            <span>Receipt Number: <strong className="text-[#4b5563]">{receiptNo}</strong></span>
            <span>Generated: {fmtDate('2026-11-25')}</span>
          </div>
        </div>
      </div>

      <div className="em-noprint flex flex-wrap justify-center gap-2.5 mt-6 mb-16">
        <PLink to="transactions" className="inline-flex items-center gap-[7px] px-[18px] py-[9px] rounded-[10px] text-[13px] font-semibold bg-white text-[#4b5563] border border-[#e5e7eb] hover:bg-[#f4f6f9]"><ArrowLeft size={14} /> Back to Records</PLink>
        <Btn onClick={() => window.print()}><Printer size={14} /> Print Receipt</Btn>
      </div>
    </Content>
  );
}

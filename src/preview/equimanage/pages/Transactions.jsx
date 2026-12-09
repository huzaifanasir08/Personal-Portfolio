import React, { useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Plus, Receipt, Pencil, Trash2, CircleCheck, Clock, ListOrdered, Banknote, Landmark, CreditCard, Smartphone, Wallet, SearchX, TriangleAlert } from 'lucide-react';
import { usePreviewPath, useDemoToast } from '../../kit';
import { Content, PageHeader, Btn, MiniCard, TableCard, Toolbar, SearchBox, FilterSelect, Table, Tr, Td, Pill, ActBtn, Avatar, Empty, Modal, TableFooter } from '../ui';
import { transactions as seed, studentOf, courseOf, FEE_TYPES, STATUSES, METHODS, MONTHS, courses, stuId, rs, fmt } from '../data';

export const METHOD_ICON = { Cash: Banknote, 'Bank Transfer': Landmark, Card: CreditCard, JazzCash: Smartphone, EasyPaisa: Wallet };
const STATUS_PILL = { Paid: 'green', Pending: 'orange', Failed: 'red' };
const PER = 10;

export default function Transactions() {
  const p = usePreviewPath();
  const navigate = useNavigate();
  const toast = useDemoToast();
  const [list, setList] = useState(seed);
  const [q, setQ] = useState('');
  const [f, setF] = useState({ fee: '', course: '', status: '', method: '', month: '', from: '', to: '' });
  const [page, setPage] = useState(1);
  const [deleting, setDeleting] = useState(null);
  const setFilter = (k) => (v) => { setF((x) => ({ ...x, [k]: v })); setPage(1); };

  const rows = useMemo(() => list.filter((t) => {
    const s = studentOf(t.student_id);
    const c = courseOf(t.course_id);
    return `${s.name} ${c?.name || ''}`.toLowerCase().includes(q.toLowerCase())
      && (!f.fee || t.fee_type === f.fee) && (!f.course || String(t.course_id) === f.course)
      && (!f.status || t.status === f.status) && (!f.method || t.payment_method === f.method)
      && (!f.month || t.month === f.month) && (!f.from || t.date >= f.from) && (!f.to || t.date <= f.to);
  }), [list, q, f]);
  const pages = Math.max(1, Math.ceil(rows.length / PER));
  const cur = Math.min(page, pages);
  const collected = list.filter((t) => t.status === 'Paid').reduce((a, t) => a + t.amount, 0);
  const pending = list.filter((t) => t.status === 'Pending').reduce((a, t) => a + t.amount, 0);

  return (
    <Content>
      <PageHeader title="Transactions" sub="Manage all fee payments and billing records.">
        <Btn onClick={() => navigate(p('transactions/new'))}><Plus size={14} /> Add Transaction</Btn>
      </PageHeader>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-6">
        <MiniCard icon={CircleCheck} color="green" value={rs(collected)} label="Collected" valueClass="!text-[22px] text-[#16a34a]" />
        <MiniCard icon={Clock} color="amber" value={rs(pending)} label="Pending" valueClass="!text-[22px] text-[#d97706]" />
        <MiniCard icon={ListOrdered} color="blue" value={list.length} label="Total Transactions" />
      </div>

      <TableCard>
        <Toolbar>
          <SearchBox value={q} onChange={(v) => { setQ(v); setPage(1); }} placeholder="Search student, course…" />
          <FilterSelect value={f.fee} onChange={setFilter('fee')}><option value="">All Fee Types</option>{FEE_TYPES.map((t) => <option key={t}>{t}</option>)}</FilterSelect>
          <FilterSelect value={f.course} onChange={setFilter('course')}><option value="">All Courses</option>{courses.map((c) => <option key={c.id} value={c.id}>{c.name}</option>)}</FilterSelect>
          <FilterSelect value={f.status} onChange={setFilter('status')}><option value="">All Statuses</option>{STATUSES.map((s) => <option key={s}>{s}</option>)}</FilterSelect>
          <FilterSelect value={f.method} onChange={setFilter('method')}><option value="">All Methods</option>{METHODS.map((m) => <option key={m}>{m}</option>)}</FilterSelect>
          <FilterSelect value={f.month} onChange={setFilter('month')}><option value="">All Months</option>{MONTHS.map((m) => <option key={m}>{m}</option>)}</FilterSelect>
          <div className="flex items-center gap-1.5">
            <input type="date" title="Date From" value={f.from} onChange={(e) => setFilter('from')(e.target.value)} className="px-2.5 py-[6px] rounded-[9px] border border-[#e5e7eb] text-[12.5px] text-[#4b5563] outline-none" />
            <span className="text-[12px] text-[#9ca3af]">to</span>
            <input type="date" title="Date To" value={f.to} onChange={(e) => setFilter('to')(e.target.value)} className="px-2.5 py-[6px] rounded-[9px] border border-[#e5e7eb] text-[12.5px] text-[#4b5563] outline-none" />
          </div>
        </Toolbar>

        {rows.length === 0 ? <Empty icon={SearchX} title="No transactions found" text="Try adjusting your search or filters." /> : (
          <Table head={['#', 'Student', 'Fee Type', 'Course', 'Month / Year', 'Date', 'Amount', 'Method', 'Status', { label: 'Actions', center: true }]} minW={1100} dense>
            {rows.slice((cur - 1) * PER, cur * PER).map((t) => {
              const s = studentOf(t.student_id);
              const c = courseOf(t.course_id);
              const MI = METHOD_ICON[t.payment_method];
              return (
                <Tr key={t.id}>
                  <Td className="text-[12px] text-[#9ca3af] font-semibold">#{t.id}</Td>
                  <Td>
                    <div className="flex items-center gap-2.5">
                      <Avatar id={s.id} name={s.name} />
                      <div><div className="text-[13px] font-semibold whitespace-nowrap">{s.name}</div><div className="text-[11px] text-[#9ca3af]">{stuId(s.id)}</div></div>
                    </div>
                  </Td>
                  <Td><Pill color={t.fee_type === 'Registration Fee' ? 'blue' : 'purple'}>{t.fee_type}</Pill></Td>
                  <Td className="text-[12.5px] text-[#4b5563] max-w-[150px]">{c?.name || '—'}</Td>
                  <Td className="text-[12.5px] whitespace-nowrap">{t.month.slice(0, 3)} {t.year}</Td>
                  <Td className="text-[12.5px] text-[#4b5563] whitespace-nowrap">{t.date}</Td>
                  <Td className="font-bold whitespace-nowrap">Rs. {fmt(t.amount)}</Td>
                  <Td><Pill color="gray" dot={false}><MI size={11} />{t.payment_method}</Pill></Td>
                  <Td><Pill color={STATUS_PILL[t.status]}>{t.status}</Pill></Td>
                  <Td>
                    <div className="flex gap-1.5 justify-center">
                      <ActBtn kind="view" icon={Receipt} title="View Receipt" onClick={() => navigate(p(`receipt/${t.id}`))} />
                      <ActBtn kind="edit" icon={Pencil} title="Edit" onClick={() => navigate(p('transactions/new'))} />
                      <ActBtn kind="delete" icon={Trash2} title="Delete" onClick={() => setDeleting(t)} />
                    </div>
                  </Td>
                </Tr>
              );
            })}
          </Table>
        )}
        <TableFooter page={cur} pages={pages} total={rows.length} from={rows.length ? (cur - 1) * PER + 1 : 0} to={Math.min(cur * PER, rows.length)} onPage={setPage} />
      </TableCard>

      <Modal open={!!deleting} onClose={() => setDeleting(null)} width={420} icon={TriangleAlert} iconColor="red" title="Delete Transaction"
        footer={<>
          <Btn variant="outline" onClick={() => setDeleting(null)}>Cancel</Btn>
          <Btn variant="danger" onClick={() => { setList((l) => l.filter((t) => t.id !== deleting.id)); setDeleting(null); toast('Transaction deleted.'); }}>Delete</Btn>
        </>}>
        <p className="text-[13.5px] text-[#4b5563]">Delete transaction <strong>#{deleting?.id}</strong>? This action cannot be undone.</p>
      </Modal>
    </Content>
  );
}

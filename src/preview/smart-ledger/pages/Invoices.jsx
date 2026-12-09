import React, { useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { CheckCircle2, Clock, FileText, Plus, Search, Star, Wallet } from 'lucide-react';
import { useDemoToast, usePreviewPath } from '../../kit';
import {
  Btn, ConfirmDelete, Field, Filters, FormHero, Modal, PageHeader, Pagination, RowMenu, Section, StatCards, StatusBadge, TableWrap, TypeChip, yen,
} from '../ui';
import { INVOICES } from '../data';
import InvoiceModal from './InvoiceModal';

export default function Invoices() {
  const navigate = useNavigate();
  const p = usePreviewPath();
  const toast = useDemoToast();
  const [rows, setRows] = useState(INVOICES);
  const [q, setQ] = useState('');
  const [pay, setPay] = useState('');
  const [type, setType] = useState('');
  const [cat, setCat] = useState('');
  const [viewing, setViewing] = useState(null);
  const [deleting, setDeleting] = useState(null);
  const [statusFor, setStatusFor] = useState(null);
  const [newStatus, setNewStatus] = useState('pending');

  const list = useMemo(() => rows.filter((o) => (
    (!q || `${o.no} ${o.party} ${o.auction}`.toLowerCase().includes(q.toLowerCase()))
    && (!pay || o.status === pay) && (!type || o.type === type) && (!cat || o.category === cat)
  )), [rows, q, pay, type, cat]);

  const sales = rows.filter((o) => o.type === 'sale');
  const stats = [
    { label: 'Total Orders', value: 142, icon: FileText, color: 'blue', subtext: 'All invoices on record' },
    { label: 'Total Revenue', value: 58486900, isCurrency: true, icon: Wallet, color: 'emerald', subtext: 'Sales invoice volume' },
    { label: 'Completed Sales', value: sales.filter((o) => o.status === 'completed').length + 96, icon: CheckCircle2, color: 'purple', subtext: 'Paid & settled' },
    { label: 'Pending Balance', value: 9874500, isCurrency: true, icon: Clock, color: 'amber', subtext: 'Awaiting customer payment' },
  ];

  const toggleHl = (o) => setRows((r) => r.map((x) => (x.id === o.id ? { ...x, highlighted: !x.highlighted } : x)));

  return (
    <div>
      <PageHeader
        title="Invoices"
        subtitle="Manage customer orders, invoices, payment statuses, and vehicle assignments"
        actions={<Btn onClick={() => navigate(p('invoices/add'))} className="min-w-[200px]"><Plus size={16} /> Add Invoice</Btn>}
      />
      <StatCards items={stats} />

      <Section>
        <Filters>
          <div className="relative min-w-[260px] flex-1">
            <Search size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[#94a3b8]" />
            <input className="sl-input !pl-10" placeholder="Search by transaction , customer, notes..." value={q} onChange={(e) => setQ(e.target.value)} />
          </div>
          <select className="sl-select !w-[150px]" value={pay} onChange={(e) => setPay(e.target.value)}>
            <option value="">All Payments</option><option value="pending">Pending</option><option value="completed">Completed</option><option value="failed">Failed</option>
          </select>
          <select className="sl-select !w-[140px]" value={type} onChange={(e) => setType(e.target.value)}>
            <option value="">All Types</option><option value="sale">Sale</option><option value="purchase">Purchase</option><option value="nagare">Nagare</option><option value="auction">Auction</option>
          </select>
          <select className="sl-select !w-[160px]" value={cat} onChange={(e) => setCat(e.target.value)}>
            <option value="">All Categories</option><option value="local">Local</option><option value="foreign">Foreign</option>
          </select>
          <input type="date" className="sl-input !w-[150px]" defaultValue="2026-10-01" title="Start Date" />
          <input type="date" className="sl-input !w-[150px]" defaultValue="2026-11-30" title="End Date" />
        </Filters>

        <TableWrap>
          <table className="sl-table sl-first-center sl-compact">
            <thead><tr><th>Sr</th><th>Date</th><th>Type</th><th>Name</th><th>Auction</th><th>items</th><th>Payment Status</th><th>Total Amount</th><th style={{ width: 60 }}>Actions</th></tr></thead>
            <tbody>
              {list.length === 0 && <tr><td colSpan={9} className="!py-14 text-center text-[#6b7080]">No orders found</td></tr>}
              {list.map((o, i) => (
                <tr key={o.id} className={o.highlighted ? 'sl-hl' : ''}>
                  <td>
                    <div className="flex items-center justify-center gap-1">
                      <button title={o.highlighted ? 'Remove highlight' : 'Highlight'} onClick={() => toggleHl(o)}>
                        <Star size={13} className={o.highlighted ? 'fill-[#f59e0b] text-[#f59e0b]' : 'text-[#cbd5e1]'} />
                      </button>
                      {i + 1}
                    </div>
                  </td>
                  <td className="whitespace-nowrap">{o.date}<div className="font-mono text-[11px] text-[#94a3b8]">{o.no}</div></td>
                  <td><TypeChip type={o.type} /></td>
                  <td className="font-semibold">{o.party || <span className="text-[#94a3b8]">—</span>}</td>
                  <td>{o.auction || <span className="text-[#94a3b8]">—</span>}</td>
                  <td><span className="whitespace-nowrap rounded-full bg-[#f1f5f9] px-2.5 py-[3px] text-[12px] font-bold text-[#334155]">{o.items.length} {o.items.length === 1 ? 'item' : 'items'}</span></td>
                  <td><button onClick={() => { setStatusFor(o); setNewStatus(o.status); }}><StatusBadge status={o.status} /></button></td>
                  <td className="whitespace-nowrap font-bold tabular-nums">{yen(o.total)}</td>
                  <td>
                    <RowMenu items={[
                      { label: '👁️ View Details', onClick: () => setViewing(o) },
                      { label: '✏️ Edit', onClick: () => navigate(p('invoices/add')) },
                      { label: o.highlighted ? '☆ Remove Highlight' : '⭐ Highlight', onClick: () => toggleHl(o) },
                      { label: '📄 Download PDF', onClick: () => toast('Invoice generated successfully') },
                      { label: '🗑️ Delete', danger: true, onClick: () => setDeleting(o) },
                    ]}
                    />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </TableWrap>
        <Pagination total={142} />
      </Section>

      <InvoiceModal invoice={viewing} onClose={() => setViewing(null)} />

      <ConfirmDelete
        open={!!deleting}
        onClose={() => setDeleting(null)}
        title="Delete Order"
        message={`Are you sure you want to delete ${deleting?.no}? This action cannot be undone.`}
        onConfirm={() => { setRows((r) => r.filter((x) => x.id !== deleting.id)); toast('Order deleted successfully'); }}
      />

      <Modal open={!!statusFor} onClose={() => setStatusFor(null)} width={480}>
        <FormHero compact tone="emerald" icon={CheckCircle2} eyebrow={statusFor?.no} title="Update Payment Status" subtitle="Record whether this invoice has been paid, and how." onClose={() => setStatusFor(null)} />
        <form
          className="space-y-4 p-6"
          onSubmit={(e) => {
            e.preventDefault();
            setRows((r) => r.map((x) => (x.id === statusFor.id ? { ...x, status: newStatus } : x)));
            setStatusFor(null);
            toast('Payment status updated successfully');
          }}
        >
          <Field label="Payment Status">
            <select className="sl-select" value={newStatus} onChange={(e) => setNewStatus(e.target.value)}>
              <option value="pending">Pending</option><option value="completed">Completed</option><option value="failed">Failed</option>
            </select>
          </Field>
          <Field label="Payment Method">
            <select className="sl-select" defaultValue={statusFor?.method}><option>Cash</option><option>Bank</option></select>
          </Field>
          <div className="flex justify-end gap-3 pt-2">
            <Btn variant="secondary" onClick={() => setStatusFor(null)}>Cancel</Btn>
            <button type="submit" className="inline-flex h-11 items-center rounded-xl bg-[#18181c] px-5 text-[0.875rem] font-semibold text-white hover:bg-[#D7F24B] hover:text-[#18181c]">Update</button>
          </div>
        </form>
      </Modal>
    </div>
  );
}

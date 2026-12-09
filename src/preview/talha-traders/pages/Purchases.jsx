import React, { useMemo, useState } from 'react';
import { useDemoToast } from '../../kit';
import { useStore } from '../store';
import { fmtDate, num, purchases } from '../data';
import { ActionIcons, AddButton, Badge, Card, DataTable, FilterInput, FilterRow, FilterSelect, ListToolbar, PageHeader } from '../ui';

const statusTone = { Received: 'green', Pending: 'red', Ordered: 'yellow' };
const payTone = { Paid: 'green', Unpaid: 'red', Partial: 'yellow' };

export default function Purchases() {
  const { suppliers, supplier } = useStore();
  const toast = useDemoToast();
  const [search, setSearch] = useState('');
  const [filterOpen, setFilterOpen] = useState(false);
  const [f, setF] = useState({ date: '', ref: '', supplier: '', status: '', payment: '' });
  const set = (k) => (v) => setF((o) => ({ ...o, [k]: v }));

  const rows = useMemo(() => {
    const q = search.trim().toLowerCase();
    return purchases
      .map((x) => ({ ...x, id: x.ref, supplierName: supplier(x.supplierId)?.name || '-' }))
      .filter((x) => {
        if (f.date && x.date !== f.date) return false;
        if (f.ref && !x.ref.toLowerCase().includes(f.ref.toLowerCase())) return false;
        if (f.supplier && String(x.supplierId) !== f.supplier) return false;
        if (f.status && x.status !== f.status) return false;
        if (f.payment && x.payment !== f.payment) return false;
        return !q || `${x.supplierName} ${x.ref} ${x.status} ${x.payment}`.toLowerCase().includes(q);
      });
  }, [search, f, supplier]);

  const columns = [
    { label: 'Supplier Name', render: (x) => <span className="text-[#212b36] font-bold">{x.supplierName}</span> },
    { label: 'Reference', key: 'ref' },
    { label: 'Date', render: (x) => fmtDate(x.date) },
    { label: 'Status', render: (x) => <Badge tone={statusTone[x.status]}>{x.status}</Badge> },
    { label: 'Grand Total', render: (x) => `Rs. ${num(x.total)}` },
    { label: 'Paid', render: (x) => `Rs. ${num(x.paid)}` },
    { label: 'Due', render: (x) => <span className={x.due ? 'text-[#ea5455]' : ''}>Rs. {num(x.due)}</span> },
    { label: 'Payment Status', render: (x) => <Badge tone={payTone[x.payment]}>{x.payment}</Badge> },
    {
      label: 'Action',
      render: (x) => (
        <ActionIcons
          onEdit={() => toast(`Edit purchase ${x.ref} (demo)`, 'info')}
          onDelete={() => toast('Purchases are read-only in this preview.', 'info')}
        />
      ),
    },
  ];

  return (
    <div>
      <PageHeader
        title="PURCHASE LIST"
        subtitle="Manage your purchases"
        action={<AddButton onClick={() => toast('Purchase entry is not part of this preview.', 'info')}>Add New Purchases</AddButton>}
      />
      <Card>
        <div className="p-5">
          <ListToolbar search={search} setSearch={setSearch} filterOpen={filterOpen} setFilterOpen={setFilterOpen} />
          <FilterRow open={filterOpen}>
            <input
              type="date"
              value={f.date}
              onChange={(e) => set('date')(e.target.value)}
              className="h-10 min-w-[170px] flex-1 max-w-[220px] rounded-[5px] border border-[rgba(145,158,171,.32)] px-3 text-[14px] text-[#637381] outline-none focus:border-[#ff9f43]"
            />
            <FilterInput value={f.ref} onChange={set('ref')} placeholder="Enter Reference" />
            <FilterSelect value={f.supplier} onChange={set('supplier')} placeholder="Choose Supplier" options={suppliers.map((s) => [String(s.id), s.name])} />
            <FilterSelect value={f.status} onChange={set('status')} placeholder="Choose Status" options={['Received', 'Pending', 'Ordered']} />
            <FilterSelect value={f.payment} onChange={set('payment')} placeholder="Choose Payment Status" options={['Paid', 'Partial', 'Unpaid']} />
          </FilterRow>
          <DataTable columns={columns} rows={rows} />
        </div>
      </Card>
    </div>
  );
}

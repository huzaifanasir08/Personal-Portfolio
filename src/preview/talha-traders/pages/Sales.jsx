import React, { useEffect, useMemo, useRef, useState } from 'react';
import { Download, EllipsisVertical, Eye, Pencil, Trash2 } from 'lucide-react';
import { PLink, useDemoToast } from '../../kit';
import { useStore } from '../store';
import { fmtDate, invoiceNo, num, saleTotals } from '../data';
import { AddButton, Badge, Card, ConfirmDialog, DataTable, FilterInput, FilterRow, FilterSelect, ListToolbar, PageHeader } from '../ui';

function RowMenu({ sale, onDelete }) {
  const [open, setOpen] = useState(null); // fixed-position coords so the table's scroll box never clips it
  const ref = useRef(null);
  const toast = useDemoToast();
  useEffect(() => {
    if (!open) return undefined;
    const h = (e) => ref.current && !ref.current.contains(e.target) && setOpen(null);
    const close = () => setOpen(null);
    document.addEventListener('mousedown', h);
    window.addEventListener('scroll', close);
    return () => {
      document.removeEventListener('mousedown', h);
      window.removeEventListener('scroll', close);
    };
  }, [open]);
  const toggle = (e) => {
    if (open) return setOpen(null);
    const r = e.currentTarget.getBoundingClientRect();
    const top = r.bottom + 180 > window.innerHeight ? r.top - 176 : r.bottom + 4;
    return setOpen({ top, left: r.right - 170 });
  };
  const item = 'w-full flex items-center gap-2 px-3 py-2 text-[14px] text-[#212b36] hover:text-[#ff9f43] hover:bg-[#fff8f1]';
  return (
    <div ref={ref} className="relative flex justify-center">
      <button type="button" onClick={toggle} className="w-8 h-8 rounded-[5px] flex items-center justify-center text-[#637381] hover:bg-[#fff3e6]">
        <EllipsisVertical size={17} />
      </button>
      {open && (
        <div
          style={{ top: open.top, left: open.left }}
          className="fixed z-[900] w-[170px] bg-white border border-[#e8ebed] rounded-[6px] shadow-[0_5px_25px_rgba(0,0,0,0.12)] py-1.5 text-left"
        >
          <PLink to={`sales/${sale.id}`} className={item}>
            <Eye size={15} /> Sale Detail
          </PLink>
          <button type="button" className={item} onClick={() => toast('Edit Sale is shown for layout only.', 'info')}>
            <Pencil size={15} /> Edit Sale
          </button>
          <button type="button" className={item} onClick={() => toast(`Downloading ${invoiceNo(sale.id)}.pdf (demo)`, 'info')}>
            <Download size={15} /> Download pdf
          </button>
          <button
            type="button"
            className={item}
            onClick={() => {
              setOpen(null);
              onDelete(sale);
            }}
          >
            <Trash2 size={15} /> Delete Sale
          </button>
        </div>
      )}
    </div>
  );
}

const productSummary = (sale, product) => {
  const names = sale.items.map(([id]) => product(id)?.name || 'Item').join(', ');
  return names;
};

export default function Sales() {
  const { sales, customer, product, deleteSale } = useStore();
  const toast = useDemoToast();
  const [search, setSearch] = useState('');
  const [filterOpen, setFilterOpen] = useState(false);
  const [f, setF] = useState({ name: '', ref: '', status: '' });
  const [confirm, setConfirm] = useState(null);

  const rows = useMemo(() => {
    const q = search.trim().toLowerCase();
    return sales
      .map((s) => ({ ...s, ...saleTotals(s), customerName: customer(s.customerId)?.name || '-' }))
      .filter((s) => {
        if (f.name && !s.customerName.toLowerCase().includes(f.name.toLowerCase())) return false;
        if (f.ref && !invoiceNo(s.id).toLowerCase().includes(f.ref.toLowerCase())) return false;
        if (f.status === 'Completed' && !s.completed) return false;
        if (f.status === 'Processing' && s.completed) return false;
        if (f.status === 'Paid' && s.due > 0) return false;
        if (f.status === 'Due' && s.due === 0) return false;
        return !q || `${s.customerName} ${invoiceNo(s.id)} ${fmtDate(s.date)}`.toLowerCase().includes(q);
      });
  }, [sales, search, f, customer]);

  const set = (k) => (v) => setF((o) => ({ ...o, [k]: v }));

  const columns = [
    {
      label: 'Customer Name',
      render: (s) => (
        <PLink to={`sales/${s.id}`} className="text-[#212b36] font-semibold hover:text-[#ff9f43]">
          {s.customerName}
        </PLink>
      ),
    },
    { label: 'Date', render: (s) => fmtDate(s.date) },
    { label: 'Products', render: (s) => <span className="block max-w-[150px] truncate" title={s.items.map(([id]) => product(id)?.name).join(', ')}>{productSummary(s, product)}</span> },
    { label: 'Total Amount', render: (s) => num(s.total, 2) },
    { label: 'Discount', render: (s) => num(s.discount, 2) },
    { label: 'Paid', render: (s) => num(s.paid, 2) },
    { label: 'Due', render: (s) => num(s.due, 2) },
    { label: 'Status', render: (s) => (s.completed ? <Badge tone="green">Completed</Badge> : <Badge tone="red">Processing</Badge>) },
    {
      label: 'Payment',
      render: (s) => (s.due > 0 ? <span className="text-[#ea5455]">Due</span> : <span className="text-[#28c76f]">Paid</span>),
    },
    { label: 'Action', thClass: 'text-center', render: (s) => <RowMenu sale={s} onDelete={setConfirm} /> },
  ];

  return (
    <div>
      <PageHeader title="Sales List" subtitle="Manage your sales" action={<AddButton to="sales/new">Add Sales</AddButton>} />
      <Card>
        <div className="p-5">
          <ListToolbar search={search} setSearch={setSearch} filterOpen={filterOpen} setFilterOpen={setFilterOpen} />
          <FilterRow open={filterOpen}>
            <FilterInput value={f.name} onChange={set('name')} placeholder="Enter Name" />
            <FilterInput value={f.ref} onChange={set('ref')} placeholder="Enter Reference No" />
            <FilterSelect value={f.status} onChange={set('status')} placeholder="Choose Status" options={['Completed', 'Processing', 'Paid', 'Due']} />
          </FilterRow>
          <DataTable columns={columns} rows={rows} />
        </div>
      </Card>
      <ConfirmDialog
        open={!!confirm}
        onCancel={() => setConfirm(null)}
        onConfirm={() => {
          deleteSale(confirm.id);
          toast(`Sale ${invoiceNo(confirm.id)} deleted`);
          setConfirm(null);
        }}
      />
    </div>
  );
}

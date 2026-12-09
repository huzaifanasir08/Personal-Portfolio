import React, { useMemo, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Plus, Search } from 'lucide-react';
import { useDemoToast, usePreviewPath } from '../../kit';
import { useStore } from '../store';
import { CITIES, num } from '../data';
import { CancelButton, Card, Field, Input, Modal, PageHeader, Select, SubmitButton, Textarea, Thumb } from '../ui';

const today = () => new Date().toISOString().slice(0, 10);

function PlusTile({ onClick, title }) {
  return (
    <button
      type="button"
      onClick={onClick}
      title={title}
      className="shrink-0 w-10 h-10 rounded-[5px] bg-[#ff9f43] hover:bg-[#f7891f] text-white flex items-center justify-center"
    >
      <Plus size={18} strokeWidth={3} />
    </button>
  );
}

function QuickCustomer({ open, onClose, onSaved }) {
  const { addCustomer } = useStore();
  const toast = useDemoToast();
  const [f, setF] = useState({ name: '', contact: '', city: '', address: '', description: '' });
  const set = (k) => (e) => setF((o) => ({ ...o, [k]: e.target.value }));
  const submit = (e) => {
    e.preventDefault();
    if (!f.name.trim()) return toast('Customer name is required', 'error');
    const id = addCustomer({ ...f, name: f.name.trim(), contact: f.contact || '0300-0000000', city: f.city || 'Sambrial' });
    toast('Customer added successfully!');
    setF({ name: '', contact: '', city: '', address: '', description: '' });
    onSaved(id);
    return onClose();
  };
  return (
    <Modal open={open} onClose={onClose} title="Add Customer">
      <form onSubmit={submit} noValidate>
        <div className="grid sm:grid-cols-2 gap-x-5">
          <Field label="Customer Name">
            <Input value={f.name} onChange={set('name')} />
          </Field>
          <Field label="Contact">
            <Input value={f.contact} onChange={set('contact')} placeholder="0300-0000000" />
          </Field>
          <Field label="City">
            <Select value={f.city} onChange={set('city')}>
              <option value="">Choose City</option>
              {CITIES.map((c) => (
                <option key={c}>{c}</option>
              ))}
            </Select>
          </Field>
          <Field label="Address">
            <Input value={f.address} onChange={set('address')} />
          </Field>
        </div>
        <Field label="Description">
          <Textarea value={f.description} onChange={set('description')} />
        </Field>
        <SubmitButton />
        <CancelButton onClick={onClose} />
      </form>
    </Modal>
  );
}

export default function NewSale() {
  const { customers, products, categoryName, addSale } = useStore();
  const toast = useDemoToast();
  const navigate = useNavigate();
  const p = usePreviewPath();
  const qtyRef = useRef(null);

  const [customerId, setCustomerId] = useState('');
  const [date, setDate] = useState(today());
  const [query, setQuery] = useState('');
  const [selectedId, setSelectedId] = useState(null);
  const [qty, setQty] = useState('');
  const [lines, setLines] = useState([]); // { id, name, qty, price }
  const [discount, setDiscount] = useState('');
  const [paid, setPaid] = useState('');
  const [status, setStatus] = useState('');
  const [quickOpen, setQuickOpen] = useState(false);

  const inCart = (id) => lines.find((l) => l.id === id)?.qty || 0;
  const available = (prod) => prod.qty - inCart(prod.id);

  const list = useMemo(() => {
    const q = query.trim().toLowerCase();
    return products.filter((x) => !q || `${x.name} ${x.brand} ${categoryName(x.categoryId)}`.toLowerCase().includes(q));
  }, [products, query, categoryName]);

  const selected = products.find((x) => x.id === selectedId);
  const selAvail = selected ? available(selected) : 0;
  const enteredQty = parseInt(qty, 10);
  const remaining = selected ? (Number.isNaN(enteredQty) || enteredQty <= 0 ? selAvail : selAvail - enteredQty) : '';

  const grandTotal = lines.reduce((s, l) => s + l.qty * l.price, 0);
  const disc = parseFloat(discount) || 0;
  const payable = Math.max(0, grandTotal - disc);
  const paidAmt = parseFloat(paid) || 0;
  const due = Math.max(0, payable - paidAmt);

  const pickProduct = (prod) => {
    setSelectedId(prod.id);
    setQty('');
    setTimeout(() => qtyRef.current?.focus(), 0);
  };

  const onQty = (v) => {
    const n = parseInt(v, 10);
    if (selected && !Number.isNaN(n) && n > selAvail) {
      toast('Quantity cannot exceed the available stock!', 'error');
      setQty(String(selAvail));
      return;
    }
    setQty(v.replace(/[^0-9]/g, ''));
  };

  const addLine = () => {
    if (!selected) return toast('Select a product from the list first', 'error');
    if (Number.isNaN(enteredQty) || enteredQty <= 0) return toast('Please enter a valid value', 'error');
    if (enteredQty > selAvail) return toast('Quantity cannot exceed the available stock!', 'error');
    setLines((ls) => {
      const found = ls.find((l) => l.id === selected.id);
      if (found) return ls.map((l) => (l.id === selected.id ? { ...l, qty: l.qty + enteredQty } : l));
      return [...ls, { id: selected.id, name: selected.name, qty: enteredQty, price: selected.sale }];
    });
    setSelectedId(null);
    setQty('');
    return undefined;
  };

  const onDiscount = (v) => {
    const n = parseFloat(v);
    if (!Number.isNaN(n) && n > grandTotal) {
      toast('Discount cannot exceed the total price!', 'error');
      setDiscount('0');
      return;
    }
    setDiscount(v);
  };

  const onPaid = (v) => {
    const n = parseFloat(v);
    if (!Number.isNaN(n) && n > payable) {
      toast('Paid amount cannot exceed the payable amount', 'error');
      setPaid(String(payable));
      return;
    }
    setPaid(v);
  };

  const reset = () => {
    setLines([]);
    setSelectedId(null);
    setQty('');
    setDiscount('');
    setPaid('');
    setStatus('');
  };

  const submit = (e) => {
    e.preventDefault();
    if (!lines.length) return toast('Please add some products', 'error');
    if (!customerId) return toast('Please choose a customer', 'error');
    if (!date) return toast('Please choose a date', 'error');
    if (status === '') return toast('Please choose the order status', 'error');
    const id = addSale({
      customerId: Number(customerId),
      date,
      items: lines.map((l) => [l.id, l.qty, l.price]),
      discount: disc,
      paid: paidAmt,
      completed: status === '1',
    });
    toast('Sale added successfully! Stock has been updated.');
    navigate(p(`sales/${id}`));
    return undefined;
  };

  return (
    <div>
      <PageHeader title="Add Sale" subtitle="Add your new sale" />
      <Card>
        <form className="p-5" onSubmit={submit} noValidate>
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-x-6">
            <Field label="Customer">
              <div className="flex gap-2">
                <Select value={customerId} onChange={(e) => setCustomerId(e.target.value)}>
                  <option value="">Choose</option>
                  {customers.map((c) => (
                    <option key={c.id} value={c.id}>
                      {c.name}
                    </option>
                  ))}
                </Select>
                <PlusTile title="Add customer" onClick={() => setQuickOpen(true)} />
              </div>
            </Field>
            <Field label="Date">
              <Input type="date" value={date} onChange={(e) => setDate(e.target.value)} />
            </Field>
          </div>

          <Field label="Product Name">
            <div className="relative">
              <Search size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[#9aa5b1]" />
              <Input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search and select product..." className="!pl-10" />
            </div>
          </Field>

          <div className="border border-[#e8ebed] rounded-[6px] max-h-[264px] overflow-auto mb-5">
            <table className="w-full text-[14px]">
              <thead className="bg-[#fafbfe] sticky top-0 z-[1]">
                <tr>
                  {['#', 'Product Name', 'Category', 'Brand Name', 'Price', 'Available Stock'].map((h) => (
                    <th key={h} className="p-2.5 text-left font-semibold text-[#212b36] whitespace-nowrap border-b border-[#e9ecef]">
                      {h}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {list.map((x) => {
                  const av = available(x);
                  const on = x.id === selectedId;
                  return (
                    <tr
                      key={x.id}
                      onClick={() => (av > 0 ? pickProduct(x) : toast(`${x.name} is out of stock`, 'error'))}
                      className={`cursor-pointer ${on ? 'bg-[#fff3e6]' : 'hover:bg-[#fafbfe]'} ${av <= 0 ? 'opacity-50' : ''}`}
                    >
                      <td className="p-2.5 border-b border-[#e9ecef] text-[#637381]">{x.id}</td>
                      <td className="p-2.5 border-b border-[#e9ecef]">
                        <span className={`flex items-center gap-2.5 font-medium ${on ? 'text-[#ff9f43]' : 'text-[#212b36]'}`}>
                          <Thumb name={x.name} size={32} />
                          {x.name}
                        </span>
                      </td>
                      <td className="p-2.5 border-b border-[#e9ecef] text-[#637381] whitespace-nowrap">{categoryName(x.categoryId)}</td>
                      <td className="p-2.5 border-b border-[#e9ecef] text-[#637381]">{x.brand}</td>
                      <td className="p-2.5 border-b border-[#e9ecef] text-[#637381] whitespace-nowrap">{num(x.sale, 2)}</td>
                      <td className={`p-2.5 border-b border-[#e9ecef] font-semibold ${av < 20 ? 'text-[#ea5455]' : 'text-[#637381]'}`}>{av}</td>
                    </tr>
                  );
                })}
                {!list.length && (
                  <tr>
                    <td colSpan={6} className="p-5 text-center text-[#637381]">
                      No product matches “{query}”
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-[1fr_1fr_1fr_auto] gap-x-6 items-end">
            <Field label="Product Name">
              <Input value={selected?.name || ''} placeholder="Product Name " disabled />
            </Field>
            <Field label="Available Stock">
              <Input value={remaining} placeholder="Qty" disabled />
            </Field>
            <Field label="Qty">
              <Input
                ref={qtyRef}
                value={qty}
                onChange={(e) => onQty(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter') {
                    e.preventDefault();
                    addLine();
                  }
                }}
                placeholder="Qty"
                inputMode="numeric"
              />
            </Field>
            <div className="mb-5">
              <PlusTile title="Add to order" onClick={addLine} />
            </div>
          </div>

          <div className="overflow-x-auto mb-6">
            <table className="w-full text-[14px]">
              <thead className="bg-[#fafbfe] border-b border-[#e9ecef]">
                <tr>
                  {['#', 'Product Name', 'QTY', 'Price', 'Subtotal', 'Action'].map((h) => (
                    <th key={h} className="p-2.5 text-left font-semibold text-[#212b36]">
                      {h}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {lines.map((l, i) => (
                  <tr key={l.id} className="text-[#637381] font-medium">
                    <td className="p-2.5 border-b border-[#e9ecef]">{i + 1}</td>
                    <td className="p-2.5 border-b border-[#e9ecef] text-[#212b36]">{l.name}</td>
                    <td className="p-2.5 border-b border-[#e9ecef]">{l.qty}</td>
                    <td className="p-2.5 border-b border-[#e9ecef] whitespace-nowrap">Rs. {num(l.price, 2)}</td>
                    <td className="p-2.5 border-b border-[#e9ecef] whitespace-nowrap">Rs. {num(l.qty * l.price, 2)}</td>
                    <td className="p-2.5 border-b border-[#e9ecef]">
                      <button
                        type="button"
                        onClick={() => setLines((ls) => ls.filter((x) => x.id !== l.id))}
                        className="rounded-[4px] bg-[#dc3545] hover:bg-[#bb2d3b] text-white text-[12px] font-semibold px-2.5 py-1"
                      >
                        Remove
                      </button>
                    </td>
                  </tr>
                ))}
                {!lines.length && (
                  <tr>
                    <td colSpan={6} className="p-5 text-center text-[#9aa5b1] border-b border-[#e9ecef]">
                      Click a product above, enter a quantity and press + to add it to this sale.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>

          <div className="flex justify-end mb-4">
            <div className="w-full sm:w-[340px] border border-[#e8ebed] rounded-[6px] overflow-hidden">
              {[
                ['Grand Total', `Rs. ${num(grandTotal, 2)}`],
                ['Payable', `Rs. ${num(payable, 2)}`],
                ['Due', `Rs. ${num(due, 2)}`],
              ].map(([k, v], i) => (
                <div key={k} className={`flex justify-between px-4 py-2.5 ${i ? 'border-t border-[#e8ebed]' : ''}`}>
                  <h4 className="text-[14px] font-semibold text-[#212b36]">{k}</h4>
                  <h5 className={`text-[14px] font-bold ${k === 'Due' && due > 0 ? 'text-[#ea5455]' : 'text-[#212b36]'}`}>{v}</h5>
                </div>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-x-6">
            <Field label="Discount">
              <Input value={discount} onChange={(e) => onDiscount(e.target.value)} inputMode="decimal" disabled={!lines.length} />
            </Field>
            <Field label="Payable">
              <Input value={lines.length ? num(payable, 2) : ''} disabled />
            </Field>
            <Field label="Paid Amount">
              <Input value={paid} onChange={(e) => onPaid(e.target.value)} inputMode="decimal" disabled={!lines.length} />
            </Field>
            <Field label="Order Status">
              <Select value={status} onChange={(e) => setStatus(e.target.value)}>
                <option value="">Choose</option>
                <option value="0">Pending</option>
                <option value="1">Completed</option>
              </Select>
            </Field>
          </div>

          <SubmitButton />
          <CancelButton
            onClick={() => {
              reset();
              toast('Order Canceled', 'info');
            }}
          />
        </form>
      </Card>
      <QuickCustomer open={quickOpen} onClose={() => setQuickOpen(false)} onSaved={(id) => setCustomerId(String(id))} />
    </div>
  );
}

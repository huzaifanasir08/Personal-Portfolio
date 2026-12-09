import React, { useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, Car, FileText, Landmark, Plus, Search, UserPlus, Users, X } from 'lucide-react';
import { useDemoToast, usePreviewPath } from '../../kit';
import { Btn, Field, FormHero, Modal, PageHeader, yen } from '../ui';
import { ACCOUNTS, AUCTIONS, CAR_NAMES, CUSTOMERS, FEE_FIELDS, SALERS, TRANSACTIONS, fieldSign, itemTotal } from '../data';

const emptyItem = () => ({ carId: '', model: '', chassis: '', year: '', venue: '', ...Object.fromEntries(FEE_FIELDS.map((f) => [f.key, ''])) });

const START_ITEMS = [
  { id: 1, carId: 3, chassis: 'TRJ150-0123456', year: 2019, venue: '', vehicle_price: 3150000, vehicle_price_tax: 315000, recycle_fee: 12340, transport_fee: 52000, transport_fee_tax: 5200 },
  { id: 2, carId: 8, chassis: 'T32-5038871', year: 2018, venue: '', vehicle_price: 1280000, vehicle_price_tax: 128000, recycle_fee: 11820, transport_fee: 52000, transport_fee_tax: 5200 },
];

function Card({ title, icon: Icon, children, right }) {
  return (
    <div className="mb-5 rounded-[22px] border border-[#e4e7ec] bg-white/90 p-5 shadow-[0_4px_18px_-6px_rgba(15,23,42,0.06)] sm:p-6">
      <div className="mb-4 flex items-center justify-between gap-3">
        <h4 className="m-0 flex items-center gap-2 text-[0.98rem] font-bold">
          {Icon && <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-[#ede9fe] text-[#6d28d9]"><Icon size={15} /></span>}
          {title}
        </h4>
        {right}
      </div>
      {children}
    </div>
  );
}

export default function AddInvoice() {
  const navigate = useNavigate();
  const p = usePreviewPath();
  const toast = useDemoToast();
  const [type, setType] = useState('sale');
  const [account, setAccount] = useState(1);
  const [tx, setTx] = useState(null);
  const [txQuery, setTxQuery] = useState('');
  const [party, setParty] = useState(CUSTOMERS[0]);
  const [items, setItems] = useState(START_ITEMS);
  const [cur, setCur] = useState(emptyItem());
  const [editingId, setEditingId] = useState(null);
  const [partyModal, setPartyModal] = useState(false);
  const [carSource, setCarSource] = useState('false');

  const acc = ACCOUNTS.find((a) => a.id === Number(account));
  const parties = type === 'purchase' ? SALERS : CUSTOMERS;
  const total = useMemo(() => items.reduce((s, it) => s + itemTotal(type, it), 0), [items, type]);
  const curTotal = itemTotal(type, cur);
  const txList = TRANSACTIONS.filter((t) => t.account === Number(account) && (!txQuery || t.desc.toLowerCase().includes(txQuery.toLowerCase()))).slice(0, 5);

  const addItem = () => {
    if (!cur.carId || !cur.chassis) { toast('Select a car name and enter a chassis number', 'error'); return; }
    const clean = { ...cur, carId: Number(cur.carId) };
    FEE_FIELDS.forEach((f) => { clean[f.key] = Number(cur[f.key] || 0); });
    if (editingId) setItems((l) => l.map((x) => (x.id === editingId ? { ...clean, id: editingId } : x)));
    else setItems((l) => [...l, { ...clean, id: Date.now() }]);
    setCur(emptyItem());
    setEditingId(null);
  };

  const setFee = (k, v) => {
    const next = { ...cur, [k]: v };
    const taxKey = `${k}_tax`;
    if (FEE_FIELDS.some((f) => f.key === taxKey)) next[taxKey] = v === '' ? '' : Math.round(Number(v) * 0.1);
    setCur(next);
  };

  return (
    <div>
      <PageHeader title="Invoices" subtitle="Create a sale, purchase or nagare invoice with vehicle line items" />
      <div className="sl-invoice-bg rounded-[28px] border-[1.5px] border-[#e2e8f0]/85 p-4 shadow-[0_10px_30px_-6px_rgba(15,23,42,0.05)] sm:p-7">
        <FormHero
          tone="violet"
          icon={FileText}
          eyebrow="New invoice"
          title="Add New Invoice"
          subtitle="Fill in the customer, vehicle and line items. Totals and tax are calculated as you go."
          actions={<button type="button" onClick={() => navigate(p('invoices'))} className="inline-flex items-center gap-1.5 rounded-xl border border-white bg-white/80 px-3 py-1.5 text-[0.8rem] font-semibold"><ArrowLeft size={14} /> Back to Invoices</button>}
        />

        <form onSubmit={(e) => { e.preventDefault(); toast('Invoice saved successfully'); navigate(p('invoices')); }}>
          <Card title="Invoice Details" icon={FileText}>
            <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
              <Field label="Type">
                <select className="sl-select" value={type} onChange={(e) => { setType(e.target.value); setParty(e.target.value === 'purchase' ? SALERS[0] : CUSTOMERS[0]); }}>
                  <option value="sale">Sale</option><option value="purchase">Purchase</option><option value="nagare">Nagare</option>
                </select>
              </Field>
              <Field label="Date"><input type="date" className="sl-input" defaultValue="2026-11-25" /></Field>
              <Field label="Category">
                <select className="sl-select" defaultValue="foreign"><option value="local">Local</option><option value="foreign">Foreign</option></select>
              </Field>
              <Field label="Company Bank Account">
                <select className="sl-select" value={account} onChange={(e) => { setAccount(e.target.value); setTx(null); }}>
                  <option value="">Select Account</option>
                  {ACCOUNTS.map((a) => <option key={a.id} value={a.id}>{a.bank} - {a.number}</option>)}
                </select>
              </Field>
            </div>
            {acc && (
              <div className="mt-4 grid gap-3 rounded-2xl border border-dashed border-[#cbd5e1] bg-[#f8fafc] p-4 text-[0.82rem] sm:grid-cols-5">
                {[['Company Bank Name', acc.bank], ['Company Account Number', acc.number], ['Account Holder', acc.holder], ['Company Branch Code', acc.branch], ['Company SWIFT Code', acc.swift]].map(([l, v]) => (
                  <div key={l}><div className="text-[0.7rem] font-bold uppercase tracking-[0.04em] text-[#94a3b8]">{l}</div><div className="font-semibold">{v}</div></div>
                ))}
              </div>
            )}
          </Card>

          <Card title="Select Transaction (Optional)" icon={Landmark}>
            {tx ? (
              <div className="rounded-2xl border-2 border-[#C7B8FF] bg-[#C7B8FF]/[0.12] p-4">
                <div className="mb-1 text-[0.9rem] font-bold">Selected Transaction</div>
                {tx.id ? <div className="text-[0.85rem]">{tx.date} · {tx.desc} · Deposit {yen(tx.deposit)} · Withdraw {yen(tx.withdraw)}</div> : <div className="text-[0.85rem] text-[#6b7080]">No transaction linked</div>}
                <Btn variant="secondary" className="!mt-3 !h-8 !px-3 !text-[0.75rem]" onClick={() => setTx(null)}>Change</Btn>
              </div>
            ) : (
              <>
                <div className="relative mb-3">
                  <Search size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[#94a3b8]" />
                  <input className="sl-input !pl-10" placeholder="Search transactions..." value={txQuery} onChange={(e) => setTxQuery(e.target.value)} />
                </div>
                <div className="space-y-2">
                  {txList.length === 0 && <div className="p-6 text-center text-[0.875rem] text-[#6b7080]">No transactions found</div>}
                  {txList.map((t) => (
                    <button type="button" key={t.id} onClick={() => setTx(t)} className="flex w-full items-center justify-between rounded-xl border border-[#e4e7ec] bg-white px-4 py-2.5 text-left text-[0.84rem] hover:border-[#C7B8FF]">
                      <span><span className="font-mono text-[11px] text-[#94a3b8]">{t.id}</span> · {t.date} · <b>{t.desc}</b></span>
                      <span className={t.deposit ? 'font-bold text-[#047857]' : 'font-bold text-[#be123c]'}>{t.deposit ? `+${yen(t.deposit)}` : `-${yen(t.withdraw)}`}</span>
                    </button>
                  ))}
                </div>
                <Btn variant="secondary" className="!mt-3 w-full" onClick={() => setTx({})}>Skip - Add Order Without Transaction</Btn>
              </>
            )}
          </Card>

          <Card
            title={type === 'purchase' ? 'Seller' : `Customer${type === 'nagare' ? ' (Optional)' : ''}`}
            icon={Users}
            right={<button type="button" onClick={() => setPartyModal(true)} className="inline-flex items-center gap-1 text-[0.825rem] font-bold text-[#18181c] hover:underline"><UserPlus size={14} /> Add new {type === 'purchase' ? 'seller' : 'customer'}</button>}
          >
            <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
              <Field label={type === 'purchase' ? 'Saler Name' : 'Customer Name'}>
                <select className="sl-select" value={party?.id || ''} onChange={(e) => setParty(parties.find((x) => x.id === Number(e.target.value)))}>
                  {parties.map((c) => <option key={c.id} value={c.id}>{c.name}</option>)}
                </select>
              </Field>
              <Field label="Phone"><input className="sl-input" value={party?.phone || ''} readOnly /></Field>
              <Field label="Address"><input className="sl-input" defaultValue="Overseas (export)" /></Field>
              <Field label="Payment Status"><select className="sl-select" defaultValue="pending"><option value="pending">Pending</option><option value="completed">Completed</option><option value="failed">Failed</option></select></Field>
              <Field label="Payment Method"><select className="sl-select" defaultValue="Bank"><option>Cash</option><option>Bank</option></select></Field>
              <Field label={type === 'purchase' ? 'Saler Bank Name' : 'Customer Bank Name'}><input className="sl-input" value={party?.bank || ''} readOnly /></Field>
              <Field label={type === 'purchase' ? 'Saler Account Number' : 'Customer Account Number'}><input className="sl-input" value={party?.account || ''} readOnly /></Field>
              <Field label={type === 'purchase' ? 'Saler Branch Code' : 'Customer Branch Code'}><input className="sl-input" value={party?.branch || ''} readOnly /></Field>
              <Field label="Auction House">
                <select className="sl-select" defaultValue=""><option value="">Select Auction</option>{AUCTIONS.map((a) => <option key={a.id}>{a.name}</option>)}</select>
              </Field>
            </div>
            <Field label="Notes" className="mt-4"><textarea rows={2} className="sl-input" placeholder="Shipping vessel, port, remarks..." defaultValue="RoRo from Yokohama, ETD 5 Dec" /></Field>
          </Card>

          <Card title="Vehicle Items" icon={Car} right={<span className="rounded-full bg-[#f1f5f9] px-3 py-1 text-[12px] font-bold">{items.length} items</span>}>
            <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
              <Field label="Car Source">
                <select className="sl-select" value={carSource} onChange={(e) => setCarSource(e.target.value)}><option value="false">Add New Car</option><option value="true">Select Existing Car</option></select>
              </Field>
              <Field label="Car Name (Company - Model)">
                <select className="sl-select" value={cur.carId} onChange={(e) => setCur({ ...cur, carId: e.target.value })}>
                  <option value="">Search car names...</option>
                  {CAR_NAMES.map((c) => <option key={c.id} value={c.id}>{c.company} - {c.model}</option>)}
                </select>
              </Field>
              <Field label="Chassis Number"><input className="sl-input" placeholder="e.g. ZVW51-6123987" value={cur.chassis} onChange={(e) => setCur({ ...cur, chassis: e.target.value })} /></Field>
              <Field label="Year"><input className="sl-input" type="number" placeholder="2019" value={cur.year} onChange={(e) => setCur({ ...cur, year: e.target.value })} /></Field>
            </div>

            <div className="mt-5 grid gap-x-4 gap-y-3 sm:grid-cols-2 xl:grid-cols-4">
              {FEE_FIELDS.map((f) => {
                const sign = fieldSign(type, f.key);
                return (
                  <Field key={f.key} label={<><span className={sign === '+' ? 'font-[800] text-[#047857]' : 'font-[800] text-[#be123c]'}>({sign})</span> {f.label}</>}>
                    <input
                      type="number"
                      className={`sl-input ${f.type === 'tax' ? '!bg-[#f8fafc]' : ''}`}
                      placeholder="0"
                      value={cur[f.key]}
                      onChange={(e) => (f.type === 'tax' ? setCur({ ...cur, [f.key]: e.target.value }) : setFee(f.key, e.target.value))}
                    />
                  </Field>
                );
              })}
            </div>

            <div className="mt-5 flex flex-wrap items-center gap-3">
              <Btn variant="secondary" onClick={addItem}><Plus size={15} /> {editingId ? 'Update Item' : 'Add Item'}</Btn>
              {editingId && <Btn variant="secondary" onClick={() => { setCur(emptyItem()); setEditingId(null); }}>Cancel Edit</Btn>}
              <span className="ml-auto text-[0.85rem] text-[#6b7080]">Current item total: <b className="text-[#18181c]">{yen(curTotal)}</b></span>
            </div>

            <div className="mt-5 space-y-2.5">
              {items.map((it) => {
                const c = CAR_NAMES.find((x) => x.id === it.carId);
                const editing = editingId === it.id;
                return (
                  <div
                    key={it.id}
                    onClick={() => { setEditingId(it.id); setCur({ ...emptyItem(), ...it }); }}
                    className={`flex cursor-pointer items-center justify-between gap-3 rounded-2xl px-4 py-3 shadow-[0_1px_2px_rgba(0,0,0,0.04),0_8px_24px_rgba(0,0,0,0.06)] ${editing ? 'border-2 border-[#C7B8FF] bg-[#C7B8FF]/[0.12]' : 'border border-[#e4e7ec] bg-white'}`}
                  >
                    <div className="text-[0.88rem]">
                      <strong>{c ? `${c.company} - ${c.model}` : 'Unknown Category'}</strong> - {it.chassis} ({it.year})
                      <div className="text-[0.78rem] text-[#6b7080]">{it.venue ? `Venue: ${it.venue} | ` : ''}Total: {yen(itemTotal(type, it))}</div>
                    </div>
                    <button type="button" onClick={(e) => { e.stopPropagation(); setItems((l) => l.filter((x) => x.id !== it.id)); }} className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#ffe4e6] text-[#be123c]"><X size={15} /></button>
                  </div>
                );
              })}
            </div>
          </Card>

          <div className="flex flex-wrap items-center justify-between gap-4 rounded-[22px] border border-[#e4e7ec] bg-[#18181c] px-6 py-4 text-white">
            <div>
              <div className="text-[0.72rem] font-bold uppercase tracking-[0.08em] text-[#D7F24B]">Invoice Total</div>
              <div className="text-[1.7rem] font-[800]" style={{ fontFamily: "'Plus Jakarta Sans'" }}>{yen(total)}</div>
            </div>
            <div className="flex gap-3">
              <button type="button" onClick={() => navigate(p('invoices'))} className="h-11 rounded-xl border border-white/20 px-5 text-[0.875rem] font-semibold text-white hover:bg-white/10">Cancel</button>
              <button type="submit" className="h-11 rounded-xl bg-[#D7F24B] px-6 text-[0.875rem] font-bold text-[#18181c] hover:bg-white">Add Invoice</button>
            </div>
          </div>
        </form>
      </div>

      <Modal open={partyModal} onClose={() => setPartyModal(false)} width={620}>
        <FormHero compact tone="violet" icon={UserPlus} eyebrow={type === 'purchase' ? 'Seller' : 'Customer'} title={type === 'purchase' ? 'Add New Seller' : 'Add New Customer'} subtitle="Saved to your contacts and filled in on this invoice." onClose={() => setPartyModal(false)} />
        <form className="grid gap-4 p-6 sm:grid-cols-2" onSubmit={(e) => { e.preventDefault(); setPartyModal(false); toast('Customer added and selected'); }}>
          {[['Name', 'Full Name'], ['Email', 'email@example.com'], ['Phone', 'Phone number'], ['Address', 'Full Address'], ['Bank Name', 'Bank Name'], ['Account Number', 'Account Number'], ['Branch Code', 'Branch Code']].map(([l, ph]) => (
            <Field key={l} label={<>{l} <span className="text-[#ef4444]">*</span></>}><input required className="sl-input" placeholder={ph} /></Field>
          ))}
          <Field label="Swift Code (Optional)"><input className="sl-input" placeholder="SWIFT / BIC Code" /></Field>
          <div className="flex justify-end gap-3 sm:col-span-2">
            <Btn variant="secondary" onClick={() => setPartyModal(false)}>Cancel</Btn>
            <button type="submit" className="h-11 rounded-xl bg-[#18181c] px-5 text-[0.875rem] font-semibold text-white hover:bg-[#D7F24B] hover:text-[#18181c]">Save</button>
          </div>
        </form>
      </Modal>
    </div>
  );
}

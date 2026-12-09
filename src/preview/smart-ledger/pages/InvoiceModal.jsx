import React from 'react';
import { Download, FileText, Printer, X } from 'lucide-react';
import { useDemoToast } from '../../kit';
import { Modal, StatusBadge, TypeChip, yen } from '../ui';
import { ACCOUNTS, FEE_FIELDS, carLabel, fieldSign, itemTotal } from '../data';

export default function InvoiceModal({ invoice, onClose }) {
  const toast = useDemoToast();
  if (!invoice) return null;
  const acc = ACCOUNTS.find((a) => a.id === invoice.account);
  const partyLabel = invoice.type === 'purchase' ? 'Seller Details' : 'Customer Details';
  return (
    <Modal open={!!invoice} onClose={onClose} width={900}>
      <div className="flex items-center justify-between gap-3 rounded-t-[28px] border-b border-[#e4e7ec] bg-gradient-to-r from-[#f5f3ff] to-[#ecfccb] px-6 py-5">
        <div className="flex items-center gap-3">
          <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#18181c] text-[#D7F24B]"><FileText size={20} /></div>
          <div>
            <h3 className="m-0 text-[1.2rem] font-[800]">Invoice {invoice.no}</h3>
            <div className="mt-1 flex flex-wrap items-center gap-2 text-[0.8rem] text-[#6b7080]">
              {invoice.date} · <TypeChip type={invoice.type} /> <StatusBadge status={invoice.status} />
              <span className="rounded-md bg-white px-2 py-[2px] text-[11px] font-bold capitalize text-[#334155]">{invoice.category}</span>
            </div>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <button title="Download PDF" onClick={() => toast(`${invoice.no}.pdf generated`)} className="flex h-9 items-center gap-1.5 rounded-xl border border-[#e4e7ec] bg-white px-3 text-[13px] font-semibold"><Download size={14} className="text-[#dc2626]" /> PDF</button>
          <button title="Print Invoice" onClick={() => toast('Sent to printer', 'info')} className="flex h-9 items-center gap-1.5 rounded-xl border border-[#e4e7ec] bg-white px-3 text-[13px] font-semibold"><Printer size={14} /> Print</button>
          <button onClick={onClose} className="flex h-9 w-9 items-center justify-center rounded-full bg-white/80"><X size={16} /></button>
        </div>
      </div>

      <div className="grid gap-4 p-6 md:grid-cols-2">
        <div className="rounded-2xl border border-[#e4e7ec] bg-white/90 p-5">
          <h4 className="m-0 mb-3 text-[0.95rem] font-bold">{partyLabel}</h4>
          {[
            ['Name:', invoice.party || '—'],
            ['Phone:', invoice.party ? '+00-0000-0000' : '—'],
            ['Address:', invoice.party ? (invoice.category === 'foreign' ? 'Overseas (export)' : 'Kanagawa, Japan') : '—'],
            ['Method:', invoice.method],
          ].map(([l, v]) => (
            <div key={l} className="flex gap-2 py-1 text-[0.86rem]"><span className="min-w-[80px] text-[#6b7080]">{l}</span><span className="font-semibold">{v}</span></div>
          ))}
        </div>
        <div className="rounded-2xl border border-[#e4e7ec] bg-white/90 p-5">
          <h4 className="m-0 mb-3 text-[0.95rem] font-bold">Bank Account &amp; Summary</h4>
          <div className="flex gap-2 py-1 text-[0.86rem]"><span className="min-w-[110px] text-[#6b7080]">Bank Account:</span><span className="font-semibold">{acc ? `${acc.bank} - ${acc.number}` : '—'}</span></div>
          <div className="flex gap-2 py-1 text-[0.86rem]"><span className="min-w-[110px] text-[#6b7080]">Auction House:</span><span className="font-semibold">{invoice.auction || '—'}</span></div>
          <div className="mt-3 flex items-center justify-between rounded-xl bg-[#f7fee7] px-4 py-3">
            <span className="text-[0.9rem] font-semibold">Total Amount:</span>
            <span className="text-[1.35rem] font-[800]" style={{ fontFamily: "'Plus Jakarta Sans'" }}>{yen(invoice.total)}</span>
          </div>
        </div>
      </div>

      <div className="px-6 pb-6">
        <h4 className="m-0 mb-3 text-[1rem] font-bold">Vehicle Items ({invoice.items.length})</h4>
        <div className="sl-scroll overflow-x-auto">
          <table className="sl-table">
            <thead><tr><th>Item</th><th>Chassis No</th><th>Year</th><th>Venue</th><th>Price / Tax</th><th>Fees</th><th style={{ textAlign: 'right' }}>Subtotal</th></tr></thead>
            <tbody>
              {invoice.items.map((it) => {
                const price = (it.vehicle_price || 0) + (it.successful_bid || 0);
                const tax = FEE_FIELDS.filter((f) => f.type === 'tax').reduce((s, f) => s + (it[f.key] || 0), 0);
                const fees = FEE_FIELDS.filter((f) => f.type === 'fee').reduce((s, f) => s + (it[f.key] || 0), 0);
                return (
                  <tr key={it.chassis}>
                    <td className="font-semibold">{carLabel(it.carId)}</td>
                    <td className="font-mono text-[12.5px]">{it.chassis}</td>
                    <td>{it.year}</td>
                    <td>{it.venue || '—'}</td>
                    <td>{yen(price)}<div className="text-[11.5px] text-[#6b7080]">Tax {yen(tax)}</div></td>
                    <td>{yen(fees)}</td>
                    <td className="text-right font-bold">{yen(itemTotal(invoice.type, it))}</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
        <div className="mt-4 rounded-2xl border border-[#e4e7ec] bg-white/90 p-4">
          <h5 className="m-0 mb-2 text-[0.78rem] font-bold uppercase tracking-[0.06em] text-[#6b7080]">Fee breakdown (first item)</h5>
          <div className="grid gap-x-6 gap-y-1 text-[0.8rem] sm:grid-cols-2">
            {FEE_FIELDS.filter((f) => invoice.items[0][f.key]).map((f) => (
              <div key={f.key} className="flex justify-between border-b border-dashed border-[#e4e7ec] py-1">
                <span><span className={fieldSign(invoice.type, f.key) === '+' ? 'font-bold text-[#047857]' : 'font-bold text-[#be123c]'}>({fieldSign(invoice.type, f.key)})</span> {f.label}</span>
                <span className="font-semibold tabular-nums">{yen(invoice.items[0][f.key])}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </Modal>
  );
}

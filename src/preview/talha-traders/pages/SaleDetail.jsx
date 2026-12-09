import React from 'react';
import { useParams } from 'react-router-dom';
import { ArrowLeft, FileSpreadsheet, FileText, Printer } from 'lucide-react';
import { PLink, useDemoToast } from '../../kit';
import { useStore } from '../store';
import { fmtDate, invoiceNo, num, saleTotals } from '../data';
import { Card, PageHeader, Thumb } from '../ui';

export default function SaleDetail() {
  const { saleId } = useParams();
  const { sales, customer, product } = useStore();
  const toast = useDemoToast();
  const sale = sales.find((s) => String(s.id) === saleId);

  if (!sale) {
    return (
      <div>
        <PageHeader title="Sale Details" subtitle="View sale details" />
        <Card>
          <div className="p-10 text-center text-[#637381]">
            Sale #{saleId} was not found.{' '}
            <PLink to="sales" className="text-[#ff9f43] font-semibold">
              Back to Sales List
            </PLink>
          </div>
        </Card>
      </div>
    );
  }

  const c = customer(sale.customerId) || {};
  const { total, payable, due } = saleTotals(sale);
  const dark = '#801a00';
  const ok = '#2E7D32';

  return (
    <div>
      <PageHeader
        title="Sale Details"
        subtitle="View sale details"
        action={
          <PLink to="sales" className="inline-flex items-center gap-1.5 text-[14px] font-semibold text-[#637381] hover:text-[#ff9f43]">
            <ArrowLeft size={16} /> Sales List
          </PLink>
        }
      />
      <Card>
        <div className="p-5">
          <div className="flex flex-wrap items-start justify-between gap-3 pb-4 border-b border-[#e8ebed]">
            <div>
              <h2 className="text-[16px] font-bold text-[#212b36]">Sale Detail : &nbsp;{invoiceNo(sale.id)}</h2>
              <h2 className="text-[16px] font-bold text-[#212b36] mt-1">Sale Date : &nbsp;{fmtDate(sale.date)}</h2>
            </div>
            <div className="flex items-center gap-2">
              {[
                ['pdf', FileText, '#ea5455'],
                ['excel', FileSpreadsheet, '#28c76f'],
                ['print', Printer, '#637381'],
              ].map(([label, Icon, color]) => (
                <button
                  key={label}
                  type="button"
                  title={label}
                  onClick={() => toast(`${label.toUpperCase()} of ${invoiceNo(sale.id)} (demo)`, 'info')}
                  className="w-9 h-9 rounded-[5px] border border-[#e8ebed] flex items-center justify-center hover:bg-[#fafbfe]"
                >
                  <Icon size={19} color={color} strokeWidth={1.7} />
                </button>
              ))}
            </div>
          </div>

          <div className="text-[14px] leading-6 text-[#555] my-4">
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pb-5">
              <div>
                <div className="text-[#7367F0] font-semibold leading-[35px]">Customer Info</div>
                <div className="text-black">{c.name}</div>
                <div className="text-black">{c.contact}</div>
                <div className="text-black">{c.address}</div>
              </div>
              <div>
                <div className="text-[#7367F0] font-semibold leading-[35px]">Invoice Info</div>
                <div className="text-black">Payment Status</div>
                <div className="text-black">Status</div>
              </div>
              <div className="sm:text-right">
                <div className="leading-[35px]">&nbsp;</div>
                <div style={{ color: due > 0 ? dark : ok }}>{due > 0 ? 'Due' : 'Paid'}</div>
                <div style={{ color: sale.completed ? ok : dark }}>{sale.completed ? 'Completed' : 'In Progress'}</div>
              </div>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left">
                <thead>
                  <tr className="bg-[#F3F2F7]">
                    {['Product Name', 'QTY', 'Price', 'Subtotal'].map((h) => (
                      <td key={h} className="p-2.5 font-semibold text-[#5E5873]">
                        {h}
                      </td>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {sale.items.map(([pid, q, price]) => {
                    const name = product(pid)?.name || 'Deleted product';
                    return (
                      <tr key={pid} className="border-b border-[#E9ECEF]">
                        <td className="p-2.5">
                          <span className="flex items-center gap-2.5 text-[#212b36]">
                            <Thumb name={name} />
                            {name}
                          </span>
                        </td>
                        <td className="p-2.5">{q}</td>
                        <td className="p-2.5 whitespace-nowrap">{num(price, 2)}</td>
                        <td className="p-2.5 whitespace-nowrap">{num(q * price, 2)}</td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:w-[70%] lg:ml-auto">
            {[
              [
                ['Total Amount', total],
                ['Discount', sale.discount],
                ['Payable Amount', payable],
              ],
              [
                ['Received', sale.paid],
                ['Due', due],
              ],
            ].map((block, i) => (
              <ul key={i} className="border border-[#e8ebed] rounded-[6px] overflow-hidden self-start">
                {block.map(([k, v], j) => (
                  <li key={k} className={`flex justify-between px-4 py-3 ${j ? 'border-t border-[#e8ebed]' : ''}`}>
                    <h4 className="text-[14px] font-semibold text-[#212b36]">{k}</h4>
                    <h5 className={`text-[14px] font-bold ${k === 'Due' && v > 0 ? 'text-[#ea5455]' : 'text-[#212b36]'}`}>Rs. {num(v, 2)}</h5>
                  </li>
                ))}
              </ul>
            ))}
          </div>
        </div>
      </Card>
    </div>
  );
}

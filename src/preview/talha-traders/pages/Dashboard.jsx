import React, { useMemo, useState } from 'react';
import { ChevronDown, EllipsisVertical, File, FileText, Receipt, ShoppingBag, TrendingUp, User, UserCheck, Wallet } from 'lucide-react';
import { PLink } from '../../kit';
import { useStore } from '../store';
import { MONTHS, chartData, fmtDate, num, purchases, rs, saleTotals } from '../data';
import { Card, Thumb } from '../ui';

function Widget({ icon: Icon, color, tint, value, label }) {
  return (
    <div className="bg-white border border-[#e8ebed] rounded-[6px] p-5 flex items-center gap-4">
      <span className="w-12 h-12 rounded-full flex items-center justify-center shrink-0" style={{ background: tint }}>
        <Icon size={22} color={color} strokeWidth={2} />
      </span>
      <div className="min-w-0">
        <h5 className="text-[18px] font-bold text-[#212b36] mb-1 truncate">{value}</h5>
        <h6 className="text-[14px] text-[#212b36]">{label}</h6>
      </div>
    </div>
  );
}

function CountCard({ bg, value, label, icon: Icon }) {
  return (
    <div className="rounded-[6px] p-5 min-h-[98px] flex items-center justify-between text-white" style={{ background: bg }}>
      <div>
        <h4 className="text-[24px] font-bold leading-tight">{value}</h4>
        <h5 className="text-[14px] font-medium mt-1">{label}</h5>
      </div>
      <Icon size={44} strokeWidth={1.4} />
    </div>
  );
}

function SalesChart({ year }) {
  const [hover, setHover] = useState(null);
  const { sales, purchase } = chartData[year];
  const W = 720;
  const H = 300;
  const pad = { l: 52, r: 12, t: 14, b: 30 };
  const max = 800;
  const innerH = H - pad.t - pad.b;
  const zero = pad.t + innerH / 2;
  const scale = innerH / 2 / max;
  const step = (W - pad.l - pad.r) / 12;
  const barW = Math.max(10, step * 0.32);
  const ticks = [800, 400, 0, -400, -800];

  return (
    <div className="relative">
      <svg viewBox={`0 0 ${W} ${H}`} className="w-full h-auto" role="img" aria-label="Monthly sales and purchases">
        {ticks.map((t) => {
          const y = zero - t * scale;
          return (
            <g key={t}>
              <line x1={pad.l} x2={W - pad.r} y1={y} y2={y} stroke={t === 0 ? '#d9dde3' : '#eef0f3'} />
              <text x={pad.l - 10} y={y + 4} textAnchor="end" fontSize="13" fill="#637381">
                {t === 0 ? '0' : `${t}k`}
              </text>
            </g>
          );
        })}
        {MONTHS.map((m, i) => {
          const cx = pad.l + step * i + step / 2;
          const sh = sales[i] * scale;
          const ph = purchase[i] * scale;
          const on = hover === i;
          return (
            <g key={m} onMouseEnter={() => setHover(i)} onMouseLeave={() => setHover(null)} style={{ cursor: 'pointer' }}>
              <rect x={cx - step / 2} y={pad.t} width={step} height={innerH} fill={on ? '#f6f7fb' : 'transparent'} />
              <rect x={cx - barW / 2} y={zero - sh} width={barW} height={sh} rx="3" fill="#28C76F" />
              <rect x={cx - barW / 2} y={zero} width={barW} height={ph} rx="3" fill="#EA5455" />
              <text x={cx} y={H - 8} textAnchor="middle" fontSize="13" fill="#637381">
                {m}
              </text>
            </g>
          );
        })}
      </svg>
      {hover !== null && (
        <div
          className="pointer-events-none absolute top-2 bg-white border border-[#e8ebed] rounded-[5px] shadow-lg text-[12px] min-w-[150px]"
          style={{ left: `${Math.min(78, ((52 + ((720 - 64) / 12) * (hover + 1)) / 720) * 100)}%` }}
        >
          <div className="px-3 py-1.5 bg-[#f3f4f6] font-semibold text-[#212b36] border-b border-[#e8ebed]">
            {MONTHS[hover]} {year}
          </div>
          <div className="px-3 py-1.5 space-y-1">
            <div className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-[#28C76F]" /> Sales: <b className="ml-auto">Rs. {num(sales[hover])}k</b>
            </div>
            <div className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-[#EA5455]" /> Purchase: <b className="ml-auto">Rs. {num(purchase[hover])}k</b>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default function Dashboard() {
  const { sales, customers, suppliers, products, categoryName } = useStore();
  const [year, setYear] = useState('2025');
  const [yearOpen, setYearOpen] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  const stats = useMemo(() => {
    let saleAmount = 0;
    let saleDue = 0;
    sales.forEach((s) => {
      const t = saleTotals(s);
      saleAmount += t.payable;
      saleDue += t.due;
    });
    const purchaseDue = purchases.reduce((a, p) => a + p.due, 0);
    const purchaseAmount = purchases.reduce((a, p) => a + p.total, 0);
    return { saleAmount, saleDue, purchaseDue, purchaseAmount };
  }, [sales]);

  const recent = [...products].sort((a, b) => b.added.localeCompare(a.added)).slice(0, 4);
  const expired = [...products].sort((a, b) => a.expiry.localeCompare(b.expiry)).slice(0, 4);

  return (
    <div>
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-6 mb-6">
        <Widget icon={Wallet} color="#f96e6f" tint="rgba(249,110,111,.12)" value={rs(stats.purchaseDue)} label="Total Purchase Due" />
        <Widget icon={TrendingUp} color="#28c76f" tint="rgba(40,199,111,.12)" value={rs(stats.saleDue)} label="Total Sales Due" />
        <Widget icon={Receipt} color="#00cfe8" tint="rgba(0,207,232,.12)" value={rs(stats.saleAmount)} label="Total Sale Amount" />
        <Widget icon={ShoppingBag} color="#ea5455" tint="rgba(234,84,85,.12)" value={rs(stats.purchaseAmount)} label="Total Purchase Amount" />
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-6 mb-6">
        <CountCard bg="#ff9f43" value={customers.length} label="Customers" icon={User} />
        <CountCard bg="#00cfe8" value={suppliers.length} label="Suppliers" icon={UserCheck} />
        <CountCard bg="#1b2850" value={purchases.length} label="Purchase Invoice" icon={FileText} />
        <CountCard bg="#28c76f" value={sales.length} label="Sales Invoice" icon={File} />
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-12 gap-6">
        <Card className="xl:col-span-7 !mb-0">
          <div className="flex flex-wrap items-center justify-between gap-3 px-5 pt-5">
            <h5 className="text-[18px] font-bold text-[#212b36]">Purchase &amp; Sales</h5>
            <div className="flex items-center gap-5">
              <ul className="flex items-center gap-4 text-[13px] text-[#637381] font-medium">
                <li className="flex items-center gap-1.5">
                  <span className="w-2.5 h-2.5 rounded-full bg-[#28c76f]" /> Sales
                </li>
                <li className="flex items-center gap-1.5">
                  <span className="w-2.5 h-2.5 rounded-full bg-[#ea5455]" /> Purchase
                </li>
              </ul>
              <div className="relative">
                <button
                  type="button"
                  onClick={() => setYearOpen((v) => !v)}
                  className="h-8 px-3 rounded-[5px] border border-[#e8ebed] text-[13px] font-semibold text-[#212b36] flex items-center gap-2"
                >
                  {year} <ChevronDown size={14} />
                </button>
                {yearOpen && (
                  <ul className="absolute right-0 mt-1 w-24 bg-white border border-[#e8ebed] rounded-[5px] shadow-lg z-10 py-1">
                    {Object.keys(chartData)
                      .sort()
                      .reverse()
                      .map((y) => (
                        <li key={y}>
                          <button
                            type="button"
                            onClick={() => {
                              setYear(y);
                              setYearOpen(false);
                            }}
                            className={`w-full text-left px-3 py-1.5 text-[13px] hover:bg-[#fff3e6] ${y === year ? 'text-[#ff9f43] font-semibold' : 'text-[#212b36]'}`}
                          >
                            {y}
                          </button>
                        </li>
                      ))}
                  </ul>
                )}
              </div>
            </div>
          </div>
          <div className="p-5">
            <SalesChart year={year} />
          </div>
        </Card>

        <Card className="xl:col-span-5 !mb-0">
          <div className="flex items-center justify-between px-5 pt-5">
            <h4 className="text-[18px] font-bold text-[#212b36]">Recently Added Products</h4>
            <div className="relative">
              <button type="button" onClick={() => setMenuOpen((v) => !v)} className="w-8 h-8 flex items-center justify-center text-[#637381]">
                <EllipsisVertical size={18} />
              </button>
              {menuOpen && (
                <ul className="absolute right-0 mt-1 w-40 bg-white border border-[#e8ebed] rounded-[5px] shadow-lg z-10 py-1 text-[14px]">
                  <li>
                    <PLink to="products" className="block px-3 py-2 hover:text-[#ff9f43]">
                      Product List
                    </PLink>
                  </li>
                  <li>
                    <PLink to="products/add" className="block px-3 py-2 hover:text-[#ff9f43]">
                      Product Add
                    </PLink>
                  </li>
                </ul>
              )}
            </div>
          </div>
          <div className="p-5 overflow-x-auto">
            <table className="w-full text-[14px]">
              <thead className="bg-[#fafbfe] border-b border-[#e9ecef]">
                <tr>
                  {['Sno', 'Products', 'Price'].map((h) => (
                    <th key={h} className="p-2.5 text-left font-semibold text-[#212b36]">
                      {h}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {recent.map((p, i) => (
                  <tr key={p.id}>
                    <td className="p-2.5 border-b border-[#e9ecef] text-[#637381] font-medium">{i + 1}</td>
                    <td className="p-2.5 border-b border-[#e9ecef]">
                      <PLink to="products" className="flex items-center gap-2.5 text-[#212b36] font-medium hover:text-[#ff9f43]">
                        <Thumb name={p.name} />
                        <span className="truncate max-w-[220px]">{p.name}</span>
                      </PLink>
                    </td>
                    <td className="p-2.5 border-b border-[#e9ecef] text-[#637381] font-medium whitespace-nowrap">{rs(p.sale)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Card>
      </div>

      <Card className="mt-6 !mb-0">
        <div className="p-5">
          <h4 className="text-[18px] font-bold text-[#212b36] mb-5">Expired Products</h4>
          <div className="overflow-x-auto">
            <table className="w-full text-[14px]">
              <thead className="bg-[#fafbfe] border-b border-[#e9ecef]">
                <tr>
                  {['SNo', 'Product Code', 'Product Name', 'Brand Name', 'Category Name', 'Expiry Date'].map((h) => (
                    <th key={h} className="p-2.5 text-left font-semibold text-[#212b36] whitespace-nowrap">
                      {h}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {expired.map((p, i) => (
                  <tr key={p.id} className="text-[#637381] font-medium">
                    <td className="p-2.5 border-b border-[#e9ecef]">{i + 1}</td>
                    <td className="p-2.5 border-b border-[#e9ecef] text-[#ff9f43]">{p.code}</td>
                    <td className="p-2.5 border-b border-[#e9ecef]">
                      <span className="flex items-center gap-2.5 text-[#212b36]">
                        <Thumb name={p.name} />
                        {p.name}
                      </span>
                    </td>
                    <td className="p-2.5 border-b border-[#e9ecef]">{p.brand}</td>
                    <td className="p-2.5 border-b border-[#e9ecef]">{categoryName(p.categoryId)}</td>
                    <td className="p-2.5 border-b border-[#e9ecef] whitespace-nowrap">{fmtDate(p.expiry)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </Card>
    </div>
  );
}

import React, { useMemo, useState } from 'react';
import { Users, BookOpen, CircleCheck, Clock, ChartLine, ArrowRight, HandCoins } from 'lucide-react';
import { PLink } from '../../kit';
import { Content, PageHeader, StatCard, Card, CardHeader, FilterSelect, TableCard, Pill, Avatar, HorseThumb, HorseIcon, ICON } from '../ui';
import { students, horses, courses, transactions, revenueTrend, rs, fmt, stuId } from '../data';

function RevenueChart({ data }) {
  const max = Math.max(...data.map((d) => d.revenue), 1);
  return (
    <div className="w-full px-1 sm:px-4">
      <div className="flex justify-between items-end h-[180px] border-b border-[#e5e7eb] pb-2 gap-1.5 sm:gap-2">
        {data.map((d, i) => {
          const pct = (d.revenue / max) * 100;
          const last = i === data.length - 1;
          return (
            <div key={d.label} className="relative flex flex-col items-center flex-1 min-w-0 h-full justify-end group">
              {d.revenue > 0 && (
                <span className="absolute text-[10px] text-[#6b7280] font-medium whitespace-nowrap" style={{ bottom: `calc(${Math.max(pct, 4)}% + 6px)` }}>
                  {d.revenue >= 1000 ? `${(d.revenue / 1000).toFixed(d.revenue % 1000 ? 1 : 0)}k` : d.revenue}
                </span>
              )}
              {d.revenue > 0 ? (
                <div title={`${d.label}: Rs. ${d.revenue.toLocaleString()}`}
                  className={`w-full max-w-[32px] rounded-t-[5px] transition-colors cursor-pointer ${last ? 'bg-[#1a1f2e] group-hover:bg-[#374151]' : 'bg-[#e5e7eb] group-hover:bg-[#d1d5db]'}`}
                  style={{ height: `${pct}%` }} />
              ) : (
                <div className="w-full max-w-[32px] h-[6px] rounded-[3px] bg-[#f3f4f6] border border-dashed border-[#e5e7eb]" />
              )}
            </div>
          );
        })}
      </div>
      <div className="flex justify-between pt-2.5 gap-1.5 sm:gap-2">
        {data.map((d, i) => (
          <div key={d.label} className={`flex-1 text-center text-[10px] truncate ${i === data.length - 1 ? 'text-[#1a1f2e] font-bold' : 'text-[#9ca3af]'}`}>{d.label}</div>
        ))}
      </div>
    </div>
  );
}

export default function Dashboard() {
  const [range, setRange] = useState('last12Months');
  const paid = transactions.filter((t) => t.status === 'Paid' && t.month === 'November').reduce((a, t) => a + t.amount, 0);
  const pending = transactions.filter((t) => t.status === 'Pending').reduce((a, t) => a + t.amount, 0);

  const chart = useMemo(() => {
    if (range === 'last12Months') return revenueTrend.map((d, i) => (i === revenueTrend.length - 1 ? { ...d, revenue: paid } : d));
    const days = range === 'thisMonth' ? 25 : 31;
    return Array.from({ length: days }, (_, i) => ({
      label: String(i + 1),
      revenue: [0, 5000, 0, 8000, 0, 14000, 0, 6000, 0, 10000, 18000, 0, 8000][(i * 7 + (range === 'thisMonth' ? 3 : 1)) % 13],
    }));
  }, [range, paid]);

  return (
    <Content>
      <PageHeader title="Dashboard Overview" sub="Here's what's happening at your riding school today." />

      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-[18px] mb-6">
        <StatCard label="Total Students" value={fmt(students.length)} icon={Users} color="blue" trend={12} sub="vs last month" />
        <StatCard label="Total Horses" value={fmt(horses.length)} icon={HorseIcon} color="orange" trend={11} sub="vs last month" />
        <StatCard label="Revenue" value={rs(paid)} icon={HandCoins} color="green" trend={9} sub="paid this month" />
        <StatCard label="Active Courses" value={fmt(courses.filter((c) => c.is_active).length)} icon={BookOpen} color="purple" trend={25} sub="vs last month" />
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 mb-6">
        {[
          { label: 'Paid Amount', amount: paid, color: 'green', icon: CircleCheck, text: 'text-[#16a34a]' },
          { label: 'Pending Amount', amount: pending, color: 'amber', icon: Clock, text: 'text-[#d97706]' },
        ].map(({ label, amount, color, icon: Icon, text }) => (
          <div key={label} className="bg-white rounded-[14px] px-5 py-[18px] border border-[#e5e7eb] shadow-[0_2px_12px_rgba(0,0,0,.07)] flex items-center gap-[15px]">
            <div className={`w-[46px] h-[46px] rounded-xl flex items-center justify-center ${ICON[color]}`}><Icon size={19} /></div>
            <div>
              <div className={`text-[20px] font-bold leading-none ${text}`}>{rs(amount)}</div>
              <div className="text-[12px] text-[#9ca3af] mt-[3px] font-medium">{label}</div>
            </div>
          </div>
        ))}
      </div>

      <Card>
        <CardHeader icon={ChartLine} color="blue" title="Revenue Analytics" sub="Monthly paid revenue">
          <FilterSelect value={range} onChange={setRange}>
            <option value="last12Months">Last 12 Months</option>
            <option value="thisMonth">This Month</option>
            <option value="lastMonth">Last Month</option>
          </FilterSelect>
        </CardHeader>
        <div className="px-4 sm:px-6 pt-5 pb-2">
          <RevenueChart data={chart} />
        </div>
      </Card>

      <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
        <TableCard>
          <div className="flex items-center justify-between px-6 py-4 border-b border-[#e5e7eb]">
            <div className="text-[15px] font-bold flex items-center"><Users size={14} className="mr-2 text-[#3b82f6]" />Latest Students</div>
            <PLink to="students" className="text-[12.5px] font-semibold text-[#4b5563] hover:text-[#1a1f2e] flex items-center gap-1.5">View All <ArrowRight size={11} /></PLink>
          </div>
          {students.slice(0, 5).map((s) => (
            <PLink key={s.id} to={`students/${s.id}`} className="flex items-center gap-3 px-5 py-3 border-b border-[#f3f4f6] last:border-b-0 hover:bg-[#f9fafb]">
              <Avatar id={s.id} name={s.name} />
              <div className="flex-1 min-w-0">
                <div className="text-[13px] font-semibold truncate">{s.name}</div>
                <div className="text-[11px] text-[#9ca3af]">{stuId(s.id)} · {s.experience_level}</div>
              </div>
              <Pill color={s.is_active ? 'green' : 'red'}>{s.is_active ? 'Active' : 'Inactive'}</Pill>
            </PLink>
          ))}
        </TableCard>

        <TableCard>
          <div className="flex items-center justify-between px-6 py-4 border-b border-[#e5e7eb]">
            <div className="text-[15px] font-bold flex items-center"><HorseIcon size={15} className="mr-2 text-[#f97316]" />Latest Horses</div>
            <PLink to="horses" className="text-[12.5px] font-semibold text-[#4b5563] hover:text-[#1a1f2e] flex items-center gap-1.5">View All <ArrowRight size={11} /></PLink>
          </div>
          {horses.slice(0, 5).map((h) => (
            <div key={h.id} className="flex items-center gap-3 px-5 py-3 border-b border-[#f3f4f6] last:border-b-0 hover:bg-[#f9fafb]">
              <HorseThumb size={32} />
              <div className="flex-1 min-w-0">
                <div className="text-[13px] font-semibold truncate">{h.horse_name}</div>
                <div className="text-[11px] text-[#9ca3af]">{h.breed} · {h.color}</div>
              </div>
              <Pill color="orange">{h.gender}</Pill>
            </div>
          ))}
        </TableCard>
      </div>
    </Content>
  );
}

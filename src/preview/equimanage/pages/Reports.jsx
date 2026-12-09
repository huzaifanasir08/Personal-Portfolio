import React, { useState } from 'react';
import { Users, BookOpen, IdCard, HardHat, CircleCheck, Clock, Trophy, UserX, Receipt } from 'lucide-react';
import { Content, PageHeader, StatCard, TableCard, Table, Tr, Td, Pill, Avatar, HorseIcon, cardCls } from '../ui';
import { students, courses, horses, owners, workers, transactions, studentOf, courseOf, stuId, rs, fmt } from '../data';

const FILTERS = [
  { key: 'allTime', label: 'All Time' },
  { key: 'thisYear', label: 'This Year' },
  { key: 'thisMonth', label: 'This Month' },
  { key: 'lastYear', label: 'Last Year' },
  { key: 'lastMonth', label: 'Last Month' },
];

const paidNov = transactions.filter((t) => t.status === 'Paid' && t.month === 'November').reduce((a, t) => a + t.amount, 0);
const pendAll = transactions.filter((t) => t.status === 'Pending').reduce((a, t) => a + t.amount, 0);
const DATA = {
  allTime: { students: students.length, courses: courses.length, horses: horses.length, owners: owners.length, workers: workers.length, paid: 742500, pending: pendAll },
  thisYear: { students: students.length, courses: courses.length, horses: horses.length, owners: 3, workers: 4, paid: 698000, pending: pendAll },
  thisMonth: { students: 3, courses: 0, horses: 2, owners: 0, workers: 0, paid: paidNov, pending: 32000 },
  lastYear: { students: 0, courses: 1, horses: 0, owners: 2, workers: 2, paid: 44500, pending: 0 },
  lastMonth: { students: 4, courses: 1, horses: 1, owners: 0, workers: 0, paid: 72500, pending: 8000 },
};

const ABSENT = [
  { s: 6, course: 'Intermediate Flatwork', dates: ['Nov 19', 'Nov 21', 'Nov 24'] },
  { s: 13, course: 'Beginner Riding', dates: ['Nov 18', 'Nov 21', 'Nov 23'] },
  { s: 12, course: 'Intermediate Flatwork', dates: ['Nov 19', 'Nov 21', 'Nov 24'] },
];

export default function Reports() {
  const [filter, setFilter] = useState('thisYear');
  const d = DATA[filter];
  const top = [...courses].filter((c) => c.students.length).sort((a, b) => b.students.length - a.students.length).slice(0, 5);
  const max = Math.max(...top.map((c) => c.students.length));

  return (
    <Content>
      <PageHeader title="Reports & Analytics" sub="Analyze performance metrics, enrollments, billing, and student attendance.">
        <div className="flex flex-wrap gap-1 bg-[#f3f4f6] p-1 rounded-lg">
          {FILTERS.map((f) => (
            <button key={f.key} type="button" onClick={() => setFilter(f.key)}
              className={`px-3.5 py-1.5 rounded-md text-[12.5px] font-semibold transition-all ${filter === f.key ? 'bg-white text-[#1a1f2e] shadow-[0_1px_3px_rgba(0,0,0,0.1)]' : 'text-[#6b7280] hover:text-[#1a1f2e]'}`}>
              {f.label}
            </button>
          ))}
        </div>
      </PageHeader>

      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-[18px] mb-6">
        <StatCard label="Total Students" value={fmt(d.students)} icon={Users} color="blue" sub="New registrations" />
        <StatCard label="Total Courses" value={fmt(d.courses)} icon={BookOpen} color="purple" sub="Active syllabus" />
        <StatCard label="Total Horses" value={fmt(d.horses)} icon={HorseIcon} color="orange" sub="Stable capacity" />
        <StatCard label="Total Horse Owners" value={fmt(d.owners)} icon={IdCard} color="amber" sub="Active stakeholders" />
        <StatCard label="Total Workers" value={fmt(d.workers)} icon={HardHat} color="red" sub="Staff headcount" />
        <StatCard label="Approved Revenue" value={rs(d.paid)} icon={CircleCheck} color="green" sub="Collected payments" />
        <StatCard label="Pending Revenue" value={rs(d.pending)} icon={Clock} color="amber" sub="Outstanding dues" />
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-2 gap-6 mb-6">
        <div className={`${cardCls} overflow-hidden`}>
          <div className="flex items-center justify-between px-6 py-4 border-b border-[#e5e7eb]">
            <div className="text-[15px] font-bold flex items-center"><Trophy size={14} className="mr-2 text-[#eab308]" />Top Courses</div>
            <div className="text-[12px] text-[#9ca3af]">By Enrollment Count</div>
          </div>
          <div className="px-6 py-5 flex flex-col gap-[18px]">
            {top.map((c, i) => (
              <div key={c.id}>
                <div className="flex justify-between items-center mb-2">
                  <span className="flex items-center gap-2.5">
                    <span className={`w-6 h-6 rounded-md text-[11px] font-bold flex items-center justify-center ${i === 0 ? 'bg-[#fef9c3] text-[#a16207]' : 'bg-[#f3f4f6] text-[#6b7280]'}`}>{i + 1}</span>
                    <span className="font-semibold text-[13px]">{c.name}</span>
                  </span>
                  <span className="text-[12px] text-[#4b5563] font-semibold">{c.students.length} {c.students.length === 1 ? 'student' : 'students'}</span>
                </div>
                <div className="h-2 rounded-full bg-[#f3f4f6] overflow-hidden">
                  <div className="h-full rounded-full transition-all duration-700" style={{ width: `${(c.students.length / max) * 100}%`, background: ['#1a1f2e', '#a855f7', '#3b82f6', '#0d9488', '#f97316'][i] }} />
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className={`${cardCls} overflow-hidden`}>
          <div className="flex items-center justify-between px-6 py-4 border-b border-[#e5e7eb]">
            <div className="text-[15px] font-bold flex items-center"><UserX size={14} className="mr-2 text-[#ef4444]" />Consistently Absent Students</div>
            <div className="text-[12px] text-[#ef4444] font-semibold">Absent last 3 class days</div>
          </div>
          {ABSENT.map((a) => {
            const s = studentOf(a.s);
            return (
              <div key={a.s} className="flex items-center gap-3 px-6 py-3.5 border-b border-[#f3f4f6] last:border-b-0">
                <Avatar id={s.id} name={s.name} size={36} />
                <div className="flex-1 min-w-0">
                  <div className="text-[13px] font-semibold">{s.name}</div>
                  <div className="text-[11px] text-[#9ca3af] truncate">{stuId(s.id)} · {s.experience_level} · <strong className="text-[#1a1f2e]">{a.course}</strong></div>
                </div>
                <div className="hidden sm:flex gap-1">
                  {a.dates.map((dt) => <Pill key={dt} color="red" dot={false} className="!text-[10.5px]">{dt}</Pill>)}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      <TableCard>
        <div className="flex items-center justify-between px-6 py-4 border-b border-[#e5e7eb]">
          <div className="text-[15px] font-bold flex items-center"><Receipt size={14} className="mr-2 text-[#10b981]" />Latest Transactions</div>
          <div className="text-[12px] text-[#9ca3af]">Up to 10 entries</div>
        </div>
        <Table head={['Student', 'ID', 'Course', 'Fee Type', 'Method', 'Payment Date', 'Amount', 'Status']} minW={980}>
          {transactions.slice(0, 10).map((t) => {
            const s = studentOf(t.student_id);
            return (
              <Tr key={t.id}>
                <Td>
                  <div className="flex items-center gap-2.5"><Avatar id={s.id} name={s.name} size={28} /><span className="font-semibold whitespace-nowrap">{s.name}</span></div>
                </Td>
                <Td className="text-[12px] text-[#9ca3af] font-semibold">{stuId(s.id)}</Td>
                <Td className="text-[12.5px] text-[#4b5563] whitespace-nowrap">{courseOf(t.course_id)?.name || '—'}</Td>
                <Td><Pill color={t.fee_type === 'Registration Fee' ? 'blue' : 'purple'}>{t.fee_type}</Pill></Td>
                <Td className="text-[12.5px]">{t.payment_method}</Td>
                <Td className="text-[12.5px] text-[#4b5563]">{t.date}</Td>
                <Td className="font-bold whitespace-nowrap">Rs. {fmt(t.amount)}</Td>
                <Td><Pill color={t.status === 'Paid' ? 'green' : t.status === 'Pending' ? 'orange' : 'red'}>{t.status}</Pill></Td>
              </Tr>
            );
          })}
        </Table>
      </TableCard>
    </Content>
  );
}

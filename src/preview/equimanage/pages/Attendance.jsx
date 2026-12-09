import React, { useState } from 'react';
import {
  CalendarCheck, TableProperties, ChartPie, CircleCheck, CircleX, Clock, Save, Loader2, RefreshCw, Search, CalendarX, BookOpen,
  Users, ChartColumn, Hash,
} from 'lucide-react';
import { useDemoToast } from '../../kit';
import { Content, PageHeader, Btn, Card, CardHeader, Field, Select, Input, MiniCard, TableCard, Toolbar, SearchBox, FilterSelect, Table, Tr, Td, Pill, Avatar, Empty, cardCls, ICON } from '../ui';
import { courses, students, stuId, MONTHS, settingsDefaults, TODAY } from '../data';

const DAY_NAMES = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
const dayName = (iso) => DAY_NAMES[new Date(`${iso}T00:00:00`).getDay()];
const hash = (a, b) => ((a * 2654435761 + b * 40503) >>> 0) % 100;
const statusFor = (sid, key) => { const h = hash(sid, key); return h < 72 ? 'present' : h < 88 ? 'absent' : 'late'; };
const STATUS_PILL = { present: 'green', absent: 'red', late: 'amber' };
const STATUS_COLOR = { present: '#16a34a', absent: '#dc2626', late: '#d97706' };
const cap = (s) => s[0].toUpperCase() + s.slice(1);

function StatusPill({ status }) {
  if (!status) return <Pill color="gray">—</Pill>;
  return <Pill color={STATUS_PILL[status]}>{cap(status)}</Pill>;
}

/* Records generated for the last three weeks of active courses. */
const RECORDS = (() => {
  const out = [];
  let id = 1;
  for (let d = 25; d >= 4; d--) {
    const iso = `2026-11-${String(d).padStart(2, '0')}`;
    const dn = dayName(iso);
    if (settingsDefaults.weekly_off_days.includes(dn) || settingsDefaults.holidays.includes(iso)) continue;
    for (const c of courses) {
      if (!c.is_active || !c.class_days.includes(dn)) continue;
      for (const sid of c.students) {
        const s = students.find((x) => x.id === sid); // eslint-disable-line no-loop-func
        const st = statusFor(sid, d * 10 + c.id);
        out.push({ id: id++, date: iso, student: s, course: c, status: st, remarks: st === 'late' ? 'Arrived 15 min late' : st === 'absent' && sid % 3 === 0 ? 'Informed by guardian' : '' });
      }
    }
  }
  return out;
})();

function MarkTab() {
  const toast = useDemoToast();
  const [courseId, setCourseId] = useState('1');
  const [date, setDate] = useState(TODAY);
  const [marks, setMarks] = useState({});
  const [remarks, setRemarks] = useState({});
  const [saving, setSaving] = useState(false);
  const [holidays, setHolidays] = useState(settingsDefaults.holidays);

  const course = courses.find((c) => String(c.id) === courseId);
  const dn = dayName(date);
  const off = settingsDefaults.weekly_off_days.includes(dn) ? `Weekly off (${dn})` : holidays.includes(date) ? 'School Holiday' : course && !course.class_days.includes(dn) ? `No ${course.name} class on ${dn}` : null;
  const list = course ? course.students.map((id) => students.find((s) => s.id === id)).filter((s) => s.is_active) : [];
  const key = `${courseId}|${date}`;
  const statusOf = (sid) => marks[`${key}|${sid}`] ?? (date === TODAY ? (sid % 5 === 0 ? 'absent' : sid % 7 === 0 ? 'late' : 'present') : null);
  const setStatus = (sid, st) => setMarks((m) => ({ ...m, [`${key}|${sid}`]: st }));
  const markAll = (st) => setMarks((m) => { const n = { ...m }; list.forEach((s) => { n[`${key}|${s.id}`] = st; }); return n; });
  const counts = { present: 0, absent: 0, late: 0 };
  list.forEach((s) => { const st = statusOf(s.id); if (st) counts[st]++; });
  const isTodayHoliday = holidays.includes(TODAY);

  const save = () => {
    setSaving(true);
    setTimeout(() => { setSaving(false); toast(`Attendance saved for ${list.length} students.`); }, 700);
  };

  return (
    <>
      <div className="flex flex-wrap justify-end gap-2.5 -mt-2 mb-5">
        <Btn variant={isTodayHoliday ? 'danger' : 'outline'} onClick={() => {
          setHolidays((h) => (isTodayHoliday ? h.filter((x) => x !== TODAY) : [...h, TODAY]));
          toast(isTodayHoliday ? 'Holiday removed for today.' : 'Today marked as a holiday.', 'info');
        }}>
          <CalendarX size={14} /> {isTodayHoliday ? 'Unmark Holiday' : 'Mark Today as Holiday'}
        </Btn>
        <Btn onClick={save} disabled={saving || !!off || !course}>{saving ? <Loader2 size={14} className="animate-spin" /> : <Save size={14} />}{saving ? 'Saving…' : 'Save Attendance'}</Btn>
      </div>

      <Card>
        <CardHeader icon={BookOpen} color="teal" title="Class Selection" sub="Select course and date to mark attendance" />
        <div className="p-6 grid grid-cols-1 sm:grid-cols-2 gap-[18px]">
          <Field label="Select Course">
            <Select value={courseId} onChange={(e) => setCourseId(e.target.value)}>
              <option value="">— Select course —</option>
              {courses.filter((c) => c.is_active).map((c) => <option key={c.id} value={c.id}>{c.name}</option>)}
            </Select>
          </Field>
          <Field label="Date"><Input type="date" value={date} onChange={(e) => setDate(e.target.value)} /></Field>
        </div>
      </Card>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-6">
        <MiniCard icon={CircleCheck} color="green" value={off ? 0 : counts.present} label="Present" />
        <MiniCard icon={CircleX} color="red" value={off ? 0 : counts.absent} label="Absent" />
        <MiniCard icon={Clock} color="amber" value={off ? 0 : counts.late} label="Late" />
      </div>

      <TableCard>
        <Toolbar>
          <div className="text-[15px] font-bold">
            Student List ({list.length})
            {course && <span className="text-[12.5px] font-medium text-[#9ca3af] ml-1.5">· {course.name}</span>}
          </div>
          <div className="ml-auto flex gap-2">
            <Btn sm variant="outline" onClick={() => markAll('present')} disabled={!!off}><CircleCheck size={12} className="text-[#16a34a]" /> Mark All Present</Btn>
            <Btn sm variant="outline" onClick={() => markAll('absent')} disabled={!!off}><CircleX size={12} className="text-[#dc2626]" /> Mark All Absent</Btn>
          </div>
        </Toolbar>
        {!course ? (
          <Empty icon={BookOpen} title="No Course Selected" text="Select a course above to load students." />
        ) : off ? (
          <div className="m-6 rounded-xl border border-dashed border-[#ddd6fe] bg-[#f5f3ff] text-center px-6 py-10">
            <h3 className="text-[17px] font-bold text-[#7c3aed] mb-1">📅 Off Day — {off}</h3>
            <p className="text-[13px] text-[#6d28d9]">No attendance required for this date.</p>
          </div>
        ) : (
          <>
            <Table head={['Student ID', 'Student Name', 'Attendance Status', 'Remarks (Optional)']} minW={820}>
              {list.map((s) => {
                const st = statusOf(s.id);
                return (
                  <Tr key={s.id}>
                    <Td><span className="text-[12px] font-semibold text-[#4b5563] bg-[#f3f4f6] px-2 py-1 rounded-md">{stuId(s.id)}</span></Td>
                    <Td>
                      <div className="flex items-center gap-2.5">
                        <Avatar id={s.id} name={s.name} />
                        <div>
                          <div className="text-[13px] font-semibold">{s.name}</div>
                          <div className="text-[11px] text-[#9ca3af]">{s.experience_level}</div>
                        </div>
                      </div>
                    </Td>
                    <Td>
                      <div className="flex gap-2">
                        {['present', 'absent', 'late'].map((v) => {
                          const on = st === v;
                          return (
                            <label key={v} onClick={() => setStatus(s.id, v)}
                              className="flex items-center gap-1.5 px-3 py-1.5 rounded-full text-[12px] font-semibold cursor-pointer border-[1.5px] transition-colors select-none"
                              style={{ borderColor: on ? STATUS_COLOR[v] : '#e5e7eb', background: on ? `${STATUS_COLOR[v]}14` : '#fff', color: on ? STATUS_COLOR[v] : '#6b7280' }}>
                              <span className="w-3.5 h-3.5 rounded-full border-2 flex items-center justify-center" style={{ borderColor: on ? STATUS_COLOR[v] : '#d1d5db' }}>
                                {on && <span className="w-1.5 h-1.5 rounded-full" style={{ background: STATUS_COLOR[v] }} />}
                              </span>
                              {cap(v)}
                            </label>
                          );
                        })}
                      </div>
                    </Td>
                    <Td>
                      <input value={remarks[`${key}|${s.id}`] ?? ''} onChange={(e) => setRemarks((r) => ({ ...r, [`${key}|${s.id}`]: e.target.value }))}
                        placeholder="Notes…" className="w-full max-w-[240px] px-3 py-[7px] rounded-[9px] border border-[#e5e7eb] text-[12.5px] outline-none focus:border-[#1a1f2e]" />
                    </Td>
                  </Tr>
                );
              })}
            </Table>
            <div className="flex flex-wrap gap-3 justify-between items-center px-6 py-3.5 border-t border-[#e5e7eb]">
              <span className="text-[12.5px] text-[#9ca3af]">
                {list.length} students · <strong className="text-[#16a34a]">{counts.present} present</strong> · <strong className="text-[#dc2626]">{counts.absent} absent</strong> · <strong className="text-[#d97706]">{counts.late} late</strong>
              </span>
              <Btn sm onClick={save} disabled={saving}>{saving ? <Loader2 size={12} className="animate-spin" /> : <Save size={12} />}{saving ? 'Saving…' : 'Save Attendance'}</Btn>
            </div>
          </>
        )}
      </TableCard>
    </>
  );
}

function RecordsTab() {
  const [q, setQ] = useState('');
  const [status, setStatus] = useState('');
  const [course, setCourse] = useState('');
  const [page, setPage] = useState(1);
  const rows = RECORDS.filter((r) => r.student.name.toLowerCase().includes(q.toLowerCase()) && (!status || r.status === status) && (!course || String(r.course.id) === course));
  const PER = 12;
  const pages = Math.max(1, Math.ceil(rows.length / PER));
  const cur = Math.min(page, pages);
  return (
    <TableCard>
      <Toolbar>
        <SearchBox value={q} onChange={(v) => { setQ(v); setPage(1); }} placeholder="Search student name..." />
        <FilterSelect value="11" onChange={() => {}}>{MONTHS.map((m, i) => <option key={m} value={i + 1}>{m}</option>)}</FilterSelect>
        <FilterSelect value="2026" onChange={() => {}}><option>2026</option><option>2025</option></FilterSelect>
        <FilterSelect value={status} onChange={(v) => { setStatus(v); setPage(1); }}>
          <option value="">All Statuses</option><option value="present">Present</option><option value="absent">Absent</option><option value="late">Late</option>
        </FilterSelect>
        <FilterSelect value={course} onChange={(v) => { setCourse(v); setPage(1); }}>
          <option value="">All Courses</option>
          {courses.map((c) => <option key={c.id} value={c.id}>{c.name}</option>)}
        </FilterSelect>
        <Btn sm variant="outline" className="ml-auto" onClick={() => { setQ(''); setStatus(''); setCourse(''); }}><RefreshCw size={12} /> Refresh</Btn>
      </Toolbar>
      {rows.length === 0 ? <Empty icon={Search} title="No Records Found" text="No attendance records match the selected filters." /> : (
        <Table head={['Date', 'Student', 'Course', 'Status', 'Remarks']} minW={760}>
          {rows.slice((cur - 1) * PER, cur * PER).map((r) => (
            <Tr key={r.id}>
              <Td className="whitespace-nowrap text-[12.5px] font-medium">{new Date(`${r.date}T00:00:00`).toLocaleDateString('en-PK', { day: '2-digit', month: 'short', year: 'numeric' })}</Td>
              <Td>
                <div className="flex items-center gap-2.5">
                  <Avatar id={r.student.id} name={r.student.name} />
                  <div><div className="text-[13px] font-semibold">{r.student.name}</div><div className="text-[11px] text-[#9ca3af]">{stuId(r.student.id)}</div></div>
                </div>
              </Td>
              <Td className="text-[12.5px] text-[#4b5563]">{r.course.name}</Td>
              <Td><StatusPill status={r.status} /></Td>
              <Td className="text-[12.5px] text-[#9ca3af]">{r.remarks || '—'}</Td>
            </Tr>
          ))}
        </Table>
      )}
      <div className="flex justify-between items-center px-6 py-3.5 border-t border-[#e5e7eb] text-[12.5px] text-[#9ca3af]">
        <span>Page {cur} of {pages} · {rows.length} records</span>
        <div className="flex gap-2">
          <Btn sm variant="outline" disabled={cur <= 1} onClick={() => setPage(cur - 1)}>Previous</Btn>
          <Btn sm variant="outline" disabled={cur >= pages} onClick={() => setPage(cur + 1)}>Next</Btn>
        </div>
      </div>
    </TableCard>
  );
}

function ReportTab() {
  const [sid, setSid] = useState('1');
  const [cid, setCid] = useState('1');
  const [month, setMonth] = useState('11');
  const [report, setReport] = useState(null);
  const student = students.find((s) => String(s.id) === sid);
  const enrolled = courses.filter((c) => c.students.includes(Number(sid)));

  const generate = () => {
    const c = courses.find((x) => String(x.id) === cid) || enrolled[0];
    if (!c) return;
    const m = Number(month);
    const daysIn = new Date(2026, m, 0).getDate();
    const days = Array.from({ length: daysIn }, (_, i) => {
      const iso = `2026-${String(m).padStart(2, '0')}-${String(i + 1).padStart(2, '0')}`;
      const dn = dayName(iso);
      let status = 'no_class';
      if (settingsDefaults.weekly_off_days.includes(dn) || settingsDefaults.holidays.includes(iso)) status = 'off_day';
      else if (c.class_days.includes(dn) && iso <= TODAY) status = statusFor(Number(sid), (i + 1) * 10 + c.id) === 'absent' ? 'absent' : 'present';
      return { day: i + 1, iso, status, dn };
    });
    const logs = days.filter((d) => d.status === 'present' || d.status === 'absent');
    const present = logs.filter((d) => d.status === 'present').length;
    setReport({ c, m, days, logs, present, absent: logs.length - present, firstDow: new Date(2026, m - 1, 1).getDay() });
  };

  const LEGEND = [
    { key: 'present', label: 'Present', color: '#16a34a', bg: '#eafaf1' },
    { key: 'absent', label: 'Absent', color: '#dc2626', bg: '#fdedec' },
    { key: 'off_day', label: 'Off Day', color: '#7c3aed', bg: '#f5f3ff', dashed: true },
    { key: 'no_class', label: 'No Class', color: '#7f8c8d', bg: '#f2f4f4' },
  ];
  const style = (st) => { const l = LEGEND.find((x) => x.key === st); return { color: l.color, background: l.bg, border: l.dashed ? '1px dashed #ddd6fe' : `1px solid ${l.color}33` }; };

  return (
    <>
      <Card>
        <CardHeader icon={ChartPie} color="purple" title="Student Monthly Attendance" sub="Select a student, month, and year to generate a full report" />
        <div className="p-6 grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-[2fr_2fr_1.2fr_1fr_auto] gap-4 items-end">
          <Field label="STUDENT">
            <Select value={sid} onChange={(e) => { setSid(e.target.value); const first = courses.find((c) => c.students.includes(Number(e.target.value))); setCid(first ? String(first.id) : ''); setReport(null); }}>
              {students.map((s) => <option key={s.id} value={s.id}>{s.name} ({stuId(s.id)})</option>)}
            </Select>
          </Field>
          <Field label="COURSE">
            <Select value={cid} onChange={(e) => setCid(e.target.value)}>
              {enrolled.length === 0 ? <option value="">No enrolled courses</option> : enrolled.map((c) => <option key={c.id} value={c.id}>{c.name}</option>)}
            </Select>
          </Field>
          <Field label="MONTH">
            <Select value={month} onChange={(e) => setMonth(e.target.value)}>{MONTHS.map((m, i) => <option key={m} value={i + 1}>{m}</option>)}</Select>
          </Field>
          <Field label="YEAR"><Select defaultValue="2026"><option>2026</option><option>2025</option></Select></Field>
          <Btn onClick={generate} className="h-[38px]"><Search size={13} /> Generate Report</Btn>
        </div>
      </Card>

      {!report ? (
        <div className={`${cardCls} text-center px-6 py-14`}>
          <ChartColumn size={40} className="mx-auto mb-4 text-[#c4b5fd]" />
          <h4 className="text-[16px] font-bold mb-1.5">Attendance Analytics</h4>
          <p className="text-[13px] text-[#9ca3af] max-w-[440px] mx-auto">Please select a student and configure the report period, then click <strong className="text-[#4b5563]">Generate Report</strong> to view statistical breakdowns and day logs.</p>
        </div>
      ) : (
        <>
          <div className={`${cardCls} p-6 mb-6`}>
            <div className="flex flex-wrap items-center justify-between gap-3 mb-5">
              <h3 className="text-[17px] font-bold flex items-center gap-2.5">
                <Avatar id={student.id} name={student.name} size={36} />
                {student.name} <span className="text-[12px] font-semibold text-[#9ca3af] bg-[#f3f4f6] px-2 py-0.5 rounded-md">{stuId(student.id)}</span>
              </h3>
              <span className="text-[13px] font-semibold text-[#4b5563]">{report.c.name} · {MONTHS[report.m - 1]} 2026</span>
            </div>
            <div className="grid grid-cols-2 xl:grid-cols-4 gap-4">
              {[
                { l: 'Total Classes', v: report.logs.length, c: 'blue', i: BookOpen },
                { l: 'Days Present', v: report.present, c: 'green', i: CircleCheck },
                { l: 'Days Absent', v: report.absent, c: 'red', i: CircleX },
                { l: 'Attendance Rate', v: `${report.logs.length ? Math.round((report.present / report.logs.length) * 100) : 0}%`, c: 'purple', i: Users },
              ].map(({ l, v, c, i: I }) => (
                <div key={l} className="rounded-xl border border-[#e5e7eb] p-4 flex items-center gap-3">
                  <div className={`w-10 h-10 rounded-[10px] flex items-center justify-center ${ICON[c]}`}><I size={17} /></div>
                  <div><div className="text-[22px] font-bold leading-none">{v}</div><div className="text-[11.5px] text-[#9ca3af] mt-1 font-medium">{l}</div></div>
                </div>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 xl:grid-cols-[1.3fr_1fr] gap-6">
            <div className={`${cardCls} p-6`}>
              <h4 className="text-[14px] font-bold mb-4 flex items-center gap-2"><Hash size={14} className="text-[#a855f7]" />{MONTHS[report.m - 1]} 2026 — Day View</h4>
              <div className="grid grid-cols-7 gap-1.5 text-center text-[10.5px] font-semibold text-[#9ca3af] mb-1.5">
                {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map((d) => <div key={d}>{d}</div>)}
              </div>
              <div className="grid grid-cols-7 gap-1.5">
                {Array.from({ length: report.firstDow }).map((_, i) => <div key={`b${i}`} />)}
                {report.days.map((d) => (
                  <div key={d.day} title={`${MONTHS[report.m - 1]} ${d.day}: ${d.status.replace('_', ' ')}`} className="h-11 rounded-lg flex items-center justify-center text-[12.5px] font-bold" style={style(d.status)}>
                    {d.day}
                  </div>
                ))}
              </div>
              <div className="flex flex-wrap gap-3 mt-4">
                {LEGEND.map((l) => (
                  <span key={l.key} className="flex items-center gap-1.5 text-[11.5px] font-semibold text-[#4b5563]">
                    <span className="w-3 h-3 rounded" style={{ background: l.bg, border: l.dashed ? '1px dashed #ddd6fe' : `1px solid ${l.color}` }} />{l.label}
                  </span>
                ))}
              </div>
            </div>
            <TableCard className="h-fit">
              <div className="px-6 py-4 border-b border-[#e5e7eb]"><h4 className="text-[14px] font-bold">Detailed Attendance Logs</h4></div>
              <Table head={['Date', 'Course', 'Status']} minW={380}>
                {report.logs.map((d) => (
                  <Tr key={d.day}>
                    <Td className="text-[12.5px] whitespace-nowrap">{d.iso} <span className="text-[#9ca3af]">· {d.dn.slice(0, 3)}</span></Td>
                    <Td className="text-[12.5px] text-[#4b5563]">{report.c.name}</Td>
                    <Td><StatusPill status={d.status} /></Td>
                  </Tr>
                ))}
              </Table>
            </TableCard>
          </div>
        </>
      )}
    </>
  );
}

export default function Attendance() {
  const [tab, setTab] = useState('log');
  const TABS = [
    { key: 'log', icon: CalendarCheck, label: 'Mark Attendance' },
    { key: 'records', icon: TableProperties, label: 'View Records' },
    { key: 'report', icon: ChartPie, label: 'Student Report' },
  ];
  return (
    <Content>
      <PageHeader title="Attendance Log" sub="Mark and track daily attendance for classes." />
      <div className="flex flex-wrap gap-2 mb-6">
        {TABS.map(({ key, icon: I, label }) => (
          <Btn key={key} variant={tab === key ? 'primary' : 'outline'} onClick={() => setTab(key)}><I size={14} /> {label}</Btn>
        ))}
      </div>
      {tab === 'log' && <MarkTab />}
      {tab === 'records' && <RecordsTab />}
      {tab === 'report' && <ReportTab />}
    </Content>
  );
}

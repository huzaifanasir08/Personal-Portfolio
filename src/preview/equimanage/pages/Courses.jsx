import React, { useMemo, useState } from 'react';
import { Plus, SquarePen, Trash2, BookOpen, UserCheck, UserRound, Users, Clock, TriangleAlert, Loader2 } from 'lucide-react';
import { useDemoToast } from '../../kit';
import { Content, PageHeader, Btn, TableCard, Toolbar, SearchBox, FilterSelect, Table, Tr, Td, Pill, ActBtn, Modal, FormGrid, Divider, Field, Input, MiniCard, ICON } from '../ui';
import { courses as seed, WEEKDAYS, students, stuId, fmt } from '../data';

const EMPTY = { name: '', duration_months: '', fee: '', class_time: '', class_days: [], is_active: true };
const to12 = (t) => {
  const [h, m] = t.split(':').map(Number);
  return `${((h + 11) % 12) + 1}:${String(m).padStart(2, '0')} ${h < 12 ? 'AM' : 'PM'}`;
};

export default function Courses() {
  const toast = useDemoToast();
  const [list, setList] = useState(seed);
  const [q, setQ] = useState('');
  const [day, setDay] = useState('');
  const [status, setStatus] = useState('');
  const [modal, setModal] = useState(null);
  const [form, setForm] = useState(EMPTY);
  const [errors, setErrors] = useState({});
  const [saving, setSaving] = useState(false);
  const [deleting, setDeleting] = useState(null);
  const [roster, setRoster] = useState(null);

  const rows = useMemo(() => list.filter((c) =>
    `${c.name} ${c.duration_months} ${c.fee}`.toLowerCase().includes(q.toLowerCase())
    && (!day || c.class_days.includes(day))
    && (status === '' || String(c.is_active) === status)), [list, q, day, status]);

  const open = (c) => { setForm(c ? { ...c } : EMPTY); setErrors({}); setModal(c || 'new'); };
  const toggleDay = (d) => setForm((f) => ({ ...f, class_days: f.class_days.includes(d) ? f.class_days.filter((x) => x !== d) : [...f.class_days, d] }));
  const save = () => {
    const e = {};
    if (!form.name.trim()) e.name = 'Course name is required.';
    if (!form.duration_months) e.duration_months = 'Duration is required.';
    if (!form.fee) e.fee = 'Fee is required.';
    if (!form.class_time) e.class_time = 'Class time is required.';
    if (!form.class_days.length) e.class_days = 'Select at least one class day.';
    setErrors(e);
    if (Object.keys(e).length) return;
    setSaving(true);
    setTimeout(() => {
      const c = { ...form, duration_months: Number(form.duration_months), fee: Number(form.fee), class_time: form.class_time.length === 5 ? `${form.class_time}:00` : form.class_time };
      if (modal === 'new') setList((l) => [{ ...c, id: Date.now(), students: [], passed_count: 0 }, ...l]);
      else setList((l) => l.map((x) => (x.id === modal.id ? { ...x, ...c } : x)));
      toast(modal === 'new' ? 'Course created successfully!' : 'Course updated successfully!');
      setSaving(false);
      setModal(null);
    }, 600);
  };

  return (
    <Content>
      <PageHeader title="Training Courses" sub="Manage riding programs, schedules, and class details.">
        <Btn onClick={() => open(null)}><Plus size={14} /> Create Course</Btn>
      </PageHeader>

      <div className="grid grid-cols-2 xl:grid-cols-4 gap-4 mb-6">
        <MiniCard icon={BookOpen} color="purple" value={list.length} label="Total Courses" />
        <MiniCard icon={UserCheck} color="green" value={list.filter((c) => c.is_active).length} label="Active Courses" />
        <MiniCard icon={Users} color="blue" value={list.reduce((a, c) => a + c.students.length, 0)} label="Active Enrollments" />
        <MiniCard icon={UserRound} color="orange" value={list.reduce((a, c) => a + c.passed_count, 0)} label="Passed Enrollments" />
      </div>

      <TableCard>
        <Toolbar>
          <SearchBox value={q} onChange={setQ} placeholder="Search by name, duration or fee..." />
          <FilterSelect value={day} onChange={setDay}>
            <option value="">All Days</option>
            {WEEKDAYS.map((d) => <option key={d}>{d}</option>)}
          </FilterSelect>
          <FilterSelect value={status} onChange={setStatus}>
            <option value="">All Statuses</option>
            <option value="true">Active Only</option>
            <option value="false">Inactive Only</option>
          </FilterSelect>
          <span className="ml-auto text-[12.5px] text-[#9ca3af] font-medium">{rows.length} courses</span>
        </Toolbar>
        <Table head={['Course Name', 'Duration', 'Fee', 'Class Time', 'Class Days', { label: 'Status', center: true }, { label: 'Enrolled', center: true }, { label: 'Actions', center: true }]} minW={1040}>
          {rows.length === 0 && <tr><td colSpan={8} className="text-center py-8 text-[13px] text-[#9ca3af]">No courses found.</td></tr>}
          {rows.map((c) => (
            <Tr key={c.id}>
              <Td>
                <div className="flex items-center gap-2.5">
                  <div className={`w-9 h-9 rounded-[10px] flex items-center justify-center ${ICON.purple}`}><BookOpen size={15} /></div>
                  <div className="text-[13px] font-semibold">{c.name}</div>
                </div>
              </Td>
              <Td>{c.duration_months} month{c.duration_months !== 1 ? 's' : ''}</Td>
              <Td className="font-semibold whitespace-nowrap">Rs. {fmt(c.fee)}</Td>
              <Td className="whitespace-nowrap"><span className="inline-flex items-center gap-1.5 text-[12.5px]"><Clock size={12} className="text-[#9ca3af]" />{c.class_time}</span></Td>
              <Td>
                <div className="flex flex-wrap gap-1">
                  {c.class_days.map((d) => <Pill key={d} color="blue" dot={false} className="!text-[11px]">{d.slice(0, 3)}</Pill>)}
                </div>
              </Td>
              <Td className="text-center"><Pill color={c.is_active ? 'green' : 'gray'}>{c.is_active ? 'Active' : 'Inactive'}</Pill></Td>
              <Td>
                <div className="flex gap-1.5 justify-center items-center">
                  <button type="button" title="Active Enrollments" onClick={() => setRoster(c)}><Pill color="purple" dot={false} className="cursor-pointer"><UserCheck size={11} />{c.students.length}</Pill></button>
                  {c.passed_count > 0 && <button type="button" title="Passed Enrollments" onClick={() => setRoster(c)}><Pill color="orange" dot={false} className="cursor-pointer"><UserRound size={11} />{c.passed_count}</Pill></button>}
                </div>
              </Td>
              <Td>
                <div className="flex gap-1.5 justify-center">
                  <ActBtn kind="hist" icon={Users} title="Manage Enrollment" onClick={() => setRoster(c)} />
                  <ActBtn kind="edit" icon={SquarePen} title="Edit" onClick={() => open(c)} />
                  <ActBtn kind="delete" icon={Trash2} title="Delete" onClick={() => setDeleting(c)} />
                </div>
              </Td>
            </Tr>
          ))}
        </Table>
      </TableCard>

      <Modal open={!!modal} onClose={() => setModal(null)} width={680} icon={BookOpen} iconColor="purple" title={modal === 'new' ? 'Create New Course' : 'Edit Course'}
        footer={<>
          <Btn variant="outline" onClick={() => setModal(null)}>Cancel</Btn>
          <Btn onClick={save} disabled={saving}>{saving ? <><Loader2 size={13} className="animate-spin" /> Saving…</> : modal === 'new' ? 'Create Course' : 'Update Course'}</Btn>
        </>}>
        <FormGrid>
          <Divider label="Course Details" />
          <Field label="Course Name" required error={errors.name}><Input error={errors.name} placeholder="e.g. Beginner Riding" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} /></Field>
          <Field label="Duration (Months)" required error={errors.duration_months}><Input error={errors.duration_months} type="number" min="1" placeholder="3" value={form.duration_months} onChange={(e) => setForm({ ...form, duration_months: e.target.value })} /></Field>
          <Field label="Fee (Rs.)" required error={errors.fee}><Input error={errors.fee} type="number" min="0" placeholder="5000" value={form.fee} onChange={(e) => setForm({ ...form, fee: e.target.value })} /></Field>
          <Field label="Class Time" required error={errors.class_time}><Input error={errors.class_time} type="time" value={form.class_time.slice(0, 5)} onChange={(e) => setForm({ ...form, class_time: e.target.value })} /></Field>
          <Field label="Class Days" required error={errors.class_days} className="sm:col-span-2">
            <div className="flex flex-wrap gap-2">
              {WEEKDAYS.map((d) => {
                const on = form.class_days.includes(d);
                return (
                  <button type="button" key={d} onClick={() => toggleDay(d)}
                    className={`px-3.5 py-[5px] rounded-full text-[12px] font-semibold border-[1.5px] transition-all hover:-translate-y-px ${on ? 'bg-[#1a1f2e] text-white border-[#1a1f2e]' : 'bg-white text-[#4b5563] border-[#e5e7eb] hover:border-[#9ca3af]'}`}>
                    {d.slice(0, 3)}
                  </button>
                );
              })}
            </div>
          </Field>
          <label className="col-span-full flex items-center gap-2.5 text-[12.5px] font-semibold text-[#4b5563] cursor-pointer bg-[#f9fafb] border border-[#e5e7eb] rounded-[10px] px-3.5 py-3">
            <input type="checkbox" checked={form.is_active} onChange={(e) => setForm({ ...form, is_active: e.target.checked })} className="accent-[#1a1f2e] w-4 h-4" />
            <span>Active Course (Available for enrollment &amp; marking attendance)</span>
          </label>
        </FormGrid>
      </Modal>

      <Modal open={!!roster} onClose={() => setRoster(null)} width={560} icon={Users} iconColor="purple" title={roster ? `${roster.name} — Enrollment` : ''}
        footer={<Btn variant="outline" onClick={() => setRoster(null)}>Close</Btn>}>
        {roster && (
          <>
            <div className="flex gap-2.5 mb-4">
              <Pill color="green" className="!text-[13px] !px-3.5 !py-1.5"><UserCheck size={13} />{roster.students.length} Active</Pill>
              <Pill color="orange" className="!text-[13px] !px-3.5 !py-1.5"><UserRound size={13} />{roster.passed_count} Passed</Pill>
            </div>
            <div className="text-[12.5px] text-[#4b5563] mb-3">{roster.class_days.join(', ')} · {to12(roster.class_time)} · {roster.duration_months} months</div>
            {roster.students.length === 0 ? <p className="text-[13px] text-[#9ca3af]">No students enrolled yet.</p> : (
              <div className="border border-[#e5e7eb] rounded-[10px] divide-y divide-[#f3f4f6]">
                {roster.students.map((sid) => {
                  const s = students.find((x) => x.id === sid);
                  return (
                    <div key={sid} className="flex items-center justify-between px-4 py-2.5 text-[13px]">
                      <span className="font-semibold">{s.name} <span className="text-[11px] text-[#9ca3af] font-normal ml-1">{stuId(s.id)}</span></span>
                      <Pill color="green">Active</Pill>
                    </div>
                  );
                })}
              </div>
            )}
          </>
        )}
      </Modal>

      <Modal open={!!deleting} onClose={() => setDeleting(null)} width={420} icon={TriangleAlert} iconColor="red" title="Delete Course"
        footer={<>
          <Btn variant="outline" onClick={() => setDeleting(null)}>Cancel</Btn>
          <Btn variant="danger" onClick={() => { setList((l) => l.filter((c) => c.id !== deleting.id)); setDeleting(null); toast('Course deleted.'); }}>Delete</Btn>
        </>}>
        <p className="text-[13.5px] text-[#4b5563]">Are you sure you want to delete this course? This action cannot be undone.</p>
      </Modal>
    </Content>
  );
}

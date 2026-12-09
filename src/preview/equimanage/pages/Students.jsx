import React, { useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Plus, Users, UserCheck, UserRound, BookOpen, Eye, SquarePen, Trash2, UserPlus, TriangleAlert, CheckCheck, Loader2 } from 'lucide-react';
import { usePreviewPath, useDemoToast } from '../../kit';
import {
  Content, PageHeader, Btn, MiniCard, TableCard, Toolbar, SearchBox, FilterSelect, Table, Tr, Td, Pill, Avatar, ActBtn,
  TableFooter, Modal, FormGrid, Divider, Field, Input, Select, UploadZone, expColor, inputCls,
} from '../ui';
import { students as seed, EXPERIENCE_LEVELS, BLOOD_GROUPS, GUARDIAN_RELATIONS } from '../data';

const EMPTY = {
  name: '', age: '', blood_group: '', phone_number: '', cnic: '', experience_level: 'Beginner', admission_date: '2026-11-25',
  address: '', is_active: true, guardian_name: '', guardian_relation: '', guardian_contact: '', guardian_cnic: '',
};
const PER = 10;

export default function Students() {
  const p = usePreviewPath();
  const navigate = useNavigate();
  const toast = useDemoToast();
  const [list, setList] = useState(seed);
  const [q, setQ] = useState('');
  const [status, setStatus] = useState('');
  const [page, setPage] = useState(1);
  const [selected, setSelected] = useState(new Set());
  const [modal, setModal] = useState(null); // null | 'new' | student
  const [form, setForm] = useState(EMPTY);
  const [errors, setErrors] = useState({});
  const [saving, setSaving] = useState(false);
  const [deleting, setDeleting] = useState(null);
  const [bulk, setBulk] = useState(null); // true | false

  const filtered = useMemo(() => list.filter((s) => {
    const hay = `${s.name} ${s.phone_number} ${s.cnic} ${s.guardian_name}`.toLowerCase();
    return hay.includes(q.toLowerCase()) && (status === '' || String(s.is_active) === status);
  }), [list, q, status]);
  const pages = Math.max(1, Math.ceil(filtered.length / PER));
  const cur = Math.min(page, pages);
  const rows = filtered.slice((cur - 1) * PER, cur * PER);
  const allChecked = rows.length > 0 && rows.every((r) => selected.has(r.id));

  const toggle = (id) => setSelected((s) => { const n = new Set(s); n.has(id) ? n.delete(id) : n.add(id); return n; });
  const toggleAll = () => setSelected((s) => {
    const n = new Set(s);
    rows.forEach((r) => (allChecked ? n.delete(r.id) : n.add(r.id)));
    return n;
  });

  const openNew = () => { setForm(EMPTY); setErrors({}); setModal('new'); };
  const openEdit = (s) => { setForm({ ...s }); setErrors({}); setModal(s); };
  const set = (k) => (e) => setForm((f) => ({ ...f, [k]: e.target.type === 'checkbox' ? e.target.checked : e.target.value }));

  const save = () => {
    const e = {};
    if (!form.name.trim()) e.name = 'Full name is required.';
    if (!form.age) e.age = 'Age is required.';
    if (!form.phone_number.trim()) e.phone_number = 'Phone number is required.';
    if (!/^\d{5}-\d{7}-\d$/.test(form.cnic)) e.cnic = 'CNIC must be in XXXXX-XXXXXXX-X format.';
    if (!form.guardian_name.trim()) e.guardian_name = 'Guardian name is required.';
    if (!form.guardian_contact.trim()) e.guardian_contact = 'Guardian contact is required.';
    if (!/^\d{5}-\d{7}-\d$/.test(form.guardian_cnic)) e.guardian_cnic = 'CNIC must be in XXXXX-XXXXXXX-X format.';
    setErrors(e);
    if (Object.keys(e).length) return;
    setSaving(true);
    setTimeout(() => {
      if (modal === 'new') {
        setList((l) => [{ ...form, id: Math.max(...l.map((s) => s.id)) + 1, age: Number(form.age) }, ...l]);
        toast('Student registered successfully!');
      } else {
        setList((l) => l.map((s) => (s.id === modal.id ? { ...form } : s)));
        toast('Student updated successfully!');
      }
      setSaving(false);
      setModal(null);
    }, 600);
  };

  const applyBulk = () => {
    setList((l) => l.map((s) => (selected.has(s.id) ? { ...s, is_active: bulk } : s)));
    toast(`${selected.size} student${selected.size !== 1 ? 's' : ''} marked ${bulk ? 'active' : 'inactive'}.`);
    setSelected(new Set());
    setBulk(null);
  };

  return (
    <Content>
      <PageHeader title="Student Management" sub="Manage all registered students, their profiles and guardian information.">
        <Btn onClick={openNew}><Plus size={14} /> Add New Student</Btn>
      </PageHeader>

      <div className="grid grid-cols-2 xl:grid-cols-4 gap-4 mb-6">
        <MiniCard icon={Users} color="blue" value={list.length} label="Total Students" />
        <MiniCard icon={UserCheck} color="green" value={list.filter((s) => s.is_active).length} label="Active" />
        <MiniCard icon={UserRound} color="orange" value={list.filter((s) => !s.is_active).length} label="Inactive" />
        <MiniCard icon={BookOpen} color="purple" value={pages} label="Total Pages" />
      </div>

      <TableCard>
        <Toolbar>
          <SearchBox value={q} onChange={(v) => { setQ(v); setPage(1); }} placeholder="Search by name, phone, CNIC, guardian..." wide />
          <FilterSelect value={status} onChange={(v) => { setStatus(v); setPage(1); }}>
            <option value="">All Students</option>
            <option value="true">Active</option>
            <option value="false">Inactive</option>
          </FilterSelect>
          <span className="ml-auto text-[12.5px] text-[#9ca3af] font-medium">
            Showing {filtered.length ? (cur - 1) * PER + 1 : 0}–{Math.min(cur * PER, filtered.length)} of {filtered.length}
          </span>
        </Toolbar>

        {selected.size > 0 && (
          <div className="flex flex-wrap items-center gap-2 px-6 py-2.5 bg-[#eff6ff] border-b border-[#dbeafe]">
            <span className="font-semibold text-[13px] text-[#1e40af] flex items-center gap-1.5"><CheckCheck size={14} />{selected.size} selected</span>
            <div className="ml-auto flex gap-2">
              <Btn sm variant="outline" onClick={() => setBulk(true)}><UserCheck size={12} className="text-[#16a34a]" /> Mark Active</Btn>
              <Btn sm variant="outline" onClick={() => setBulk(false)}><UserRound size={12} className="text-[#c2410c]" /> Mark Inactive</Btn>
              <Btn sm variant="outline" onClick={() => setSelected(new Set())}>Clear</Btn>
            </div>
          </div>
        )}

        <Table head={[
          <input type="checkbox" checked={allChecked} onChange={toggleAll} className="accent-[#1a1f2e] w-3.5 h-3.5 cursor-pointer" />,
          'Student', 'Age', 'Contact', 'CNIC', 'Experience', 'Guardian', 'Status', { label: 'Actions', center: true },
        ]} minW={1040}>
          {rows.length === 0 && (
            <tr><td colSpan={9} className="text-center py-8 text-[13px] text-[#9ca3af]">No students found.</td></tr>
          )}
          {rows.map((s) => (
            <Tr key={s.id} className={selected.has(s.id) ? 'bg-[#f8fbff]' : ''}>
              <Td className="w-[44px]"><input type="checkbox" checked={selected.has(s.id)} onChange={() => toggle(s.id)} className="accent-[#1a1f2e] w-3.5 h-3.5 cursor-pointer" /></Td>
              <Td>
                <div className="flex items-center gap-2.5">
                  <Avatar id={s.id} name={s.name} />
                  <div>
                    <div className="text-[13px] font-semibold">{s.name}</div>
                    <div className="text-[11px] text-[#9ca3af]">{s.admission_date}</div>
                  </div>
                </div>
              </Td>
              <Td>{s.age} yrs</Td>
              <Td className="whitespace-nowrap">{s.phone_number}</Td>
              <Td className="text-[12.5px] text-[#4b5563] whitespace-nowrap">{s.cnic}</Td>
              <Td><Pill color={expColor(s.experience_level)}>{s.experience_level}</Pill></Td>
              <Td>
                <div className="text-[13px] font-medium">{s.guardian_name}</div>
                <div className="text-[11px] text-[#9ca3af]">{s.guardian_contact}</div>
              </Td>
              <Td><Pill color={s.is_active ? 'green' : 'red'}>{s.is_active ? 'Active' : 'Inactive'}</Pill></Td>
              <Td>
                <div className="flex gap-1.5 justify-center">
                  <ActBtn kind="view" icon={Eye} title="View" onClick={() => navigate(p(`students/${s.id}`))} />
                  <ActBtn kind="edit" icon={SquarePen} title="Edit" onClick={() => openEdit(s)} />
                  <ActBtn kind="delete" icon={Trash2} title="Delete" onClick={() => setDeleting(s)} />
                </div>
              </Td>
            </Tr>
          ))}
        </Table>
        <TableFooter page={cur} pages={pages} total={filtered.length}
          from={filtered.length ? (cur - 1) * PER + 1 : 0} to={Math.min(cur * PER, filtered.length)} onPage={setPage} />
      </TableCard>

      <Modal open={!!modal} onClose={() => setModal(null)} width={720} icon={UserPlus} iconColor="purple"
        title={modal === 'new' ? 'Register New Student' : 'Edit Student'}
        footer={<>
          <Btn variant="outline" onClick={() => setModal(null)} disabled={saving}>Cancel</Btn>
          <Btn onClick={save} disabled={saving}>
            {saving ? <><Loader2 size={13} className="animate-spin" /> Saving…</> : modal === 'new' ? 'Save Student' : 'Update Student'}
          </Btn>
        </>}>
        <UploadZone title="Student Photo" />
        <FormGrid>
          <Divider label="Personal Information" />
          <Field label="Full Name" required error={errors.name}><Input error={errors.name} placeholder="Full name" value={form.name} onChange={set('name')} /></Field>
          <Field label="Age" required error={errors.age}><Input error={errors.age} type="number" min="1" placeholder="18" value={form.age} onChange={set('age')} /></Field>
          <Field label="Blood Group">
            <Select value={form.blood_group} onChange={set('blood_group')}>
              <option value="">Select</option>
              {BLOOD_GROUPS.map((g) => <option key={g}>{g}</option>)}
            </Select>
          </Field>
          <Field label="Phone Number" required error={errors.phone_number}><Input error={errors.phone_number} type="tel" placeholder="+92 300 0000000" value={form.phone_number} onChange={set('phone_number')} /></Field>
          <Field label="CNIC" required error={errors.cnic}><Input error={errors.cnic} placeholder="XXXXX-XXXXXXX-X" value={form.cnic} onChange={set('cnic')} /></Field>
          <Field label="Experience Level">
            <Select value={form.experience_level} onChange={set('experience_level')}>
              {EXPERIENCE_LEVELS.map((l) => <option key={l}>{l}</option>)}
            </Select>
          </Field>
          <Field label="Admission Date" required><Input type="date" value={form.admission_date} onChange={set('admission_date')} /></Field>
          <Field label="Address" className="sm:col-span-2">
            <textarea rows={2} className={`${inputCls()} resize-y min-h-[40px]`} placeholder="Residential address" value={form.address} onChange={set('address')} />
          </Field>
          <label className="col-span-full flex items-center gap-2 text-[12.5px] font-semibold text-[#4b5563] cursor-pointer">
            <input type="checkbox" checked={form.is_active} onChange={set('is_active')} className="accent-[#1a1f2e] w-4 h-4" /> Active Student
          </label>
          <Divider label="Guardian Information" />
          <Field label="Guardian Name" required error={errors.guardian_name}><Input error={errors.guardian_name} placeholder="Guardian full name" value={form.guardian_name} onChange={set('guardian_name')} /></Field>
          <Field label="Relation">
            <Select value={form.guardian_relation} onChange={set('guardian_relation')}>
              <option value="">Select</option>
              {GUARDIAN_RELATIONS.map((r) => <option key={r}>{r}</option>)}
            </Select>
          </Field>
          <Field label="Guardian Contact" required error={errors.guardian_contact}><Input error={errors.guardian_contact} type="tel" placeholder="+92 300 0000000" value={form.guardian_contact} onChange={set('guardian_contact')} /></Field>
          <Field label="Guardian CNIC" required error={errors.guardian_cnic}><Input error={errors.guardian_cnic} placeholder="XXXXX-XXXXXXX-X" value={form.guardian_cnic} onChange={set('guardian_cnic')} /></Field>
        </FormGrid>
      </Modal>

      <Modal open={!!deleting} onClose={() => setDeleting(null)} width={420} icon={TriangleAlert} iconColor="red" title="Delete Student"
        footer={<>
          <Btn variant="outline" onClick={() => setDeleting(null)}>Cancel</Btn>
          <Btn variant="danger" onClick={() => { setList((l) => l.filter((s) => s.id !== deleting.id)); setDeleting(null); toast('Student deleted.'); }}>Delete</Btn>
        </>}>
        <p className="text-[13.5px] text-[#4b5563] leading-relaxed">Are you sure you want to delete this student? This action cannot be undone.</p>
      </Modal>

      <Modal open={bulk !== null} onClose={() => setBulk(null)} width={440} icon={bulk ? UserCheck : UserRound} iconColor={bulk ? 'green' : 'orange'}
        title={bulk ? 'Mark Students Active' : 'Mark Students Inactive'}
        footer={<>
          <Btn variant="outline" onClick={() => setBulk(null)}>Cancel</Btn>
          <Btn variant={bulk ? 'primary' : 'outline'} onClick={applyBulk}>Confirm</Btn>
        </>}>
        <p className="text-[13.5px] text-[#4b5563] leading-relaxed">
          Mark <strong>{selected.size}</strong> selected student{selected.size !== 1 ? 's' : ''} as <strong>{bulk ? 'Active' : 'Inactive'}</strong>?
        </p>
      </Modal>
    </Content>
  );
}

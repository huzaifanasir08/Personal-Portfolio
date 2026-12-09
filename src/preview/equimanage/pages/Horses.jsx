import React, { useMemo, useState } from 'react';
import { Plus, Eye, SquarePen, Trash2, TriangleAlert, Loader2 } from 'lucide-react';
import { useDemoToast } from '../../kit';
import {
  Content, PageHeader, Btn, MiniCard, TableCard, Toolbar, SearchBox, FilterSelect, Table, Tr, Td, Pill, ActBtn, HorseThumb,
  TableFooter, Modal, FormGrid, Divider, Field, Input, Select, UploadZone, HorseIcon, MarsIcon, VenusIcon, NeuterIcon, InfoTile,
} from '../ui';
import { horses as seed, owners, ownerOf, GENDERS, BREEDS } from '../data';

const PER = 10;
const EMPTY = { horse_name: '', breed: '', color: '', date_of_birth: '', gender: 'Stallion', height: '', owner_id: '', arrival_date: '2026-11-25' };

export default function Horses() {
  const toast = useDemoToast();
  const [list, setList] = useState(seed);
  const [q, setQ] = useState('');
  const [gender, setGender] = useState('');
  const [page, setPage] = useState(1);
  const [adding, setAdding] = useState(null);
  const [form, setForm] = useState(EMPTY);
  const [errors, setErrors] = useState({});
  const [saving, setSaving] = useState(false);
  const [viewing, setViewing] = useState(null);
  const [deleting, setDeleting] = useState(null);

  const filtered = useMemo(() => list.filter((h) => {
    const o = ownerOf(h);
    const hay = `${h.horse_name} ${h.breed} ${h.color} ${o.name}`.toLowerCase();
    return hay.includes(q.toLowerCase()) && (!gender || h.gender === gender);
  }), [list, q, gender]);
  const pages = Math.max(1, Math.ceil(filtered.length / PER));
  const cur = Math.min(page, pages);
  const rows = filtered.slice((cur - 1) * PER, cur * PER);
  const count = (g) => list.filter((h) => h.gender === g).length;
  const set = (k) => (e) => setForm((f) => ({ ...f, [k]: e.target.value }));

  const openForm = (h) => { setForm(h ? { ...h } : EMPTY); setErrors({}); setAdding(h || 'new'); };
  const save = () => {
    const e = {};
    ['horse_name', 'breed', 'color', 'date_of_birth', 'height', 'owner_id', 'arrival_date'].forEach((k) => { if (!String(form[k]).trim()) e[k] = 'This field is required.'; });
    setErrors(e);
    if (Object.keys(e).length) return;
    setSaving(true);
    setTimeout(() => {
      if (adding === 'new') setList((l) => [{ ...form, id: Date.now(), owner_id: Number(form.owner_id) }, ...l]);
      else setList((l) => l.map((h) => (h.id === adding.id ? { ...form, owner_id: Number(form.owner_id) } : h)));
      toast(adding === 'new' ? 'Horse added successfully!' : 'Horse updated successfully!');
      setSaving(false);
      setAdding(null);
    }, 600);
  };

  return (
    <Content>
      <PageHeader title="Horse Directory" sub="Manage all horses, their profiles, and owners.">
        <Btn onClick={() => openForm(null)}><Plus size={14} /> Add New Horse</Btn>
      </PageHeader>

      <div className="grid grid-cols-2 xl:grid-cols-4 gap-4 mb-6">
        <MiniCard icon={HorseIcon} color="orange" value={list.length} label="Total Horses" />
        <MiniCard icon={MarsIcon} color="blue" value={count('Stallion')} label="Stallions" />
        <MiniCard icon={VenusIcon} color="green" value={count('Mare')} label="Mares" />
        <MiniCard icon={NeuterIcon} color="red" value={count('Gelding')} label="Geldings" />
      </div>

      <TableCard>
        <Toolbar>
          <SearchBox value={q} onChange={(v) => { setQ(v); setPage(1); }} placeholder="Search by horse name, breed, color, or owner..." wide />
          <FilterSelect value={gender} onChange={(v) => { setGender(v); setPage(1); }}>
            <option value="">All Genders</option>
            {GENDERS.map((g) => <option key={g}>{g}</option>)}
          </FilterSelect>
          <span className="ml-auto text-[12.5px] text-[#9ca3af] font-medium">Showing {filtered.length ? (cur - 1) * PER + 1 : 0}–{Math.min(cur * PER, filtered.length)} of {filtered.length}</span>
        </Toolbar>
        <Table head={['Horse Name', 'Breed', 'Gender', 'Owner Details', 'Arrival Date', { label: 'Actions', center: true }]} minW={900}>
          {rows.length === 0 && <tr><td colSpan={6} className="text-center py-8 text-[13px] text-[#9ca3af]">No horses found.</td></tr>}
          {rows.map((h) => {
            const o = ownerOf(h);
            return (
              <Tr key={h.id}>
                <Td>
                  <div className="flex items-center gap-2.5">
                    <HorseThumb />
                    <div>
                      <div className="text-[13px] font-semibold">{h.horse_name}</div>
                      <div className="text-[11px] text-[#9ca3af]">{h.color} · {h.height}</div>
                    </div>
                  </div>
                </Td>
                <Td><span className="text-[12.5px] font-medium text-[#4b5563]">{h.breed}</span></Td>
                <Td><Pill color={h.gender === 'Stallion' ? 'blue' : h.gender === 'Mare' ? 'green' : 'orange'}>{h.gender}</Pill></Td>
                <Td>
                  <div className="text-[13px] font-medium">{o.name}</div>
                  <div className="text-[11px] text-[#9ca3af]">{o.email}</div>
                </Td>
                <Td><span className="text-[12.5px] text-[#4b5563]">{h.arrival_date}</span></Td>
                <Td>
                  <div className="flex gap-1.5 justify-center">
                    <ActBtn kind="view" icon={Eye} title="View" onClick={() => setViewing(h)} />
                    <ActBtn kind="edit" icon={SquarePen} title="Edit" onClick={() => openForm(h)} />
                    <ActBtn kind="delete" icon={Trash2} title="Delete" onClick={() => setDeleting(h)} />
                  </div>
                </Td>
              </Tr>
            );
          })}
        </Table>
        <TableFooter page={cur} pages={pages} total={filtered.length} from={filtered.length ? (cur - 1) * PER + 1 : 0} to={Math.min(cur * PER, filtered.length)} onPage={setPage} />
      </TableCard>

      <Modal open={!!adding} onClose={() => setAdding(null)} width={680} icon={HorseIcon} iconColor="orange" title={adding === 'new' ? 'Add New Horse' : 'Edit Horse'}
        footer={<>
          <Btn variant="outline" onClick={() => setAdding(null)}>Cancel</Btn>
          <Btn onClick={save} disabled={saving}>{saving ? <><Loader2 size={13} className="animate-spin" /> Saving…</> : adding === 'new' ? 'Save Horse' : 'Update Horse'}</Btn>
        </>}>
        <UploadZone title="Horse Photo" round={false} />
        <FormGrid>
          <Divider label="Basic Information" />
          <Field label="Horse Name" required error={errors.horse_name}><Input error={errors.horse_name} placeholder="Thunderbolt" value={form.horse_name} onChange={set('horse_name')} /></Field>
          <Field label="Breed" required error={errors.breed}>
            <Select error={errors.breed} value={form.breed} onChange={set('breed')}>
              <option value="">-- Select Breed --</option>
              {BREEDS.map((b) => <option key={b}>{b}</option>)}
            </Select>
          </Field>
          <Field label="Color" required error={errors.color}><Input error={errors.color} placeholder="Black" value={form.color} onChange={set('color')} /></Field>
          <Field label="Date of Birth" required error={errors.date_of_birth}><Input error={errors.date_of_birth} type="date" value={form.date_of_birth} onChange={set('date_of_birth')} /></Field>
          <Field label="Gender" required>
            <Select value={form.gender} onChange={set('gender')}>{GENDERS.map((g) => <option key={g}>{g}</option>)}</Select>
          </Field>
          <Field label="Height (hands/cm)" required error={errors.height}><Input error={errors.height} placeholder="e.g. 15.2 hh" value={form.height} onChange={set('height')} /></Field>
          <Divider label="Owner & Arrival" />
          <Field label="Horse Owner" required error={errors.owner_id} className="sm:col-span-2">
            <Select error={errors.owner_id} value={form.owner_id} onChange={set('owner_id')}>
              <option value="">-- Select Owner --</option>
              {owners.map((o) => <option key={o.id} value={o.id}>{o.name} ({o.owner_type})</option>)}
            </Select>
          </Field>
          <Field label="Arrival Date" required error={errors.arrival_date}><Input error={errors.arrival_date} type="date" value={form.arrival_date} onChange={set('arrival_date')} /></Field>
        </FormGrid>
      </Modal>

      <Modal open={!!viewing} onClose={() => setViewing(null)} width={500} icon={HorseIcon} iconColor="orange" title="Horse Profile"
        footer={<Btn variant="outline" onClick={() => setViewing(null)}>Close</Btn>}>
        {viewing && (
          <>
            <div className="flex items-center gap-4 mb-5">
              <HorseThumb size={64} />
              <div>
                <h4 className="text-[18px] font-bold">{viewing.horse_name}</h4>
                <Pill color="orange">{viewing.gender}</Pill>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-3">
              <InfoTile label="Breed">{viewing.breed}</InfoTile>
              <InfoTile label="Gender">{viewing.gender}</InfoTile>
              <InfoTile label="Color">{viewing.color}</InfoTile>
              <InfoTile label="Height">{viewing.height}</InfoTile>
              <InfoTile label="Date of Birth">{viewing.date_of_birth}</InfoTile>
              <InfoTile label="Arrival Date">{viewing.arrival_date}</InfoTile>
              <div className="col-span-2"><InfoTile label="Owner Details">{ownerOf(viewing).name} · {ownerOf(viewing).phone}</InfoTile></div>
            </div>
          </>
        )}
      </Modal>

      <Modal open={!!deleting} onClose={() => setDeleting(null)} width={420} icon={TriangleAlert} iconColor="red" title="Delete Horse"
        footer={<>
          <Btn variant="outline" onClick={() => setDeleting(null)}>Cancel</Btn>
          <Btn variant="danger" onClick={() => { setList((l) => l.filter((h) => h.id !== deleting.id)); setDeleting(null); toast('Horse deleted.'); }}>Delete</Btn>
        </>}>
        <p className="text-[13.5px] text-[#4b5563]">Are you sure you want to delete this horse? This action cannot be undone.</p>
      </Modal>
    </Content>
  );
}

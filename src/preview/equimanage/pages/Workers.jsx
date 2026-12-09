import React, { useState } from 'react';
import { Plus, Eye, SquarePen, Trash2, HardHat } from 'lucide-react';
import { useDemoToast } from '../../kit';
import { Content, PageHeader, Btn, TableCard, Toolbar, SearchBox, FilterSelect, Table, Tr, Td, Pill, ActBtn, Avatar, Modal, InfoTile, FormGrid, Divider, Field, Input, Select, UploadZone } from '../ui';
import { workers, fmt } from '../data';

export default function Workers() {
  const toast = useDemoToast();
  const [q, setQ] = useState('');
  const [gender, setGender] = useState('');
  const [viewing, setViewing] = useState(null);
  const [adding, setAdding] = useState(false);
  const rows = workers.filter((w) => `${w.name} ${w.email} ${w.cnic}`.toLowerCase().includes(q.toLowerCase()) && (!gender || w.gender === gender));

  return (
    <Content>
      <PageHeader title="Worker Directory" sub="Manage all staff, trainers, and employees.">
        <Btn onClick={() => setAdding(true)}><Plus size={14} /> Add Worker</Btn>
      </PageHeader>
      <TableCard>
        <Toolbar>
          <SearchBox value={q} onChange={setQ} placeholder="Search by name, email or CNIC..." />
          <FilterSelect value={gender} onChange={setGender}>
            <option value="">All Genders</option>
            {['Male', 'Female', 'Other'].map((g) => <option key={g}>{g}</option>)}
          </FilterSelect>
          <span className="ml-auto text-[12.5px] text-[#9ca3af] font-medium">{rows.length} workers</span>
        </Toolbar>
        <Table head={['Worker Name', 'CNIC', 'Gender', 'Role', 'Monthly Salary', 'Hire Date', { label: 'Actions', center: true }]} minW={940}>
          {rows.map((w) => (
            <Tr key={w.id}>
              <Td>
                <div className="flex items-center gap-2.5">
                  <Avatar id={w.id + 3} name={w.name} />
                  <div><div className="text-[13px] font-semibold">{w.name}</div><div className="text-[11px] text-[#9ca3af]">{w.email}</div></div>
                </div>
              </Td>
              <Td className="text-[12.5px] text-[#4b5563] whitespace-nowrap">{w.cnic}</Td>
              <Td>{w.gender}</Td>
              <Td><Pill color={w.job_role.startsWith('Instructor') ? 'purple' : w.job_role === 'Veterinarian' ? 'teal' : w.job_role === 'Admin Staff' ? 'blue' : 'orange'}>{w.job_role}</Pill></Td>
              <Td className="font-semibold whitespace-nowrap">Rs. {fmt(w.salary)}</Td>
              <Td className="text-[12.5px] text-[#4b5563]">{w.hire_date}</Td>
              <Td>
                <div className="flex gap-1.5 justify-center">
                  <ActBtn kind="view" icon={Eye} title="View" onClick={() => setViewing(w)} />
                  <ActBtn kind="edit" icon={SquarePen} title="Edit" onClick={() => setAdding(true)} />
                  <ActBtn kind="delete" icon={Trash2} title="Delete" onClick={() => toast('Worker removed (demo).', 'error')} />
                </div>
              </Td>
            </Tr>
          ))}
        </Table>
      </TableCard>

      <Modal open={!!viewing} onClose={() => setViewing(null)} width={500} icon={HardHat} iconColor="red" title="Employee Profile" footer={<Btn variant="outline" onClick={() => setViewing(null)}>Close</Btn>}>
        {viewing && (
          <>
            <div className="flex items-center gap-4 mb-5">
              <Avatar id={viewing.id + 3} name={viewing.name} size={60} />
              <div><h4 className="text-[18px] font-bold">{viewing.name}</h4><Pill color="blue">{viewing.job_role}</Pill></div>
            </div>
            <div className="grid grid-cols-2 gap-3">
              <InfoTile label="CNIC">{viewing.cnic}</InfoTile>
              <InfoTile label="Gender">{viewing.gender}</InfoTile>
              <InfoTile label="Email">{viewing.email}</InfoTile>
              <InfoTile label="Date of Birth">{viewing.date_of_birth}</InfoTile>
              <InfoTile label="Salary">Rs. {fmt(viewing.salary)}</InfoTile>
              <InfoTile label="Hire Date">{viewing.hire_date}</InfoTile>
            </div>
          </>
        )}
      </Modal>

      <Modal open={adding} onClose={() => setAdding(false)} width={720} icon={HardHat} iconColor="red" title="Register Worker"
        footer={<><Btn variant="outline" onClick={() => setAdding(false)}>Cancel</Btn><Btn onClick={() => { setAdding(false); toast('Worker saved successfully!'); }}>Save Worker</Btn></>}>
        <UploadZone title="Upload Profile Photo" />
        <FormGrid>
          <Divider label="Personal Info" />
          <Field label="Full Name" required><Input placeholder="e.g. John Doe" /></Field>
          <Field label="Date of Birth" required><Input type="date" /></Field>
          <Field label="CNIC" required><Input placeholder="35201-1234567-9" /></Field>
          <Field label="Gender" required><Select><option>Male</option><option>Female</option><option>Other</option></Select></Field>
          <Field label="Email Address" required className="sm:col-span-2"><Input placeholder="worker@example.com" /></Field>
          <Divider label="Employment Details" />
          <Field label="Job Role / Title" required>
            <Select defaultValue=""><option value="">Select Role</option><option>Instructor / Trainer</option><option>Stable Hand</option><option>Veterinarian</option><option>Admin Staff</option></Select>
          </Field>
          <Field label="Hire Date" required><Input type="date" /></Field>
          <Field label="Salary (Rs.)" required><Input type="number" placeholder="Monthly Salary" /></Field>
        </FormGrid>
      </Modal>
    </Content>
  );
}

import React, { useState } from 'react';
import { Plus, Eye, SquarePen, Trash2, IdCard, Phone, Mail } from 'lucide-react';
import { useDemoToast } from '../../kit';
import { Content, PageHeader, Btn, TableCard, Toolbar, SearchBox, Table, Tr, Td, Pill, ActBtn, Avatar, Modal, FormGrid, Divider, Field, Input, Select, inputCls } from '../ui';
import { owners, horses } from '../data';

const typeColor = (t) => (t === 'Horse Care' ? 'blue' : t === 'Company Owned' ? 'green' : 'orange');

export default function HorseOwners() {
  const toast = useDemoToast();
  const [q, setQ] = useState('');
  const [open, setOpen] = useState(false);
  const rows = owners.filter((o) => `${o.name} ${o.email} ${o.address}`.toLowerCase().includes(q.toLowerCase()));

  return (
    <Content>
      <PageHeader title="Horse Owners" sub="Manage private owners and their profiles.">
        <Btn onClick={() => setOpen(true)}><Plus size={14} /> Add New Owner</Btn>
      </PageHeader>
      <TableCard>
        <Toolbar>
          <SearchBox value={q} onChange={setQ} placeholder="Search owners by name, email or address..." wide />
          <span className="ml-auto text-[12.5px] text-[#9ca3af] font-medium">{rows.length} owners</span>
        </Toolbar>
        <Table head={['Owner Name', 'Contact Info', 'CNIC', 'Owner Type', 'Joined Date', 'Address', { label: 'Actions', center: true }]} minW={1000}>
          {rows.map((o) => (
            <Tr key={o.id}>
              <Td>
                <div className="flex items-center gap-2.5">
                  <Avatar id={o.id + 2} name={o.name} />
                  <div>
                    <div className="text-[13px] font-semibold">{o.name}</div>
                    <div className="text-[11px] text-[#9ca3af]">{horses.filter((h) => h.owner_id === o.id).length} horses</div>
                  </div>
                </div>
              </Td>
              <Td>
                <div className="flex items-center gap-1.5 text-[12.5px]"><Phone size={11} className="text-[#9ca3af]" />{o.phone}</div>
                <div className="flex items-center gap-1.5 text-[11.5px] text-[#9ca3af]"><Mail size={11} />{o.email}</div>
              </Td>
              <Td className="text-[12.5px] text-[#4b5563] whitespace-nowrap">{o.cnic}</Td>
              <Td><Pill color={typeColor(o.owner_type)}>{o.owner_type}</Pill></Td>
              <Td className="text-[12.5px] text-[#4b5563]">{o.joined_date}</Td>
              <Td className="text-[12.5px] text-[#4b5563] max-w-[200px] truncate">{o.address}</Td>
              <Td>
                <div className="flex gap-1.5 justify-center">
                  <ActBtn kind="view" icon={Eye} title="View" onClick={() => toast(`${o.name}: ${horses.filter((h) => h.owner_id === o.id).map((h) => h.horse_name).join(', ')}`, 'info')} />
                  <ActBtn kind="edit" icon={SquarePen} title="Edit" onClick={() => setOpen(true)} />
                  <ActBtn kind="delete" icon={Trash2} title="Delete" onClick={() => toast('Deleting an owner also removes their horses (demo: nothing deleted).', 'error')} />
                </div>
              </Td>
            </Tr>
          ))}
        </Table>
      </TableCard>

      <Modal open={open} onClose={() => setOpen(false)} width={680} icon={IdCard} iconColor="amber" title="Register New Owner"
        footer={<>
          <Btn variant="outline" onClick={() => setOpen(false)}>Cancel</Btn>
          <Btn onClick={() => { setOpen(false); toast('Owner saved successfully!'); }}>Save Owner</Btn>
        </>}>
        <FormGrid>
          <Divider label="Personal Information" />
          <Field label="Full Name" required><Input placeholder="John Doe" /></Field>
          <Field label="Phone Number" required><Input placeholder="+92 300 1234567" /></Field>
          <Field label="Email Address" required><Input placeholder="owner@example.com" /></Field>
          <Field label="CNIC" required><Input placeholder="35201-1234567-9" /></Field>
          <Field label="Join Date" required><Input type="date" defaultValue="2026-11-25" /></Field>
          <Field label="Owner Type" required>
            <Select defaultValue="Horse Care"><option>Horse Care</option><option>Horse Training</option></Select>
          </Field>
          <Field label="Residential Address" className="col-span-full">
            <textarea rows={2} className={inputCls()} placeholder="Full street address..." />
          </Field>
        </FormGrid>
      </Modal>
    </Content>
  );
}

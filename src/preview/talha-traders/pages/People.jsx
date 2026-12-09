import React, { useMemo, useState } from 'react';
import { useDemoToast } from '../../kit';
import { useStore } from '../store';
import { CITIES } from '../data';
import {
  ActionIcons,
  AddButton,
  CancelButton,
  Card,
  ConfirmDialog,
  DataTable,
  Field,
  FilterInput,
  FilterRow,
  FilterSelect,
  Input,
  ListToolbar,
  Modal,
  NameCell,
  PageHeader,
  Select,
  SubmitButton,
  Textarea,
} from '../ui';

const EMPTY = { name: '', contact: '', city: '', address: '', description: '' };

/** Customer List and Supplier List share one layout in the original templates. */
function PeopleList({ kind }) {
  const store = useStore();
  const toast = useDemoToast();
  const isCustomer = kind === 'Customer';
  const people = isCustomer ? store.customers : store.suppliers;
  const add = isCustomer ? store.addCustomer : store.addSupplier;
  const del = isCustomer ? store.deleteCustomer : store.deleteSupplier;

  const [search, setSearch] = useState('');
  const [filterOpen, setFilterOpen] = useState(false);
  const [f, setF] = useState({ name: '', phone: '', city: '' });
  const [modal, setModal] = useState(false);
  const [form, setForm] = useState(EMPTY);
  const [confirm, setConfirm] = useState(null);

  const rows = useMemo(() => {
    const q = search.trim().toLowerCase();
    return people.filter((x) => {
      if (f.name && !x.name.toLowerCase().includes(f.name.toLowerCase())) return false;
      if (f.phone && !x.contact.replace(/-/g, '').includes(f.phone.replace(/-/g, ''))) return false;
      if (f.city && x.city !== f.city) return false;
      return !q || `${x.name} ${x.contact} ${x.city} ${x.address}`.toLowerCase().includes(q);
    });
  }, [people, search, f]);

  const set = (k) => (v) => setF((o) => ({ ...o, [k]: v }));
  const setField = (k) => (e) => setForm((o) => ({ ...o, [k]: e.target.value }));

  const columns = [
    { label: `${kind} Name`, render: (x) => <NameCell name={x.name} tone={isCustomer ? 'orange' : 'green'} /> },
    { label: 'Contact', key: 'contact' },
    { label: 'City', key: 'city' },
    { label: 'Address', key: 'address' },
    { label: 'Description', key: 'description' },
    {
      label: 'Action',
      render: (x) => <ActionIcons onEdit={() => toast(`Edit ${kind.toLowerCase()} opens the form (demo).`, 'info')} onDelete={() => setConfirm(x)} />,
    },
  ];

  const submit = (e) => {
    e.preventDefault();
    if (!form.name.trim() || !form.contact.trim() || !form.city) {
      toast(`${kind} name, contact and city are required`, 'error');
      return;
    }
    add({ ...form, name: form.name.trim(), description: form.description || '-' });
    toast(`${kind} added successfully!`);
    setForm(EMPTY);
    setModal(false);
  };

  return (
    <div>
      <PageHeader
        title={`${kind} List`}
        subtitle={isCustomer ? 'Manage your Customers' : 'Manage your Supplier'}
        action={<AddButton onClick={() => setModal(true)}>Add {kind}</AddButton>}
      />
      <Card>
        <div className="p-5">
          <ListToolbar search={search} setSearch={setSearch} filterOpen={filterOpen} setFilterOpen={setFilterOpen} />
          <FilterRow open={filterOpen}>
            <FilterInput value={f.name} onChange={set('name')} placeholder={`Enter ${kind} Name`} />
            <FilterInput value={f.phone} onChange={set('phone')} placeholder="Enter Phone Number" />
            <FilterSelect value={f.city} onChange={set('city')} placeholder="Choose City" options={CITIES} />
          </FilterRow>
          <DataTable columns={columns} rows={rows} />
        </div>
      </Card>

      <Modal open={modal} title={`${kind} Management`} onClose={() => setModal(false)}>
        <p className="text-[14px] text-[#555] -mt-1 mb-4">Add/Update {kind}</p>
        <form onSubmit={submit} noValidate>
          <div className="grid sm:grid-cols-2 gap-x-5">
            <Field label={`${kind} Name`}>
              <Input value={form.name} onChange={setField('name')} />
            </Field>
            <Field label="Contact">
              <Input value={form.contact} onChange={setField('contact')} placeholder="0300-0000000" />
            </Field>
            <Field label="City">
              <Select value={form.city} onChange={setField('city')}>
                <option value="">Choose City</option>
                {CITIES.map((c) => (
                  <option key={c}>{c}</option>
                ))}
              </Select>
            </Field>
            <Field label="Address">
              <Input value={form.address} onChange={setField('address')} />
            </Field>
          </div>
          <Field label="Description">
            <Textarea value={form.description} onChange={setField('description')} />
          </Field>
          <SubmitButton />
          <CancelButton onClick={() => setModal(false)} />
        </form>
      </Modal>

      <ConfirmDialog
        open={!!confirm}
        onCancel={() => setConfirm(null)}
        onConfirm={() => {
          del(confirm.id);
          toast(`${confirm.name} deleted`);
          setConfirm(null);
        }}
      />
    </div>
  );
}

export const Customers = () => <PeopleList kind="Customer" />;
export const Suppliers = () => <PeopleList kind="Supplier" />;

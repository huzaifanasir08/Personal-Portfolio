import React, { useMemo, useState } from 'react';
import { useDemoToast } from '../../kit';
import { useStore } from '../store';
import {
  ActionIcons,
  AddButton,
  CancelButton,
  Card,
  ConfirmDialog,
  DataTable,
  Field,
  FilterRow,
  FilterSelect,
  Input,
  ListToolbar,
  Modal,
  NameCell,
  PageHeader,
  SubmitButton,
  Textarea,
} from '../ui';

export default function Categories() {
  const { categories, products, addCategory, deleteCategory } = useStore();
  const toast = useDemoToast();
  const [search, setSearch] = useState('');
  const [filterOpen, setFilterOpen] = useState(false);
  const [pick, setPick] = useState('');
  const [modal, setModal] = useState(false);
  const [form, setForm] = useState({ name: '', details: '' });
  const [confirm, setConfirm] = useState(null);

  const rows = useMemo(() => {
    const q = search.trim().toLowerCase();
    return categories.filter(
      (c) => (!pick || String(c.id) === pick) && (!q || `${c.name} ${c.details}`.toLowerCase().includes(q)),
    );
  }, [categories, search, pick]);

  const count = (id) => products.filter((p) => p.categoryId === id).length;

  const columns = [
    { label: 'Category name', render: (c) => <NameCell name={c.name} tone="navy" sub={`${count(c.id)} products`} /> },
    { label: 'Description', key: 'details' },
    {
      label: 'Action',
      render: (c) => (
        <ActionIcons onEdit={() => toast('Edit category opens the category form (demo).', 'info')} onDelete={() => setConfirm(c)} />
      ),
    },
  ];

  const submit = (e) => {
    e.preventDefault();
    if (!form.name.trim() || !form.details.trim()) {
      toast('Category name and description are required', 'error');
      return;
    }
    addCategory({ name: form.name.trim(), details: form.details.trim() });
    toast('Category added successfully!');
    setForm({ name: '', details: '' });
    setModal(false);
  };

  return (
    <div>
      <PageHeader
        title="Product Category list"
        subtitle="View/Search Product Category"
        action={<AddButton onClick={() => setModal(true)}>Add Category</AddButton>}
      />
      <Card>
        <div className="p-5">
          <ListToolbar search={search} setSearch={setSearch} filterOpen={filterOpen} setFilterOpen={setFilterOpen} />
          <FilterRow open={filterOpen}>
            <FilterSelect value={pick} onChange={setPick} placeholder="Choose Category" options={categories.map((c) => [String(c.id), c.name])} />
          </FilterRow>
          <DataTable columns={columns} rows={rows} />
        </div>
      </Card>

      <Modal open={modal} title="Product Add Category" onClose={() => setModal(false)} width={560}>
        <p className="text-[14px] text-[#555] -mt-1 mb-4">Create new product Category</p>
        <form onSubmit={submit} noValidate>
          <Field label="Category Name">
            <Input value={form.name} onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))} />
          </Field>
          <Field label="Description">
            <Textarea value={form.details} onChange={(e) => setForm((f) => ({ ...f, details: e.target.value }))} />
          </Field>
          <SubmitButton />
          <CancelButton onClick={() => setModal(false)} />
        </form>
      </Modal>

      <ConfirmDialog
        open={!!confirm}
        onCancel={() => setConfirm(null)}
        onConfirm={() => {
          deleteCategory(confirm.id);
          toast(`${confirm.name} deleted`);
          setConfirm(null);
        }}
      />
    </div>
  );
}

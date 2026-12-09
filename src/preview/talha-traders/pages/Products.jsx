import React, { useMemo, useState } from 'react';
import { useDemoToast } from '../../kit';
import { useStore } from '../store';
import { num } from '../data';
import {
  ActionIcons,
  AddButton,
  Card,
  ConfirmDialog,
  DataTable,
  FilterRow,
  FilterSelect,
  ListToolbar,
  NameCell,
  PageHeader,
} from '../ui';

export default function Products() {
  const { products, categories, categoryName, deleteProduct } = useStore();
  const toast = useDemoToast();
  const [search, setSearch] = useState('');
  const [filterOpen, setFilterOpen] = useState(false);
  const [f, setF] = useState({ product: '', category: '', brand: '', stock: '' });
  const [confirm, setConfirm] = useState(null);

  const brands = [...new Set(products.map((p) => p.brand))].sort();

  const rows = useMemo(() => {
    const q = search.trim().toLowerCase();
    return products.filter((p) => {
      if (f.product && String(p.id) !== f.product) return false;
      if (f.category && String(p.categoryId) !== f.category) return false;
      if (f.brand && p.brand !== f.brand) return false;
      if (f.stock === 'low' && p.qty >= 20) return false;
      if (f.stock === 'ok' && p.qty < 20) return false;
      if (!q) return true;
      return [p.name, p.brand, categoryName(p.categoryId), p.details].join(' ').toLowerCase().includes(q);
    });
  }, [products, search, f, categoryName]);

  const set = (k) => (v) => setF((o) => ({ ...o, [k]: v }));

  const columns = [
    { label: 'Product Name', className: '!whitespace-normal min-w-[220px]', render: (p) => <NameCell name={p.name} sub={p.code} /> },
    { label: 'Category', render: (p) => categoryName(p.categoryId) },
    { label: 'Brand', key: 'brand' },
    { label: 'Sale Price', render: (p) => `Rs. ${num(p.sale)}` },
    {
      label: 'Quantity',
      render: (p) => <span className={p.qty < 20 ? 'text-[#ea5455] font-semibold' : ''}>{p.qty}</span>,
    },
    { label: 'Details', key: 'details', className: '!whitespace-normal min-w-[130px] max-w-[160px] leading-snug' },
    { label: 'Purchase Price', render: (p) => `Rs. ${num(p.cost)}` },
    {
      label: 'Action',
      render: (p) => (
        <ActionIcons
          onView={() => toast(`${p.name}: ${p.qty} in stock, expires ${p.expiry}`, 'info')}
          onEdit={() => toast('Edit product opens the product form (demo).', 'info')}
          onDelete={() => setConfirm(p)}
        />
      ),
    },
  ];

  return (
    <div>
      <PageHeader title="Product List" subtitle="Manage your products" action={<AddButton to="products/add">Add New Product</AddButton>} />
      <Card>
        <div className="p-5">
          <ListToolbar search={search} setSearch={setSearch} filterOpen={filterOpen} setFilterOpen={setFilterOpen} />
          <FilterRow open={filterOpen}>
            <FilterSelect value={f.product} onChange={set('product')} placeholder="Choose Product" options={products.map((p) => [String(p.id), p.name])} />
            <FilterSelect value={f.category} onChange={set('category')} placeholder="Choose Category" options={categories.map((c) => [String(c.id), c.name])} />
            <FilterSelect value={f.brand} onChange={set('brand')} placeholder="Brand" options={brands} />
            <FilterSelect value={f.stock} onChange={set('stock')} placeholder="Stock" options={[['low', 'Low stock (under 20)'], ['ok', 'In stock']]} />
          </FilterRow>
          <DataTable columns={columns} rows={rows} />
        </div>
      </Card>
      <ConfirmDialog
        open={!!confirm}
        onCancel={() => setConfirm(null)}
        onConfirm={() => {
          deleteProduct(confirm.id);
          toast(`${confirm.name} deleted`);
          setConfirm(null);
        }}
      />
    </div>
  );
}

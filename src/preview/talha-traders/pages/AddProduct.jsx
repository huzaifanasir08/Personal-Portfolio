import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useDemoToast, usePreviewPath } from '../../kit';
import { useStore } from '../store';
import { CancelButton, Card, Field, Input, PageHeader, Select, SubmitButton, Textarea } from '../ui';

const EMPTY = { name: '', categoryId: '', brand: '', expiry: '', qty: '', details: '', cost: '', sale: '' };

export default function AddProduct() {
  const { categories, addProduct } = useStore();
  const toast = useDemoToast();
  const navigate = useNavigate();
  const p = usePreviewPath();
  const [form, setForm] = useState(EMPTY);
  const [errors, setErrors] = useState({});

  const set = (k) => (e) => setForm((f) => ({ ...f, [k]: e.target.value }));

  const submit = (e) => {
    e.preventDefault();
    const err = {};
    if (!form.name.trim()) err.name = 'Product name is required';
    if (!form.categoryId) err.categoryId = 'Please select a category';
    if (!form.brand.trim()) err.brand = 'Brand is required';
    if (form.sale && form.cost && Number(form.sale) < Number(form.cost)) err.sale = 'Sale price is lower than purchase price';
    setErrors(err);
    if (Object.keys(err).length) {
      toast('Please fill the required fields', 'error');
      return;
    }
    addProduct({
      name: form.name.trim(),
      categoryId: Number(form.categoryId),
      brand: form.brand.trim(),
      expiry: form.expiry || '2026-12-31',
      qty: Number(form.qty) || 0,
      details: form.details || '-',
      cost: Number(form.cost) || 0,
      sale: Number(form.sale) || 0,
    });
    toast('Product added successfully!');
    setForm(EMPTY);
  };

  return (
    <div>
      <PageHeader title="Product Add" subtitle="Create new product" />
      <Card>
        <form className="p-5" onSubmit={submit} noValidate>
          <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-x-6">
            <Field label="Product Name" error={errors.name}>
              <Input value={form.name} onChange={set('name')} />
            </Field>
            <Field label="Category" error={errors.categoryId}>
              <Select value={form.categoryId} onChange={set('categoryId')}>
                <option value="">Select Category</option>
                {categories.map((c) => (
                  <option key={c.id} value={c.id}>
                    {c.name}
                  </option>
                ))}
              </Select>
            </Field>
            <Field label="Brand" error={errors.brand}>
              <Input value={form.brand} onChange={set('brand')} />
            </Field>
            <Field label="Expiry Date">
              <Input type="date" value={form.expiry} onChange={set('expiry')} />
            </Field>
            <Field label="Quantity">
              <Input type="number" min="0" value={form.qty} onChange={set('qty')} />
            </Field>
          </div>
          <Field label="Description">
            <Textarea value={form.details} onChange={set('details')} />
          </Field>
          <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-x-6">
            <Field label="Purchase Price">
              <Input inputMode="decimal" value={form.cost} onChange={set('cost')} />
            </Field>
            <Field label="Sale Price" error={errors.sale}>
              <Input inputMode="decimal" value={form.sale} onChange={set('sale')} />
            </Field>
          </div>
          <div className="pt-1">
            <SubmitButton />
            <CancelButton onClick={() => navigate(p('products'))} />
          </div>
        </form>
      </Card>
    </div>
  );
}

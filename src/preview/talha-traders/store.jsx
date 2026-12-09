import React, { createContext, useCallback, useContext, useMemo, useState } from 'react';
import {
  initialCategories,
  initialCustomers,
  initialProducts,
  initialSales,
  initialSuppliers,
} from './data';

const StoreContext = createContext(null);

/** In-memory store so a new sale shows up in the list and deducts stock, like the real app. */
export function StoreProvider({ children }) {
  const [categories, setCategories] = useState(initialCategories);
  const [products, setProducts] = useState(initialProducts);
  const [customers, setCustomers] = useState(initialCustomers);
  const [suppliers, setSuppliers] = useState(initialSuppliers);
  const [sales, setSales] = useState(initialSales);

  const nextId = (list) => list.reduce((m, x) => Math.max(m, x.id), 0) + 1;
  /* eslint-disable react-hooks/exhaustive-deps */

  const addCategory = useCallback((c) => setCategories((l) => [...l, { ...c, id: nextId(l) }]), []);
  const addProduct = useCallback(
    (p) =>
      setProducts((l) => {
        const id = nextId(l);
        return [{ ...p, id, code: `TT${String(id).padStart(4, '0')}`, added: new Date().toISOString().slice(0, 10) }, ...l];
      }),
    [],
  );
  const addCustomer = useCallback((c) => {
    const id = nextId(customers);
    setCustomers((l) => [...l, { ...c, id }]);
    return id;
  }, [customers]);
  const addSupplier = useCallback((s) => setSuppliers((l) => [...l, { ...s, id: nextId(l) }]), []);

  const addSale = useCallback((sale) => {
    const id = sales.reduce((m, x) => Math.max(m, x.id), 1000) + 1;
    setSales((l) => [{ ...sale, id }, ...l]);
    setProducts((l) =>
      l.map((p) => {
        const line = sale.items.find(([pid]) => pid === p.id);
        return line ? { ...p, qty: p.qty - line[1] } : p;
      }),
    );
    return id;
  }, [sales]);

  const remove = (setter) => (id) => setter((l) => l.filter((x) => x.id !== id));

  const value = useMemo(
    () => ({
      categories,
      products,
      customers,
      suppliers,
      sales,
      addCategory,
      addProduct,
      addCustomer,
      addSupplier,
      addSale,
      deleteCategory: remove(setCategories),
      deleteProduct: remove(setProducts),
      deleteCustomer: remove(setCustomers),
      deleteSupplier: remove(setSuppliers),
      deleteSale: remove(setSales),
      categoryName: (id) => categories.find((c) => c.id === Number(id))?.name || '',
      customer: (id) => customers.find((c) => c.id === Number(id)),
      supplier: (id) => suppliers.find((s) => s.id === Number(id)),
      product: (id) => products.find((p) => p.id === Number(id)),
    }),
    [categories, products, customers, suppliers, sales, addCategory, addProduct, addCustomer, addSupplier, addSale],
  );

  return <StoreContext.Provider value={value}>{children}</StoreContext.Provider>;
}

export const useStore = () => useContext(StoreContext);

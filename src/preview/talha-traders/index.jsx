import React from 'react';
import { Navigate, Route, Routes } from 'react-router-dom';
import { usePreviewFonts, usePreviewPath } from '../kit';
import { StoreProvider } from './store';
import Shell from './Shell';
import Dashboard from './pages/Dashboard';
import Products from './pages/Products';
import AddProduct from './pages/AddProduct';
import Categories from './pages/Categories';
import Sales from './pages/Sales';
import NewSale from './pages/NewSale';
import SaleDetail from './pages/SaleDetail';
import { Customers, Suppliers } from './pages/People';
import Purchases from './pages/Purchases';

function Fallback() {
  const p = usePreviewPath();
  return <Navigate to={p('')} replace />;
}

export default function Preview() {
  usePreviewFonts(['Nunito:wght@400;500;600;700;800']);
  return (
    <div
      data-preview="talha-traders"
      dir="ltr"
      style={{ fontFamily: "'Nunito', sans-serif" }}
      className="min-h-screen bg-[#fafbfe] text-[#212b36] text-[14px]"
    >
      <StoreProvider>
        <Routes>
          <Route element={<Shell />}>
            <Route index element={<Dashboard />} />
            <Route path="products" element={<Products />} />
            <Route path="products/add" element={<AddProduct />} />
            <Route path="categories" element={<Categories />} />
            <Route path="sales" element={<Sales />} />
            <Route path="sales/new" element={<NewSale />} />
            <Route path="sales/:saleId" element={<SaleDetail />} />
            <Route path="customers" element={<Customers />} />
            <Route path="suppliers" element={<Suppliers />} />
            <Route path="purchases" element={<Purchases />} />
          </Route>
          <Route path="*" element={<Fallback />} />
        </Routes>
      </StoreProvider>
    </div>
  );
}

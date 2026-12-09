import React from 'react';
import { Navigate, Route, Routes } from 'react-router-dom';
import { usePreviewFonts, usePreviewPath } from '../kit';
import { SLStyles } from './ui';
import Shell from './Shell';
import Login from './pages/Login';
import Dashboard from './pages/Dashboard';
import Invoices from './pages/Invoices';
import AddInvoice from './pages/AddInvoice';
import Expenses from './pages/Expenses';
import Transactions from './pages/Transactions';
import Salaries from './pages/Salaries';
import TaxReports from './pages/TaxReports';
import FinancialStatements from './pages/FinancialStatements';
import Letterhead from './pages/Letterhead';
import ListPage from './pages/Lists';
import Settings from './pages/Settings';

const LIST_ROUTES = ['customers', 'salers', 'auctions', 'cars', 'categories', 'restaurants', 'spare-parts', 'company-accounts', 'employees'];

export default function Preview() {
  usePreviewFonts(['Inter:wght@400;500;600;700;800', 'Plus+Jakarta+Sans:wght@500;600;700;800']);
  const p = usePreviewPath();
  return (
    <div
      data-preview="smart-ledger"
      dir="ltr"
      className="min-h-screen bg-[#f4f5f8] text-[#18191d] antialiased"
      style={{ fontFamily: "'Inter', system-ui, sans-serif" }}
    >
      <SLStyles />
      <Routes>
        <Route path="login" element={<Login />} />
        <Route element={<Shell />}>
          <Route index element={<Dashboard />} />
          <Route path="invoices" element={<Invoices />} />
          <Route path="invoices/add" element={<AddInvoice />} />
          <Route path="expenses" element={<Expenses />} />
          <Route path="transactions" element={<Transactions />} />
          <Route path="salaries" element={<Salaries />} />
          <Route path="tax-reports" element={<TaxReports />} />
          <Route path="financial-statements" element={<FinancialStatements />} />
          <Route path="letterhead" element={<Letterhead />} />
          <Route path="settings" element={<Settings />} />
          {LIST_ROUTES.map((r) => <Route key={r} path={r} element={<ListPage />} />)}
        </Route>
        <Route path="*" element={<Navigate to={p('')} replace />} />
      </Routes>
    </div>
  );
}

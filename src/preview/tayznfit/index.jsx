import React from 'react';
import { Navigate, Route, Routes } from 'react-router-dom';
import { usePreviewFonts, usePreviewPath } from '../kit';
import { AdminShell, SiteShell } from './Shell';
import { STYLE } from './ui';
import Home from './pages/Home';
import Category from './pages/Category';
import ProductDetail from './pages/ProductDetail';
import Catalogue from './pages/Catalogue';
import Manufacturing from './pages/Manufacturing';
import Quote from './pages/Quote';
import { About, PrivateLabel } from './pages/Company';
import { Dashboard, LeadDetail, Leads, Login, SettingsPage } from './pages/Admin';
import { ContentEditor, ContentList } from './pages/Content';

function Fallback() {
  const p = usePreviewPath();
  return <Navigate to={p('')} replace />;
}

export default function Preview() {
  usePreviewFonts(['Barlow+Condensed:wght@500;600;700;800', 'DM+Sans:wght@400;500;600;700;800']);
  return (
    <div data-preview="tayznfit" style={{ fontFamily: "'DM Sans', sans-serif" }} className="min-h-screen bg-[#f3f5f7] text-[#081420] antialiased">
      <style>{STYLE}</style>
      <Routes>
        <Route path="admin/login" element={<Login />} />
        <Route path="admin" element={<AdminShell />}>
          <Route index element={<Dashboard />} />
          <Route path="quotes" element={<Leads key="quote" type="quote" />} />
          <Route path="quotes/:id" element={<LeadDetail type="quote" />} />
          <Route path="inquiries" element={<Leads key="inquiry" type="inquiry" />} />
          <Route path="inquiries/:id" element={<LeadDetail type="inquiry" />} />
          <Route path="content" element={<ContentList />} />
          <Route path="content/new" element={<ContentEditor />} />
          <Route path="content/:id" element={<ContentEditor />} />
          <Route path="settings" element={<SettingsPage />} />
        </Route>
        <Route element={<SiteShell />}>
          <Route index element={<Home />} />
          <Route path="products/:category" element={<Category />} />
          <Route path="products/:category/categories/:slug" element={<ProductDetail />} />
          <Route path="catalogue" element={<Catalogue />} />
          <Route path="manufacturing" element={<Manufacturing />} />
          <Route path="custom-private-label" element={<PrivateLabel />} />
          <Route path="about" element={<About />} />
          <Route path="contact" element={<Quote key="contact" quote={false} />} />
          <Route path="request-a-quote" element={<Quote key="quote" quote />} />
        </Route>
        <Route path="*" element={<Fallback />} />
      </Routes>
    </div>
  );
}

import React from 'react';
import { Navigate, Route, Routes } from 'react-router-dom';
import { usePreviewFonts, usePreviewPath } from '../kit';
import { ShieldProvider } from './state';
import { ChromeDialog, PreviewStyles } from './ui';
import Live from './pages/Live';
import Inspect from './pages/Inspect';
import PopupShowcase from './pages/PopupShowcase';
import BeforeAfter from './pages/BeforeAfter';

export default function Preview() {
  usePreviewFonts(['Outfit:wght@300;400;500;600;700', 'Inter:wght@400;500;600;700', 'Fira+Code:wght@400;500']);
  const p = usePreviewPath();

  return (
    <ShieldProvider>
      <div className="min-h-screen bg-[#020617] text-[#f8fafc]" style={{ fontFamily: "'Inter', sans-serif" }}>
        <PreviewStyles />
        <Routes>
          <Route index element={<Live />} />
          <Route path="inspect" element={<Inspect />} />
          <Route path="popup" element={<PopupShowcase />} />
          <Route path="before-after" element={<BeforeAfter />} />
          <Route path="*" element={<Navigate to={p('')} replace />} />
        </Routes>
        <ChromeDialog />
      </div>
    </ShieldProvider>
  );
}

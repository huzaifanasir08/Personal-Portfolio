import React from 'react';
import { Navigate, Route, Routes, useParams } from 'react-router-dom';
import { usePreviewFonts, usePreviewPath } from '../kit';
import { SECTIONS } from './data';
import Site from './Site';

// One-page site: '' is the Urdu (RTL) default, 'en' the English version.
// '<section>' and 'en/<section>' open the same page scrolled to that section.
function SectionPage({ lang }) {
  const { section } = useParams();
  const p = usePreviewPath();
  if (!SECTIONS.includes(section)) return <Navigate to={p(lang === 'en' ? 'en' : '')} replace />;
  return <Site key={`${lang}-${section}`} initialLang={lang} section={section} />;
}

function CatchAll() {
  const p = usePreviewPath();
  return <Navigate to={p('')} replace />;
}

export default function Preview() {
  usePreviewFonts(['Noto+Nastaliq+Urdu:wght@400;600;700', 'Poppins:wght@400;500;600;700']);
  return (
    <div className="min-h-screen bg-[#f7faf3]">
      <Routes>
        <Route index element={<Site key="ur" initialLang="ur" />} />
        <Route path="en" element={<Site key="en" initialLang="en" />} />
        <Route path="en/:section" element={<SectionPage lang="en" />} />
        <Route path=":section" element={<SectionPage lang="ur" />} />
        <Route path="*" element={<CatchAll />} />
      </Routes>
    </div>
  );
}

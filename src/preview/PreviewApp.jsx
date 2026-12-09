import React, { useEffect } from 'react';
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import PreviewShell from './PreviewShell';
import './preview.css';

const FONTS_HREF =
  'https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@300;400;500;600;700;800&display=swap';

function RedirectToProjects() {
  useEffect(() => {
    window.location.replace('/project');
  }, []);
  return null;
}

export default function PreviewApp() {
  useEffect(() => {
    if (document.querySelector(`link[href="${FONTS_HREF}"]`)) return;
    const link = document.createElement('link');
    link.rel = 'stylesheet';
    link.href = FONTS_HREF;
    document.head.appendChild(link);
  }, []);

  return (
    <BrowserRouter>
      <Routes>
        <Route path="/preview/:id/*" element={<PreviewShell />} />
        <Route path="*" element={<RedirectToProjects />} />
      </Routes>
    </BrowserRouter>
  );
}

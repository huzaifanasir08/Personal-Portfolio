import React from 'react';
import { Navigate, Route, Routes } from 'react-router-dom';
import { usePreviewFonts, usePreviewPath } from '../kit';
import Shell from './Shell';
import Login from './pages/Login';
import Dashboard from './pages/Dashboard';
import Students from './pages/Students';
import StudentProfile from './pages/StudentProfile';
import Horses from './pages/Horses';
import HorseOwners from './pages/HorseOwners';
import Courses from './pages/Courses';
import Attendance from './pages/Attendance';
import Transactions from './pages/Transactions';
import AddTransaction from './pages/AddTransaction';
import Receipt from './pages/Receipt';
import Workers from './pages/Workers';
import Reports from './pages/Reports';
import Settings from './pages/Settings';

function CatchAll() {
  const p = usePreviewPath();
  return <Navigate to={p('')} replace />;
}

export default function Preview() {
  usePreviewFonts(['Inter:wght@300;400;500;600;700;800', 'Playfair+Display:wght@400;600;700;800']);
  return (
    <div style={{ fontFamily: "'Inter', sans-serif" }} className="min-h-screen bg-[#f4f6f9] text-[#1a1f2e] text-left">
      <style>{`
        [data-preview="equimanage"] ::-webkit-scrollbar { width: 5px; height: 6px; }
        [data-preview="equimanage"] ::-webkit-scrollbar-thumb { background: #d1d5db; border-radius: 10px; }
        [data-preview="equimanage"] .em-pop { animation: emPop .22s ease; }
        @keyframes emPop { from { transform: scale(.94); opacity: 0; } to { transform: scale(1); opacity: 1; } }
        @keyframes emShake { 10%, 90% { transform: translateX(-1px); } 20%, 80% { transform: translateX(2px); } 30%, 50%, 70% { transform: translateX(-4px); } 40%, 60% { transform: translateX(4px); } }
        [data-preview="equimanage"] .em-shake { animation: emShake .45s ease; }
        @media print {
          [data-preview="equimanage"] .em-noprint { display: none !important; }
        }
      `}</style>
      <Routes>
        <Route path="login" element={<Login />} />
        <Route element={<Shell />}>
          <Route index element={<Dashboard />} />
          <Route path="students" element={<Students />} />
          <Route path="students/:id" element={<StudentProfile />} />
          <Route path="horses" element={<Horses />} />
          <Route path="horse-owners" element={<HorseOwners />} />
          <Route path="courses" element={<Courses />} />
          <Route path="attendance" element={<Attendance />} />
          <Route path="transactions" element={<Transactions />} />
          <Route path="transactions/new" element={<AddTransaction />} />
          <Route path="receipt/:id" element={<Receipt />} />
          <Route path="workers" element={<Workers />} />
          <Route path="reports" element={<Reports />} />
          <Route path="settings" element={<Settings />} />
        </Route>
        <Route path="*" element={<CatchAll />} />
      </Routes>
    </div>
  );
}

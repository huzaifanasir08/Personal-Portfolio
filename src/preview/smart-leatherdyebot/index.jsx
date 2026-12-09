import React from 'react';
import { Navigate, Route, Routes } from 'react-router-dom';
import { usePreviewPath } from '../kit';
import { DyeBotProvider, useDyeBot } from './state';
import Login from './pages/Login';
import InputForm from './pages/InputForm';
import Logs from './pages/Logs';

function PrivateRoute({ children }) {
  const { loggedIn } = useDyeBot();
  const p = usePreviewPath();
  return loggedIn ? children : <Navigate to={p('login')} replace />;
}

export default function Preview() {
  const p = usePreviewPath();
  return (
    <DyeBotProvider>
      <div className="min-h-screen bg-[#f5f6f7] text-[#213547]" style={{ fontFamily: "'Segoe UI', Tahoma, sans-serif" }}>
        <Routes>
          <Route path="login" element={<Login />} />
          <Route index element={<PrivateRoute><InputForm /></PrivateRoute>} />
          <Route path="prediction-logs" element={<PrivateRoute><Logs /></PrivateRoute>} />
          <Route path="*" element={<Navigate to={p('')} replace />} />
        </Routes>
      </div>
    </DyeBotProvider>
  );
}

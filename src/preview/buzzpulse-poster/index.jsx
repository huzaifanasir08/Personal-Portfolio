import React, { useCallback, useMemo, useState } from 'react';
import { Navigate, Route, Routes } from 'react-router-dom';
import { usePreviewFonts, usePreviewPath } from '../kit';
import { ACCOUNTS, INITIAL_QUEUE, USER } from './data';
import { AppState } from './ui';
import Shell from './Shell';
import Login from './pages/Login';
import AddPost from './pages/AddPost';
import AddAccount from './pages/AddAccount';
import Statistics from './pages/Statistics';
import Profile from './pages/Profile';
import Queue from './pages/Queue';

export default function Preview() {
  usePreviewFonts(['Figtree:wght@300;400;500;600;700']);
  const p = usePreviewPath();

  const [user, setUser] = useState(USER);
  const [accounts, setAccounts] = useState(ACCOUNTS);
  const [queue, setQueue] = useState(INITIAL_QUEUE);

  const addAccount = useCallback((acc) => {
    setAccounts((list) => [...list, { ...acc, id: Math.max(...list.map((a) => a.id)) + 1, free_for_posting: true }]);
  }, []);

  const addToQueue = useCallback((items, account, caption, hashtags, times) => {
    setQueue((list) => {
      let id = Math.max(0, ...list.map((r) => r.id));
      const fresh = items.map((m, i) => ({
        id: ++id,
        account: account.username,
        post_type: m.type === 'video' ? 'reels' : 'post',
        media_url: m.url,
        media_name: m.name,
        caption,
        hashtags,
        scheduled_time: times[i].toISOString(),
        has_tried: false,
        has_posted: false,
        file_deleted: false,
        logs: '',
      }));
      return [...fresh.reverse(), ...list];
    });
  }, []);

  const removeFromQueue = useCallback((ids) => setQueue((list) => list.filter((r) => !ids.includes(r.id))), []);

  const value = useMemo(
    () => ({
      user,
      setUser,
      accounts,
      freeAccounts: accounts.filter((a) => a.free_for_posting),
      addAccount,
      queue,
      addToQueue,
      removeFromQueue,
    }),
    [user, accounts, queue, addAccount, addToQueue, removeFromQueue],
  );

  return (
    <div
      data-preview="buzzpulse-poster"
      style={{ fontFamily: "'Figtree', system-ui, -apple-system, 'Segoe UI', Roboto, Arial, sans-serif" }}
      className="min-h-screen bg-[#f8f8f8] text-[#212121] antialiased"
    >
      <AppState.Provider value={value}>
        <Routes>
          <Route path="login" element={<Login />} />
          <Route element={<Shell />}>
            <Route index element={<AddPost />} />
            <Route path="add-account" element={<AddAccount />} />
            <Route path="statistics" element={<Statistics />} />
            <Route path="profile" element={<Profile />} />
            <Route path="queue" element={<Queue />} />
          </Route>
          <Route path="*" element={<Navigate to={p('')} replace />} />
        </Routes>
      </AppState.Provider>
    </div>
  );
}

/**
 * Shared helpers for the live project previews mounted at /preview/:id/*.
 *
 * Each preview lives in src/preview/<id>/ and is a static, dummy-data
 * recreation of that project's frontend. Previews use these helpers so links,
 * fonts and "demo mode" feedback behave the same everywhere.
 */
import React, { createContext, useCallback, useContext, useEffect, useRef, useState } from 'react';
import { Link, NavLink } from 'react-router-dom';

export const PreviewContext = createContext({ id: '', base: '/preview' });

/** Returns a function that turns a page path ('' | 'dashboard' | 'a/b') into an absolute preview URL. */
export function usePreviewPath() {
  const { base } = useContext(PreviewContext);
  return useCallback((path = '') => {
    const clean = String(path).replace(/^\/+/, '');
    return clean ? `${base}/${clean}` : base;
  }, [base]);
}

/** <PLink to="dashboard"> → /preview/<id>/dashboard */
export function PLink({ to = '', ...rest }) {
  const p = usePreviewPath();
  return <Link to={p(to)} {...rest} />;
}

/** NavLink variant. className / style / children may be functions of { isActive }. Index links get `end` automatically. */
export function PNavLink({ to = '', end, ...rest }) {
  const p = usePreviewPath();
  return <NavLink to={p(to)} end={end ?? !to} {...rest} />;
}

/**
 * Loads Google Fonts once per document.
 * usePreviewFonts(['Barlow+Condensed:wght@700', 'DM+Sans:wght@400;500;700'])
 */
export function usePreviewFonts(families = []) {
  const key = families.join('|');
  useEffect(() => {
    if (!families.length) return;
    const href = `https://fonts.googleapis.com/css2?${families.map((f) => `family=${f}`).join('&')}&display=swap`;
    if (document.querySelector(`link[data-preview-font="${key}"]`)) return;
    const link = document.createElement('link');
    link.rel = 'stylesheet';
    link.href = href;
    link.dataset.previewFont = key;
    document.head.appendChild(link);
  }, [key]); // eslint-disable-line react-hooks/exhaustive-deps
}

const ToastContext = createContext(() => {});

/**
 * const toast = useDemoToast();
 * toast('Posts scheduled successfully!')            // success
 * toast('Invalid username or password', 'error')    // error | info | success
 */
export function useDemoToast() {
  return useContext(ToastContext);
}

export function DemoToastProvider({ children }) {
  const [toasts, setToasts] = useState([]);
  const nextId = useRef(0);

  const push = useCallback((message, kind = 'success') => {
    const id = ++nextId.current;
    setToasts((list) => [...list.slice(-3), { id, message, kind }]);
    setTimeout(() => setToasts((list) => list.filter((t) => t.id !== id)), 3200);
  }, []);

  const colors = { success: '#10b981', error: '#f43f5e', info: '#0ea5e9' };

  return (
    <ToastContext.Provider value={push}>
      {children}
      <div className="fixed top-4 right-4 z-[2147483000] flex flex-col gap-2 pointer-events-none" dir="ltr">
        {toasts.map((t) => (
          <div
            key={t.id}
            className="pointer-events-auto min-w-[240px] max-w-[340px] rounded-lg bg-[#0f172a] text-white text-[13px] shadow-2xl px-4 py-3 border-l-4"
            style={{ borderLeftColor: colors[t.kind] || colors.success, fontFamily: 'system-ui, sans-serif' }}
          >
            <div>{t.message}</div>
            <div className="text-[10px] text-slate-400 mt-0.5">Demo mode: nothing is saved or sent.</div>
          </div>
        ))}
      </div>
    </ToastContext.Provider>
  );
}

/** Wraps an onSubmit handler: prevents default and shows a demo toast. */
export function useDemoSubmit(message = 'Submitted successfully!') {
  const toast = useDemoToast();
  return useCallback((e) => {
    e?.preventDefault?.();
    toast(message);
  }, [toast, message]);
}

import React, { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from 'react';
import { DEMO_HOST, INITIAL_SETTINGS, RANDOM_TX, SEED_TRANSACTIONS, compileRegex, isExcluded } from './logic';

const ShieldContext = createContext(null);

export function useShield() {
  return useContext(ShieldContext);
}

export function ShieldProvider({ children }) {
  const [settings, setSettings] = useState(INITIAL_SETTINGS);
  const [transactions, setTransactions] = useState(SEED_TRANSACTIONS);
  const [popupOpen, setPopupOpen] = useState(true);
  const [popupSeen, setPopupSeen] = useState(false);
  const [inspecting, setInspecting] = useState(false);
  const [dialog, setDialog] = useState(null);
  const [extToast, setExtToast] = useState(null);
  const toastTimer = useRef(null);
  const enabledRef = useRef(settings.enabled);
  enabledRef.current = settings.enabled;

  const update = useCallback((patch) => {
    setSettings((s) => ({ ...s, ...(typeof patch === 'function' ? patch(s) : patch) }));
  }, []);

  const regex = useMemo(
    () => compileRegex(settings),
    [settings.regexOn, settings.customRegex, settings.currencies], // eslint-disable-line react-hooks/exhaustive-deps
  );

  const hostActive = settings.enabled && !isExcluded(DEMO_HOST, settings.excludedSites);

  // window.prompt / window.alert replacements rendered as Chrome-style dialogs.
  const ask = useCallback((opts) => new Promise((resolve) => {
    setDialog({ ...opts, resolve });
  }), []);

  const closeDialog = useCallback((value) => {
    setDialog((d) => {
      d?.resolve(value);
      return null;
    });
  }, []);

  const showExtToast = useCallback((message) => {
    clearTimeout(toastTimer.current);
    setExtToast({ message, show: false, key: Date.now() });
    setTimeout(() => setExtToast((t) => (t ? { ...t, show: true } : t)), 10);
    toastTimer.current = setTimeout(() => setExtToast((t) => (t ? { ...t, show: false } : t)), 3500);
  }, []);

  // Alt+Shift+B, the extension's "toggle-blur" command.
  useEffect(() => {
    const onKey = (e) => {
      if (e.altKey && e.shiftKey && (e.code === 'KeyB' || e.key?.toLowerCase() === 'b')) {
        e.preventDefault();
        const next = !enabledRef.current;
        setSettings((s) => ({ ...s, enabled: next }));
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  const openPopup = useCallback((open) => {
    setPopupOpen(open);
    if (open) setPopupSeen(true);
  }, []);

  const addTransaction = useCallback(() => {
    const name = RANDOM_TX.names[Math.floor(Math.random() * RANDOM_TX.names.length)];
    const amount = RANDOM_TX.prices[Math.floor(Math.random() * RANDOM_TX.prices.length)];
    const ref = `#TXN-${Math.floor(1000 + Math.random() * 9000)}`;
    setTransactions((list) => [...list, { id: `n${Date.now()}`, name, ref, amount, fresh: true }]);
  }, []);

  const updateFirstPrice = useCallback(() => {
    setTransactions((list) => list.map((t, i) => (i === 0
      ? { ...t, amount: t.amount.includes('1,200') ? '$2,450.75' : '$1,200.00' }
      : t)));
  }, []);

  const value = {
    settings, update, regex, hostActive,
    transactions, addTransaction, updateFirstPrice,
    popupOpen, popupSeen, openPopup,
    inspecting, setInspecting,
    dialog, ask, closeDialog,
    extToast, showExtToast,
  };

  return <ShieldContext.Provider value={value}>{children}</ShieldContext.Provider>;
}

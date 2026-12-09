import React, { createContext, useCallback, useContext, useState } from 'react';
import { SEED_LOGS, timestampNow } from './data';

const DyeBotContext = createContext(null);

export function useDyeBot() {
  return useContext(DyeBotContext);
}

const near = (a, b, tolerance = 6) => a.every((v, i) => Math.abs(v - b[i]) <= tolerance);

/**
 * Mirrors the backend's predict_and_adjust():
 * - input sample: if an earlier prediction matches, add its stored difference; log the result.
 * - validation sample: store (actual - predicted) on an unvalidated log and mark it validated.
 * The real API matches predictions exactly; the demo allows a small tolerance so swatches line up.
 */
export function DyeBotProvider({ children }) {
  const [logs, setLogs] = useState(SEED_LOGS);
  const [loggedIn, setLoggedIn] = useState(true);

  const submitInput = useCallback((baseRgb) => {
    // Prefer a validated match, whose stored difference actually corrects the colour.
    const match = logs.find((l) => l.is_validated && near(l.predicted, baseRgb)) || logs.find((l) => near(l.predicted, baseRgb));
    const rgb = match
      ? [match.red + match.difference[0], match.green + match.difference[1], match.blue + match.difference[2]]
      : baseRgb;
    const id = Math.max(0, ...logs.map((l) => l.id)) + 1;
    const entry = { id, predicted: rgb, red: rgb[0], green: rgb[1], blue: rgb[2], difference: [0, 0, 0], is_validated: false, timestamp: timestampNow() };
    setLogs((list) => [entry, ...list]);
    return {
      rgb,
      id,
      correctedFrom: match && match.difference.some((v) => v !== 0) ? match : null,
      message: match ? 'Entry added (adjusted RGB returned)' : 'New entry added (no adjustment needed)',
    };
  }, [logs]);

  const submitValidation = useCallback((id, baseRgb) => {
    const target = logs.find((l) => l.id === id && !l.is_validated);
    if (!target) return { error: 'No matching unvalidated entry found.' };
    const difference = baseRgb.map((v, i) => v - target.predicted[i]);
    setLogs((list) => list.map((l) => (l.id === id ? { ...l, difference, is_validated: true } : l)));
    return { difference, id, message: 'Feedback added successfully' };
  }, [logs]);

  return (
    <DyeBotContext.Provider value={{ logs, loggedIn, setLoggedIn, submitInput, submitValidation }}>
      {children}
    </DyeBotContext.Provider>
  );
}

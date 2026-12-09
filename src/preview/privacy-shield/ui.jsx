import React, { useEffect, useRef, useState } from 'react';
import { useShield } from './state';

export const ICON_URL = '/projects/privacy-shield/assets/shield-128.png';

/** Scoped CSS for things Tailwind can't express (keyframes, range thumb, blur spans). */
export function PreviewStyles() {
  return (
    <style>{`
[data-preview="privacy-shield"] .ps-blur {
  filter: blur(var(--privacy-shield-blur-level, 8px));
  user-select: none;
  transition: filter 0.25s cubic-bezier(0.4, 0, 0.2, 1);
  display: inline-block;
  line-height: inherit;
}
[data-preview="privacy-shield"] .ps-hover .ps-blur:hover { filter: blur(0px); cursor: pointer; }
[data-preview="privacy-shield"] .ps-inspecting, [data-preview="privacy-shield"] .ps-inspecting * { cursor: crosshair !important; }
[data-preview="privacy-shield"] .ps-scroll::-webkit-scrollbar { width: 5px; height: 5px; }
[data-preview="privacy-shield"] .ps-scroll::-webkit-scrollbar-track { background: transparent; }
[data-preview="privacy-shield"] .ps-scroll::-webkit-scrollbar-thumb { background: rgba(255,255,255,0.1); border-radius: 10px; }
[data-preview="privacy-shield"] .ps-range { -webkit-appearance: none; appearance: none; width: 100%; background: transparent; }
[data-preview="privacy-shield"] .ps-range:focus { outline: none; }
[data-preview="privacy-shield"] .ps-range::-webkit-slider-runnable-track { height: 5px; cursor: pointer; background: #1e293b; border-radius: 10px; }
[data-preview="privacy-shield"] .ps-range::-webkit-slider-thumb {
  -webkit-appearance: none; height: 15px; width: 15px; border-radius: 50%; background: #14b8a6;
  cursor: pointer; margin-top: -5px; box-shadow: 0 0 8px rgba(20,184,166,0.5); transition: transform 0.1s ease;
}
[data-preview="privacy-shield"] .ps-range:active::-webkit-slider-thumb { transform: scale(1.25); background: #6366f1; box-shadow: 0 0 10px rgba(99,102,241,0.6); }
[data-preview="privacy-shield"] .ps-range::-moz-range-track { height: 5px; background: #1e293b; border-radius: 10px; }
[data-preview="privacy-shield"] .ps-range::-moz-range-thumb { height: 15px; width: 15px; border: 0; border-radius: 50%; background: #14b8a6; box-shadow: 0 0 8px rgba(20,184,166,0.5); }
@keyframes ps-logo-glow { 0% { transform: scale(0.9); opacity: 0.8; } 100% { transform: scale(1.4); opacity: 0; } }
@keyframes ps-cross { 0%, 100% { opacity: 1; } 50% { opacity: 0.5; } }
@keyframes ps-tab-in { from { opacity: 0; transform: translateY(4px); } to { opacity: 1; transform: translateY(0); } }
@keyframes ps-dot { 0% { transform: scale(0.95); opacity: 0.5; } 50% { transform: scale(1.1); opacity: 1; } 100% { transform: scale(0.95); opacity: 0.5; } }
@keyframes ps-row-in { from { background: rgba(20,184,166,0.10); } to { background: transparent; } }
@keyframes ps-ring { 0% { transform: scale(0.8); opacity: 0.9; } 100% { transform: scale(1.9); opacity: 0; } }
[data-preview="privacy-shield"] .ps-tab-in { animation: ps-tab-in 0.3s ease-out; }
[data-preview="privacy-shield"] .ps-row-in td { animation: ps-row-in 1.6s ease-out; }
`}</style>
  );
}

/** Toggle switch from popup.css (.switch-glow / .mini / .toggle-danger). */
export function Switch({ checked, onChange, mini = false, danger = false, label }) {
  const w = mini ? 42 : 50;
  const h = mini ? 24 : 28;
  const k = mini ? 16 : 20;
  const on = danger
    ? 'bg-[#f43f5e] shadow-[0_0_12px_rgba(244,63,94,0.35)]'
    : 'bg-[#14b8a6] shadow-[0_0_12px_rgba(20,184,166,0.35)]';
  return (
    <button
      type="button"
      role="switch"
      aria-checked={checked}
      aria-label={label}
      onClick={() => onChange(!checked)}
      className={`relative shrink-0 rounded-[34px] transition-all duration-300 ${checked ? on : 'bg-[#334155]'}`}
      style={{ width: w, height: h }}
    >
      <span
        className="absolute rounded-full bg-[#f8fafc] shadow-[0_2px_4px_rgba(0,0,0,0.3)] transition-transform duration-300"
        style={{ width: k, height: k, left: 4, bottom: 4, transform: checked ? `translateX(${w - k - 8}px)` : 'none' }}
      />
    </button>
  );
}

/** Popup header logo: outline shield + pulsing cross. */
export function ShieldLogo({ suspended = false, size = 26 }) {
  return (
    <div className={`relative w-8 h-8 flex items-center justify-center ${suspended ? 'text-[#94a3b8]' : 'text-[#14b8a6]'}`}>
      <svg
        viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"
        className="relative z-[2]" style={{ width: size, height: size, filter: 'drop-shadow(0 0 4px rgba(20,184,166,0.4))' }}
      >
        <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
        <path d="M12 8v8M9 11h6" style={{ animation: 'ps-cross 3s infinite ease-in-out' }} />
      </svg>
      <div
        className="absolute inset-0 rounded-full z-[1]"
        style={suspended
          ? { background: 'rgba(148,163,184,0.1)' }
          : { background: 'rgba(20,184,166,0.15)', animation: 'ps-logo-glow 2s infinite ease-out' }}
      />
    </div>
  );
}

/** The teal shield favicon the extension swaps in for Stealth mode. */
export function StealthFavicon({ size = 14 }) {
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} fill="#14b8a6">
      <path d="M12 2s8 3 8 8c0 4.52-2.82 8.79-8 10-5.18-1.21-8-5.48-8-10 0-5 8-8 8-8z" stroke="#ffffff" strokeWidth="2" />
    </svg>
  );
}

/** Chrome-style window.prompt / window.alert used instead of the native dialogs. */
export function ChromeDialog() {
  const { dialog, closeDialog } = useShield();
  const [value, setValue] = useState('');
  const inputRef = useRef(null);

  useEffect(() => {
    if (dialog) {
      setValue(dialog.defaultValue ?? '');
      setTimeout(() => inputRef.current?.select(), 30);
    }
  }, [dialog]);

  if (!dialog) return null;
  const isPrompt = dialog.kind !== 'alert';
  const submit = (e) => {
    e.preventDefault();
    closeDialog(isPrompt ? value : true);
  };

  return (
    <div className="fixed inset-0 z-[2147483002] bg-black/20" onMouseDown={(e) => e.target === e.currentTarget && closeDialog(null)}>
      <form
        onSubmit={submit}
        className="absolute left-1/2 -translate-x-1/2 top-[86px] w-[440px] max-w-[calc(100vw-24px)] rounded-xl bg-[#292a2d] text-[#e8eaed] shadow-[0_12px_40px_rgba(0,0,0,0.55)] border border-white/10 p-5"
        style={{ fontFamily: "'Segoe UI', system-ui, sans-serif" }}
      >
        <div className="text-[15px] font-semibold mb-2">{dialog.origin || 'Privacy Shield'} says</div>
        <div className="text-[13px] text-[#bdc1c6] mb-3">{dialog.message}</div>
        {isPrompt && (
          <input
            ref={inputRef}
            value={value}
            onChange={(e) => setValue(e.target.value)}
            className="w-full rounded-md bg-[#202124] border-2 border-[#8ab4f8] px-2.5 py-1.5 text-[13px] text-white outline-none"
          />
        )}
        <div className="flex justify-end gap-2 mt-5">
          <button type="submit" className="px-5 py-1.5 rounded-full bg-[#8ab4f8] text-[#202124] text-[13px] font-semibold hover:bg-[#aecbfa]">OK</button>
          {isPrompt && (
            <button type="button" onClick={() => closeDialog(null)} className="px-5 py-1.5 rounded-full border border-[#5f6368] text-[#8ab4f8] text-[13px] font-semibold hover:bg-white/5">
              Cancel
            </button>
          )}
        </div>
      </form>
    </div>
  );
}

/** The extension's own on-page toast (content.css .privacy-shield-toast). */
export function ExtensionToast() {
  const { extToast } = useShield();
  if (!extToast) return null;
  return (
    <div
      key={extToast.key}
      className="absolute bottom-6 right-6 z-[60] flex items-center gap-2 bg-[#0f172a] text-white border-l-4 border-[#14b8a6] px-5 py-3 rounded-md text-[12px] font-medium shadow-[0_10px_25px_-5px_rgba(0,0,0,0.5)]"
      style={{
        fontFamily: 'system-ui, -apple-system, sans-serif',
        transform: extToast.show ? 'translateY(0)' : 'translateY(100px)',
        opacity: extToast.show ? 1 : 0,
        transition: 'all 0.3s cubic-bezier(0.175, 0.885, 0.32, 1.275)',
      }}
    >
      <span className="text-[#14b8a6] flex items-center">
        <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2.5">
          <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
          <polyline points="22 4 12 14.01 9 11.01" />
        </svg>
      </span>
      <span>{extToast.message}</span>
    </div>
  );
}

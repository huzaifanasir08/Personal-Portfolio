import React, { useCallback, useEffect, useRef, useState } from 'react';
import { Crosshair, MousePointerClick } from 'lucide-react';
import { useShield } from '../state';
import { DEMO_HOST, calculateUniqueSelector } from '../logic';
import Browser from '../Browser';
import Site from '../Site';

/** Visual Element Selector: teal highlight box, live selector tooltip, click to blur. */
export default function Inspect() {
  const { inspecting, setInspecting, settings, update, ask, showExtToast, openPopup } = useShield();
  const layerRef = useRef(null);
  const siteRef = useRef(null);
  const [box, setBox] = useState(null);
  const [tip, setTip] = useState(null);
  const [selector, setSelector] = useState('');
  const hovered = useRef(null);

  useEffect(() => {
    setInspecting(true);
    openPopup(false);
  }, [setInspecting, openPopup]);

  useEffect(() => {
    if (!inspecting) {
      setBox(null);
      setTip(null);
      hovered.current = null;
    }
  }, [inspecting]);

  useEffect(() => {
    if (!inspecting) return undefined;
    const onKey = (e) => { if (e.key === 'Escape') setInspecting(false); };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [inspecting, setInspecting]);

  const measure = useCallback((el) => {
    const layer = layerRef.current;
    if (!el || !layer) return;
    const r = el.getBoundingClientRect();
    const l = layer.getBoundingClientRect();
    setBox({ top: r.top - l.top, left: r.left - l.left, width: r.width, height: r.height });
    setSelector(calculateUniqueSelector(el, siteRef.current));
  }, []);

  // Pre-highlight a client name cell so the mode is visible before the mouse moves.
  useEffect(() => {
    const t = setTimeout(() => {
      if (hovered.current || !siteRef.current || !layerRef.current) return;
      const el = siteRef.current.querySelector('#transaction-rows > tr:nth-of-type(1) > td:nth-of-type(1)');
      if (!el) return;
      hovered.current = el;
      measure(el);
      const r = el.getBoundingClientRect();
      const l = layerRef.current.getBoundingClientRect();
      setTip({ left: r.left - l.left + r.width * 0.35, top: r.bottom - l.top + 6 });
    }, 350);
    return () => clearTimeout(t);
  }, [measure]);

  const onOver = (e) => {
    if (!inspecting) return;
    let el = e.target;
    if (el.classList?.contains('ps-blur')) el = el.parentElement;
    if (!siteRef.current?.contains(el) || el === siteRef.current) return;
    hovered.current = el;
    measure(el);
  };

  const onMove = (e) => {
    if (!inspecting || !hovered.current || !layerRef.current) return;
    const l = layerRef.current.getBoundingClientRect();
    setTip({ left: e.clientX - l.left + 10, top: e.clientY - l.top });
  };

  const onClickCapture = async (e) => {
    if (!inspecting) return;
    e.preventDefault();
    e.stopPropagation();
    const el = hovered.current;
    const sel = el ? calculateUniqueSelector(el, siteRef.current) : '';
    setInspecting(false);
    if (!sel) return;

    const list = settings.customSelectors[DEMO_HOST] || [];
    if (list.some((i) => i.selector === sel)) {
      showExtToast('Element is already blurred.');
      return;
    }
    const defaultLabel = `Selector ${list.length + 1}`;
    const label = ((await ask({ origin: DEMO_HOST, message: 'Enter a short reference name for this selector:', defaultValue: defaultLabel })) || defaultLabel).trim();
    update((s) => ({
      customSelectors: {
        ...s.customSelectors,
        [DEMO_HOST]: [...(s.customSelectors[DEMO_HOST] || []), { selector: sel, label, enabled: true }],
      },
    }));
    showExtToast(`Element blurred! Added selector: ${label}`);
  };

  return (
    <Browser urlPath="overview">
      <div
        ref={layerRef}
        className={`relative min-h-full ${inspecting ? 'ps-inspecting' : ''}`}
        onMouseOver={onOver}
        onMouseMove={onMove}
        onClickCapture={onClickCapture}
      >
        <Site siteId="inspect" ref={siteRef} />

        {inspecting && box && (
          <div
            className="absolute pointer-events-none z-[45] box-border border-2 border-[#14b8a6] bg-[rgba(20,184,166,0.12)] shadow-[0_0_8px_rgba(20,184,166,0.4)]"
            style={{ ...box, transition: 'top 0.08s ease-out, left 0.08s ease-out, width 0.08s ease-out, height 0.08s ease-out' }}
          />
        )}
        {inspecting && tip && selector && (
          <div
            className="absolute pointer-events-none z-[46] bg-[#0f172a] text-[#14b8a6] text-[11px] font-semibold px-2.5 py-1.5 rounded-md border border-[rgba(20,184,166,0.3)] shadow-[0_4px_12px_rgba(0,0,0,0.4)] whitespace-nowrap translate-y-2"
            style={{ ...tip, fontFamily: "'Courier New', monospace" }}
          >
            {selector}
          </div>
        )}
      </div>

      {/* Demo guidance pill (not part of the extension UI) */}
      <div className="sticky bottom-[84px] z-[44] flex justify-center px-4 pointer-events-none">
        <div className="pointer-events-auto flex items-center gap-3 rounded-full bg-[#0f172a]/95 border border-[rgba(20,184,166,0.35)] px-4 py-2 shadow-[0_10px_30px_rgba(0,0,0,0.5)] text-[12px] text-[#e2e8f0]" style={{ fontFamily: "'Outfit', sans-serif" }}>
          {inspecting ? (
            <>
              <Crosshair size={15} className="text-[#14b8a6] shrink-0" />
              <span><b className="text-[#14b8a6]">Inspect mode</b> · hover any element, click to blur it · <kbd className="px-1 rounded bg-white/10">Esc</kbd> to exit</span>
            </>
          ) : (
            <>
              <MousePointerClick size={15} className="text-[#14b8a6] shrink-0" />
              <span>Inspect mode ended.</span>
              <button
                type="button"
                onClick={(e) => { e.stopPropagation(); setInspecting(true); }}
                className="rounded-full px-3 py-1 text-[11px] font-semibold text-white bg-gradient-to-br from-[#14b8a6] to-[#6366f1]"
              >
                Select Element on Page
              </button>
            </>
          )}
        </div>
      </div>
    </Browser>
  );
}

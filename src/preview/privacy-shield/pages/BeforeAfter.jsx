import React, { useLayoutEffect, useRef, useState } from 'react';
import { EyeOff, ShieldCheck } from 'lucide-react';
import { PLink } from '../../kit';
import { useShield } from '../state';
import Site from '../Site';

const INNER_WIDTH = 1240;

/** Renders the full-size dashboard scaled down to fit its column. */
function ScaledFrame({ children }) {
  const outer = useRef(null);
  const inner = useRef(null);
  const [scale, setScale] = useState(0.5);
  const [height, setHeight] = useState(600);

  useLayoutEffect(() => {
    const measure = () => {
      if (!outer.current || !inner.current) return;
      const s = outer.current.clientWidth / INNER_WIDTH;
      setScale(s);
      setHeight(inner.current.scrollHeight * s);
    };
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(outer.current);
    ro.observe(inner.current);
    return () => ro.disconnect();
  }, []);

  return (
    <div ref={outer} className="relative w-full overflow-hidden rounded-xl border border-white/10 bg-[#030712]" style={{ height }}>
      <div ref={inner} className="absolute top-0 left-0 origin-top-left" style={{ width: INNER_WIDTH, transform: `scale(${scale})` }}>
        {children}
      </div>
    </div>
  );
}

export default function BeforeAfter() {
  const { settings } = useShield();

  return (
    <div className="min-h-screen bg-[#020617] text-[#f8fafc] px-4 sm:px-8 py-10 pb-28" style={{ fontFamily: "'Outfit', sans-serif" }}>
      <div className="max-w-[1500px] mx-auto">
        <div className="flex flex-wrap items-end justify-between gap-4 mb-8">
          <div>
            <div className="text-[11px] uppercase tracking-[2px] text-[#14b8a6] mb-2">Before / After</div>
            <h1 className="text-[28px] sm:text-[32px] font-semibold tracking-[-0.5px]">Same dashboard, shared on screen</h1>
            <p className="text-[14px] text-[#94a3b8] mt-1.5 max-w-[680px]">
              Without the extension, everyone on the call sees every number. With Privacy Shield, the same page stays safe to share. Currency amounts are caught by the regex, and the stat cards by custom selectors. Hover a blurred value to reveal it.
            </p>
          </div>
          <PLink to="popup" className="text-[13px] font-medium px-4 py-2 rounded-lg text-white bg-gradient-to-br from-[#14b8a6] to-[#6366f1] shadow-[0_4px_10px_rgba(20,184,166,0.2)]">
            Change settings in the popup
          </PLink>
        </div>

        <div className="grid lg:grid-cols-2 gap-6">
          <div>
            <div className="flex items-center gap-2 mb-3 text-[13px] font-semibold text-[#fda4af]">
              <span className="w-7 h-7 rounded-lg bg-[rgba(244,63,94,0.1)] border border-[rgba(244,63,94,0.25)] flex items-center justify-center"><EyeOff size={14} /></span>
              Without Privacy Shield
            </div>
            <ScaledFrame><Site siteId="before" forceActive={false} compact /></ScaledFrame>
          </div>
          <div>
            <div className="flex items-center gap-2 mb-3 text-[13px] font-semibold text-[#5eead4]">
              <span className="w-7 h-7 rounded-lg bg-[rgba(20,184,166,0.1)] border border-[rgba(20,184,166,0.3)] flex items-center justify-center"><ShieldCheck size={14} /></span>
              With Privacy Shield
              <span className="ml-1 text-[11px] font-medium text-[#14b8a6] bg-[rgba(20,184,166,0.1)] border border-[rgba(20,184,166,0.3)] px-2 py-0.5 rounded-full">{settings.blurIntensity}px blur</span>
            </div>
            <ScaledFrame><Site siteId="after" forceActive compact /></ScaledFrame>
          </div>
        </div>
      </div>
    </div>
  );
}

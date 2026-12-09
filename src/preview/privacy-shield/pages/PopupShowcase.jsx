import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Columns2, Crosshair, Eye, Keyboard } from 'lucide-react';
import { PLink, usePreviewPath } from '../../kit';
import { useShield } from '../state';
import { DEMO_HOST } from '../logic';
import Popup from '../Popup';

const PROMO_URL = '/projects/privacy-shield/assets/promo-small.jpg';

export default function PopupShowcase() {
  const { setInspecting, openPopup } = useShield();
  const navigate = useNavigate();
  const p = usePreviewPath();

  const startInspect = () => {
    openPopup(false);
    setInspecting(true);
    navigate(p('inspect'));
  };

  const tips = [
    { icon: Eye, text: 'Every switch, slider and chip changes the demo dashboard.', to: '' },
    { icon: Crosshair, text: 'Selectors → "Select Element on Page" opens Inspect Mode.', to: 'inspect' },
    { icon: Keyboard, text: 'Press Alt+Shift+B anywhere to toggle the shield.', to: '' },
    { icon: Columns2, text: 'Compare the same page with and without protection.', to: 'before-after' },
  ];

  return (
    <div className="relative min-h-screen overflow-hidden bg-[#020617] text-[#f8fafc] flex items-center justify-center px-4 py-12 pb-28" style={{ fontFamily: "'Outfit', sans-serif" }}>
      <div className="absolute w-[520px] h-[520px] rounded-full bg-[#6366f1] -top-40 -right-40 blur-[140px] opacity-25 pointer-events-none" />
      <div className="absolute w-[560px] h-[560px] rounded-full bg-[#14b8a6] -bottom-48 -left-40 blur-[140px] opacity-20 pointer-events-none" />
      <div className="absolute inset-0 pointer-events-none opacity-[0.35]" style={{ backgroundImage: 'radial-gradient(rgba(148,163,184,0.12) 1px, transparent 1px)', backgroundSize: '22px 22px' }} />

      <div className="relative z-[1] flex flex-col xl:flex-row items-center gap-12 xl:gap-20">
        <div className="hidden xl:block w-[360px]">
          <img src={PROMO_URL} alt="Privacy Shield" className="w-full rounded-2xl border border-white/10 shadow-[0_20px_60px_rgba(0,0,0,0.5)]" />
          <h1 className="mt-7 text-[28px] font-semibold tracking-[-0.5px]">The control panel</h1>
          <p className="mt-2 text-[14px] text-[#94a3b8] leading-relaxed">
            The real 380×520 extension popup with four tabs: Shield, Selectors, Currencies and Whitelist. Settings are shared with the demo pages.
          </p>
          <ul className="mt-6 space-y-2.5">
            {tips.map(({ icon: Icon, text, to }) => (
              <li key={text}>
                <PLink to={to} className="flex items-start gap-3 text-[13px] text-[#cbd5e1] hover:text-white">
                  <span className="mt-0.5 w-7 h-7 shrink-0 rounded-lg bg-[rgba(20,184,166,0.1)] border border-[rgba(20,184,166,0.25)] flex items-center justify-center text-[#14b8a6]"><Icon size={14} /></span>
                  <span className="pt-1">{text}</span>
                </PLink>
              </li>
            ))}
          </ul>
        </div>

        <div className="flex flex-col items-center">
          <div className="text-[11px] uppercase tracking-[2px] text-[#64748b] mb-3">
            Extension popup · <span className="text-[#14b8a6] normal-case tracking-normal">{DEMO_HOST}</span>
          </div>
          <div className="rounded-xl overflow-hidden border border-white/10 shadow-[0_30px_80px_rgba(0,0,0,0.65),0_0_0_1px_rgba(20,184,166,0.08)]">
            <Popup host={DEMO_HOST} onInspect={startInspect} />
          </div>
        </div>
      </div>
    </div>
  );
}

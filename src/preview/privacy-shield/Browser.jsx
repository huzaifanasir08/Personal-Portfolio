import React from 'react';
import { useNavigate } from 'react-router-dom';
import { ChevronLeft, ChevronRight, EllipsisVertical, Lock, Mail, Plus, Puzzle, RotateCw, Star, X } from 'lucide-react';
import { usePreviewPath } from '../kit';
import { useShield } from './state';
import { DEMO_HOST } from './logic';
import Popup from './Popup';
import { ExtensionToast, ICON_URL, StealthFavicon } from './ui';

function AuraFavicon() {
  return (
    <span className="w-4 h-4 rounded-[4px] flex items-center justify-center text-[8px] shrink-0" style={{ background: 'linear-gradient(135deg, #0ea5e9, #8b5cf6)' }}>
      🛡️
    </span>
  );
}

/**
 * A dark Chrome window frame: tab strip (title + favicon react to Stealth mode),
 * toolbar with the Privacy Shield action icon + "OFF" badge, and the popup anchored under it.
 */
export default function Browser({ children, urlPath = 'overview', tabTitle = 'Aura Finance | Dashboard' }) {
  const { settings, hostActive, popupOpen, openPopup, setInspecting } = useShield();
  const navigate = useNavigate();
  const p = usePreviewPath();
  const cloaked = hostActive && settings.tabCloakingEnabled;

  const startInspect = () => {
    openPopup(false);
    setInspecting(true);
    navigate(p('inspect'));
  };

  return (
    <div className="fixed inset-0 flex flex-col bg-[#202124]" style={{ fontFamily: "'Segoe UI', system-ui, -apple-system, sans-serif" }}>
      {/* Tab strip */}
      <div className="h-10 shrink-0 flex items-end gap-1 pl-3 pr-2 select-none">
        <div className="hidden sm:flex items-center gap-2 self-center mr-3">
          <span className="w-3 h-3 rounded-full bg-[#ff5f57]" />
          <span className="w-3 h-3 rounded-full bg-[#febc2e]" />
          <span className="w-3 h-3 rounded-full bg-[#28c840]" />
        </div>
        <div className="relative flex items-center gap-2 h-[34px] w-[240px] max-w-[60vw] px-3 rounded-t-lg bg-[#35363a] text-[12px] text-[#e8eaed]">
          {cloaked ? <StealthFavicon size={15} /> : <AuraFavicon />}
          <span className="truncate flex-1">{cloaked ? 'Hidden tab' : tabTitle}</span>
          <X size={13} className="text-[#9aa0a6] shrink-0" />
        </div>
        <div className="hidden md:flex items-center gap-2 h-[34px] w-[200px] px-3 text-[12px] text-[#9aa0a6]">
          <Mail size={14} className="text-[#8ab4f8] shrink-0" />
          <span className="truncate flex-1">Inbox (3) · mail.example.com</span>
          <X size={13} className="shrink-0" />
        </div>
        <button type="button" className="self-center p-1.5 rounded-full text-[#9aa0a6] hover:bg-white/10" aria-label="New tab"><Plus size={15} /></button>
      </div>

      {/* Toolbar */}
      <div className="h-11 shrink-0 flex items-center gap-1 sm:gap-2 px-2 bg-[#35363a] border-b border-black/40">
        <ChevronLeft size={18} className="hidden sm:block text-[#9aa0a6] mx-1" />
        <ChevronRight size={18} className="hidden sm:block text-[#5f6368] mx-1" />
        <RotateCw size={15} className="text-[#9aa0a6] mx-1.5" />
        <div className="flex-1 min-w-0 h-[30px] rounded-full bg-[#202124] flex items-center gap-2 px-3.5 text-[13px]">
          <Lock size={13} className="text-[#9aa0a6] shrink-0" />
          <span className="truncate">
            <span className="text-[#e8eaed]">{DEMO_HOST}</span>
            <span className="text-[#9aa0a6]">/{urlPath}</span>
          </span>
          <Star size={14} className="ml-auto text-[#9aa0a6] shrink-0 hidden sm:block" />
        </div>
        <Puzzle size={16} className="hidden sm:block text-[#9aa0a6] mx-1.5" />

        <div className="relative">
          <button
            type="button"
            onClick={() => openPopup(!popupOpen)}
            className={`relative w-8 h-8 rounded-full flex items-center justify-center transition-colors ${popupOpen ? 'bg-white/15' : 'hover:bg-white/10'}`}
            title="Privacy Shield - Hide & Blur Sensitive Info"
            aria-label="Open Privacy Shield"
          >
            <img src={ICON_URL} alt="" className="w-[18px] h-[18px]" />
            {!settings.enabled && (
              <span className="absolute -bottom-0.5 -right-1 px-[3px] rounded-[3px] bg-[#ef4444] text-white text-[8px] font-bold leading-[11px]">OFF</span>
            )}
          </button>
        </div>

        <span className="w-7 h-7 rounded-full bg-[#8ab4f8] text-[#202124] text-[12px] font-bold flex items-center justify-center mx-1">A</span>
        <EllipsisVertical size={16} className="text-[#9aa0a6]" />
      </div>

      {/* Page viewport */}
      <div className="relative flex-1 min-h-0">
        <div className="ps-scroll absolute inset-0 overflow-auto bg-[#030712]">{children}</div>
        <ExtensionToast />

        {popupOpen && (
          <>
            <div className="absolute inset-0 z-40" onMouseDown={() => openPopup(false)} />
            <div className="absolute top-1 right-2 z-50 rounded-lg overflow-hidden border border-white/10 shadow-[0_18px_50px_rgba(0,0,0,0.6)]">
              <Popup host={DEMO_HOST} onInspect={startInspect} />
            </div>
          </>
        )}
      </div>
    </div>
  );
}

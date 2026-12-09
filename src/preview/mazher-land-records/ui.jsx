import React from 'react';
import {
  Check, ChevronDown, FileText, Globe, Info, Layers, MapPin, Menu, MessageCircle, Minus,
  MonitorCheck, Phone, Plus, ShieldCheck, Tag, User, X,
} from 'lucide-react';

const ICONS = {
  fard: FileText,
  sale: Tag,
  personal: User,
  surety: ShieldCheck,
  other: Layers,
  eregistry: MonitorCheck,
  info: Info,
  phone: Phone,
  chat: MessageCircle,
  pin: MapPin,
  check: Check,
  menu: Menu,
  close: X,
  globe: Globe,
  chevron: ChevronDown,
  plus: Plus,
  minus: Minus,
};

export function Icon({ name, size = 22, className = '', strokeWidth = 2 }) {
  const Cmp = ICONS[name] || FileText;
  return <Cmp size={size} strokeWidth={strokeWidth} className={`shrink-0 ${className}`} aria-hidden="true" />;
}

const urDigits = '۰۱۲۳۴۵۶۷۸۹';
export const toUrduDigits = (n) => String(n).replace(/\d/g, (d) => urDigits[d]);

/** Pill button. `ur` adjusts vertical padding for Nastaliq's tall glyphs. */
export function Btn({ variant = 'yellow', size = 'md', ur, className = '', children, ...rest }) {
  const variants = {
    yellow: 'bg-[#f6c90e] text-[#042a15] shadow-[0_8px_22px_rgba(246,201,14,0.35)] hover:bg-[#ffd63a]',
    outline: 'border-white/55 text-white hover:bg-white/10 hover:border-white',
    green: 'bg-[#0a5a2c] text-white hover:bg-[#0f7a3b]',
  };
  const sizes =
    size === 'sm'
      ? `px-[18px] text-[0.92rem] ${ur ? 'pt-1 pb-2' : 'py-2'}`
      : `px-[26px] text-[1rem] ${ur ? 'pt-[6px] pb-[10px]' : 'py-3'}`;
  return (
    <a
      className={`inline-flex items-center justify-center gap-2.5 rounded-full font-bold whitespace-nowrap border-2 border-transparent transition duration-300 hover:-translate-y-0.5 cursor-pointer ${variants[variant]} ${sizes} ${className}`}
      {...rest}
    >
      {children}
    </a>
  );
}

export function SectionHead({ kicker, title, lead, light = false }) {
  return (
    <div className="mz-reveal text-center max-w-[680px] mx-auto mb-9 md:mb-12">
      {kicker && (
        <p className={`mz-kicker inline-block font-bold text-[0.9rem] ${light ? 'text-[#f6c90e]' : 'text-[#0f7a3b]'}`}>{kicker}</p>
      )}
      <h2 className={`mz-h2 text-[clamp(1.8rem,3.4vw,2.5rem)] ${light ? 'text-white' : 'text-[#063d1f]'}`}>{title}</h2>
      {lead && <p className="mt-3 text-[#4b6155] text-[1.05rem]">{lead}</p>}
    </div>
  );
}

/** Scoped CSS for things Tailwind can't express (reveal, clip-path, Nastaliq line-heights). */
export function PreviewStyles() {
  const s = '[data-preview="mazher-land-records"]';
  return (
    <style>{`
      ${s} .mz-root { -webkit-font-smoothing: antialiased; }
      ${s} .mz-root[data-lang="en"] { font-size: 16px; line-height: 1.7; }
      ${s} .mz-root[data-lang="ur"] { font-size: 17px; line-height: 2.25; }
      ${s} .mz-root h1, ${s} .mz-root h2, ${s} .mz-root h3 { line-height: 1.3; font-weight: 700; }
      ${s} .mz-root[data-lang="ur"] h1, ${s} .mz-root[data-lang="ur"] h2, ${s} .mz-root[data-lang="ur"] h3 { line-height: 1.9; }
      ${s} .mz-root[data-lang="ur"] .mz-h1 { line-height: 2; }
      ${s} .mz-root[data-lang="en"] .mz-kicker { letter-spacing: 1px; text-transform: uppercase; }
      ${s} .mz-num { font-family: 'Poppins', system-ui, sans-serif; font-weight: 700; letter-spacing: .5px; unicode-bidi: isolate; line-height: 1.5; }
      ${s} .mz-h2::after { content: ''; display: block; width: 64px; height: 4px; margin: 10px auto 0; border-radius: 4px; background: #f6c90e; }
      ${s} .mz-root[data-lang="ur"] .mz-h2::after { margin-top: 22px; }
      ${s} .mz-reveal { opacity: 0; transform: translateY(18px); transition: opacity .7s cubic-bezier(.22,1,.36,1), transform .7s cubic-bezier(.22,1,.36,1); }
      ${s} .mz-reveal.in { opacity: 1; transform: none; }
      ${s} .mz-chev { width: 120px; height: 120px; background: #fff; clip-path: polygon(0 0, 55% 0, 100% 50%, 55% 100%, 0 100%, 45% 50%); }
      ${s} .mz-card-bar::before { content: ''; position: absolute; inset-inline-start: 0; top: 22px; width: 4px; height: 40px; border-radius: 4px; background: #f6c90e; }
      ${s} .mz-root a:focus-visible, ${s} .mz-root button:focus-visible { outline: 3px solid #f6c90e; outline-offset: 3px; border-radius: 6px; }
      @keyframes mz-ping { 0% { transform: scale(.6); opacity: .7; } 100% { transform: scale(2.4); opacity: 0; } }
      ${s} .mz-ping { animation: mz-ping 1.8s cubic-bezier(0,0,.2,1) infinite; transform-origin: center; transform-box: fill-box; }
      @media (prefers-reduced-motion: reduce) {
        ${s} .mz-reveal { opacity: 1; transform: none; transition: none; }
        ${s} .mz-ping { animation: none; }
      }
    `}</style>
  );
}

/** Static, stylised map standing in for the Google Maps embed (no real coordinates). */
export function MapIllustration({ t, ur }) {
  const c = t.contact;
  const labelFont = ur ? "'Noto Nastaliq Urdu', serif" : "'Poppins', sans-serif";
  return (
    <svg viewBox="0 0 640 420" preserveAspectRatio="xMidYMid slice" className="absolute inset-0 w-full h-full" role="img" aria-label={c.mapPlace}>
      <rect width="640" height="420" fill="#eef2e6" />
      {/* fields / parks */}
      <rect x="-10" y="-10" width="190" height="130" rx="10" fill="#d7e8c6" />
      <rect x="470" y="300" width="190" height="140" rx="10" fill="#d7e8c6" />
      <rect x="430" y="20" width="120" height="70" rx="8" fill="#dcebcd" />
      {/* canal */}
      <path d="M-20 360 C 120 330, 210 400, 360 372 S 560 330, 680 350" stroke="#a9d3ea" strokeWidth="18" fill="none" strokeLinecap="round" />
      {/* building blocks */}
      {[
        [210, 40, 70, 50], [300, 40, 90, 50], [210, 150, 60, 70], [440, 140, 80, 60], [540, 140, 70, 60],
        [60, 170, 90, 60], [60, 250, 90, 50], [440, 220, 80, 50], [540, 220, 70, 50], [300, 250, 70, 40],
      ].map(([x, y, w, h]) => (
        <rect key={`${x}-${y}`} x={x} y={y} width={w} height={h} rx="6" fill="#e2e5dc" stroke="#d3d8cb" />
      ))}
      {/* roads */}
      <g stroke="#d1d6c8" strokeWidth="26" strokeLinecap="round" fill="none">
        <path d="M-20 130 H 660" />
        <path d="M190 -20 V 440" />
        <path d="M410 -20 L 400 440" />
      </g>
      <g stroke="#ffffff" strokeWidth="20" strokeLinecap="round" fill="none">
        <path d="M-20 130 H 660" />
        <path d="M190 -20 V 440" />
        <path d="M410 -20 L 400 440" />
      </g>
      <g stroke="#ffffff" strokeWidth="10" strokeLinecap="round" fill="none">
        <path d="M190 240 H 400" />
        <path d="M400 210 H 660" />
        <path d="M30 240 H 190" />
      </g>
      <path d="M-20 130 H 660" stroke="#f6d77a" strokeWidth="3" strokeDasharray="14 10" fill="none" />
      {/* compound */}
      <rect x="226" y="150" width="150" height="74" rx="10" fill="#c9e7cf" stroke="#0f7a3b" strokeWidth="2" strokeDasharray="6 5" />
      {/* labels */}
      <text x="500" y="112" fontSize="13" fill="#6b7a6e" textAnchor="middle" style={{ fontFamily: labelFont }}>{c.mapRoad}</text>
      <text x="96" y="98" fontSize="16" fontWeight="700" fill="#3f6b4c" textAnchor="middle" style={{ fontFamily: labelFont }}>{c.mapTown}</text>
      {/* pin */}
      <circle cx="301" cy="186" r="16" fill="#0f7a3b" opacity="0.35" className="mz-ping" />
      <g transform="translate(301 186)">
        <path d="M0 0 C -4 -10, -18 -18, -18 -32 A 18 18 0 1 1 18 -32 C 18 -18, 4 -10, 0 0 Z" fill="#063d1f" stroke="#f6c90e" strokeWidth="2.5" />
        <circle cx="0" cy="-32" r="6.5" fill="#f6c90e" />
      </g>
      <g transform="translate(301 98)">
        <rect x="-92" y="-22" width="184" height="34" rx="17" fill="#ffffff" stroke="#d9e7d8" />
        <text x="0" y={ur ? 2 : 0} fontSize="13" fontWeight="700" fill="#063d1f" textAnchor="middle" style={{ fontFamily: labelFont }}>{c.mapPlace}</text>
      </g>
    </svg>
  );
}

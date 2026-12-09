import React, { useState } from 'react';
import { ArrowDownRight, ArrowRight, X } from 'lucide-react';
import { PLink } from '../kit';

export const RED = '#e11d2e';
export const NAVY = '#081420';
export const DEEP = '#050b11';

/** Scoped CSS for the bits Tailwind can't express (display font, eyebrow dashes, skew stripes). */
export const STYLE = `
[data-preview="tayznfit"] .tz-display { font-family: 'Barlow Condensed', Impact, sans-serif; font-weight: 700; letter-spacing: -.035em; text-transform: uppercase; }
[data-preview="tayznfit"] .tz-eyebrow { display:flex; align-items:center; gap:11px; color:${RED}; font-size:11px; font-weight:700; letter-spacing:.17em; text-transform:uppercase; }
[data-preview="tayznfit"] .tz-eyebrow:before { content:''; width:25px; height:2px; background:currentColor; flex:none; }
[data-preview="tayznfit"] .tz-eyebrow.center { justify-content:center; }
[data-preview="tayznfit"] .tz-eyebrow.center:after { content:''; width:25px; height:2px; background:currentColor; flex:none; }
[data-preview="tayznfit"] .tz-btn { transition: background .22s, border-color .22s, color .22s, transform .12s, box-shadow .22s; }
[data-preview="tayznfit"] .tz-btn:hover { transform: translateY(-2px); }
[data-preview="tayznfit"] .tz-skew:after { content:''; position:absolute; z-index:2; width:230px; height:120%; top:-10%; right:18%; transform:skew(-27deg); border-left:1px solid #e11d2e70; border-right:1px solid #e11d2e35; pointer-events:none; }
[data-preview="tayznfit"] .tz-cta:after { content:''; position:absolute; height:240%; width:220px; right:16%; top:-70%; border-inline:1px solid #e11d2e55; transform:skew(-30deg); pointer-events:none; }
[data-preview="tayznfit"] .tz-card-fade:after { content:''; position:absolute; inset:20% 0 0; background:linear-gradient(transparent,rgba(5,11,17,.85) 60%,rgba(5,11,17,.98) 100%); pointer-events:none; }
[data-preview="tayznfit"] .tz-zoom img { transition: transform .55s; }
[data-preview="tayznfit"] .tz-zoom:hover img { transform: scale(1.05); }
[data-preview="tayznfit"] .tz-field label { font-size:10px; text-transform:uppercase; letter-spacing:.11em; font-weight:700; }
[data-preview="tayznfit"] .tz-field input, [data-preview="tayznfit"] .tz-field select, [data-preview="tayznfit"] .tz-field textarea { width:100%; border:1px solid #c8d1d7; min-height:46px; padding:12px; color:${NAVY}; outline:none; background:#fbfcfd; font-size:13px; }
[data-preview="tayznfit"] .tz-field input:focus, [data-preview="tayznfit"] .tz-field select:focus, [data-preview="tayznfit"] .tz-field textarea:focus { border-color:${RED}; box-shadow:0 0 0 2px #e11d2e18; }
[data-preview="tayznfit"] .tz-field textarea { min-height:115px; resize:vertical; }
[data-preview="tayznfit"] details > summary { list-style:none; cursor:pointer; }
[data-preview="tayznfit"] details > summary::-webkit-details-marker { display:none; }
[data-preview="tayznfit"] details[open] .tz-plus { transform: rotate(45deg); }
@keyframes tzPulse { 0% { transform: scale(1); opacity:.55 } 100% { transform: scale(1.6); opacity:0 } }
[data-preview="tayznfit"] .tz-wa-pulse { animation: tzPulse 2s ease-out infinite; }
[data-preview="tayznfit"] .tz-scroll::-webkit-scrollbar { height:6px; width:6px }
[data-preview="tayznfit"] .tz-scroll::-webkit-scrollbar-thumb { background:#cbd5e1; border-radius:3px }
`;

export function Wrap({ className = '', children }) {
  return <div className={`mx-auto w-[min(1240px,calc(100%-32px))] sm:w-[min(1240px,calc(100%-56px))] ${className}`}>{children}</div>;
}

export function Eyebrow({ children, center, className = '', style }) {
  return <div className={`tz-eyebrow ${center ? 'center' : ''} ${className}`} style={style}>{children}</div>;
}

export function SectionTitle({ children, className = '', center }) {
  return <h2 className={`tz-display mt-3.5 mb-[18px] text-[clamp(36px,5vw,66px)] leading-[.94] ${center ? 'text-center' : ''} ${className}`}>{children}</h2>;
}

export function Copy({ children, className = '' }) {
  return <p className={`text-[15px] leading-[1.7] text-[#66717b] ${className}`}>{children}</p>;
}

/** The site's square, uppercase button with a trailing arrow. variant: red | outline (on dark) | dark-outline (on light) | dark */
export function Btn({ to, href, onClick, children, variant = 'red', arrow = true, small, type, className = '' }) {
  const base = `tz-btn inline-flex items-center justify-center gap-3 border ${small ? 'min-h-[42px] px-4 text-[10px]' : 'min-h-[49px] px-[23px] text-[11px]'} font-bold uppercase tracking-[.1em]`;
  const styles = {
    red: 'bg-[#e11d2e] border-[#e11d2e] text-white hover:bg-[#b7122a] hover:border-[#b7122a] hover:shadow-[0_12px_22px_rgba(225,29,46,.18)]',
    outline: 'bg-transparent border-white/50 text-white hover:border-[#e11d2e] hover:bg-white/[.06]',
    'dark-outline': 'bg-transparent border-[#081420]/40 text-[#081420] hover:border-[#e11d2e] hover:text-[#e11d2e]',
    dark: 'bg-[#081420] border-[#081420] text-white hover:bg-[#e11d2e] hover:border-[#e11d2e]',
  };
  const cls = `${base} ${styles[variant]} ${className}`;
  const inner = <>{children}{arrow && <ArrowRight size={15} />}</>;
  if (to !== undefined) return <PLink to={to} className={cls}>{inner}</PLink>;
  if (href) return <a href={href} className={cls}>{inner}</a>;
  return <button type={type || 'button'} onClick={onClick} className={cls}>{inner}</button>;
}

export function Faq({ items, eyebrow = '08 · FAQ', title = 'Frequently Asked Questions', copy = 'Clear answers to common questions about sampling, minimum orders, customization, payment terms, and delivery.', bg = '' }) {
  const [active, setActive] = useState(0);
  return (
    <section className={`py-[100px] ${bg}`} id="faq">
      <Wrap className="grid gap-10 lg:grid-cols-[.72fr_1.28fr] lg:gap-[65px]">
        <div>
          <Eyebrow>{eyebrow}</Eyebrow>
          <SectionTitle>{title}</SectionTitle>
          <Copy className="max-w-[640px]">{copy}</Copy>
        </div>
        <div className="border-t border-[#c9d0d5]">
          {items.map(([q, a], i) => (
            <div key={q} className="border-b border-[#c9d0d5]">
              <button onClick={() => setActive(active === i ? null : i)} className="group flex w-full justify-between gap-4 py-[19px] text-left text-[14px] font-bold text-[#081420] hover:text-[#e11d2e]">
                {q}
                {active === i ? <X size={16} className="shrink-0 text-[#e11d2e]" /> : <ArrowDownRight size={16} className="shrink-0 text-[#e11d2e] transition-transform group-hover:rotate-45" />}
              </button>
              {active === i && <div className="pb-5 pr-9 text-[13px] leading-[1.7] text-[#647079]">{a}</div>}
            </div>
          ))}
        </div>
      </Wrap>
    </section>
  );
}

export function CtaBand({ eyebrow, title, copy, primary = ['Request a Quote', 'request-a-quote'], secondary = ['Contact Us', 'contact'] }) {
  return (
    <section className="tz-cta relative mb-[72px] overflow-hidden bg-[#050b11] py-[75px] text-white">
      <Wrap className="relative z-[1] flex flex-col items-start justify-between gap-8 lg:flex-row lg:items-center">
        <div>
          <Eyebrow>{eyebrow}</Eyebrow>
          <h2 className="tz-display my-[13px] max-w-[700px] text-[clamp(38px,5vw,62px)] leading-[.95]">{title}</h2>
          <p className="max-w-[640px] text-[14px] leading-relaxed text-[#b7c0c6]">{copy}</p>
        </div>
        <div className="flex flex-wrap gap-3">
          <Btn to={primary[1]}>{primary[0]}</Btn>
          {secondary && <Btn to={secondary[1]} variant="outline">{secondary[0]}</Btn>}
        </div>
      </Wrap>
    </section>
  );
}

export function Breadcrumb({ items }) {
  return (
    <nav className="mb-[18px] flex flex-wrap items-center gap-2 text-[12px] font-semibold text-[#c7d0d7]" aria-label="Breadcrumb">
      {items.map(([label, to], i) => (
        <React.Fragment key={label}>
          {i > 0 && <span className="text-[#ff5260]">›</span>}
          {to !== undefined ? <PLink to={to} className="hover:text-white">{label}</PLink> : <span className="text-white">{label}</span>}
        </React.Fragment>
      ))}
    </nav>
  );
}

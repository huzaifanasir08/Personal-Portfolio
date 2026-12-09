import React from 'react';
import { ChevronLeft, ChevronRight, Search, X, Camera, TrendingUp, TrendingDown } from 'lucide-react';
import { avatarColor, initials } from './data';

/* ── Custom glyphs lucide doesn't ship ─────────────────────────────── */
export function HorseIcon({ size = 16, className = '', style }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className} style={style}>
      <path d="M7 21c0-3 1-5.2 3.2-6.6L8.6 12l-3.4 1.6-1.9-2.1L8 6l1.4-3.2L11.2 5c3.6.2 6.8 2.8 7.8 7 .6 2.8.4 6.2 0 9" />
      <path d="M11.5 5.2c1.6 1.5 2.4 3.4 2.6 5.6" />
      <path d="M9.6 8.6h.01" />
    </svg>
  );
}
export function MarsIcon({ size = 18 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="10" cy="14" r="5.5" /><path d="M14 10l6-6M15 4h5v5" />
    </svg>
  );
}
export function VenusIcon({ size = 18 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="9" r="5.5" /><path d="M12 14.5V22M8.5 18.5h7" />
    </svg>
  );
}
export function NeuterIcon({ size = 18 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="9" r="5.5" /><path d="M12 14.5V22" />
    </svg>
  );
}

/* ── Colour maps (from the original index.css) ─────────────────────── */
export const PILL = {
  green: 'bg-[#dcfce7] text-[#15803d]',
  red: 'bg-[#fee2e2] text-[#dc2626]',
  orange: 'bg-[#fff7ed] text-[#c2410c]',
  blue: 'bg-[#eff6ff] text-[#1d4ed8]',
  gray: 'bg-[#f3f4f6] text-[#6b7280]',
  purple: 'bg-[#faf5ff] text-[#7e22ce]',
  amber: 'bg-[#fffbeb] text-[#92400e]',
  teal: 'bg-[#f0fdfa] text-[#0d9488]',
};
export const ICON = {
  orange: 'bg-[#fff7ed] text-[#f97316]',
  green: 'bg-[#f0fdf4] text-[#22c55e]',
  blue: 'bg-[#eff6ff] text-[#3b82f6]',
  purple: 'bg-[#faf5ff] text-[#a855f7]',
  teal: 'bg-[#f0fdfa] text-[#0d9488]',
  red: 'bg-[#fef2f2] text-[#ef4444]',
  amber: 'bg-[#fffbeb] text-[#d97706]',
};
export const expColor = (lvl) => (lvl === 'Advanced' ? 'purple' : lvl === 'Intermediate' ? 'orange' : 'blue');

export const SELECT_ARROW = {
  backgroundImage: "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='12' height='12' viewBox='0 0 24 24' fill='none' stroke='%239ca3af' stroke-width='2'%3E%3Cpath d='M6 9l6 6 6-6'/%3E%3C/svg%3E\")",
  backgroundRepeat: 'no-repeat',
  backgroundPosition: 'right 10px center',
};

export function Pill({ color = 'gray', children, dot = true, className = '', ...rest }) {
  return (
    <span className={`inline-flex items-center gap-1 px-2.5 py-[3px] rounded-full text-[11.5px] font-semibold whitespace-nowrap ${PILL[color]} ${className}`} {...rest}>
      {dot && <span className="w-[5px] h-[5px] rounded-full bg-current opacity-70" />}
      {children}
    </span>
  );
}

const BTN = {
  primary: 'bg-[#1a1f2e] text-white hover:bg-[#2d3548] hover:-translate-y-px hover:shadow-[0_8px_28px_rgba(0,0,0,.12)]',
  outline: 'bg-white text-[#4b5563] border border-[#e5e7eb] hover:bg-[#f4f6f9] hover:border-[#9ca3af] hover:-translate-y-px',
  danger: 'bg-[#fef2f2] text-[#dc2626] border border-[#fecaca] hover:bg-[#fee2e2]',
};
export function Btn({ variant = 'primary', sm, className = '', children, ...rest }) {
  const size = sm ? 'px-[13px] py-[6px] text-[12px] gap-[5px] rounded-[8px]' : 'px-[18px] py-[9px] text-[13px] gap-[7px] rounded-[10px]';
  return (
    <button type="button" className={`inline-flex items-center justify-center font-semibold transition-all duration-200 whitespace-nowrap disabled:opacity-50 ${size} ${BTN[variant]} ${className}`} {...rest}>
      {children}
    </button>
  );
}

export function Content({ children }) {
  return <div className="p-4 sm:p-7 flex-1">{children}</div>;
}

export function PageHeader({ title, sub, children, back }) {
  return (
    <div className="flex flex-wrap justify-between items-center gap-3 mb-6">
      <div className="flex items-center gap-3">
        {back}
        <div>
          <h2 className="text-[20px] font-bold">{title}</h2>
          {sub && <p className="text-[12.5px] text-[#9ca3af] mt-0.5">{sub}</p>}
        </div>
      </div>
      {children && <div className="flex flex-wrap gap-2.5 items-center">{children}</div>}
    </div>
  );
}

export const cardCls = 'bg-white rounded-[14px] border border-[#e5e7eb] shadow-[0_2px_12px_rgba(0,0,0,.07)]';

export function Card({ children, className = '' }) {
  return <div className={`${cardCls} mb-6 transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[0_8px_28px_rgba(0,0,0,.12)] ${className}`}>{children}</div>;
}
export function CardHeader({ icon: Icon, color = 'blue', title, sub, children }) {
  return (
    <div className="flex flex-wrap gap-3 justify-between items-center px-6 py-5 border-b border-[#e5e7eb]">
      <div className="flex items-center gap-2.5">
        {Icon && <div className={`w-[38px] h-[38px] rounded-[10px] flex items-center justify-center ${ICON[color]}`}><Icon size={16} /></div>}
        <div>
          <div className="text-[15px] font-bold">{title}</div>
          {sub && <div className="text-[12px] text-[#9ca3af] mt-px">{sub}</div>}
        </div>
      </div>
      {children}
    </div>
  );
}

export function StatCard({ label, value, icon: Icon, color, trend, sub }) {
  return (
    <div className={`${cardCls} px-[22px] py-5 transition-all duration-200 hover:-translate-y-[3px] hover:shadow-[0_8px_28px_rgba(0,0,0,.12)]`}>
      <div className="flex justify-between items-start mb-3.5">
        <div>
          <div className="text-[12.5px] text-[#9ca3af] font-medium mb-2">{label}</div>
          <div className="text-[30px] font-bold leading-none">{value}</div>
        </div>
        <div className={`w-[42px] h-[42px] rounded-xl flex items-center justify-center ${ICON[color]}`}><Icon size={18} /></div>
      </div>
      {trend && (
        <div className="flex items-center gap-2">
          <span className={`inline-flex items-center gap-1 text-[11.5px] font-semibold px-[9px] py-[3px] rounded-full ${trend > 0 ? 'bg-[#dcfce7] text-[#16a34a]' : 'bg-[#fee2e2] text-[#dc2626]'}`}>
            {trend > 0 ? <TrendingUp size={12} /> : <TrendingDown size={12} />}{trend > 0 ? '+' : ''}{trend}%
          </span>
          {sub && <span className="text-[11px] text-[#9ca3af]">{sub}</span>}
        </div>
      )}
      {!trend && sub && <span className="text-[11px] text-[#9ca3af]">{sub}</span>}
    </div>
  );
}

export function MiniCard({ icon: Icon, color, value, label, valueClass = '' }) {
  return (
    <div className={`${cardCls} px-5 py-[18px] flex items-center gap-[15px] transition-all duration-200 hover:-translate-y-[3px] hover:shadow-[0_8px_28px_rgba(0,0,0,.12)]`}>
      <div className={`w-[46px] h-[46px] rounded-xl shrink-0 flex items-center justify-center ${ICON[color]}`}><Icon size={19} /></div>
      <div className="min-w-0">
        <div className={`text-[26px] font-bold leading-none ${valueClass}`}>{value}</div>
        <div className="text-[12px] text-[#9ca3af] mt-[3px] font-medium">{label}</div>
      </div>
    </div>
  );
}

export function TableCard({ children, className = '' }) {
  return <div className={`${cardCls} overflow-hidden ${className}`}>{children}</div>;
}
export function Toolbar({ children }) {
  return <div className="flex items-center gap-2.5 px-6 py-4 border-b border-[#e5e7eb] flex-wrap">{children}</div>;
}
export function SearchBox({ value, onChange, placeholder, wide }) {
  return (
    <div className={`flex items-center gap-2 bg-[#f4f6f9] border border-[#e5e7eb] rounded-[9px] px-[13px] py-[7px] focus-within:border-[#9ca3af] ${wide ? 'w-full sm:w-[300px]' : 'w-full sm:w-[260px]'}`}>
      <Search size={13} className="text-[#9ca3af] shrink-0" />
      <input value={value} onChange={(e) => onChange(e.target.value)} placeholder={placeholder} className="bg-transparent outline-none text-[13px] w-full placeholder:text-[#9ca3af]" />
    </div>
  );
}
export function FilterSelect({ value, onChange, children, className = '' }) {
  return (
    <select value={value} onChange={(e) => onChange(e.target.value)} style={SELECT_ARROW}
      className={`appearance-none pl-3 pr-[30px] py-[7px] rounded-[9px] border border-[#e5e7eb] bg-white text-[12.5px] font-medium text-[#4b5563] cursor-pointer outline-none focus:border-[#9ca3af] ${className}`}>
      {children}
    </select>
  );
}

export function Table({ head, children, minW = 860, dense }) {
  return (
    <div className="overflow-x-auto">
      <table className={`w-full border-collapse ${dense ? '[&_td]:!px-3 [&_th]:!px-3' : ''}`} style={{ minWidth: minW }}>
        <thead>
          <tr>
            {head.map((h, i) => (
              <th key={i} className={`px-[18px] py-[11px] text-left text-[11.5px] font-semibold text-[#9ca3af] uppercase tracking-[.05em] bg-[#fafafa] border-b border-[#e5e7eb] whitespace-nowrap ${typeof h === 'object' && h?.center ? 'text-center' : ''}`}>
                {typeof h === 'object' && h !== null && !React.isValidElement(h) ? h.label : h}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>{children}</tbody>
      </table>
    </div>
  );
}
export function Tr({ children, className = '', ...rest }) {
  return <tr className={`border-b border-[#e5e7eb] last:border-b-0 hover:bg-[#f9fafb] transition-colors ${className}`} {...rest}>{children}</tr>;
}
export function Td({ children, className = '', ...rest }) {
  return <td className={`px-[18px] py-[13px] text-[13px] align-middle ${className}`} {...rest}>{children}</td>;
}

const ACT = {
  view: 'bg-[#f0fdf4] text-[#16a34a] hover:bg-[#dcfce7]',
  edit: 'bg-[#eff6ff] text-[#2563eb] hover:bg-[#dbeafe]',
  delete: 'bg-[#fef2f2] text-[#dc2626] hover:bg-[#fee2e2]',
  hist: 'bg-[#faf5ff] text-[#7e22ce] hover:bg-[#f3e8ff]',
  plain: 'bg-white border border-[#e5e7eb] text-[#4b5563]',
};
export function ActBtn({ kind = 'view', icon: Icon, title, onClick }) {
  return (
    <button type="button" title={title} onClick={onClick} className={`w-[30px] h-[30px] rounded-lg flex items-center justify-center transition-all hover:-translate-y-px ${ACT[kind]}`}>
      <Icon size={13} />
    </button>
  );
}

export function Avatar({ id, name, size = 32 }) {
  return (
    <div className="rounded-full flex items-center justify-center font-bold text-white shrink-0 border-2 border-[#e5e7eb]"
      style={{ width: size, height: size, background: avatarColor(id), fontSize: size * 0.37 }}>
      {initials(name)}
    </div>
  );
}
export function HorseThumb({ size = 40 }) {
  return (
    <div className="rounded-[10px] shrink-0 border-2 border-[#e5e7eb] bg-[#fff7ed] text-[#f97316] flex items-center justify-center" style={{ width: size, height: size }}>
      <HorseIcon size={size * 0.45} />
    </div>
  );
}

export function TableFooter({ page, pages, total, from, to, onPage }) {
  return (
    <div className="flex flex-wrap gap-3 justify-between items-center px-6 py-3.5 border-t border-[#e5e7eb]">
      <div className="text-[12.5px] text-[#9ca3af]">Showing {from} to {to} of {total} entries</div>
      <div className="flex gap-1">
        <PageBtn disabled={page <= 1} onClick={() => onPage(page - 1)}><ChevronLeft size={12} /></PageBtn>
        {Array.from({ length: pages }, (_, i) => i + 1).map((n) => (
          <PageBtn key={n} active={n === page} onClick={() => onPage(n)}>{n}</PageBtn>
        ))}
        <PageBtn disabled={page >= pages} onClick={() => onPage(page + 1)}><ChevronRight size={12} /></PageBtn>
      </div>
    </div>
  );
}
function PageBtn({ active, disabled, children, onClick }) {
  return (
    <button type="button" disabled={disabled} onClick={onClick}
      className={`w-[30px] h-[30px] rounded-lg flex items-center justify-center text-[12.5px] font-medium border transition-colors disabled:opacity-40 disabled:pointer-events-none ${active ? 'bg-[#1a1f2e] text-white border-[#1a1f2e]' : 'bg-white text-[#4b5563] border-[#e5e7eb] hover:bg-[#f4f6f9] hover:border-[#9ca3af]'}`}>
      {children}
    </button>
  );
}

export function Modal({ open, onClose, width = 460, icon: Icon, iconColor = 'blue', title, children, footer }) {
  if (!open) return null;
  return (
    <div className="fixed inset-0 z-[200] bg-black/45 flex items-center justify-center p-4" onMouseDown={(e) => e.target === e.currentTarget && onClose()}>
      <div className="bg-white rounded-2xl w-full shadow-[0_8px_28px_rgba(0,0,0,.12)] em-pop" style={{ maxWidth: width }}>
        <div className="flex justify-between items-center px-6 py-5 border-b border-[#e5e7eb]">
          <div className="flex items-center gap-2.5">
            {Icon && <div className={`w-9 h-9 rounded-[10px] flex items-center justify-center ${ICON[iconColor]}`}><Icon size={16} /></div>}
            <h3 className="text-[16px] font-bold">{title}</h3>
          </div>
          <button type="button" onClick={onClose} className="w-[30px] h-[30px] rounded-lg flex items-center justify-center text-[#9ca3af] hover:bg-[#f4f6f9] hover:text-[#1a1f2e]"><X size={15} /></button>
        </div>
        <div className="p-6 max-h-[68vh] overflow-y-auto">{children}</div>
        {footer && <div className="px-6 py-4 border-t border-[#e5e7eb] flex justify-end gap-2.5">{footer}</div>}
      </div>
    </div>
  );
}

export function FormGrid({ children, cols = 3 }) {
  const c = cols === 2 ? 'sm:grid-cols-2' : 'sm:grid-cols-2 lg:grid-cols-3';
  return <div className={`grid grid-cols-1 ${c} gap-[18px]`}>{children}</div>;
}
export function Divider({ label }) {
  return (
    <div className="col-span-full flex items-center gap-3 my-1.5">
      <span className="flex-1 h-px bg-[#e5e7eb]" />
      <span className="text-[11.5px] font-semibold text-[#9ca3af] uppercase tracking-[.07em] whitespace-nowrap">{label}</span>
      <span className="flex-1 h-px bg-[#e5e7eb]" />
    </div>
  );
}
export function Field({ label, required, error, children, className = '' }) {
  return (
    <div className={`flex flex-col gap-1.5 ${className}`}>
      <label className="text-[12.5px] font-semibold text-[#4b5563]">{label} {required && <span className="text-[#ef4444]">*</span>}</label>
      {children}
      {error && <div className="text-[11.5px] text-[#ef4444] font-medium">{error}</div>}
    </div>
  );
}
export const inputCls = (err) =>
  `w-full px-[13px] py-[9px] rounded-[9px] border bg-white text-[13px] text-[#1a1f2e] outline-none transition-shadow placeholder:text-[#9ca3af] focus:border-[#1a1f2e] focus:shadow-[0_0_0_3px_rgba(26,31,46,.08)] ${err ? 'border-[#ef4444] shadow-[0_0_0_3px_rgba(239,68,68,.12)]' : 'border-[#e5e7eb]'}`;
export function Input({ error, className = '', ...rest }) {
  return <input className={`${inputCls(error)} ${className}`} {...rest} />;
}
export function Select({ error, children, className = '', ...rest }) {
  return <select className={`${inputCls(error)} appearance-none pr-8 cursor-pointer ${className}`} style={{ ...SELECT_ARROW, backgroundPosition: 'right 12px center' }} {...rest}>{children}</select>;
}

export function UploadZone({ title, round = true }) {
  return (
    <div className="flex items-center gap-5 mb-6 px-[22px] py-[18px] border-2 border-dashed border-[#e5e7eb] rounded-xl bg-[#f4f6f9] hover:border-[#9ca3af] hover:bg-[#f0f2f5] cursor-pointer transition-colors">
      <div className={`w-[72px] h-[72px] ${round ? 'rounded-full' : 'rounded-xl'} border-[3px] border-[#e5e7eb] bg-[#e5e7eb] flex items-center justify-center shrink-0`}>
        <Camera size={24} className="text-[#d1d5db]" />
      </div>
      <div>
        <h4 className="text-[13.5px] font-semibold mb-1">{title}</h4>
        <p className="text-[12px] text-[#9ca3af] mb-2.5">JPG, PNG or WEBP. Max size 2MB.</p>
        <Btn variant="outline" sm>Select Image</Btn>
      </div>
    </div>
  );
}

export function InfoTile({ label, children }) {
  return (
    <div className="bg-[#f9fafb] border border-[#f0f0f0] rounded-[10px] px-4 py-3">
      <span className="block text-[11px] font-semibold text-[#9ca3af] uppercase tracking-[.05em] mb-1">{label}</span>
      <div className="text-[13.5px] font-semibold">{children}</div>
    </div>
  );
}

export function BackBtn({ onClick }) {
  return (
    <button type="button" onClick={onClick} title="Back" className="w-[30px] h-[30px] rounded-lg flex items-center justify-center bg-white border border-[#e5e7eb] text-[#4b5563] hover:-translate-y-px transition-transform">
      <ChevronLeft size={15} />
    </button>
  );
}

export function Empty({ icon: Icon, title, text }) {
  return (
    <div className="text-center px-6 py-12 text-[#9ca3af]">
      <Icon size={36} className="mx-auto mb-3.5" />
      {title && <h4 className="text-[15px] font-semibold text-[#4b5563] mb-1.5">{title}</h4>}
      <p className="text-[13px]">{text}</p>
    </div>
  );
}

export { Search };

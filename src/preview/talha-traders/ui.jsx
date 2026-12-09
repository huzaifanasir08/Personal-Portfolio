import React, { useEffect, useMemo, useState } from 'react';
import {
  ChevronLeft,
  ChevronRight,
  Eye,
  FileSpreadsheet,
  FileText,
  Filter,
  Pencil,
  Plus,
  Printer,
  Search,
  Trash2,
  TriangleAlert,
  X,
} from 'lucide-react';
import { PLink, useDemoToast } from '../kit';
import { initials } from './data';

// Dreams POS palette used by the original Django templates
export const C = {
  orange: '#ff9f43',
  navy: '#1b2850',
  cyan: '#00cfe8',
  green: '#28c76f',
  red: '#ea5455',
  yellow: '#ff9900',
  text: '#212b36',
  muted: '#637381',
  border: '#e8ebed',
  bg: '#fafbfe',
};

export function PageHeader({ title, subtitle, action }) {
  return (
    <div className="flex flex-wrap items-center justify-between gap-3 mb-6">
      <div>
        <h4 className="text-[18px] font-bold text-[#212b36] leading-tight">{title}</h4>
        {subtitle && <h6 className="text-[14px] text-[#555] mt-1">{subtitle}</h6>}
      </div>
      {action}
    </div>
  );
}

const addBtnCls =
  'inline-flex items-center gap-1.5 rounded-[4px] bg-[#ff9f43] hover:bg-[#f7891f] text-white font-bold text-[14px] px-[15px] py-[7px] transition-colors';

/** Orange "+ Add …" page button. Pass `to` to render it as a preview link. */
export function AddButton({ children, to, ...rest }) {
  const inner = (
    <>
      <Plus size={16} strokeWidth={3} />
      {children}
    </>
  );
  if (to !== undefined) {
    return (
      <PLink to={to} className={addBtnCls}>
        {inner}
      </PLink>
    );
  }
  return (
    <button type="button" {...rest} className={addBtnCls}>
      {inner}
    </button>
  );
}

export function Card({ className = '', children }) {
  return <div className={`bg-white border border-[#e8ebed] rounded-[6px] mb-6 ${className}`}>{children}</div>;
}

export function Badge({ tone = 'green', children }) {
  const bg = { green: C.green, red: C.red, yellow: C.yellow }[tone];
  return (
    <span
      className="inline-block min-w-[80px] text-center text-white text-[12px] font-medium rounded-[5px] px-2.5 py-[5px]"
      style={{ background: bg }}
    >
      {children}
    </span>
  );
}

/** Replaces the template's stock product photos: a soft orange tile with initials. */
export function Thumb({ name, size = 40, tone = 'orange' }) {
  const tones = {
    orange: 'bg-[#ffebd8] text-[#ff9f43]',
    navy: 'bg-[#e4e7f2] text-[#1b2850]',
    green: 'bg-[#dcf6e8] text-[#28c76f]',
  };
  return (
    <span
      className={`shrink-0 inline-flex items-center justify-center rounded-[6px] font-bold ${tones[tone]}`}
      style={{ width: size, height: size, fontSize: size * 0.34 }}
    >
      {initials(name) || '?'}
    </span>
  );
}

export function NameCell({ name, tone, sub }) {
  return (
    <div className="flex items-center gap-2.5">
      <Thumb name={name} tone={tone} />
      <div className="min-w-0">
        <div className="text-[#212b36] font-medium">{name}</div>
        {sub && <div className="text-[12px] text-[#637381] font-normal">{sub}</div>}
      </div>
    </div>
  );
}

/** Filter button + search box on the left, pdf/excel/print on the right. */
export function ListToolbar({ search, setSearch, filterOpen, setFilterOpen }) {
  const toast = useDemoToast();
  return (
    <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
      <div className="flex items-center">
        <button
          type="button"
          onClick={() => setFilterOpen((v) => !v)}
          className="w-[34px] h-[34px] mr-2.5 rounded-[5px] bg-[#ff9f43] text-white flex items-center justify-center"
          title="Filter"
        >
          {filterOpen ? <X size={16} strokeWidth={2.5} /> : <Filter size={15} strokeWidth={2.5} />}
        </button>
        <div className="relative">
          <span className="absolute left-[6px] top-1/2 -translate-y-1/2 w-[22px] h-[22px] rounded-full bg-[#ff9f43] text-white flex items-center justify-center">
            <Search size={11} strokeWidth={3} />
          </span>
          <input
            type="search"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search..."
            className="h-10 w-[200px] rounded-[5px] border border-[rgba(145,158,171,.32)] pl-9 pr-3 text-[14px] text-[#637381] outline-none focus:border-[#ff9f43]"
          />
        </div>
      </div>
      <div className="flex items-center gap-3">
        {[
          ['pdf', FileText, '#ea5455'],
          ['excel', FileSpreadsheet, '#28c76f'],
          ['print', Printer, '#637381'],
        ].map(([label, Icon, color]) => (
          <button
            key={label}
            type="button"
            title={label}
            onClick={() => toast(`Export to ${label} is shown for layout only.`, 'info')}
            className="w-[34px] h-[34px] rounded-[5px] hover:bg-[#fafbfe] flex items-center justify-center"
          >
            <Icon size={22} color={color} strokeWidth={1.6} />
          </button>
        ))}
      </div>
    </div>
  );
}

export function FilterRow({ open, children }) {
  if (!open) return null;
  return (
    <div className="border border-[#e8ebed] rounded-[6px] p-4 mb-4 bg-white">
      <div className="flex flex-wrap items-end gap-3">
        {children}
        <button
          type="button"
          className="ml-auto w-10 h-10 rounded-[5px] bg-[#ff9f43] text-white flex items-center justify-center"
          title="Search"
        >
          <Search size={16} strokeWidth={2.5} />
        </button>
      </div>
    </div>
  );
}

export function FilterSelect({ value, onChange, placeholder, options }) {
  return (
    <select
      value={value}
      onChange={(e) => onChange(e.target.value)}
      className="h-10 min-w-[170px] flex-1 max-w-[220px] rounded-[5px] border border-[rgba(145,158,171,.32)] px-3 text-[14px] text-[#637381] bg-white outline-none focus:border-[#ff9f43]"
    >
      <option value="">{placeholder}</option>
      {options.map((o) => {
        const [v, l] = Array.isArray(o) ? o : [o, o];
        return (
          <option key={v} value={v}>
            {l}
          </option>
        );
      })}
    </select>
  );
}

export function FilterInput({ value, onChange, placeholder }) {
  return (
    <input
      value={value}
      onChange={(e) => onChange(e.target.value)}
      placeholder={placeholder}
      className="h-10 min-w-[170px] flex-1 max-w-[220px] rounded-[5px] border border-[rgba(145,158,171,.32)] px-3 text-[14px] text-[#637381] outline-none focus:border-[#ff9f43]"
    />
  );
}

/** DataTables-style table: select-all checkbox, pagination, item count. */
export function DataTable({ columns, rows, rowKey = 'id', selectable = true, pageSize = 10, empty = 'No data available in table' }) {
  const [page, setPage] = useState(1);
  const [perPage, setPerPage] = useState(pageSize);
  const [selected, setSelected] = useState(() => new Set());
  const pages = Math.max(1, Math.ceil(rows.length / perPage));

  useEffect(() => {
    if (page > pages) setPage(pages);
  }, [page, pages]);

  const visible = useMemo(() => rows.slice((page - 1) * perPage, page * perPage), [rows, page, perPage]);
  const allChecked = visible.length > 0 && visible.every((r) => selected.has(r[rowKey]));

  const toggleAll = () => {
    const next = new Set(selected);
    visible.forEach((r) => (allChecked ? next.delete(r[rowKey]) : next.add(r[rowKey])));
    setSelected(next);
  };
  const toggle = (k) => {
    const next = new Set(selected);
    next.has(k) ? next.delete(k) : next.add(k);
    setSelected(next);
  };

  const from = rows.length ? (page - 1) * perPage + 1 : 0;
  const to = Math.min(page * perPage, rows.length);

  return (
    <div>
      <div className="overflow-x-auto">
        <table className="w-full text-[14px]">
          <thead className="bg-[#fafbfe] border-b border-[#e9ecef]">
            <tr>
              {selectable && (
                <th className="p-2.5 w-10 text-left">
                  <input type="checkbox" checked={allChecked} onChange={toggleAll} className="w-[15px] h-[15px] accent-[#ff9f43] align-middle" />
                </th>
              )}
              {columns.map((c) => (
                <th key={c.label} className={`p-2.5 font-semibold text-[#212b36] whitespace-nowrap text-left ${c.thClass || ''}`}>
                  {c.label}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {visible.map((r) => (
              <tr key={r[rowKey]} className="hover:bg-[#fafbfe]">
                {selectable && (
                  <td className="p-2.5 border-b border-[#e9ecef]">
                    <input
                      type="checkbox"
                      checked={selected.has(r[rowKey])}
                      onChange={() => toggle(r[rowKey])}
                      className="w-[15px] h-[15px] accent-[#ff9f43] align-middle"
                    />
                  </td>
                )}
                {columns.map((c) => (
                  <td key={c.label} className={`p-2.5 border-b border-[#e9ecef] text-[#637381] font-medium whitespace-nowrap align-middle ${c.className || ''}`}>
                    {c.render ? c.render(r) : r[c.key]}
                  </td>
                ))}
              </tr>
            ))}
            {!visible.length && (
              <tr>
                <td colSpan={columns.length + (selectable ? 1 : 0)} className="p-6 text-center text-[#637381] border-b border-[#e9ecef]">
                  {empty}
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
      <div className="flex flex-wrap items-center justify-between gap-3 pt-4 text-[13px] text-[#637381]">
        <label className="flex items-center gap-2">
          Show
          <select
            value={perPage}
            onChange={(e) => {
              setPerPage(Number(e.target.value));
              setPage(1);
            }}
            className="h-8 rounded-[5px] border border-[rgba(145,158,171,.32)] px-2 bg-white outline-none"
          >
            {[5, 10, 25].map((n) => (
              <option key={n}>{n}</option>
            ))}
          </select>
          entries
        </label>
        <div className="flex items-center gap-3">
          <span>
            {from} - {to} of {rows.length} items
          </span>
          <div className="flex items-center gap-1">
            <PageBtn disabled={page === 1} onClick={() => setPage(page - 1)}>
              <ChevronLeft size={14} />
            </PageBtn>
            {Array.from({ length: pages }, (_, i) => i + 1).map((n) => (
              <PageBtn key={n} active={n === page} onClick={() => setPage(n)}>
                {n}
              </PageBtn>
            ))}
            <PageBtn disabled={page === pages} onClick={() => setPage(page + 1)}>
              <ChevronRight size={14} />
            </PageBtn>
          </div>
        </div>
      </div>
    </div>
  );
}

function PageBtn({ active, disabled, children, ...rest }) {
  return (
    <button
      type="button"
      disabled={disabled}
      {...rest}
      className={`min-w-[28px] h-7 px-1.5 rounded-full flex items-center justify-center text-[13px] font-semibold transition-colors ${
        active ? 'bg-[#ff9f43] text-white' : 'text-[#637381] hover:bg-[#fff3e6]'
      } ${disabled ? 'opacity-40 cursor-not-allowed' : ''}`}
    >
      {children}
    </button>
  );
}

export function ActionIcons({ onView, onEdit, onDelete }) {
  const btn = 'w-7 h-7 rounded-[5px] flex items-center justify-center text-[#637381] hover:text-[#ff9f43] hover:bg-[#fff3e6]';
  return (
    <div className="flex items-center gap-2">
      {onView && (
        <button type="button" className={btn} onClick={onView} title="View">
          <Eye size={17} strokeWidth={1.8} />
        </button>
      )}
      {onEdit && (
        <button type="button" className={btn} onClick={onEdit} title="Edit">
          <Pencil size={16} strokeWidth={1.8} />
        </button>
      )}
      {onDelete && (
        <button type="button" className={btn} onClick={onDelete} title="Delete">
          <Trash2 size={16} strokeWidth={1.8} />
        </button>
      )}
    </div>
  );
}

// ---------- forms ----------
const inputCls =
  'w-full h-10 rounded-[5px] border border-[rgba(145,158,171,.32)] px-[15px] text-[14px] font-medium text-[#637381] bg-white outline-none focus:border-[#ff9f43] disabled:bg-[#f4f5f7]';

export function Field({ label, children, className = '', error }) {
  return (
    <div className={`mb-5 ${className}`}>
      <label className="block mb-2 text-[14px] font-medium text-[#212b36]">{label}</label>
      {children}
      {error && <div className="text-[12px] text-[#ea5455] mt-1">{error}</div>}
    </div>
  );
}

export const Input = React.forwardRef(function Input(props, ref) {
  return <input ref={ref} {...props} className={`${inputCls} ${props.className || ''}`} />;
});

export function Select({ children, ...props }) {
  return (
    <select {...props} className={`${inputCls} ${props.className || ''}`}>
      {children}
    </select>
  );
}

export function Textarea(props) {
  return (
    <textarea
      {...props}
      className="w-full min-h-[100px] rounded-[5px] border border-[rgba(145,158,171,.32)] px-[15px] py-2.5 text-[14px] font-medium text-[#637381] outline-none focus:border-[#ff9f43]"
    />
  );
}

export function SubmitButton({ children = 'Submit', ...rest }) {
  return (
    <button
      type="submit"
      {...rest}
      className="min-w-[120px] rounded-[5px] bg-[#ff9f43] hover:bg-[#f7891f] text-white text-[14px] font-bold px-2.5 py-[14px] mr-2 transition-colors"
    >
      {children}
    </button>
  );
}

export function CancelButton({ children = 'Cancel', ...rest }) {
  return (
    <button
      type="button"
      {...rest}
      className="min-w-[120px] rounded-[5px] bg-[#637381] hover:bg-[#4d5b68] text-white text-[14px] font-bold px-2.5 py-[14px] transition-colors"
    >
      {children}
    </button>
  );
}

// ---------- overlays ----------
export function Modal({ open, title, onClose, children, width = 720 }) {
  if (!open) return null;
  return (
    <div className="fixed inset-0 z-[1100] flex items-start justify-center bg-black/50 p-4 pt-16 overflow-y-auto" onMouseDown={onClose}>
      <div className="w-full bg-white rounded-[6px] shadow-2xl" style={{ maxWidth: width }} onMouseDown={(e) => e.stopPropagation()}>
        <div className="flex items-center justify-between px-5 py-4 border-b border-[#e8ebed]">
          <h5 className="text-[18px] font-bold text-[#212b36]">{title}</h5>
          <button type="button" onClick={onClose} className="w-7 h-7 rounded-full bg-[#ff9f43] text-white flex items-center justify-center" title="Close">
            <X size={15} strokeWidth={2.5} />
          </button>
        </div>
        <div className="p-5">{children}</div>
      </div>
    </div>
  );
}

/** SweetAlert2-style confirm used for every delete action in the original. */
export function ConfirmDialog({ open, onCancel, onConfirm, text = "You won't be able to revert this!" }) {
  if (!open) return null;
  return (
    <div className="fixed inset-0 z-[1200] flex items-center justify-center bg-black/40 p-4" onMouseDown={onCancel}>
      <div className="w-full max-w-[420px] bg-white rounded-[8px] shadow-2xl p-7 text-center" onMouseDown={(e) => e.stopPropagation()}>
        <div className="mx-auto w-20 h-20 rounded-full border-4 border-[#facea8] text-[#f8bb86] flex items-center justify-center mb-4">
          <TriangleAlert size={40} strokeWidth={1.8} />
        </div>
        <h2 className="text-[26px] font-semibold text-[#545454] mb-2">Are you sure?</h2>
        <p className="text-[16px] text-[#545454] mb-6">{text}</p>
        <div className="flex justify-center gap-3">
          <button type="button" onClick={onConfirm} className="rounded-[5px] bg-[#ff9f43] text-white font-semibold px-5 py-2.5">
            Yes, delete it!
          </button>
          <button type="button" onClick={onCancel} className="rounded-[5px] bg-[#ea5455] text-white font-semibold px-5 py-2.5">
            Cancel
          </button>
        </div>
      </div>
    </div>
  );
}

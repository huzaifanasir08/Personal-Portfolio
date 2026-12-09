import React, { useMemo, useState } from 'react';
import { useParams, useSearchParams } from 'react-router-dom';
import { ArrowLeft, ArrowRight, CheckCircle2, ChevronLeft, ChevronRight, Clock, Download, ExternalLink, FileText, Inbox, Lock, Mail, MessageSquare, Package, Paperclip, Search, ShieldCheck, Sparkles, Trash2, User, X } from 'lucide-react';
import { PLink, useDemoSubmit, useDemoToast } from '../../kit';
import { leads as seed, STATUS, STATUS_LABEL } from '../data';

const STYLES = {
  pending: ['bg-amber-50 text-amber-900 ring-amber-600/30', 'bg-amber-500'],
  contacted: ['bg-sky-50 text-sky-900 ring-sky-600/30', 'bg-sky-500'],
  in_progress: ['bg-violet-50 text-violet-900 ring-violet-600/30', 'bg-violet-500'],
  done: ['bg-emerald-50 text-emerald-900 ring-emerald-600/30', 'bg-emerald-500'],
  closed: ['bg-slate-100 text-slate-700 ring-slate-400/30', 'bg-slate-400'],
};
export function StatusBadge({ status }) {
  const [c, dot] = STYLES[status];
  return <span className={`inline-flex items-center gap-1.5 whitespace-nowrap rounded-full px-2.5 py-0.5 text-xs font-medium ring-1 ring-inset ${c}`}><span className={`h-1.5 w-1.5 rounded-full ${dot}`} />{STATUS_LABEL[status]}</span>;
}
const META = { inquiry: { slug: 'inquiries', label: 'Inquiries', singular: 'Inquiry' }, quote: { slug: 'quotes', label: 'Quote Requests', singular: 'Quote request' } };
const count = (list, type) => {
  const rows = list.filter((l) => l.type === type);
  const c = { all: rows.length };
  STATUS.forEach((s) => { c[s] = rows.filter((l) => l.status === s).length; });
  return c;
};
const inputCls = 'w-full rounded-lg border border-slate-300 bg-white px-3 py-2.5 text-sm font-normal normal-case tracking-normal text-slate-900 outline-none focus:border-[#081420] focus:ring-2 focus:ring-[#081420]/10';
const btnCls = 'inline-flex items-center justify-center gap-2 rounded-lg bg-[#081420] px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-slate-800';

/* ------------------------------ Overview ------------------------------ */
export function Dashboard() {
  const q = count(seed, 'quote');
  const iq = count(seed, 'inquiry');
  const recent = [...seed].sort((a, b) => b.id - a.id).slice(0, 8);
  const card = 'rounded-xl border border-slate-200/90 bg-white p-5 shadow-sm';
  return (
    <div className="space-y-8">
      <header className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold tracking-tight sm:text-3xl">Dashboard Overview</h1>
          <p className="mt-1 text-sm text-slate-500">Live feed of inbound inquiries and manufacturing quotes.</p>
        </div>
        <div className="flex flex-wrap items-center gap-3">
          <PLink to="admin/quotes" className="inline-flex items-center gap-2 rounded-lg bg-[#081420] px-4 py-2 text-sm font-semibold text-white hover:bg-slate-800"><FileText size={16} />View Quotes ({q.all})</PLink>
          <PLink to="admin/inquiries" className="inline-flex items-center gap-2 rounded-lg border border-slate-300 bg-white px-4 py-2 text-sm font-semibold text-slate-700 hover:bg-slate-50"><MessageSquare size={16} />View Inquiries ({iq.all})</PLink>
        </div>
      </header>

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <div className={card}>
          <div className="flex items-center justify-between text-slate-500"><span className="text-xs font-bold uppercase tracking-wider">Total Submissions</span><div className="flex h-8 w-8 items-center justify-center rounded-lg bg-slate-100 text-slate-700"><Inbox size={18} /></div></div>
          <div className="mt-2 flex items-baseline gap-2"><span className="text-3xl font-extrabold">{q.all + iq.all}</span><span className="text-xs font-medium text-slate-400">all time</span></div>
          <div className="mt-3 text-xs text-slate-500">{q.all} quotes · {iq.all} general inquiries</div>
        </div>
        <div className="rounded-xl border border-amber-200 bg-gradient-to-br from-amber-50/60 to-white p-5 shadow-sm">
          <div className="flex items-center justify-between text-amber-700"><span className="text-xs font-bold uppercase tracking-wider">Pending Action</span><div className="flex h-8 w-8 items-center justify-center rounded-lg bg-amber-100"><Clock size={18} /></div></div>
          <div className="mt-2 flex items-baseline gap-2"><span className="text-3xl font-extrabold text-amber-900">{q.pending + iq.pending}</span><span className="text-xs font-semibold text-amber-700">needs review</span></div>
          <div className="mt-3 text-xs text-amber-800">{q.pending} quotes awaiting quotation response</div>
        </div>
        <div className={card}>
          <div className="flex items-center justify-between text-slate-500"><span className="text-xs font-bold uppercase tracking-wider">Quote Requests</span><div className="flex h-8 w-8 items-center justify-center rounded-lg bg-red-50 text-[#e11d2e]"><FileText size={18} /></div></div>
          <div className="mt-2 flex items-baseline gap-2"><span className="text-3xl font-extrabold">{q.all}</span><span className="text-xs font-medium text-slate-500">({q.pending} pending)</span></div>
          <div className="mt-3 flex items-center justify-between text-xs"><span className="text-slate-500">{q.in_progress} in progress</span><PLink to="admin/quotes" className="font-semibold text-[#e11d2e] hover:underline">Browse →</PLink></div>
        </div>
        <div className={card}>
          <div className="flex items-center justify-between text-slate-500"><span className="text-xs font-bold uppercase tracking-wider">Inquiries</span><div className="flex h-8 w-8 items-center justify-center rounded-lg bg-blue-50 text-blue-600"><MessageSquare size={18} /></div></div>
          <div className="mt-2 flex items-baseline gap-2"><span className="text-3xl font-extrabold">{iq.all}</span><span className="text-xs font-medium text-slate-500">({iq.pending} pending)</span></div>
          <div className="mt-3 flex items-center justify-between text-xs"><span className="text-slate-500">{iq.contacted} contacted</span><PLink to="admin/inquiries" className="font-semibold text-[#e11d2e] hover:underline">Browse →</PLink></div>
        </div>
      </div>

      <div className="grid gap-6 xl:grid-cols-2">
        {['inquiry', 'quote'].map((type) => {
          const c = type === 'quote' ? q : iq;
          const m = META[type];
          return (
            <section key={type} className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
              <div className="flex items-start justify-between gap-4 border-b border-slate-100 pb-4">
                <div><h2 className="text-sm font-bold uppercase tracking-wider text-slate-700">{m.label}</h2><p className="mt-1 text-xs text-slate-500">Status breakdown for all {m.label.toLowerCase()}</p></div>
                <PLink to={`admin/${m.slug}`} className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#e11d2e] hover:underline">View full list <ArrowRight size={14} /></PLink>
              </div>
              <dl className="mt-4 grid grid-cols-2 gap-2 sm:grid-cols-5">
                {STATUS.map((s) => (
                  <PLink key={s} to={`admin/${m.slug}?status=${s}`} className="group rounded-lg border border-slate-100 bg-slate-50/70 p-3 transition hover:border-slate-300 hover:bg-white">
                    <dt className="text-xs font-medium text-slate-500">{STATUS_LABEL[s]}</dt>
                    <dd className="mt-1 text-lg font-bold">{c[s]}</dd>
                  </PLink>
                ))}
              </dl>
            </section>
          );
        })}
      </div>

      <section className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm">
        <div className="flex items-center justify-between border-b border-slate-200 bg-slate-50/80 px-6 py-4">
          <div className="flex items-center gap-2"><Sparkles size={16} className="text-[#e11d2e]" /><h2 className="text-sm font-bold uppercase tracking-wider text-slate-800">Latest Submissions</h2></div>
          <span className="text-xs text-slate-500">Showing last {recent.length} requests</span>
        </div>
        <div className="divide-y divide-slate-100">
          {recent.map((l) => (
            <PLink key={l.id} to={`admin/${META[l.type].slug}/${l.id}`} className="group flex flex-wrap items-center justify-between gap-4 px-6 py-3.5 transition hover:bg-slate-50">
              <div className="flex min-w-0 flex-1 items-center gap-3.5">
                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-slate-100 text-xs font-bold text-slate-700 transition group-hover:bg-[#081420] group-hover:text-white">{l.name.slice(0, 2).toUpperCase()}</div>
                <div className="min-w-0 flex-1">
                  <div className="flex items-center gap-2"><span className="truncate text-sm font-semibold group-hover:text-[#e11d2e]">{l.name}</span><span className="text-xs text-slate-400">·</span><span className="truncate text-xs font-medium text-slate-500">{l.company}</span></div>
                  <div className="mt-0.5 flex flex-wrap items-center gap-2 text-xs text-slate-500">
                    <span className="font-semibold text-slate-400">#{l.id}</span><span>•</span>
                    <span className="rounded bg-slate-100 px-1.5 text-[10px] font-medium uppercase tracking-wider text-slate-600">{META[l.type].singular}</span><span>•</span>
                    <span>{l.createdAt}</span><span>•</span><span>{l.country}</span>
                  </div>
                </div>
              </div>
              <div className="flex shrink-0 items-center gap-3"><StatusBadge status={l.status} /><ArrowRight size={16} className="text-slate-400 transition group-hover:translate-x-1 group-hover:text-slate-700" /></div>
            </PLink>
          ))}
        </div>
      </section>
    </div>
  );
}

/* ------------------------------ Lead list ------------------------------ */
export function Leads({ type }) {
  const [params, setParams] = useSearchParams();
  const toast = useDemoToast();
  const meta = META[type];
  const [rows, setRows] = useState(seed);
  const [query, setQuery] = useState('');
  const [applied, setApplied] = useState('');
  const status = STATUS.includes(params.get('status')) ? params.get('status') : undefined;
  const c = count(rows, type);
  const visible = useMemo(() => rows.filter((l) => l.type === type && (!status || l.status === status) && (!applied || `${l.name} ${l.email} ${l.company} #${l.id}`.toLowerCase().includes(applied.toLowerCase()))), [rows, type, status, applied]);
  const isQuote = type === 'quote';
  const setStatus = (id, s) => { setRows((r) => r.map((l) => (l.id === id ? { ...l, status: s } : l))); toast(`Lead #${id} marked as ${STATUS_LABEL[s]}`); };

  return (
    <div className="space-y-6">
      <header className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold tracking-tight sm:text-3xl">{meta.label}</h1>
          <p className="mt-1 text-sm text-slate-500">{c.all} total submissions · <span className="font-semibold text-amber-600">{c.pending} pending review</span></p>
        </div>
        <form onSubmit={(e) => { e.preventDefault(); setApplied(query.trim()); }} className="flex w-full gap-2 sm:w-auto" role="search">
          <div className="relative flex-1 sm:w-80">
            <Search size={16} className="pointer-events-none absolute left-3 top-3 text-slate-400" />
            <input type="search" value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search name, email, company, #id…" className={`${inputCls} pl-9 shadow-sm`} />
          </div>
          <button type="submit" className={btnCls}>Search</button>
        </form>
      </header>

      <nav className="tz-scroll flex gap-1 overflow-x-auto border-b border-slate-200 pb-px">
        {[undefined, ...STATUS].map((s) => {
          const active = s === status;
          return (
            <button key={s || 'all'} onClick={() => setParams(s ? { status: s } : {})} className={`-mb-px flex shrink-0 items-center gap-2 border-b-2 px-3.5 py-2.5 text-sm font-medium transition ${active ? 'border-[#e11d2e] font-semibold text-[#081420]' : 'border-transparent text-slate-500 hover:border-slate-300 hover:text-slate-800'}`}>
              {s ? STATUS_LABEL[s] : 'All'}
              <span className={`rounded-full px-2 py-0.5 text-xs font-semibold ${active ? 'bg-[#081420] text-white' : 'bg-slate-100 text-slate-600'}`}>{c[s || 'all']}</span>
            </button>
          );
        })}
      </nav>

      {applied && (
        <div className="flex items-center gap-2 rounded-lg bg-slate-100/80 px-3 py-2 text-sm text-slate-600">
          <span>Results matching <strong className="font-semibold text-slate-900">“{applied}”</strong> ({visible.length})</span>
          <button onClick={() => { setApplied(''); setQuery(''); }} className="ml-auto inline-flex items-center gap-1 rounded px-2 py-0.5 text-xs font-semibold hover:bg-slate-200"><X size={13} />Clear search</button>
        </div>
      )}

      <div className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm">
        {visible.length === 0 ? (
          <div className="px-6 py-16 text-center"><p className="text-base font-semibold text-slate-800">No requests found</p><p className="mt-1 text-sm text-slate-500">Try adjusting your search or status filter.</p></div>
        ) : (
          <div className="tz-scroll overflow-x-auto">
            <table className="w-full min-w-[1000px] text-left text-sm">
              <thead className="border-b border-slate-200 bg-slate-50/80 text-xs font-semibold uppercase tracking-wider text-slate-500">
                <tr>{['#', 'Received', 'Customer / Organization', 'Contact Details', 'Country', isQuote ? 'Category / Files' : 'Product', 'Status', ''].map((h) => <th key={h} className="px-4 py-3.5">{h}</th>)}</tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {visible.map((l) => (
                  <tr key={l.id} className={`align-top transition hover:bg-slate-50/80 ${l.status === 'pending' ? 'bg-amber-50/40' : ''}`}>
                    <td className="px-4 py-3.5 text-xs font-bold text-slate-400">#{l.id}</td>
                    <td className="whitespace-nowrap px-4 py-3.5 text-xs text-slate-500">{l.createdAt}</td>
                    <td className="px-4 py-3.5"><PLink to={`admin/${meta.slug}/${l.id}`} className="font-semibold hover:text-[#e11d2e]">{l.name}</PLink><div className="text-xs font-medium text-slate-500">{l.company}</div></td>
                    <td className="px-4 py-3.5"><span className="block whitespace-nowrap text-xs font-medium text-slate-700">{l.email}</span><div className="text-xs text-slate-400">{l.phone}</div></td>
                    <td className="whitespace-nowrap px-4 py-3.5 text-xs font-medium text-slate-600">{l.country}</td>
                    <td className="px-4 py-3.5">
                      <div className="flex flex-wrap items-center gap-1.5">
                        <span className="text-xs font-semibold text-slate-800">{l.selectedProduct || l.product}</span>
                        {l.attachmentCount > 0 && <span className="inline-flex items-center gap-1 rounded border border-slate-200 bg-slate-100 px-1.5 py-0.5 text-[11px] font-semibold text-slate-700"><Paperclip size={11} />{l.attachmentCount}</span>}
                      </div>
                      {isQuote && l.quantity && <div className="mt-0.5 text-xs text-slate-500">Qty: {l.quantity} pcs</div>}
                    </td>
                    <td className="px-4 py-3.5">
                      <select value={l.status} onChange={(e) => setStatus(l.id, e.target.value)} className={`cursor-pointer rounded-full border-0 py-1 pl-2.5 pr-7 text-xs font-medium ring-1 ring-inset ${STYLES[l.status][0]}`}>
                        {STATUS.map((s) => <option key={s} value={s}>{STATUS_LABEL[s]}</option>)}
                      </select>
                    </td>
                    <td className="whitespace-nowrap px-4 py-3.5 text-right"><PLink to={`admin/${meta.slug}/${l.id}`} className="inline-flex items-center rounded-md border border-slate-200 bg-white px-2.5 py-1 text-xs font-semibold text-slate-700 shadow-sm hover:bg-slate-50">View</PLink></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
        <div className="flex items-center justify-between border-t border-slate-200 bg-slate-50/60 px-4 py-3 text-xs text-slate-500">
          <span>Showing {visible.length ? 1 : 0}–{visible.length} of {visible.length}</span>
          <div className="flex items-center gap-1">
            <button className="flex h-8 w-8 items-center justify-center rounded-md border border-slate-200 bg-white text-slate-400" disabled><ChevronLeft size={16} /></button>
            <span className="flex h-8 w-8 items-center justify-center rounded-md bg-[#081420] font-semibold text-white">1</span>
            <button className="flex h-8 w-8 items-center justify-center rounded-md border border-slate-200 bg-white text-slate-400" disabled><ChevronRight size={16} /></button>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ------------------------------ Lead detail ------------------------------ */
const Card = ({ title, icon: Icon, children }) => (
  <section className="rounded-xl border border-slate-200 bg-white shadow-sm">
    <div className="flex items-center gap-2 border-b border-slate-100 px-5 py-3.5"><Icon size={16} className="text-slate-400" /><h2 className="text-xs font-bold uppercase tracking-wider text-slate-700">{title}</h2></div>
    <div className="p-5">{children}</div>
  </section>
);
const Field = ({ label, value }) => <div><dt className="text-xs font-medium uppercase tracking-wider text-slate-400">{label}</dt><dd className="mt-1 text-sm font-medium text-slate-900">{value || '—'}</dd></div>;
export function LeadDetail({ type }) {
  const { id } = useParams();
  const meta = META[type];
  const lead = seed.find((l) => String(l.id) === id && l.type === type) || seed.find((l) => l.type === type);
  const [status, setStatus] = useState(lead.status);
  const save = useDemoSubmit('Lead updated');
  const toast = useDemoToast();
  const files = lead.attachmentCount ? ['techpack-v2.pdf', 'logo-artwork.ai', 'reference-photo-1.jpg', 'size-chart.pdf', 'label-mockup.png'].slice(0, lead.attachmentCount) : [];
  return (
    <div className="space-y-6">
      <PLink to={`admin/${meta.slug}`} className="inline-flex items-center gap-1.5 text-sm font-medium text-slate-500 hover:text-slate-900"><ArrowLeft size={16} /><span>Back to {meta.label.toLowerCase()}</span></PLink>
      <header className="flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-3"><h1 className="text-xl font-bold tracking-tight sm:text-2xl">{lead.name}</h1><StatusBadge status={status} /></div>
        <button onClick={() => toast('Opening your mail client…', 'info')} className={btnCls}><Mail size={16} /><span>Reply by email</span></button>
      </header>
      <div className="grid gap-6 xl:grid-cols-[1fr_340px]">
        <div className="space-y-6">
          <Card title="Customer & Organization" icon={User}>
            <dl className="grid gap-5 sm:grid-cols-2">
              <Field label="Contact Name" value={lead.name} /><Field label="Company / Club" value={lead.company} />
              <Field label="Email Address" value={lead.email} /><Field label="Contact Phone" value={lead.phone} />
              <Field label="Country / Region" value={lead.country} />
            </dl>
          </Card>
          <Card title="Manufacturing Requirements" icon={Package}>
            <dl className="grid gap-5 sm:grid-cols-2">
              <Field label="Product category" value={lead.product} /><Field label="Selected product" value={lead.selectedProduct} />
              <Field label="Estimated quantity" value={lead.quantity && `${lead.quantity} pieces`} /><Field label="Target delivery date" value={lead.targetDate || '2027-02-28'} />
              <Field label="Submitted from page" value={lead.sourcePage || '/request-a-quote'} />
            </dl>
            <div className="mt-5 rounded-lg bg-slate-50 p-4 text-sm leading-relaxed text-slate-700">{lead.message || 'We are planning a spring collection and would like a sample before confirming bulk quantities. Please advise on fabric options and pricing tiers.'}</div>
          </Card>
          <Card title="Customization Specifications" icon={CheckCircle2}>
            <p className="text-sm leading-relaxed text-slate-700">{lead.customization || 'Logo heat transfer on the left chest, woven neck label, care label and individual polybags with barcode stickers.'}</p>
          </Card>
          <Card title={`Attachments (${files.length})`} icon={Paperclip}>
            {files.length === 0 ? <p className="text-sm text-slate-500">No files were attached to this request.</p> : (
              <ul className="divide-y divide-slate-100">
                {files.map((f, i) => (
                  <li key={f} className="flex items-center justify-between gap-3 py-2.5">
                    <span className="flex items-center gap-2.5 text-sm font-medium"><FileText size={16} className="text-[#e11d2e]" />{f}<span className="text-xs text-slate-400">{(240 + i * 310).toFixed(0)} KB</span></span>
                    <button onClick={() => toast(`Downloading ${f}`, 'info')} className="inline-flex items-center gap-1 rounded-md border border-slate-200 px-2.5 py-1 text-xs font-semibold text-slate-700 hover:bg-slate-50"><Download size={13} />Download</button>
                  </li>
                ))}
              </ul>
            )}
          </Card>
        </div>
        <div className="space-y-6">
          <Card title="Workflow & Status" icon={Clock}>
            <form onSubmit={save} className="space-y-4">
              <div><label htmlFor="status" className="block text-xs font-bold uppercase tracking-wider text-slate-700">Status</label>
                <select id="status" value={status} onChange={(e) => setStatus(e.target.value)} className={`${inputCls} mt-1.5`}>{STATUS.map((s) => <option key={s} value={s}>{STATUS_LABEL[s]}</option>)}</select></div>
              <div><label htmlFor="adminNotes" className="block text-xs font-bold uppercase tracking-wider text-slate-700">Internal Notes</label>
                <textarea id="adminNotes" rows={5} className={`${inputCls} mt-1.5`} defaultValue="Sent fabric swatch options on WhatsApp. Waiting for logo files in vector format." /></div>
              <button type="submit" className={`${btnCls} w-full`}>Save changes</button>
            </form>
            <div className="mt-5 space-y-2 border-t border-slate-100 pt-4 text-xs">
              {[['Request ID', `#${lead.id}`], ['Category', meta.singular], ['Created', lead.createdAt], ['Total Attachments', files.length]].map(([k, v]) => <div key={k} className="flex justify-between"><span className="text-slate-400">{k}</span><span className="font-semibold text-slate-700">{v}</span></div>)}
            </div>
          </Card>
          <button onClick={() => toast('Delete is disabled in the demo', 'error')} className="inline-flex w-full items-center justify-center gap-2 rounded-lg border border-red-200 bg-white px-4 py-2.5 text-sm font-semibold text-red-600 hover:bg-red-50"><Trash2 size={16} />Delete request</button>
        </div>
      </div>
    </div>
  );
}

/* ------------------------------ Settings & Login ------------------------------ */
export function SettingsPage() {
  const save = useDemoSubmit('Password updated');
  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold tracking-tight sm:text-3xl">Portal Settings &amp; Security</h1>
      <div className="grid gap-6 xl:grid-cols-[1fr_360px]">
        <section className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
          <div className="mb-5 flex items-center gap-3"><div className="flex h-10 w-10 items-center justify-center rounded-lg bg-red-50 text-[#e11d2e]"><Lock size={18} /></div><div><h2 className="text-base font-bold">Change Password</h2><p className="text-xs text-slate-500">Update your current administrator password.</p></div></div>
          <form onSubmit={save} className="grid max-w-md gap-4">
            {['Current password', 'New password', 'Confirm new password'].map((l) => <label key={l} className="text-xs font-bold uppercase tracking-wider text-slate-700">{l}<input type="password" required className={`${inputCls} mt-1.5`} /></label>)}
            <ul className="list-disc pl-5 text-xs text-slate-500"><li>Use at least 12 characters.</li><li>Combine letters, numerals, and special characters.</li><li>Avoid reusing passwords from other systems.</li></ul>
            <button className={btnCls}>Update password</button>
          </form>
        </section>
        <section className="rounded-xl border border-slate-200 bg-white p-6 text-sm shadow-sm">
          <div className="mb-4 flex items-center gap-2 font-bold"><ShieldCheck size={18} className="text-emerald-600" /><span>Admin Profile</span></div>
          {[['Account Identity', 'Primary Administrator'], ['Email Address', 'admin@example.com'], ['Password Storage', 'scrypt hash (salted)'], ['Database', 'PostgreSQL · connected'], ['Last Changed', '02 Nov 2026']].map(([k, v]) => <div key={k} className="border-b border-slate-100 py-2.5 last:border-0"><div className="text-slate-400">{k}</div><div className="mt-0.5 font-semibold">{v}</div></div>)}
        </section>
      </div>
    </div>
  );
}

export function Login() {
  const toast = useDemoToast();
  return (
    <div className="flex min-h-screen items-center justify-center bg-[#050b11] p-4" style={{ fontFamily: "'DM Sans', sans-serif" }}>
      <div className="w-full max-w-sm overflow-hidden rounded-2xl bg-white shadow-2xl">
        <div className="border-b-[3px] border-[#e11d2e] bg-[#081420] px-6 py-6"><img src="/projects/tayznfit/assets/logo.png" alt="TayznFIT" className="h-12" /></div>
        <form onSubmit={(e) => { e.preventDefault(); toast('Signed in (demo)'); }} className="space-y-4 p-6">
          <div><h1 className="text-xl font-bold tracking-tight text-slate-900">Sign in to Admin</h1><p className="mt-1 text-xs text-slate-500">Access quotes, customer inquiries, and specifications.</p></div>
          <label className="block text-xs font-bold uppercase tracking-wider text-slate-700">Email<input type="email" defaultValue="admin@example.com" className={`${inputCls} mt-1.5`} /></label>
          <label className="block text-xs font-bold uppercase tracking-wider text-slate-700">Password<input type="password" defaultValue="demo-password" className={`${inputCls} mt-1.5`} /></label>
          <button className={`${btnCls} w-full`}>Sign in</button>
          <div className="flex justify-between text-xs"><span className="font-semibold text-[#e11d2e]">Forgot password?</span><PLink to="admin" className="inline-flex items-center gap-1 text-slate-500 hover:text-slate-900">Skip to dashboard <ExternalLink size={12} /></PLink></div>
        </form>
      </div>
    </div>
  );
}

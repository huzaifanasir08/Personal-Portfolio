import React, { useMemo, useState } from 'react';
import { useParams } from 'react-router-dom';
import { AlertTriangle, ArrowDown, ArrowLeft, ArrowUp, CheckCircle2, ChevronLeft, ChevronRight, ExternalLink, Heading2, Image, ListOrdered, Megaphone, Pilcrow, Plus, Search, Table, Trash2, X } from 'lucide-react';
import { PLink, useDemoToast } from '../../kit';
import { A, contentRows, CONTENT_TYPE } from '../data';

const STATUS_STYLE = { draft: 'bg-slate-100 text-slate-700 ring-slate-400/30', published: 'bg-emerald-50 text-emerald-900 ring-emerald-600/30', archived: 'bg-amber-50 text-amber-900 ring-amber-600/30' };
const STATUS_LABEL = { draft: 'Draft', published: 'Published', archived: 'Archived' };
const inputCls = 'w-full rounded-lg border border-slate-300 bg-white px-3 py-2.5 text-sm font-normal normal-case tracking-normal text-slate-900 outline-none focus:border-[#081420] focus:ring-2 focus:ring-[#081420]/10';
const btnCls = 'inline-flex items-center justify-center gap-2 rounded-lg bg-[#081420] px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-slate-800';
const Badge = ({ s }) => <span className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium ring-1 ring-inset ${STATUS_STYLE[s]}`}>{STATUS_LABEL[s]}</span>;

export function ContentList() {
  const [type, setType] = useState('all');
  const [status, setStatus] = useState(undefined);
  const [q, setQ] = useState('');
  const [applied, setApplied] = useState('');
  const base = contentRows.filter((r) => (type === 'all' || r.type === type) && (!applied || `${r.title} ${r.slug} ${r.keyword}`.toLowerCase().includes(applied.toLowerCase())));
  const rows = base.filter((r) => !status || r.status === status);
  const counts = { all: base.length, draft: base.filter((r) => r.status === 'draft').length, published: base.filter((r) => r.status === 'published').length, archived: base.filter((r) => r.status === 'archived').length };
  const newType = type === 'all' ? 'guide' : type;
  return (
    <div className="space-y-6">
      <header className="flex flex-wrap items-end justify-between gap-4">
        <div><h1 className="text-2xl font-bold tracking-tight sm:text-3xl">Content</h1><p className="mt-1 text-sm text-slate-500">Guides, case studies and landing pages published on the website.</p></div>
        <PLink to="admin/content/new" className={btnCls}><Plus size={16} /> New {CONTENT_TYPE[newType].label.toLowerCase()}</PLink>
      </header>
      <div className="flex flex-wrap items-center justify-between gap-3">
        <nav className="flex gap-1 overflow-x-auto">
          {[['all', 'All'], ...Object.entries(CONTENT_TYPE).map(([k, v]) => [k, v.plural])].map(([k, l]) => (
            <button key={k} onClick={() => setType(k)} className={`rounded-lg px-3.5 py-2 text-sm font-medium transition ${type === k ? 'bg-[#081420] text-white' : 'text-slate-600 hover:bg-slate-200/60'}`}>{l}</button>
          ))}
        </nav>
        <form onSubmit={(e) => { e.preventDefault(); setApplied(q.trim()); }} className="flex w-full gap-2 sm:w-auto">
          <div className="relative flex-1 sm:w-72"><Search size={16} className="pointer-events-none absolute left-3 top-3 text-slate-400" /><input type="search" value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search title, slug, keyword…" className={`${inputCls} pl-9`} /></div>
          <button className={btnCls}>Search</button>
        </form>
      </div>
      <nav className="flex gap-1 overflow-x-auto border-b border-slate-200 pb-px">
        {[undefined, 'draft', 'published', 'archived'].map((s) => (
          <button key={s || 'all'} onClick={() => setStatus(s)} className={`-mb-px flex shrink-0 items-center gap-2 border-b-2 px-3.5 py-2.5 text-sm font-medium ${status === s ? 'border-[#e11d2e] font-semibold text-[#081420]' : 'border-transparent text-slate-500 hover:text-slate-800'}`}>
            {s ? STATUS_LABEL[s] : 'All'}<span className={`rounded-full px-2 py-0.5 text-xs font-semibold ${status === s ? 'bg-[#081420] text-white' : 'bg-slate-100 text-slate-600'}`}>{counts[s || 'all']}</span>
          </button>
        ))}
      </nav>
      {applied && <div className="flex items-center gap-2 rounded-lg bg-slate-100/80 px-3 py-2 text-sm text-slate-600"><span>Results matching <strong className="text-slate-900">“{applied}”</strong> ({rows.length})</span><button onClick={() => { setApplied(''); setQ(''); }} className="ml-auto inline-flex items-center gap-1 text-xs font-semibold"><X size={13} />Clear search</button></div>}
      <div className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm">
        {rows.length === 0 ? <div className="px-6 py-16 text-center"><p className="font-semibold text-slate-800">No pages found</p></div> : (
          <div className="tz-scroll overflow-x-auto">
            <table className="w-full min-w-[880px] text-left text-sm">
              <thead className="border-b border-slate-200 bg-slate-50/80 text-xs font-semibold uppercase tracking-wider text-slate-500">
                <tr>{['Title', 'Type', 'Status', 'Primary keyword', 'Published', 'Updated', ''].map((h) => <th key={h} className="px-4 py-3.5">{h}</th>)}</tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {rows.map((r) => (
                  <tr key={r.id} className="align-top hover:bg-slate-50/80">
                    <td className="max-w-[340px] px-4 py-3.5"><PLink to={`admin/content/${r.id}`} className="font-semibold hover:text-[#e11d2e]">{r.title}</PLink><div className="mt-0.5 text-xs text-slate-400">{CONTENT_TYPE[r.type].base}/{r.slug}</div></td>
                    <td className="whitespace-nowrap px-4 py-3.5 text-xs font-medium text-slate-600">{CONTENT_TYPE[r.type].label}</td>
                    <td className="px-4 py-3.5"><Badge s={r.status} /></td>
                    <td className="px-4 py-3.5 text-xs text-slate-600">{r.keyword}</td>
                    <td className="whitespace-nowrap px-4 py-3.5 text-xs text-slate-500">{r.published}</td>
                    <td className="whitespace-nowrap px-4 py-3.5 text-xs text-slate-500">{r.updated}</td>
                    <td className="whitespace-nowrap px-4 py-3.5 text-right">
                      <div className="inline-flex gap-1.5">
                        <PLink to={`admin/content/${r.id}`} className="rounded-md border border-slate-200 bg-white px-2.5 py-1 text-xs font-semibold text-slate-700 shadow-sm hover:bg-slate-50">Edit</PLink>
                        {r.status === 'published' && <span className="inline-flex items-center gap-1 rounded-md border border-slate-200 bg-white px-2.5 py-1 text-xs font-semibold text-slate-700 shadow-sm">View <ExternalLink size={12} /></span>}
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
        <div className="flex items-center justify-between border-t border-slate-200 bg-slate-50/60 px-4 py-3 text-xs text-slate-500">
          <span>{rows.length} pages</span>
          <div className="flex gap-1"><span className="flex h-8 w-8 items-center justify-center rounded-md border border-slate-200 bg-white text-slate-300"><ChevronLeft size={16} /></span><span className="flex h-8 w-8 items-center justify-center rounded-md border border-slate-200 bg-white text-slate-300"><ChevronRight size={16} /></span></div>
        </div>
      </div>
    </div>
  );
}

const BLOCK_TYPES = [['heading', 'Heading', Heading2], ['paragraph', 'Paragraph', Pilcrow], ['image', 'Image', Image], ['callout', 'Callout', AlertTriangle], ['comparison_table', 'Comparison table', Table], ['steps', 'Steps', ListOrdered], ['cta', 'Call to action', Megaphone]];
const SEED_BLOCKS = [
  { id: 1, type: 'heading', text: 'What drives the cost of custom activewear?' },
  { id: 2, type: 'paragraph', text: 'Fabric, construction and branding make up most of the unit price. A high-waist legging in a 4-way stretch nylon blend costs more than a polyester tee, and every extra panel, pocket or print location adds sewing time.' },
  { id: 3, type: 'callout', text: 'MOQ starts from 30 pieces per style. Larger runs lower the unit price because setup and sampling are spread across more pieces.' },
  { id: 4, type: 'steps', text: 'Share your tech pack · Approve a sample · Confirm bulk quantity · Production and packing' },
  { id: 5, type: 'cta', text: 'Request a quote for your activewear range' },
];

export function ContentEditor() {
  const { id } = useParams();
  const toast = useDemoToast();
  const existing = contentRows.find((r) => String(r.id) === id);
  const [title, setTitle] = useState(existing ? existing.title : 'How Much Does It Cost to Manufacture Custom Activewear?');
  const [slug, setSlug] = useState(existing ? existing.slug : 'activewear-manufacturing-cost');
  const [metaTitle, setMetaTitle] = useState('Custom Activewear Manufacturing Cost Guide');
  const [metaDesc, setMetaDesc] = useState('What custom leggings, sports bras and gym tees cost to make in Sialkot, how MOQ affects price, and what to include in your quote request.');
  const [keyword, setKeyword] = useState(existing ? existing.keyword : 'activewear manufacturing cost');
  const [excerpt, setExcerpt] = useState('Custom activewear costs depend on fabric, construction, branding and order size. Here is how each factor changes your unit price.');
  const [blocks, setBlocks] = useState(SEED_BLOCKS);
  const [adding, setAdding] = useState(false);
  const [dirty, setDirty] = useState(false);
  const status = existing ? existing.status : 'draft';
  const touch = (fn) => (e) => { fn(e.target.value); setDirty(true); };
  const renderedTitle = `${metaTitle} | TayznFIT`.length <= 60 ? `${metaTitle} | TayznFIT` : metaTitle;
  const checks = useMemo(() => [
    [metaTitle.length > 0 && metaTitle.length <= 60, `Meta title ${metaTitle.length}/60`],
    [metaDesc.length >= 70 && metaDesc.length <= 160, `Meta description ${metaDesc.length}/160`],
    [title.toLowerCase().includes(keyword.toLowerCase().split(' ')[0]), 'Primary keyword appears in the title'],
    [excerpt.length > 40, 'Excerpt gives a direct answer'],
    [!JSON.stringify(blocks).includes('[TODO'), 'No [TODO] placeholders left'],
    [blocks.some((b) => b.type === 'cta'), 'Page ends with a call to action'],
  ], [metaTitle, metaDesc, title, keyword, excerpt, blocks]);
  const move = (i, d) => { const b = [...blocks]; [b[i], b[i + d]] = [b[i + d], b[i]]; setBlocks(b); setDirty(true); };
  const label = 'block text-xs font-bold uppercase tracking-wider text-slate-700';

  return (
    <div className="space-y-6">
      <PLink to="admin/content" className="inline-flex items-center gap-1.5 text-sm font-medium text-slate-500 hover:text-slate-900"><ArrowLeft size={16} />Back to content</PLink>
      <header className="flex flex-wrap items-center justify-between gap-4">
        <div className="flex flex-wrap items-center gap-3">
          <h1 className="text-xl font-bold tracking-tight sm:text-2xl">{existing ? 'Edit guide' : 'New guide'}</h1>
          <Badge s={status} />
          {dirty && <span className="rounded-full bg-amber-100 px-2.5 py-0.5 text-xs font-semibold text-amber-800">Unsaved changes</span>}
        </div>
        <div className="flex gap-2">
          <PLink to="admin/content" className="rounded-lg border border-slate-300 bg-white px-4 py-2.5 text-sm font-semibold text-slate-700 hover:bg-slate-50">Cancel</PLink>
          <button onClick={() => { setDirty(false); toast('Draft saved'); }} className="rounded-lg border border-slate-300 bg-white px-4 py-2.5 text-sm font-semibold text-slate-700 hover:bg-slate-50">Save draft</button>
          <button onClick={() => { setDirty(false); toast('Page published and sitemap updated'); }} className="inline-flex items-center gap-2 rounded-lg bg-[#e11d2e] px-4 py-2.5 text-sm font-semibold text-white hover:bg-[#b7122a]">Publish</button>
        </div>
      </header>

      <div className="grid gap-6 xl:grid-cols-[1fr_380px] [&>*]:min-w-0">
        <div className="space-y-6">
          <section className="space-y-4 rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
            <label className={label}>Title (H1)<input value={title} onChange={touch(setTitle)} className={`${inputCls} mt-1.5 text-base font-semibold`} /></label>
            <div>
              <span className={label}>Slug</span>
              <div className="mt-1.5 flex gap-2"><div className="flex flex-1 items-center rounded-lg border border-slate-300 bg-slate-50 pl-3 text-sm text-slate-400">/guides/<input value={slug} onChange={touch(setSlug)} className="min-w-0 flex-1 bg-transparent px-1 py-2.5 text-slate-900 outline-none" /></div>
                <button onClick={() => { setSlug(title.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '').slice(0, 80)); setDirty(true); }} className="rounded-lg border border-slate-300 px-3 text-xs font-semibold text-slate-700 hover:bg-slate-50">From title</button></div>
              {status === 'published' && <p className="mt-1.5 text-xs text-slate-500">Live at /guides/{slug}. Changing the slug creates a 301 redirect.</p>}
            </div>
            <label className={label}>Excerpt (direct answer)<textarea rows={3} value={excerpt} onChange={touch(setExcerpt)} className={`${inputCls} mt-1.5 font-normal normal-case tracking-normal`} /></label>
            <div className="grid gap-4 sm:grid-cols-3">
              <label className={label}>Category<select className={`${inputCls} mt-1.5`} defaultValue="activewear"><option value="activewear">Activewear</option><option value="sportswear">Sportswear &amp; Teamwear</option><option value="gloves">Gloves</option><option value="general">General</option></select></label>
              <label className={label}>Author<input defaultValue="TayznFIT Team" className={`${inputCls} mt-1.5`} /></label>
              <div><span className={label}>Cover image</span><div className="mt-1.5 flex items-center gap-2 rounded-lg border border-slate-300 p-1.5"><img src={A('p-leggings.jpg')} alt="" className="h-9 w-12 rounded object-cover" /><span className="truncate text-xs text-slate-500">leggings-cover.webp</span></div></div>
            </div>
          </section>

          <section className="rounded-xl border border-slate-200 bg-white shadow-sm">
            <div className="flex items-center justify-between border-b border-slate-100 px-5 py-3.5"><h2 className="text-xs font-bold uppercase tracking-wider text-slate-700">Content blocks</h2><span className="text-xs text-slate-400">{blocks.length} / 80</span></div>
            <div className="space-y-3 p-5">
              {blocks.map((b, i) => {
                const [, l, Icon] = BLOCK_TYPES.find((t) => t[0] === b.type);
                return (
                  <div key={b.id} className={`rounded-lg border bg-white ${b.type === 'callout' ? 'border-amber-200' : 'border-slate-200'}`}>
                    <div className="flex items-center justify-between gap-2 border-b border-slate-100 bg-slate-50/70 px-3 py-2">
                      <span className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-slate-600"><Icon size={14} className="text-[#e11d2e]" />{l}</span>
                      <span className="flex gap-1 text-slate-400">
                        <button disabled={i === 0} onClick={() => move(i, -1)} className="rounded p-1 hover:bg-slate-200 disabled:opacity-30"><ArrowUp size={14} /></button>
                        <button disabled={i === blocks.length - 1} onClick={() => move(i, 1)} className="rounded p-1 hover:bg-slate-200 disabled:opacity-30"><ArrowDown size={14} /></button>
                        <button onClick={() => { setBlocks(blocks.filter((x) => x.id !== b.id)); setDirty(true); }} className="rounded p-1 hover:bg-red-50 hover:text-red-600"><Trash2 size={14} /></button>
                      </span>
                    </div>
                    <textarea rows={b.type === 'paragraph' ? 3 : 1} value={b.text} onChange={(e) => { setBlocks(blocks.map((x) => (x.id === b.id ? { ...x, text: e.target.value } : x))); setDirty(true); }} className={`block w-full resize-y border-0 bg-transparent px-3 py-2.5 text-sm outline-none ${b.type === 'heading' ? 'font-bold' : ''}`} />
                  </div>
                );
              })}
              <div className="relative">
                <button onClick={() => setAdding(!adding)} className="flex w-full items-center justify-center gap-2 rounded-lg border-2 border-dashed border-slate-300 py-3 text-sm font-semibold text-slate-600 hover:border-[#e11d2e] hover:text-[#e11d2e]"><Plus size={16} />Add block</button>
                {adding && (
                  <div className="absolute left-1/2 z-10 mt-2 grid w-[320px] -translate-x-1/2 grid-cols-2 gap-1 rounded-xl border border-slate-200 bg-white p-2 shadow-xl">
                    {BLOCK_TYPES.map(([t, l, Icon]) => <button key={t} onClick={() => { setBlocks([...blocks, { id: Date.now(), type: t, text: '' }]); setAdding(false); setDirty(true); }} className="flex items-center gap-2 rounded-lg px-3 py-2 text-left text-sm hover:bg-slate-100"><Icon size={15} className="text-[#e11d2e]" />{l}</button>)}
                  </div>
                )}
              </div>
            </div>
          </section>
        </div>

        <aside className="space-y-6">
          <section className="space-y-4 rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
            <h2 className="text-xs font-bold uppercase tracking-wider text-slate-700">SEO</h2>
            <label className={label}>Meta title <span className={`float-right font-semibold ${metaTitle.length > 60 ? 'text-red-600' : 'text-slate-400'}`}>{metaTitle.length}/60</span><input value={metaTitle} onChange={touch(setMetaTitle)} className={`${inputCls} mt-1.5 normal-case tracking-normal`} /></label>
            <label className={label}>Meta description <span className={`float-right font-semibold ${metaDesc.length > 160 ? 'text-red-600' : 'text-slate-400'}`}>{metaDesc.length}/160</span><textarea rows={4} value={metaDesc} onChange={touch(setMetaDesc)} className={`${inputCls} mt-1.5 font-normal normal-case tracking-normal`} /></label>
            <label className={label}>Primary keyword<input value={keyword} onChange={touch(setKeyword)} className={`${inputCls} mt-1.5 normal-case tracking-normal`} /></label>
            <div><span className={label}>Secondary keywords</span><div className="mt-1.5 flex flex-wrap gap-1.5">{['leggings manufacturer', 'private label gym wear', 'activewear moq'].map((k) => <span key={k} className="rounded-full bg-slate-100 px-2.5 py-1 text-xs font-medium text-slate-700">{k}</span>)}</div></div>
            <div>
              <span className={label}>Google preview</span>
              <div className="mt-1.5 rounded-lg border border-slate-200 p-3.5" style={{ fontFamily: 'Arial, sans-serif' }}>
                <div className="text-xs text-[#202124]">tayznfit.com › guides › {slug}</div>
                <div className="mt-0.5 truncate text-[18px] leading-snug text-[#1a0dab]">{renderedTitle}</div>
                <div className="mt-0.5 line-clamp-2 text-[13px] leading-snug text-[#4d5156]">{metaDesc}</div>
              </div>
            </div>
          </section>
          <section className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
            <h2 className="mb-3 text-xs font-bold uppercase tracking-wider text-slate-700">Before publishing</h2>
            <ul className="space-y-2">{checks.map(([ok, t]) => <li key={t} className="flex items-center gap-2 text-sm">{ok ? <CheckCircle2 size={16} className="text-emerald-600" /> : <AlertTriangle size={16} className="text-amber-500" />}<span className={ok ? 'text-slate-700' : 'text-amber-800'}>{t}</span></li>)}</ul>
          </section>
          <section className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
            <h2 className="mb-3 text-xs font-bold uppercase tracking-wider text-slate-700">FAQs</h2>
            <p className="mb-3 text-xs text-slate-500">Shown on the page and added as FAQPage structured data.</p>
            {['What is the MOQ for custom leggings?', 'How long does sampling take?'].map((qq) => <div key={qq} className="mb-2 rounded-lg border border-slate-200 px-3 py-2 text-sm font-medium">{qq}</div>)}
            <button className="mt-1 text-xs font-semibold text-[#e11d2e]">+ Add question</button>
          </section>
        </aside>
      </div>
    </div>
  );
}

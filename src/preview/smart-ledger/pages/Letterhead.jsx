import React, { useEffect, useRef, useState } from 'react';
import { Download, FileSignature, FileText, Printer, Trash2, Upload } from 'lucide-react';
import { useDemoToast } from '../../kit';
import { Btn, Field, FormHero, PageHeader, Section, TableWrap } from '../ui';
import { COMPANY } from '../data';

/** Scales a fixed-size child down to the available width (keeps the A4 preview usable on phones). */
function FitBox({ width, height, children }) {
  const ref = useRef(null);
  const [scale, setScale] = useState(1);
  useEffect(() => {
    const el = ref.current;
    if (!el) return undefined;
    const update = () => setScale(Math.min(1, el.clientWidth / width));
    update();
    const ro = new ResizeObserver(update);
    ro.observe(el);
    return () => ro.disconnect();
  }, [width]);
  return (
    <div ref={ref} className="w-full min-w-0">
      <div className="mx-auto" style={{ width: width * scale, height: height * scale }}>
        <div style={{ width, height, transform: `scale(${scale})`, transformOrigin: 'top left' }}>{children}</div>
      </div>
    </div>
  );
}

const chevron = (x, y, w, h, fill, key) => (
  <polygon key={key} fill={fill} points={`${x},${y} ${x + w},${y} ${x + w + h / 2},${y + h / 2} ${x + w},${y + h} ${x},${y + h} ${x + h / 2},${y + h / 2}`} />
);

const TEMPLATES = {
  angles: { label: 'Angles', head: 27, align: 'left', art: (c1, c2) => (<>
    <polygon fill={c1} points="0,0 125,0 98,17 0,17" /><polygon fill={c2} points="0,17 98,17 86,25 0,25" /><polygon fill={c2} points="160,0 210,0 210,14" />
    <polygon fill={c1} points="210,297 210,276 150,297" /><polygon fill={c2} points="210,297 210,287 176,297" /><polygon fill={c2} points="0,297 0,287 30,297" />
  </>) },
  chevron: { label: 'Chevron', head: 16, align: 'left', art: (c1, c2) => (<>
    {[c1, c2, c1].map((c, i) => chevron(i * 10 - 4, 0, 7, 13, c, `t${i}`))}
    <g transform="translate(210,297) rotate(180)">{[c1, c2, c1].map((c, i) => chevron(i * 10 - 4, 0, 7, 13, c, `b${i}`))}</g>
    <rect x="0" y="294" width="150" height="3" fill={c1} />
  </>) },
  wave: { label: 'Wave', head: 27, align: 'center', art: (c1, c2) => (<>
    <polygon fill={c1} points="0,0 210,0 210,10 105,22 0,10" /><polygon fill={c2} points="0,10 105,22 210,10 210,12.5 105,24.5 0,12.5" />
    <polygon fill={c1} points="0,297 0,291 105,284 210,291 210,297" /><polygon fill={c2} points="0,289 105,282 210,289 210,291 105,284 0,291" />
  </>) },
  corner: { label: 'Corner Cut', head: 10, align: 'left', art: (c1, c2) => (<>
    <polygon fill={c1} points="210,0 210,44 118,0" /><polygon fill={c2} points="210,0 210,28 150,0" />
    <polygon fill={c1} points="0,297 0,278 42,297" /><polygon fill={c2} points="0,297 0,288 20,297" />
  </>) },
  classic: { label: 'Classic Bars', head: 13, align: 'center', art: (c1, c2) => (<>
    <rect x="0" y="0" width="210" height="7" fill={c1} /><rect x="0" y="7" width="210" height="1.6" fill={c2} />
    <rect x="0" y="293" width="210" height="4" fill={c1} /><rect x="0" y="291.2" width="210" height="1.2" fill={c2} />
  </>) },
};

const PRESETS = [['#1e3a8a', '#3b82f6'], ['#065f46', '#84cc16'], ['#7f1d1d', '#f59e0b'], ['#18181c', '#D7F24B'], ['#4c1d95', '#C7B8FF']];

const RECORDS = [
  { id: 1, at: '2026-11-21 14:02', name: 'Quotation_GulfStar_Prado.pdf', desc: 'Quotation sent to Gulf Star Trading, 21 Nov 2026', size: '184 KB (stored 162 KB)' },
  { id: 2, at: '2026-11-10 09:47', name: 'Export_Certificate_Request.docx', desc: 'Request letter to the Land Transport Office', size: '42 KB (stored 18 KB)' },
  { id: 3, at: '2026-10-28 17:15', name: 'Payment_Reminder_Colombo.pdf', desc: 'Payment reminder for INV-2026-0139', size: '96 KB (stored 88 KB)' },
];

const MM = 2; // px per mm in the preview paper

export default function Letterhead() {
  const toast = useDemoToast();
  const [form, setForm] = useState({
    template: 'angles', color1: '#1e3a8a', color2: '#3b82f6', companyName: COMPANY.name, tagline: 'Japanese Used Vehicle Export & Auction Trading',
    address: COMPANY.address, phone: COMPANY.phone, email: COMPANY.email, website: COMPANY.website, registration: COMPANY.registration,
    showDate: true, date: '2026-11-25',
    body: 'Dear Sir / Madam,\n\nThank you for your continued business. Please find attached the quotation for the vehicles discussed, including FOB Yokohama pricing and the expected shipping schedule.\n\nWe look forward to working with you.\n\nSincerely,\nKenji Sato\nRepresentative Director',
  });
  const [records, setRecords] = useState(RECORDS);
  const set = (k, v) => setForm((f) => ({ ...f, [k]: v }));
  const tpl = TEMPLATES[form.template];
  const contact = [['Address', form.address], ['Tel', form.phone], ['Email', form.email], ['Web', form.website], ['Reg. No.', form.registration]].filter(([, v]) => v);

  return (
    <div>
      <PageHeader title="Letterhead" subtitle="Design, customize, and print high-resolution corporate letterheads for contracts and notices" />
      <FormHero tone="emerald" icon={FileSignature} eyebrow="Corporate stationery" title="Design your official letterhead" subtitle="Company details are filled in from Settings. Write the letter, preview it, then print or save it to the records below." />

      <Section>
        <div className="mb-5 flex flex-wrap items-start justify-between gap-3">
          <div>
            <h3 className="m-0 text-[1.2rem] font-[800]">Letterhead Designer</h3>
            <p className="m-0 mt-1 text-[0.82rem] text-[#6b7080]">Pick a geometric design, tune your colors, and generate high-resolution printed or Word stationery</p>
          </div>
          <span className="rounded-full bg-[#d1fae5] px-3 py-1 text-[0.72rem] font-bold text-[#047857]">Official Stationery</span>
        </div>

        <div className="grid gap-6 xl:grid-cols-[1fr_460px] [&>*]:min-w-0">
          <div>
            <h4 className="mb-2 mt-0 text-[0.78rem] font-bold uppercase tracking-[0.06em] text-[#6b7080]">Saved Letterheads</h4>
            <div className="mb-3 flex flex-wrap gap-2">
              {[['Sakura Standard', 'angles', '#1e3a8a', '#3b82f6'], ['Export Quotes', 'wave', '#065f46', '#84cc16']].map(([n, t, a, b]) => (
                <button key={n} onClick={() => setForm((f) => ({ ...f, template: t, color1: a, color2: b }))} className="flex items-center gap-2 rounded-xl border border-[#e4e7ec] bg-white px-3 py-2 text-[0.8rem] font-semibold hover:border-[#18181c]">
                  <span className="flex"><span className="h-3.5 w-3.5 rounded-full" style={{ background: a }} /><span className="-ml-1 h-3.5 w-3.5 rounded-full border border-white" style={{ background: b }} /></span>
                  {n} <span className="text-[#94a3b8]">· {TEMPLATES[t].label}</span>
                </button>
              ))}
            </div>
            <div className="mb-5 flex flex-wrap gap-2">
              <Btn className="!h-9 !px-3 !text-[0.8rem]" onClick={() => toast('Letterhead saved')}>Save as new</Btn>
              <Btn variant="secondary" className="!h-9 !px-3 !text-[0.8rem]" onClick={() => setForm((f) => ({ ...f, companyName: '', tagline: '', address: '', phone: '', email: '', website: '', registration: '' }))}>New blank</Btn>
              <Btn variant="secondary" className="!h-9 !px-3 !text-[0.8rem]" onClick={() => setForm((f) => ({ ...f, companyName: COMPANY.name, address: COMPANY.address, phone: COMPANY.phone, email: COMPANY.email, website: COMPANY.website, registration: COMPANY.registration }))}>Use my company details</Btn>
            </div>

            <h4 className="mb-2 text-[0.78rem] font-bold uppercase tracking-[0.06em] text-[#6b7080]">Design</h4>
            <div className="mb-4 grid grid-cols-3 gap-2 sm:grid-cols-5">
              {Object.entries(TEMPLATES).map(([k, t]) => (
                <button key={k} onClick={() => set('template', k)} className={`rounded-xl border-2 bg-white p-1.5 text-center ${form.template === k ? 'border-[#18181c] shadow-[0_0_0_3px_rgba(215,242,75,0.6)]' : 'border-[#e4e7ec]'}`}>
                  <svg viewBox="0 0 210 297" className="mx-auto h-[74px] w-auto rounded border border-[#f1f5f9]" preserveAspectRatio="none">{t.art(form.color1, form.color2)}</svg>
                  <div className="mt-1 text-[0.72rem] font-bold">{t.label}</div>
                </button>
              ))}
            </div>
            <div className="mb-5 flex flex-wrap items-end gap-4">
              <Field label="Primary Color"><input type="color" value={form.color1} onChange={(e) => set('color1', e.target.value)} className="h-10 w-16 cursor-pointer rounded-lg border border-[#e4e7ec] bg-white p-1" /></Field>
              <Field label="Secondary Color"><input type="color" value={form.color2} onChange={(e) => set('color2', e.target.value)} className="h-10 w-16 cursor-pointer rounded-lg border border-[#e4e7ec] bg-white p-1" /></Field>
              <div className="flex gap-1.5 pb-1">
                {PRESETS.map(([a, b]) => (
                  <button key={a} title="Color preset" onClick={() => setForm((f) => ({ ...f, color1: a, color2: b }))} className="h-8 w-8 overflow-hidden rounded-full border-2 border-white shadow" style={{ background: `linear-gradient(135deg, ${a} 50%, ${b} 50%)` }} />
                ))}
              </div>
            </div>

            <h4 className="mb-2 text-[0.78rem] font-bold uppercase tracking-[0.06em] text-[#6b7080]">Company</h4>
            <div className="grid gap-3 sm:grid-cols-2">
              <Field label="Company Name *"><input className="sl-input" value={form.companyName} onChange={(e) => set('companyName', e.target.value)} /></Field>
              <Field label="Tagline / Description"><input className="sl-input" value={form.tagline} onChange={(e) => set('tagline', e.target.value)} /></Field>
              <Field label="Address" className="sm:col-span-2"><textarea rows={2} className="sl-input" value={form.address} onChange={(e) => set('address', e.target.value)} /></Field>
              <Field label="Phone"><input className="sl-input" value={form.phone} onChange={(e) => set('phone', e.target.value)} /></Field>
              <Field label="Email"><input className="sl-input" value={form.email} onChange={(e) => set('email', e.target.value)} /></Field>
              <Field label="Website"><input className="sl-input" value={form.website} onChange={(e) => set('website', e.target.value)} /></Field>
              <Field label="Registration No."><input className="sl-input" value={form.registration} onChange={(e) => set('registration', e.target.value)} /></Field>
            </div>
            <h4 className="mb-2 mt-5 text-[0.78rem] font-bold uppercase tracking-[0.06em] text-[#6b7080]">Date &amp; letter</h4>
            <label className="mb-3 flex items-center gap-2 text-[0.84rem]"><input type="checkbox" checked={form.showDate} onChange={(e) => set('showDate', e.target.checked)} className="accent-[#18181c]" /> Print a date above the footer</label>
            <div className="grid gap-3 sm:grid-cols-[180px_1fr]">
              <Field label="Date"><input type="date" className="sl-input" value={form.date} onChange={(e) => set('date', e.target.value)} /></Field>
              <Field label="Letter body"><textarea rows={4} className="sl-input" value={form.body} onChange={(e) => set('body', e.target.value)} /></Field>
            </div>
          </div>

          <div>
            <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
              <strong className="text-[0.95rem]">Preview</strong>
              <div className="flex flex-wrap gap-2">
                <Btn variant="secondary" className="!h-9 !px-3 !text-[0.78rem]" onClick={() => toast('letterhead.docx exported')}><FileText size={14} /> Export as Word (.docx)</Btn>
                <Btn className="!h-9 !px-3 !text-[0.78rem]" onClick={() => toast('Print dialog opened', 'info')}><Printer size={14} /> Print / Save as PDF</Btn>
              </div>
            </div>
            <div className="rounded-2xl bg-[#e2e8f0]/70 p-3 sm:p-5">
              <FitBox width={210 * MM} height={297 * MM}>
              <div className="relative mx-auto overflow-hidden bg-white shadow-[0_20px_40px_-15px_rgba(15,23,42,0.35)]" style={{ width: 210 * MM, height: 297 * MM, fontFamily: "'Inter', sans-serif" }}>
                <svg className="absolute inset-0 h-full w-full" viewBox="0 0 210 297" preserveAspectRatio="none">{tpl.art(form.color1, form.color2)}</svg>
                <div className="absolute inset-x-0" style={{ top: tpl.head * MM, padding: `0 ${form.template === 'chevron' ? 44 * MM : 16 * MM}px 0 ${form.template === 'chevron' ? 40 * MM : 16 * MM}px`, textAlign: tpl.align }}>
                  <div className="text-[17px] font-[800] leading-tight tracking-[-0.01em]" style={{ color: form.color1, fontFamily: "'Plus Jakarta Sans'" }}>{form.companyName || 'Your Company Name'}</div>
                  {form.tagline && <div className="mt-0.5 text-[8.5px] font-semibold uppercase tracking-[0.12em]" style={{ color: form.color2 }}>{form.tagline}</div>}
                  <div className="mt-2 h-[1.5px]" style={{ background: `linear-gradient(90deg, ${form.color2}, transparent)`, marginLeft: tpl.align === 'center' ? '25%' : 0, width: tpl.align === 'center' ? '50%' : '40%' }} />
                </div>
                <div className="absolute whitespace-pre-line text-[8.5px] leading-[1.55] text-[#334155]" style={{ top: (tpl.head + 30) * MM, left: 18 * MM, right: 18 * MM }}>{form.body}</div>
                {form.showDate && <div className="absolute text-[8px] text-[#334155]" style={{ bottom: 36 * MM, right: 18 * MM }}><b>Date:</b> {form.date}</div>}
                <div className="absolute flex flex-wrap justify-center gap-x-3 gap-y-0.5 border-t pt-1.5 text-[7px] text-[#475569]" style={{ bottom: 18 * MM, left: 18 * MM, right: 18 * MM, borderColor: `${form.color2}66` }}>
                  {contact.map(([l, v]) => <span key={l}><b style={{ color: form.color1 }}>{l}:</b> {v}</span>)}
                </div>
              </div>
              </FitBox>
            </div>
          </div>
        </div>
      </Section>

      <Section>
        <div className="mb-5 flex flex-wrap items-start justify-between gap-3">
          <div>
            <h3 className="m-0 text-[1.2rem] font-[800]">Document Records Archive</h3>
            <p className="m-0 mt-1 text-[0.82rem] text-[#6b7080]">Upload completed contracts, quotations, and official notices to maintain a secure audit history</p>
          </div>
          <span className="rounded-full bg-[#f3e8ff] px-3 py-1 text-[0.72rem] font-bold text-[#7e22ce]">Document Vault</span>
        </div>
        <form className="grid gap-3 sm:grid-cols-[1fr_1.4fr_auto]" onSubmit={(e) => { e.preventDefault(); setRecords((r) => [{ id: Date.now(), at: '2026-11-25 10:30', name: 'Signed_Letter_Sakura.pdf', desc: 'Signed letter uploaded from the designer', size: '120 KB (stored 104 KB)' }, ...r]); toast('Document uploaded'); }}>
          <Field label="Document File (Word, PDF or image, max 20 MB)"><div className="flex h-11 items-center rounded-xl border-2 border-dashed border-[#d8b4fe] bg-white px-3 text-[0.82rem] text-[#7e22ce]">Signed_Letter_Sakura.pdf</div></Field>
          <Field label="Description / Note"><input className="sl-input" placeholder="e.g. Quotation sent to ABC Trading, 25 Oct 2026" /></Field>
          <div className="flex items-end"><button type="submit" className="inline-flex h-11 items-center gap-2 rounded-xl bg-[#18181c] px-5 text-[0.875rem] font-semibold text-white hover:bg-[#D7F24B] hover:text-[#18181c]"><Upload size={16} /> Upload Document</button></div>
        </form>
        <div className="mt-5">
          <TableWrap>
            <table className="sl-table sl-first-center">
              <thead><tr><th>Sr</th><th>Uploaded</th><th>Document</th><th>Description</th><th>Size</th><th>Actions</th></tr></thead>
              <tbody>
                {records.map((r, i) => (
                  <tr key={r.id}>
                    <td>{i + 1}</td><td className="whitespace-nowrap">{r.at}</td><td className="font-semibold">{r.name}</td><td className="text-[#6b7080]">{r.desc}</td><td className="whitespace-nowrap text-[12.5px]">{r.size}</td>
                    <td>
                      <div className="flex gap-2">
                        <button onClick={() => toast(`${r.name} downloaded`)} className="inline-flex items-center gap-1 rounded-lg border border-[#e4e7ec] bg-white px-2.5 py-1 text-[12px] font-semibold"><Download size={13} /> Download</button>
                        <button onClick={() => setRecords((l) => l.filter((x) => x.id !== r.id))} className="inline-flex items-center gap-1 rounded-lg bg-[#ffe4e6] px-2.5 py-1 text-[12px] font-semibold text-[#be123c]"><Trash2 size={13} /> Delete</button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </TableWrap>
        </div>
      </Section>
    </div>
  );
}

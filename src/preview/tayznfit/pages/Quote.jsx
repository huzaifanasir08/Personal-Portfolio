import React, { useRef, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { ArrowRight, Mail, MapPin, Paperclip, Phone, UploadCloud, X } from 'lucide-react';
import { useDemoToast } from '../../kit';
import { A, CONTACT, COUNTRIES } from '../data';
import { Eyebrow, Wrap } from '../ui';

const OPTIONS = ['Activewear', 'Sportswear & Teamwear', 'Gloves'];
const ALLOWED = ['pdf', 'png', 'jpg', 'jpeg', 'webp', 'ai', 'eps'];
const SAMPLE_FILES = [{ name: 'leggings-techpack-v2.pdf', size: 842 * 1024 }, { name: 'logo-placement.png', size: 214 * 1024 }];

function F({ id, label, full, children }) {
  return <div className={`tz-field flex flex-col gap-[7px] ${full ? 'sm:col-span-2' : ''}`}><label htmlFor={id}>{label}</label>{children}</div>;
}

export function QuoteForm({ quote = false, defaultProduct }) {
  const [params] = useSearchParams();
  const toast = useDemoToast();
  const reqCat = params.get('category') || defaultProduct || '';
  const reqProduct = params.get('product') || '';
  const [files, setFiles] = useState(quote ? SAMPLE_FILES : []);
  const [fileError, setFileError] = useState('');
  const [status, setStatus] = useState('');
  const [sending, setSending] = useState(false);
  const input = useRef(null);

  const addFiles = (list) => {
    setFileError('');
    const next = [...files];
    for (const f of Array.from(list || [])) {
      const ext = f.name.split('.').pop().toLowerCase();
      if (next.some((x) => x.name === f.name)) continue;
      if (f.size > 5 * 1024 * 1024) { setFileError(`"${f.name}" is larger than 5 MB.`); continue; }
      if (!ALLOWED.includes(ext)) { setFileError(`"${f.name}" has an unsupported format. Allowed: PDF, PNG, JPG, WEBP, AI, EPS.`); continue; }
      if (next.length >= 10) { setFileError('You can upload up to 10 files.'); break; }
      next.push({ name: f.name, size: f.size });
    }
    setFiles(next);
  };

  const submit = (e) => {
    e.preventDefault();
    if (!e.currentTarget.reportValidity()) return;
    setSending(true);
    setStatus('');
    setTimeout(() => {
      setSending(false);
      setStatus(quote ? 'Thank you, your quote request has been received. Our team will review it and reply to your email.' : 'Thank you, your inquiry has been received. Our team will reply to your email.');
      toast(quote ? 'Quote request received' : 'Inquiry received');
    }, 700);
  };

  return (
    <div className="border border-[#d7dee3] bg-white p-6 shadow-[0_10px_30px_#0b1a2610] sm:p-[34px]">
      <form onSubmit={submit} noValidate={false}>
        <div className="grid gap-x-4 gap-y-[19px] sm:grid-cols-2">
          <F id="name" label="Full Name *"><input id="name" required defaultValue={quote ? 'Hannah Schmidt' : ''} /></F>
          <F id="company" label="Company / Club *"><input id="company" required defaultValue={quote ? 'Kraftwerk Athletics GmbH' : ''} /></F>
          <F id="email" label="Email *"><input id="email" type="email" required defaultValue={quote ? 'hannah@example.com' : ''} /></F>
          <F id="phone" label="Contact Number *"><input id="phone" type="tel" required placeholder="Your phone number" /></F>
          <F id="country" label="Country *">
            <select id="country" required defaultValue={quote ? 'Germany' : ''}><option value="" disabled>Select your country</option>{COUNTRIES.map((c) => <option key={c}>{c}</option>)}</select>
          </F>
          <F id="product" label="Product Category *">
            <select id="product" required defaultValue={OPTIONS.includes(reqCat) ? reqCat : (quote ? 'Activewear' : '')}><option value="" disabled>Select a product</option>{OPTIONS.map((o) => <option key={o}>{o}</option>)}</select>
          </F>
          {reqProduct && <F id="sel" label="Selected Product"><input id="sel" value={reqProduct} readOnly /></F>}
          <F id="qty" label={`Estimated Quantity ${quote ? '*' : ''}`}><input id="qty" type="number" min="1" required={quote} defaultValue={quote ? 300 : ''} /></F>
          {quote && <F id="delivery" label="Target Delivery Date"><input id="delivery" type="date" defaultValue="2027-03-01" /></F>}
          {quote && <F id="custom" label="Customization Requirements" full><textarea id="custom" placeholder="Design, colours, materials, branding, labels or packaging" defaultValue="High-waist leggings in black, olive and charcoal. Side pockets, logo heat transfer on the left hip, woven care label and branded polybag." /></F>}
          <F id="message" label={`${quote ? 'Additional Details' : 'Message'} *`} full><textarea id="message" required placeholder="Tell us about your product, specification and project." /></F>
          {quote && (
            <div className="tz-field flex flex-col gap-[7px] sm:col-span-2">
              <label>Upload Designs / Tech Packs / References</label>
              <div role="button" tabIndex={0} onClick={() => input.current?.click()} onDragOver={(e) => e.preventDefault()} onDrop={(e) => { e.preventDefault(); addFiles(e.dataTransfer.files); }}
                className="cursor-pointer rounded-lg border-2 border-dashed border-[#cbd5e1] bg-[#f8fafc] px-4 py-[22px] text-center transition hover:border-[#e11d2e]/50">
                <input ref={input} type="file" multiple accept=".pdf,.png,.jpg,.jpeg,.webp,.ai,.eps" className="hidden" onChange={(e) => { addFiles(e.target.files); e.target.value = ''; }} />
                <div className="flex flex-col items-center gap-2">
                  <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#e2e8f0] text-[#081420]"><UploadCloud size={20} /></div>
                  <div className="text-[13px]"><span className="font-semibold underline">Click to browse</span> or drag &amp; drop files here</div>
                  <small className="text-[12px] text-[#64748b]">PDF, PNG, JPG, WEBP, AI or EPS (upload multiple files, up to 10 files, 5 MB each)</small>
                </div>
              </div>
              {fileError && <p className="mt-1.5 text-[12px] text-[#dc2626]">{fileError}</p>}
              {files.length > 0 && (
                <div className="mt-3">
                  <div className="mb-2 text-[12px] font-semibold text-[#475569]">Selected files ({files.length}/10):</div>
                  <div className="flex flex-wrap gap-2">
                    {files.map((f, i) => (
                      <div key={f.name} className="inline-flex items-center gap-2 rounded-md border border-[#e2e8f0] bg-white px-2.5 py-1.5 text-[12px] shadow-sm">
                        <Paperclip size={14} className="shrink-0 text-[#e11d2e]" />
                        <span className="max-w-[200px] truncate font-medium">{f.name}</span>
                        <span className="text-[11px] text-[#94a3b8]">({(f.size / 1024).toFixed(0)} KB)</span>
                        <button type="button" onClick={() => setFiles(files.filter((_, j) => j !== i))} className="p-0.5 text-[#94a3b8] hover:text-[#e11d2e]" aria-label={`Remove ${f.name}`}><X size={14} /></button>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          )}
        </div>
        <div className="mt-[22px]">
          <button type="submit" disabled={sending} className="tz-btn inline-flex min-h-[49px] items-center gap-3 border border-[#e11d2e] bg-[#e11d2e] px-[23px] text-[11px] font-bold uppercase tracking-[.1em] text-white hover:bg-[#b7122a] disabled:opacity-70">
            {sending ? 'Sending...' : quote ? 'Request a Quote' : 'Send Inquiry'} <ArrowRight size={15} />
          </button>
        </div>
        {status && <div role="status" className="mt-[18px] border-l-[3px] border-[#e11d2e] bg-[#f7f0f1] p-3.5 text-[13px] leading-[1.55]">{status}</div>}
      </form>
    </div>
  );
}

export default function Quote({ quote = true }) {
  return (
    <main className="bg-[#e9edf0] pb-[100px] pt-[70px]">
      <Wrap>
        <div className="mb-[35px]">
          <Eyebrow>{quote ? 'Start a project' : 'Talk to our team'}</Eyebrow>
          <h1 className="tz-display my-4 text-[clamp(46px,6vw,72px)] leading-[.94]">{quote ? 'Request a quote' : "Let's talk about your next project"}</h1>
          <p className="max-w-[650px] leading-[1.7] text-[#626e77]">{quote ? 'Tell us what you need and our team will help you move from concept to production.' : 'Share a few details about your project and the product you have in mind.'}</p>
        </div>
        <div className="grid items-start gap-7 lg:grid-cols-[1.3fr_.7fr]">
          <QuoteForm quote={quote} />
          <aside className="border-t-[3px] border-[#e11d2e] bg-[#081420] p-[30px] text-white shadow-[0_12px_28px_rgba(8,20,32,.12)]">
            <Eyebrow className="mb-3">Start your project</Eyebrow>
            <h2 className="tz-display mb-3.5 text-[28px]">A good brief makes a good start.</h2>
            <p className="text-[13px] leading-[1.75] text-[#c1cbd2]">Include your product type, quantity and the details that matter most to you. We can use those requirements to understand your project scope.</p>
            <img src={A('logo.png')} alt="TayznFIT — Push Further" className="mb-2 mt-[25px] h-[90px] w-[180px] object-contain object-left" />
            <div className="mt-3 grid gap-3 text-[13px] text-[#d7dee3]">
              <div className="flex items-center gap-2.5"><MapPin size={17} className="text-[#e11d2e]" />Sialkot, Punjab, Pakistan</div>
              <div className="flex items-center gap-2.5"><Mail size={17} className="text-[#e11d2e]" />{CONTACT.email}</div>
              <div className="flex items-center gap-2.5"><Phone size={17} className="text-[#e11d2e]" />WhatsApp: {CONTACT.whatsapp}</div>
            </div>
          </aside>
        </div>
      </Wrap>
    </main>
  );
}

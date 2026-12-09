import React, { useEffect, useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { ChevronLeft, ChevronRight, ChevronsLeft, ChevronsRight, Download, Maximize, Minimize, Pause, Play, Volume2, VolumeX, ZoomIn, ZoomOut } from 'lucide-react';
import { A, products } from '../data';
import { Btn, Eyebrow, Wrap } from '../ui';

const magazines = [
  { id: 'sportswear', title: 'Sportswear', description: 'Custom teamwear and performance apparel made in Sialkot', cover: A('hero-2.jpg') },
  { id: 'activewear', title: 'Activewear', description: 'Explore the TayznFIT 2026 activewear collection, made for training, movement, and custom branding', cover: A('activewear-hero.jpg') },
  { id: 'gloves', title: 'Gloves', description: 'Explore the TayznFIT 2026 gloves collection, built for sport, training, and custom team branding', cover: A('cat-gloves.jpg') },
];

/** Build mock catalogue pages: cover, intro, then one product per page, back cover. */
function buildPages(mag) {
  const items = products.filter((p) => p.category === mag.id);
  const pages = [{ kind: 'cover' }, { kind: 'intro' }];
  items.forEach((p, i) => pages.push({ kind: 'product', p, code: `${mag.id.slice(0, 3).toUpperCase()}-${String(i + 1).padStart(2, '0')}` }));
  if (pages.length % 2 === 1) pages.push({ kind: 'notes' });
  pages.push({ kind: 'back' });
  return pages;
}

function Page({ page, mag, n }) {
  const shell = 'relative h-full w-full overflow-hidden bg-white text-[#081420]';
  if (page.kind === 'cover') return (
    <div className={`${shell} bg-[#050b11] text-white`}>
      <img src={mag.cover} alt="" className="absolute inset-0 h-full w-full object-cover opacity-80" />
      <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(5,11,17,.2),rgba(5,11,17,.95))]" />
      <img src={A('logo.png')} alt="TayznFIT" className="absolute left-[8%] top-[6%] w-[46%]" />
      <div className="absolute bottom-[8%] left-[8%] right-[8%]">
        <div className="text-[clamp(8px,.9vw,11px)] font-bold tracking-[.2em] text-[#ff5260]">CATALOGUE 2026</div>
        <div className="tz-display text-[clamp(26px,3.6vw,52px)] leading-[.9]">{mag.title}<br />Collection</div>
        <div className="mt-2 h-[3px] w-14 bg-[#e11d2e]" />
      </div>
    </div>
  );
  if (page.kind === 'intro') return (
    <div className={`${shell} p-[8%]`}>
      <div className="text-[clamp(7px,.75vw,10px)] font-bold tracking-[.2em] text-[#e11d2e]">WELCOME</div>
      <div className="tz-display mt-1 text-[clamp(18px,2.2vw,32px)] leading-[.95]">Made in Sialkot.<br />Built for your brand.</div>
      <p className="mt-3 text-[clamp(7px,.72vw,11px)] leading-relaxed text-[#5d6873]">Every style in this catalogue can be produced under your label: your fabric, colours, sizing, logo and packaging. MOQ from 30 pieces per style.</p>
      <div className="mt-[8%] grid grid-cols-2 gap-2">
        {[['30', 'Pieces MOQ'], ['7–10', 'Days sampling'], ['3–4', 'Weeks bulk'], ['5', 'Export regions']].map(([v, l]) => (
          <div key={l} className="border-l-2 border-[#e11d2e] bg-[#f3f5f7] px-2 py-1.5"><div className="tz-display text-[clamp(14px,1.6vw,24px)]">{v}</div><div className="text-[clamp(6px,.6vw,9px)] uppercase tracking-wider text-[#66717b]">{l}</div></div>
        ))}
      </div>
      <div className="absolute bottom-[4%] left-[8%] text-[clamp(6px,.6vw,9px)] text-[#8a949c]">tayznfit · {n}</div>
    </div>
  );
  if (page.kind === 'product') return (
    <div className={`${shell}`}>
      <div className="h-[62%] overflow-hidden bg-[#eef1f4]"><img src={page.p.image} alt={page.p.display} className="h-full w-full object-cover object-top" /></div>
      <div className="absolute left-0 top-[4%] bg-[#e11d2e] px-2 py-0.5 text-[clamp(7px,.7vw,10px)] font-bold tracking-wider text-white">{page.code}</div>
      <div className="px-[7%] pt-[4%]">
        <div className="tz-display text-[clamp(13px,1.5vw,22px)] leading-none">{page.p.display}</div>
        <p className="mt-1.5 text-[clamp(6px,.62vw,10px)] leading-snug text-[#5d6873]">{page.p.description}</p>
        <div className="mt-2 flex flex-wrap gap-1">
          {['Custom fit', 'Your colours', 'Private label'].map((t) => <span key={t} className="border border-[#dce2e7] px-1.5 py-0.5 text-[clamp(5px,.55vw,8px)] font-bold uppercase tracking-wider">{t}</span>)}
        </div>
      </div>
      <div className="absolute bottom-[4%] right-[7%] text-[clamp(6px,.6vw,9px)] text-[#8a949c]">{n}</div>
    </div>
  );
  if (page.kind === 'notes') return (
    <div className={`${shell} flex flex-col justify-center bg-[#f3f5f7] p-[8%]`}>
      <div className="tz-display text-[clamp(16px,2vw,28px)]">Your design, your label</div>
      <p className="mt-2 text-[clamp(7px,.7vw,11px)] text-[#5d6873]">Send a tech pack, sketch or reference photo. We prepare a sample for approval before bulk production.</p>
    </div>
  );
  return (
    <div className={`${shell} flex flex-col items-center justify-center bg-[#081420] text-white`}>
      <img src={A('logo.png')} alt="TayznFIT" className="w-[60%]" />
      <div className="mt-4 text-[clamp(7px,.7vw,10px)] tracking-[.18em] text-[#aab2ba]">REQUEST A QUOTE · info@example.com</div>
    </div>
  );
}

export default function Catalogue() {
  const [params] = useSearchParams();
  const requested = params.get('collection');
  const requestedProduct = params.get('product');
  const [magId, setMagId] = useState(magazines.some((m) => m.id === requested) ? requested : 'sportswear');
  const mag = magazines.find((m) => m.id === magId);
  const pages = useMemo(() => buildPages(mag), [mag]);
  // spread 0 = cover alone, then pairs [1,2], [3,4], ...
  const spreads = useMemo(() => {
    const s = [[0]];
    for (let i = 1; i < pages.length; i += 2) s.push(pages[i + 1] ? [i, i + 1] : [i]);
    return s;
  }, [pages]);
  const [spread, setSpread] = useState(1);
  const [zoom, setZoom] = useState(1);
  const [fit, setFit] = useState('page');
  const [playing, setPlaying] = useState(false);
  const [sound, setSound] = useState(true);
  const [full, setFull] = useState(false);

  useEffect(() => { setSpread(1); setZoom(1); setPlaying(false); }, [magId]);
  useEffect(() => {
    if (!playing) return undefined;
    const t = setInterval(() => setSpread((s) => (s + 1) % spreads.length), 2200);
    return () => clearInterval(t);
  }, [playing, spreads.length]);

  const cur = spreads[spread];
  const pageLabel = cur.length === 2 ? `${cur[0] + 1}-${cur[1] + 1}` : `${cur[0] + 1}`;
  const go = (i) => setSpread(Math.max(0, Math.min(spreads.length - 1, i)));
  const tool = 'flex h-9 w-9 items-center justify-center rounded-md text-[#cbd5e1] transition hover:bg-white/[.12] hover:text-white disabled:opacity-35';

  return (
    <main className="bg-[#050b11]">
      <section className="relative flex min-h-[200px] items-center overflow-hidden border-b border-white/[.08] bg-[#050b11] text-white">
        <img src={A('hero-3.jpg')} alt="" className="absolute right-0 top-[-20%] h-[150%] w-auto max-w-none opacity-90" />
        <div className="absolute inset-0" style={{ background: 'linear-gradient(90deg,#050b11 0%,rgba(5,11,17,.96) 32%,rgba(5,11,17,.62) 55%,rgba(5,11,17,.12) 100%)' }} />
        <Wrap className="relative z-[1] py-7">
          <Eyebrow style={{ color: '#ff5260', marginBottom: 12 }}>TayznFIT PERFORMANCE APPAREL</Eyebrow>
          <h1 className="tz-display max-w-[620px] text-[clamp(48px,6.2vw,78px)] leading-[.88] lg:max-w-none">Explore Our Catalogues</h1>
          <p className="mt-4 max-w-[440px] text-[14px] leading-[1.6] text-[#c4cbd1]">Discover performance apparel, designed to push further.</p>
          {requestedProduct && <p className="mt-3 text-[13px] text-[#c4cbd1]">Showing the catalogue for: <strong className="text-white">{requestedProduct}</strong></p>}
        </Wrap>
      </section>

      <nav className="border-b border-white/[.09] bg-[#081420] px-5 py-3.5">
        <div className="mx-auto flex max-w-[1360px] flex-wrap items-center justify-center gap-[9px]">
          {magazines.map((m) => (
            <button key={m.id} onClick={() => setMagId(m.id)} className={`min-h-[42px] min-w-[132px] rounded-[3px] border px-5 text-[12px] font-bold uppercase tracking-[.06em] transition ${magId === m.id ? 'border-[#e11d2e] bg-[#e11d2e] text-white' : 'border-white/[.12] bg-[#17212b] text-[#c3cbd2] hover:border-[#e11d2e]/70 hover:text-white'}`}>{m.title}</button>
          ))}
        </div>
      </nav>

      <section className={`${full ? 'fixed inset-0 z-[90]' : 'relative'} min-h-[540px] px-5 pb-24 pt-3.5 text-white`} style={{ background: 'radial-gradient(circle at 50% 30%, #1e293b 0%, #0f172a 60%, #090e17 100%)' }}>
        <div className="mx-auto flex max-w-[1360px] flex-wrap items-end justify-between gap-3 px-1">
          <div>
            <Eyebrow style={{ marginBottom: 2 }}>Official {mag.title} Catalogue 2026</Eyebrow>
            <h2 className="text-[20px] font-bold">TayznFIT {mag.title} Catalogue 2026</h2>
            <p className="text-[12px] text-[#94a3b8]">{mag.description} • Sialkot, Pakistan • {pages.length} pages</p>
          </div>
          <div className="flex flex-wrap gap-2">
            {[['page', Minimize, 'Fit to Page'], ['width', Maximize, 'Fit to Width']].map(([m, Icon, l]) => (
              <button key={m} onClick={() => { setFit(m); setZoom(1); }} className={`inline-flex items-center gap-1.5 rounded border px-3 py-1.5 text-[12px] font-semibold ${fit === m && zoom === 1 ? 'border-[#e11d2e] bg-[#e11d2e] text-white' : 'border-white/15 bg-white/[.08] text-[#e2e8f0] hover:border-[#e11d2e] hover:bg-[#e11d2e]'}`}><Icon size={14} /> {l}</button>
            ))}
            <button className="inline-flex items-center gap-1.5 rounded border border-white/15 bg-white/[.08] px-3 py-1.5 text-[12px] font-semibold text-[#e2e8f0] hover:bg-[#e11d2e]"><Download size={14} /> Download PDF</button>
          </div>
        </div>

        <div className="relative mx-auto mt-4 flex max-w-[1360px] items-center justify-center overflow-auto px-[52px] py-2">
          <button onClick={() => go(spread - 1)} disabled={spread === 0} className="absolute left-0 top-1/2 z-10 flex h-12 w-12 -translate-y-1/2 items-center justify-center rounded-full border border-white/15 bg-white/[.06] hover:bg-[#e11d2e] disabled:opacity-30" aria-label="Previous page"><ChevronLeft size={26} /></button>
          <div className="flex shadow-[0_30px_60px_rgba(0,0,0,.55)] transition-transform duration-300" style={{ transform: `scale(${zoom})`, transformOrigin: 'center top' }}>
            {cur.map((idx) => (
              <div key={idx} className={`aspect-[595/842] ${fit === 'width' ? 'w-[min(40vw,560px)]' : 'w-[min(26vw,max(260px,calc((100vh-440px)*.707)))]'} ${cur.length === 2 && idx === cur[0] ? 'border-r border-black/20' : ''}`}>
                <Page page={pages[idx]} mag={mag} n={idx + 1} />
              </div>
            ))}
          </div>
          <button onClick={() => go(spread + 1)} disabled={spread === spreads.length - 1} className="absolute right-0 top-1/2 z-10 flex h-12 w-12 -translate-y-1/2 items-center justify-center rounded-full border border-white/15 bg-white/[.06] hover:bg-[#e11d2e] disabled:opacity-30" aria-label="Next page"><ChevronRight size={26} /></button>
        </div>

        <div className="mx-auto mt-4 flex w-fit max-w-full flex-wrap items-center justify-center gap-1 rounded-[40px] border border-white/[.18] bg-[rgba(15,23,42,.92)] px-3 py-1.5" role="toolbar" aria-label="Catalogue controls">
          <button className={tool} onClick={() => setZoom((z) => Math.max(0.6, +(z - 0.1).toFixed(1)))} title="Zoom Out"><ZoomOut size={15} /></button>
          <span className="w-12 text-center text-[12px] font-semibold text-[#e2e8f0]">{Math.round(zoom * 100)}%</span>
          <button className={tool} onClick={() => setZoom((z) => Math.min(1.6, +(z + 0.1).toFixed(1)))} title="Zoom In"><ZoomIn size={15} /></button>
          <span className="mx-1 h-5 w-px bg-white/15" />
          <button className={tool} onClick={() => go(0)} disabled={spread === 0} title="First Page"><ChevronsLeft size={15} /></button>
          <button className={tool} onClick={() => go(spread - 1)} disabled={spread === 0} title="Previous Page"><ChevronLeft size={15} /></button>
          <span className="flex items-center gap-1.5 text-[12px] text-[#cbd5e1]"><span className="rounded border border-white/20 bg-white/[.06] px-2 py-1 font-semibold text-white">{pageLabel}</span>/ {pages.length}</span>
          <button className={tool} onClick={() => go(spread + 1)} disabled={spread === spreads.length - 1} title="Next Page"><ChevronRight size={15} /></button>
          <button className={tool} onClick={() => go(spreads.length - 1)} disabled={spread === spreads.length - 1} title="Last Page"><ChevronsRight size={15} /></button>
          <span className="mx-1 h-5 w-px bg-white/15" />
          <button className={`${tool} ${playing ? 'bg-[#e11d2e]/85 text-white' : ''}`} onClick={() => setPlaying((v) => !v)} title={playing ? 'Pause Auto-Flip Slideshow' : 'Auto-Play Slideshow'}>{playing ? <Pause size={15} /> : <Play size={15} />}</button>
          <button className={`${tool} ${sound ? 'bg-[#e11d2e]/85 text-white' : ''}`} onClick={() => setSound((v) => !v)} title="Page-Turn Sound">{sound ? <Volume2 size={15} /> : <VolumeX size={15} />}</button>
          <button className={tool} onClick={() => setFull((v) => !v)} title={full ? 'Exit Fullscreen' : 'Enter Fullscreen'}>{full ? <Minimize size={15} /> : <Maximize size={15} />}</button>
        </div>
      </section>

      <section className="bg-[#f3f5f7] py-20">
        <Wrap className="flex flex-col items-start justify-between gap-6 lg:flex-row lg:items-center">
          <div>
            <Eyebrow>Ready to start sample development?</Eyebrow>
            <h2 className="tz-display mt-3 text-[clamp(34px,4.4vw,56px)] leading-[.95]">Looking for a Custom Apparel Style?</h2>
            <p className="mt-3 max-w-[620px] text-[15px] text-[#66717b]">Share the styles you like from the catalogue with your quantities and branding, and we will prepare a sample and quotation.</p>
          </div>
          <div className="flex flex-wrap gap-3"><Btn to="request-a-quote">Request a Quote</Btn><Btn to="manufacturing" variant="dark-outline">View Manufacturing Process</Btn></div>
        </Wrap>
      </section>
    </main>
  );
}

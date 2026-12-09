import React, { useEffect, useState } from 'react';
import { ArrowRight, Building2, Check, ChevronLeft, ChevronRight, Factory, GraduationCap, PackageCheck, PenTool, ShieldCheck, Shirt, Sparkles, Store, Truck, UsersRound, X } from 'lucide-react';
import { PLink } from '../../kit';
import { A, categories, homeFaq, mfgSteps } from '../data';
import { Btn, Copy, CtaBand, Eyebrow, Faq, SectionTitle, Wrap } from '../ui';

const slides = [A('hero-1.jpg'), A('hero-2.jpg'), A('hero-3.jpg')];

const trust = [
  [PackageCheck, '30 pieces', 'MOQ per style'],
  [Check, '7 to 10 Days', 'Sampling'],
  [Factory, 'Partner-managed production', 'Sialkot'],
  [Truck, 'Export shipping', 'Method agreed per order'],
];
const sectors = [[Shirt, 'BRANDS'], [UsersRound, 'TEAMS'], [Building2, 'GYMS'], [GraduationCap, 'SCHOOLS'], [Store, 'RETAILERS'], [PackageCheck, 'WHOLESALERS']];
const why = [
  [PenTool, 'Custom Sampling & Prototyping', 'A physical pre-production sample lets you review styling, size, fit and construction before bulk production.'],
  [Factory, 'Private Label & Custom Branding', 'Labels, hangtags, logo application and packaging, managed for you.'],
  [Sparkles, 'Performance Fabrics', 'Help choosing performance fabrics and materials that suit your product and budget.'],
  [ShieldCheck, 'Checks Against Your Sample', 'Production is checked against your approved sample before shipping.'],
  [UsersRound, 'Clear Buyer Communication', 'Direct communication in English, with production milestones shared with you.'],
];
const how = [
  ['Inquiry & Project Brief', 'We review your product concept, estimated quantities, target audience, style direction, sketches, or technical specs to establish project scope.'],
  ['Quotation & Development', 'We align design, fit, sizing, and materials with your commercial targets and provide an itemized, transparent manufacturing quotation.'],
  ['Pre-Production Sampling', 'A physical sample is crafted so the design, construction, fit and branding can be reviewed before bulk production.'],
  ['Sample Approval & Bulk Production', 'Once you approve the sample, bulk production begins and is checked against it.'],
  ['Branding, Trims & Packaging', 'Labels, hangtags, logo application and packaging are applied as agreed.'],
  ['Dispatch & Delivery', 'Finished orders are packed in export cartons and shipped to your destination.'],
];

function Flag({ code }) {
  // Simplified circular flags drawn with CSS stripes.
  const map = {
    USA: <div className="h-full w-full" style={{ background: 'repeating-linear-gradient(180deg,#b22234 0 7.7%,#fff 7.7% 15.4%)' }}><div className="h-[54%] w-[46%] bg-[#3c3b6e]" /></div>,
    UK: <div className="relative h-full w-full bg-[#012169]"><div className="absolute inset-x-0 top-1/2 h-[22%] -translate-y-1/2 bg-white" /><div className="absolute inset-y-0 left-1/2 w-[22%] -translate-x-1/2 bg-white" /><div className="absolute inset-x-0 top-1/2 h-[12%] -translate-y-1/2 bg-[#c8102e]" /><div className="absolute inset-y-0 left-1/2 w-[12%] -translate-x-1/2 bg-[#c8102e]" /></div>,
    AUSTRALIA: <div className="relative h-full w-full bg-[#00008b]"><div className="absolute left-[18%] top-[18%] text-[10px] text-white">✦</div><div className="absolute bottom-[16%] right-[22%] text-[9px] text-white">✦ ✦</div></div>,
    GERMANY: <div className="h-full w-full" style={{ background: 'linear-gradient(#000 0 33.3%,#dd0000 33.3% 66.6%,#ffce00 66.6%)' }} />,
    FRANCE: <div className="h-full w-full" style={{ background: 'linear-gradient(90deg,#002395 0 33.3%,#fff 33.3% 66.6%,#ed2939 66.6%)' }} />,
    NETHERLANDS: <div className="h-full w-full" style={{ background: 'linear-gradient(#ae1c28 0 33.3%,#fff 33.3% 66.6%,#21468b 66.6%)' }} />,
    WORLDWIDE: <div className="flex h-full w-full items-center justify-center bg-[#081420] text-[26px]">🌐</div>,
  };
  return map[code];
}

export default function Home() {
  const [slide, setSlide] = useState(0);
  const [lightbox, setLightbox] = useState(null);
  useEffect(() => {
    const t = setInterval(() => setSlide((s) => (s + 1) % slides.length), 2600);
    return () => clearInterval(t);
  }, []);

  return (
    <main>
      {/* 01. HERO */}
      <section className="tz-skew relative flex min-h-[clamp(620px,48vw,780px)] items-center overflow-hidden bg-[#050b11] text-white">
        <div className="pointer-events-none absolute inset-0">
          <div className="absolute right-0 top-1/2 aspect-square w-[min(100%,clamp(620px,48vw,780px))] -translate-y-1/2 overflow-hidden bg-[#050b11]">
            {slides.map((src, i) => <img key={src} src={src} alt="TayznFIT athletes in performance apparel" className={`absolute inset-0 h-full w-full object-contain transition-opacity duration-500 ${i === slide ? 'opacity-100' : 'opacity-0'}`} />)}
          </div>
        </div>
        <div className="pointer-events-none absolute inset-0 z-[1]" style={{ background: 'linear-gradient(90deg,#050b11 0%,#050b11 35%,rgba(5,11,17,.88) 47%,rgba(5,11,17,.35) 65%,rgba(5,11,17,.04) 100%),linear-gradient(180deg,rgba(5,11,17,.25),transparent 24%,transparent 78%,rgba(5,11,17,.38))' }} />
        <div className="absolute bottom-[clamp(24px,4vw,48px)] right-[clamp(22px,4vw,48px)] z-[3] flex gap-[9px]">
          {slides.map((s, i) => <button key={s} aria-label={`Show hero photo ${i + 1}`} onClick={() => setSlide(i)} className={`h-[9px] w-[9px] rounded-full border transition ${i === slide ? 'scale-125 border-[#e11d2e] bg-[#e11d2e]' : 'border-white bg-white/45'}`} />)}
        </div>
        <Wrap className="relative z-[3] py-[90px] pb-[96px]">
          <div className="max-w-[580px] lg:max-w-[min(580px,calc(48vw-40px))]">
            <Eyebrow>Private Label Manufacturer</Eyebrow>
            <h1 className="tz-display my-[22px] text-[clamp(48px,6.4vw,92px)] leading-[.88]">Custom Sportswear,<br /><span className="text-[#e11d2e]">Activewear &amp; Gloves</span><br />Manufacturing</h1>
            <p className="max-w-[520px] text-[15px] leading-[1.75] text-[#c7cfd5]">Private label and OEM production for brands, clubs and distributors, managed from first sample to export shipment in Sialkot, Pakistan. MOQ from 30 pieces per style.</p>
            <div className="mt-[30px] flex flex-wrap gap-3">
              <Btn to="request-a-quote">Request a Quote</Btn>
              <Btn to="catalogue" variant="outline">View Catalogue</Btn>
            </div>
          </div>
        </Wrap>
        <div className="absolute bottom-6 left-1/2 z-[3] hidden w-[min(1240px,calc(100%-56px))] -translate-x-1/2 text-[10px] uppercase tracking-[.13em] text-[#aeb7bd] md:block">Sialkot, Pakistan · Private label &amp; OEM · MOQ from 30 pieces per style · Shipping to the USA, UK, EU, Middle East &amp; Australia</div>
      </section>

      {/* TRUST STRIP */}
      <div className="border-b border-white/10 bg-[#07121c] text-white">
        <Wrap className="grid sm:grid-cols-2 lg:grid-cols-4">
          {trust.map(([Icon, t, m], i) => (
            <div key={t} className={`flex items-center gap-3.5 border-r border-white/[.08] px-[22px] py-[18px] ${i === 0 ? 'lg:border-l' : ''}`}>
              <div className="grid h-[42px] w-[42px] shrink-0 place-items-center rounded border border-[#e11d2e]/30 bg-[#e11d2e]/[.12] text-[#ff5260]"><Icon size={22} /></div>
              <div>
                <strong className="block text-[22px] uppercase leading-[1.1] tracking-[-.01em]" style={{ fontFamily: "'Barlow Condensed', sans-serif" }}>{t}</strong>
                <span className="mt-[3px] block text-[11px] uppercase tracking-[.08em] text-[#9ba6af]">{m}</span>
              </div>
            </div>
          ))}
        </Wrap>
      </div>

      {/* SECTORS */}
      <div className="bg-[#0d1a27] text-white">
        <Wrap className="grid grid-cols-3 lg:grid-cols-6">
          {sectors.map(([Icon, l], i) => (
            <div key={l} className={`group flex min-h-[74px] items-center justify-center gap-3 border-r border-white/[.09] text-[11px] font-bold tracking-[.14em] text-[#d5dbe0] hover:bg-white/[.045] hover:text-white ${i === 0 ? 'border-l' : ''}`}>
              <Icon size={19} className="text-[#f04450] transition group-hover:-translate-y-[3px]" /><span>{l}</span>
            </div>
          ))}
        </Wrap>
      </div>

      {/* 02. PRODUCT CATEGORIES */}
      <section className="py-[100px]" id="products">
        <Wrap>
          <Eyebrow center>02 · Product Categories</Eyebrow>
          <SectionTitle center>Explore Our Product Categories</SectionTitle>
          <div className="mb-5 text-center text-[clamp(17px,1.8vw,21px)] font-medium text-[#3b4752]">Activewear, Sportswear, and Gloves.</div>
          <Copy className="mx-auto mb-3 max-w-[840px] text-center">Complete apparel and sports gear manufacturing built for performance, comfort, and commercial scale. Each category can be customized with your designs, sizing, and private label branding.</Copy>
          <div className="mx-auto mt-10 grid max-w-[1160px] gap-6 md:grid-cols-3">
            {categories.map((c) => (
              <article key={c.id} className="tz-zoom tz-card-fade group relative min-h-[440px] overflow-hidden rounded bg-[#081420] text-white shadow-[0_12px_30px_rgba(5,11,17,.12)] transition hover:-translate-y-1">
                <PLink to={`products/${c.id}`} className="absolute inset-0 z-[1]"><img src={c.image} alt={c.cardTitle} className="absolute inset-0 h-full w-full object-cover" style={{ objectPosition: c.position }} /></PLink>
                <div className="absolute inset-x-0 bottom-0 z-[3] flex flex-col items-center px-6 py-7 text-center">
                  <h3 className="tz-display mb-2 text-[30px]">{c.cardTitle}</h3>
                  <p className="mx-auto min-h-[38px] max-w-[320px] text-[12.5px] leading-[1.6] text-[#cbd2d7]">{c.text}</p>
                  <PLink to={`products/${c.id}`} className="mt-3 inline-flex items-center gap-2 border-b border-[#e11d2e] pb-[7px] text-[10.5px] font-bold uppercase tracking-[.14em] group-hover:text-[#e11d2e]">Explore {c.cardTitle} <ArrowRight size={14} /></PLink>
                </div>
              </article>
            ))}
          </div>
        </Wrap>
      </section>

      {/* 03. WHY CHOOSE */}
      <section className="border-y border-[#dde3e7] bg-[#f8f9fa] py-[100px]">
        <Wrap>
          <Eyebrow>03 · Why Choose TayznFIT</Eyebrow>
          <SectionTitle>A Manufacturing Partner for Growing Brands</SectionTitle>
          <div className="mb-5 max-w-[820px] text-[clamp(17px,1.8vw,21px)] font-medium leading-[1.45] text-[#3b4752]">Comprehensive manufacturing capabilities, custom sampling, and dedicated buyer support.</div>
          <Copy className="max-w-[900px]">TayznFIT supports product development, sampling, production coordination, and order preparation for businesses building their next generation of sportswear, activewear, and private-label collections. We partner with emerging startups, established sportswear brands, retailers, wholesalers, gyms, and sports teams seeking dependable custom apparel manufacturing.</Copy>
          <div className="mt-[45px] grid border-l border-t border-[#d6dce0] sm:grid-cols-2 lg:grid-cols-3">
            {why.map(([Icon, t, c]) => (
              <article key={t} className="group min-h-[175px] border-b border-r border-[#d6dce0] bg-[#f8f9fa] px-7 py-[30px] transition hover:bg-white hover:shadow-[0_12px_28px_rgba(8,20,32,.07)]">
                <Icon size={22} className="mb-5 text-[#e11d2e] transition group-hover:scale-110" />
                <h3 className="mb-2 text-[16px] font-bold">{t}</h3>
                <p className="text-[13px] leading-[1.65] text-[#69737c]">{c}</p>
              </article>
            ))}
          </div>
          <div className="mt-8 flex flex-wrap gap-3.5">
            <Btn to="request-a-quote">Start Sample Development</Btn>
            <Btn to="about" variant="dark-outline">Learn About Our Approach</Btn>
          </div>
        </Wrap>
      </section>

      {/* 04. MANUFACTURING CAPABILITIES */}
      <section className="border-y border-[#dce2e7] bg-[#f4f6f8] py-[100px]" id="capabilities">
        <Wrap>
          <Eyebrow>04 · Manufacturing Capabilities</Eyebrow>
          <SectionTitle>From Product Development to Production</SectionTitle>
          <div className="mb-5 max-w-[820px] text-[clamp(17px,1.8vw,21px)] font-medium leading-[1.45] text-[#3b4752]">From tech packs and precise specifications to cutting, stitching, decoration, and final finishing.</div>
          <Copy className="mb-5 max-w-[880px]">Production is managed through partner manufacturing units in Sialkot, Pakistan. TayznFIT coordinates every stage for you: specification, materials, sampling, pattern and grading, decoration, stitching, checks and export packing.</Copy>
          <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {mfgSteps.map((s, i) => (
              <article key={s.step} className="tz-zoom group flex flex-col overflow-hidden rounded border border-t-[3px] border-[#dce2e7] border-t-[#b8c2ca] bg-white shadow-[0_2px_8px_rgba(8,20,32,.04)] transition hover:-translate-y-1 hover:border-t-[#e11d2e] hover:shadow-[0_14px_28px_rgba(8,20,32,.1)]">
                <button onClick={() => setLightbox(i)} className="relative block aspect-[16/11] w-full overflow-hidden bg-[#081420]" aria-label={`View HD photo for Step ${s.step}`}>
                  <img src={s.image} alt={s.title} className="h-full w-full object-cover" />
                  <span className="absolute inset-0" style={{ background: 'linear-gradient(180deg,rgba(8,20,32,.35) 0%,rgba(8,20,32,0) 45%,rgba(8,20,32,.25) 100%)' }} />
                  <span className="absolute left-3.5 top-3.5 z-[2] flex h-[38px] w-[38px] items-center justify-center rounded-sm bg-[#081420] text-[19px] font-bold text-white shadow-md transition group-hover:bg-[#e11d2e]" style={{ fontFamily: "'Barlow Condensed', sans-serif" }}>{s.step}</span>
                </button>
                <div className="px-[22px] pb-6 pt-5">
                  <span className="text-[10px] font-bold uppercase tracking-[.12em] text-[#e11d2e]">Step {s.step} · {s.phase}</span>
                  <h3 className="tz-display mb-2 mt-1.5 text-[24px] leading-none">{s.title}</h3>
                  <p className="text-[13px] leading-[1.6] text-[#5d6873]">{s.description}</p>
                </div>
              </article>
            ))}
          </div>
          <div className="mt-7 flex flex-wrap justify-center gap-3.5">
            <Btn to="manufacturing">Explore Manufacturing Capabilities</Btn>
            <Btn to="custom-private-label" variant="dark-outline">Start Your Project</Btn>
          </div>
        </Wrap>
        {lightbox !== null && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center bg-[rgba(5,11,17,.92)] p-4" onClick={() => setLightbox(null)}>
            <div className="relative w-full max-w-[880px] overflow-hidden border border-white/10 bg-[#081420] text-white" onClick={(e) => e.stopPropagation()}>
              <button onClick={() => setLightbox(null)} className="absolute right-3 top-3 z-10 flex h-10 w-10 items-center justify-center rounded-full bg-black/60 hover:bg-[#e11d2e]"><X size={22} /></button>
              <div className="relative bg-black">
                <img src={mfgSteps[lightbox].image} alt={mfgSteps[lightbox].title} className="mx-auto max-h-[60vh] w-full object-contain" />
                <button onClick={() => setLightbox((lightbox + 5) % 6)} className="absolute left-3 top-1/2 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-black/60 hover:bg-[#e11d2e]"><ChevronLeft size={24} /></button>
                <button onClick={() => setLightbox((lightbox + 1) % 6)} className="absolute right-3 top-1/2 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-black/60 hover:bg-[#e11d2e]"><ChevronRight size={24} /></button>
              </div>
              <div className="px-6 py-5">
                <div className="flex items-center gap-3 text-[11px] font-bold uppercase tracking-[.12em]"><span className="bg-[#e11d2e] px-2 py-1">Step {mfgSteps[lightbox].step} of 06</span><span className="text-[#aab2ba]">{mfgSteps[lightbox].phase}</span></div>
                <h3 className="tz-display mt-3 text-[30px]">{mfgSteps[lightbox].title}</h3>
                <p className="text-[14px] text-[#c7cfd5]">{mfgSteps[lightbox].description}</p>
              </div>
            </div>
          </div>
        )}
      </section>

      {/* 05. QUALITY */}
      <section className="border-y border-[#dbe2e7] bg-[#f5f7f9] py-[100px]">
        <Wrap>
          <Eyebrow>05 · Quality Assurance</Eyebrow>
          <SectionTitle>Quality starts with your approved sample</SectionTitle>
          <Copy className="max-w-[860px]">Your approved sample is the reference for production. Production is checked against it before shipping. Tell us your quality requirements with your brief, and we confirm how they are handled for your order.</Copy>
          <div className="mt-7"><Btn to="request-a-quote">Request Quality Guidance</Btn></div>
        </Wrap>
      </section>

      {/* 06. HOW IT WORKS */}
      <section className="border-y border-[#dde3e7] bg-[#f8f9fa] py-[100px]">
        <Wrap>
          <Eyebrow>06 · How It Works</Eyebrow>
          <SectionTitle>From Your Idea to the Finished Order</SectionTitle>
          <div className="mb-5 text-[clamp(17px,1.8vw,21px)] font-medium text-[#3b4752]">Inquiry → quotation → sample → approval → production → dispatch.</div>
          <Copy className="max-w-[820px]">Our process is designed to move from your initial concept to finished production in a clear, transparent, and structured way.</Copy>
          <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {how.map(([t, d], i) => (
              <div key={t} className="flex gap-4 rounded border border-t-[3px] border-[#dce2e7] border-t-[#b8c2ca] bg-white p-6 transition hover:border-t-[#e11d2e]">
                <span className="flex h-[38px] w-[38px] shrink-0 items-center justify-center rounded-sm bg-[#081420] text-[19px] font-bold text-white" style={{ fontFamily: "'Barlow Condensed', sans-serif" }}>0{i + 1}</span>
                <div><h3 className="mb-1.5 text-[15px] font-bold">{t}</h3><p className="text-[13px] leading-[1.6] text-[#5d6873]">{d}</p></div>
              </div>
            ))}
          </div>
          <div className="mt-9 text-center"><Btn to="request-a-quote">Start Your Production Order</Btn></div>
        </Wrap>
      </section>

      {/* GLOBAL DELIVERY */}
      <section className="bg-white py-[90px]">
        <Wrap className="text-center">
          <span className="text-[11px] font-bold tracking-[.2em] text-[#e11d2e]">GLOBAL DELIVERY</span>
          <h2 className="tz-display mt-3 text-[clamp(38px,5vw,62px)] leading-none">WE SHIP INTERNATIONALLY</h2>
          <div className="mx-auto mt-4 flex max-w-[760px] items-center justify-center gap-4">
            <span className="hidden h-[2px] w-10 bg-[#e11d2e] sm:block" />
            <p className="text-[11px] font-semibold uppercase tracking-[.12em] text-[#66717b]">Also shipping to the Middle East and the rest of the EU. Method and terms are agreed per order.</p>
            <span className="hidden h-[2px] w-10 bg-[#e11d2e] sm:block" />
          </div>
          {[['USA', 'UK', 'AUSTRALIA', 'GERMANY'], ['FRANCE', 'NETHERLANDS', 'WORLDWIDE']].map((row) => (
            <div key={row[0]} className="mt-10 flex flex-wrap justify-center gap-x-14 gap-y-8">
              {row.map((c) => (
                <div key={c} className="flex flex-col items-center gap-3">
                  <div className="h-[74px] w-[74px] overflow-hidden rounded-full border-4 border-white shadow-[0_8px_22px_rgba(8,20,32,.18)] ring-1 ring-[#dce2e7]"><Flag code={c} /></div>
                  <span className="text-[12px] font-bold tracking-[.14em]">{c}</span>
                </div>
              ))}
            </div>
          ))}
          <div className="mt-[42px] flex flex-wrap justify-center gap-3">
            <Btn to="request-a-quote">Request a Delivered Shipping Quote</Btn>
            <Btn to="contact" variant="dark-outline">Ask About Shipping to Your Country</Btn>
          </div>
        </Wrap>
      </section>

      <Faq items={homeFaq} />

      <CtaBand eyebrow="09 · Ready to Build?" title="Ready to Develop Your Next Collection?" copy="Share your product idea, target quantity, materials, and delivery requirements. Let's create custom sportswear and activewear that fits your brand and your market." />
    </main>
  );
}

import React, { useState } from 'react';
import { ArrowDownRight, ArrowRight, CheckCircle2, Factory, Globe2, HelpCircle, Layers3, Scissors, Tag, Truck, X } from 'lucide-react';
import { PLink } from '../../kit';
import { A, categories } from '../data';
import { Btn, Copy, Eyebrow, SectionTitle, Wrap } from '../ui';
import { QuoteForm } from './Quote';

const trust = [[Factory, 'Based in Sialkot, Pakistan'], [Tag, 'OEM & private label'], [Layers3, 'MOQ from 30 pieces per style'], [Globe2, 'Shipping to USA, UK, EU, ME & AU']];
const mfgCats = [
  ['activewear', 'Fitness & Gym Apparel', 'Sports bras, leggings, tanks, tees, polos, jackets, hoodies, shorts and joggers for women and men.', 'Activewear manufacturing'],
  ['sportswear', 'Club Kits & Sublimation', 'Football, cricket, basketball, rugby, volleyball, hockey, cycling and more. Custom kits, tracksuits and uniforms.', 'Teamwear manufacturing'],
  ['gloves', 'Sports & Combat Gloves', 'Gym, boxing and goalkeeper gloves, plus winter and football gloves, made to your design.', 'Gloves manufacturing'],
];
const steps = [
  ['Brief and tech pack', 'Share your designs, logo, colours, size breakdown and target quantities.'],
  ['Materials', 'We help select fabrics or materials that suit your product and budget.'],
  ['Sampling and approval', 'Review a pre-production sample for fabric, colour, fit, artwork and logo placement.'],
  ['Pattern, grading and cutting', 'Patterns and size grading are prepared, then material is cut to your approved sample.'],
  ['Decoration', 'Sublimation, heat transfer, embroidery or screen print, as agreed.'],
  ['Stitching and assembly', 'Garments and gloves are stitched and finished.'],
  ['Quality inspection', 'Production is checked against your approved sample before shipping.'],
  ['Packing and shipping', 'Labels, folding, packaging and cartons are prepared, with export documentation.'],
];
const chips = ['Sublimation (full-colour, all-over prints)', 'Heat transfer (names, numbers, logos)', 'Embroidery (crests and logos)', 'Screen print', 'Rubber and PVC patches', 'Woven and printed labels', 'Care labels and hangtags', 'Retail-ready packaging'];
const bullets = ['Your logo: print, embroidery or heat transfer', 'Woven and printed labels, care labels and hangtags', 'Custom colours and fabric or material selection', 'Fit development and size grading', 'Retail-ready packaging', 'Design support if you do not have a final concept yet'];
const faqs = [
  ['What is your minimum order quantity?', 'From 30 pieces per style. Send your design and quantity and we will prepare a quotation.'],
  ['Do you make private label products?', 'Yes. Your logo, labels, hangtags, colours and packaging can be applied to every style in our catalogues.'],
  ['Can you make my own design?', 'Yes. Send your design, tech pack or reference images. If you do not have a final concept, we can help develop it.'],
  ['Do you offer samples?', 'Yes. Pre-production samples are made for your approval before bulk production. Please contact us for sample timing and cost.'],
  ['What is the lead time?', 'Sampling takes 7 to 10 working days and bulk production 3 to 4 weeks, confirmed in your quotation.'],
  ['How do you ship?', 'We ship to the USA, UK, EU, Middle East and Australia. Method and terms are agreed per order.'],
  ['What are your payment terms?', 'Please contact us for details and we will confirm them with your quotation.'],
  ['Do you have certifications or test reports?', 'Please tell us your market and product, and we will confirm what is available for your order.'],
];

export default function Manufacturing() {
  const [active, setActive] = useState(null);
  return (
    <main>
      <section className="relative flex min-h-[460px] items-center overflow-hidden bg-[#081420] text-white">
        <img src={A('mfg-hero.jpg')} alt="Sportswear, Activewear & Gloves Manufacturer in Sialkot, Pakistan" className="absolute inset-y-0 right-0 h-full w-full object-cover object-[center_20%] md:left-[37%] md:w-[63%]" />
        <div className="absolute inset-0" style={{ background: 'linear-gradient(90deg,#081420 0%,#081420 35%,#081420cc 56%,#08142022)' }} />
        <Wrap className="relative z-[2] py-[75px]">
          <Eyebrow style={{ letterSpacing: '.12em', marginBottom: 12 }}>Manufacturing</Eyebrow>
          <h1 className="tz-display my-5 max-w-[760px] text-[clamp(44px,6vw,78px)] leading-[.91]">Custom Sportswear, Activewear &amp; Gloves Manufacturing in Sialkot, Pakistan</h1>
          <p className="max-w-[550px] leading-[1.7] text-[#c7cfd5]">OEM and private label production for brands, clubs, academies and distributors worldwide. One team manages your order from first design to export shipment.</p>
          <div className="mt-6 flex flex-wrap gap-3"><Btn href="#rfq-form">Request a Quote</Btn><Btn to="catalogue" variant="outline">View Catalogue</Btn></div>
        </Wrap>
      </section>

      <div className="border-b border-white/10 bg-[#081420] py-4 text-white">
        <Wrap className="flex flex-wrap items-center justify-between gap-4">
          {trust.map(([Icon, t]) => <div key={t} className="flex items-center gap-2.5 text-[13px]"><Icon size={16} className="text-[#e11d2e]" /><strong>{t}</strong></div>)}
        </Wrap>
      </div>

      <section className="border-b border-[#dce2e7] bg-white py-[90px]">
        <Wrap>
          <div className="relative mx-auto max-w-[1120px] border border-t-[3px] border-[#dce2e7] border-t-[#e11d2e] bg-[#f8fafc] px-6 py-[34px] text-center shadow-[0_10px_24px_rgba(8,20,32,.06)] sm:px-[54px]">
            <Eyebrow center>Manufacturing approach</Eyebrow>
            <h2 className="tz-display mx-auto mb-[18px] mt-2.5 max-w-[900px] text-[clamp(34px,5vw,58px)] leading-[.98]">Built for buyers who need a clear production process</h2>
            <Copy className="mx-auto mb-3 max-w-[860px]">A reliable manufacturing process gives buyers confidence before they place an order. TayznFIT focuses on the details that matter across private-label activewear, sportswear, teamwear and gloves: material selection, sizing, sample approval, construction, branding and packing.</Copy>
            <Copy className="mx-auto max-w-[860px]">Whether you are sourcing gym wear, custom kits, tracksuits, training apparel or sports gloves, our team helps move your idea from a clear brief to a production-ready collection.</Copy>
          </div>
        </Wrap>
      </section>

      <section className="bg-white py-[90px]">
        <Wrap>
          <div className="mx-auto mb-8 max-w-[760px] text-center">
            <Eyebrow center>What we manufacture</Eyebrow>
            <SectionTitle center>Three Product Groups Built for Your Brand</SectionTitle>
            <Copy>Three product groups, each developed around your brand, club or customer.</Copy>
          </div>
          <div className="grid gap-6 md:grid-cols-3">
            {mfgCats.map(([id, badge, desc, cta]) => {
              const c = categories.find((x) => x.id === id);
              return (
                <PLink key={id} to={`products/${id}`} className="tz-zoom group overflow-hidden rounded border border-[#dce2e7] bg-white shadow-[0_6px_18px_rgba(8,20,32,.05)] transition hover:-translate-y-1 hover:border-[#e11d2e]/40">
                  <div className="relative aspect-[4/3] overflow-hidden bg-[#081420]">
                    <img src={c.image} alt={c.title} className="h-full w-full object-cover" style={{ objectPosition: c.position }} />
                    <span className="absolute left-3 top-3 bg-[#e11d2e] px-2.5 py-1 text-[10px] font-bold uppercase tracking-[.1em] text-white">{badge}</span>
                  </div>
                  <div className="flex flex-col items-center p-6 text-center">
                    <h3 className="tz-display text-[28px]">{c.title}</h3>
                    <p className="mt-2 text-[13px] leading-[1.65] text-[#5d6873]">{desc}</p>
                    <div className="mt-4 flex items-center gap-2 text-[11px] font-bold uppercase tracking-[.12em] text-[#081420] group-hover:text-[#e11d2e]">{cta} <ArrowRight size={13} /></div>
                  </div>
                </PLink>
              );
            })}
          </div>
        </Wrap>
      </section>

      <section className="border-y border-[#dce2e7] bg-[#f8fafc] py-[90px]">
        <Wrap>
          <Eyebrow>From brief to shipment</Eyebrow>
          <SectionTitle>Our 8-Step Manufacturing Process</SectionTitle>
          <Copy className="max-w-[880px]">Every custom production run follows a clear, disciplined workflow from your initial brief to international delivery.</Copy>
          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {steps.map(([t, d], i) => (
              <div key={t} className="flex flex-col rounded border border-t-[3px] border-[#dce2e7] border-t-[#e11d2e] bg-white px-5 py-[26px]">
                <div className="tz-display mb-3 text-[26px] leading-none text-[#e11d2e]">0{i + 1}</div>
                <h3 className="tz-display mb-2.5 text-[19px] leading-tight">{t}</h3>
                <p className="text-[13px] leading-[1.55] text-[#55626d]">{d}</p>
              </div>
            ))}
          </div>
        </Wrap>
      </section>

      <section className="border-b border-[#dce2e7] bg-[#f8fafc] py-[90px]">
        <Wrap>
          <Eyebrow>Decoration and branding</Eyebrow>
          <SectionTitle>Embellishment &amp; Finishing Techniques</SectionTitle>
          <Copy className="max-w-[880px]">Choose from a comprehensive range of custom branding and garment finishing techniques tailored to your product line.</Copy>
          <div className="mt-7 flex flex-wrap gap-3">
            {chips.map((c) => <div key={c} className="inline-flex items-center gap-2.5 rounded border border-l-[3px] border-[#dce2e7] border-l-[#e11d2e] bg-white px-[18px] py-3 text-[14px] font-semibold"><span className="h-1.5 w-1.5 rounded-full bg-[#e11d2e]" />{c}</div>)}
          </div>
          <div className="mt-[70px]">
            <Eyebrow>Customization and private label</Eyebrow>
            <SectionTitle>Built Around Your Brand Identity</SectionTitle>
            <Copy>Every style in our catalogues can be developed to your brand.</Copy>
            <div className="mt-7 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {bullets.map((b) => <div key={b} className="flex items-start gap-3 rounded border border-[#dce2e7] bg-white p-5 shadow-[0_4px_12px_rgba(8,20,32,.03)]"><CheckCircle2 size={18} className="mt-0.5 shrink-0 text-[#e11d2e]" /><span className="text-[14.5px] font-semibold">{b}</span></div>)}
            </div>
          </div>
        </Wrap>
      </section>

      <section className="bg-white py-[90px]">
        <Wrap>
          <Eyebrow>MOQ, samples and lead time</Eyebrow>
          <SectionTitle>Production Parameters &amp; Ordering Terms</SectionTitle>
          <div className="mt-7 grid gap-5 md:grid-cols-3">
            {[[Layers3, 'Minimum Order Quantity', 'MOQ: From 30 pieces per style.', 'Accessible minimum order volumes structured for startups, gyms, academies, and private label capsule drops.'],
              [Scissors, 'Sample Development', 'Samples: Pre-production samples made for your approval.', 'Pre-production samples are made for your approval. Contact us for sample timing and cost.'],
              [Truck, 'Production Lead Time', 'Lead time: 3 to 4 weeks after sample approval.', 'Bulk production takes 3 to 4 weeks after sample approval, with the final schedule confirmed in your quotation.']].map(([Icon, l, h, d]) => (
              <div key={l} className="rounded border border-[#dce2e7] bg-[#f8fafc] p-7">
                <div className="mb-2 flex items-center gap-2.5 text-[#e11d2e]"><Icon size={20} /><span className="text-[12px] font-bold uppercase tracking-[.08em]">{l}</span></div>
                <h3 className="tz-display mb-2 text-[26px] leading-tight">{h}</h3>
                <p className="text-[14px] leading-[1.6] text-[#5d6873]">{d}</p>
              </div>
            ))}
          </div>
          <div className="mt-10 flex items-start gap-4 rounded border border-l-[3px] border-[#dce2e7] border-l-[#e11d2e] bg-[#f8fafc] p-6">
            <Truck size={26} className="mt-0.5 shrink-0 text-[#e11d2e]" />
            <div><div className="tz-display text-[24px]">Export Shipping</div><p className="text-[14px] leading-[1.6] text-[#5d6873]">We ship to the USA, UK, EU, Middle East and Australia. Shipping method and terms are agreed per order, and export documentation is prepared for you.</p></div>
          </div>
        </Wrap>
      </section>

      <section className="border-t border-[#dce2e7] bg-[#fafbfc] py-[90px]">
        <Wrap className="grid gap-10 lg:grid-cols-[.72fr_1.28fr] lg:gap-[65px]">
          <div>
            <Eyebrow>Frequently asked questions</Eyebrow>
            <SectionTitle>Common Questions</SectionTitle>
            <Copy className="mb-7">Common questions about working with TayznFIT for custom sportswear, activewear, and gloves manufacturing in Sialkot, Pakistan.</Copy>
            <div className="border border-t-[3px] border-[#dce2e7] border-t-[#e11d2e] bg-white p-6">
              <HelpCircle size={22} className="text-[#e11d2e]" />
              <div className="mt-2 text-[16px] font-bold">Need a custom quotation?</div>
              <p className="mt-1 text-[13px] text-[#5d6873]">Share your design references, tech packs, and estimated quantities with our team.</p>
              <a href="#rfq-form" className="mt-3 inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-[.12em] text-[#e11d2e]">Request a Quote <ArrowRight size={13} /></a>
            </div>
          </div>
          <div className="border-t border-[#c9d0d5]">
            {faqs.map(([q, a], i) => (
              <div key={q} className="border-b border-[#c9d0d5]">
                <button onClick={() => setActive(active === i ? null : i)} className="flex w-full items-center justify-between gap-4 py-[19px] text-left">
                  <span className={`text-[15.5px] font-semibold ${active === i ? 'text-[#e11d2e]' : 'text-[#081420]'}`}>{q}</span>
                  {active === i ? <X size={17} className="shrink-0 text-[#e11d2e]" /> : <ArrowDownRight size={17} className="shrink-0 text-[#e11d2e]" />}
                </button>
                {active === i && <div className="pb-5 pr-9 text-[13px] leading-[1.7] text-[#647079]">{a}</div>}
              </div>
            ))}
          </div>
        </Wrap>
      </section>

      <section className="border-t border-[#dce2e7] bg-[#f1f5f9] py-[90px]" id="rfq-form">
        <Wrap>
          <div className="mx-auto mb-8 max-w-[760px] text-center">
            <Eyebrow center>Ready to build your collection?</Eyebrow>
            <SectionTitle center>Ready to build your collection?</SectionTitle>
            <Copy className="mx-auto">Send your designs, quantities and target dates. Our team reviews your brief and replies with a sample plan and quotation.</Copy>
          </div>
          <div className="mx-auto max-w-[900px]"><QuoteForm quote defaultProduct="Activewear" /></div>
        </Wrap>
      </section>
    </main>
  );
}

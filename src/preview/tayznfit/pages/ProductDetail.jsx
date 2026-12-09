import React from 'react';
import { useParams } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { PLink } from '../../kit';
import { A, getCategory, products } from '../data';
import { Breadcrumb, Btn, Eyebrow } from '../ui';

const Wrap = ({ children, className = '' }) => <div className={`mx-auto w-[min(1240px,calc(100%-32px))] sm:w-[min(1240px,calc(100%-56px))] ${className}`}>{children}</div>;

function guidanceFor(p) {
  if (p.category === 'gloves') return [
    ['Grip and palm', 'Describe the grip level, palm material and any silicone or latex details the glove needs.'],
    ['Padding and protection', 'Share where padding is needed and how much protection the intended sport requires.'],
    ['Closure and fit', 'Confirm the wrist closure, strap length and size range from youth to adult.'],
  ];
  if (p.category === 'sportswear') return [
    ['Team artwork', 'Send colours, crests, sponsor marks, names and numbers with placement notes.'],
    ['Fabric and ventilation', 'Choose fabric weight and mesh zones that suit the sport and climate.'],
    ['Roster and size run', 'Share the size breakdown per player so production can be planned per style.'],
  ];
  return [
    ['Waistband and rise', 'Specify the rise, waistband height and whether you want a hidden key pocket or drawcord.'],
    ['Fabric weight and stretch', 'Share the activity and feel you want, from sculpting compression to soft, light stretch.'],
    ['Opacity and squat-proofing', 'Ask for a squat test on the sample so the fabric is confirmed before bulk production.'],
    ['Pockets and seams', 'Choose side pockets, gusset shape and flatlock or overlock seams to suit the style.'],
    ['Size range', 'Share your size chart or target range (XS to 4XL) and any petite or tall lengths.'],
    ['Branding placement', 'Mark logo positions, waistband prints, heat-transfer labels and packaging needs.'],
  ];
}

export default function ProductDetail() {
  const { category, slug } = useParams();
  const product = products.find((p) => p.category === category && p.slug === slug) || products.find((p) => p.slug === 'custom-leggings');
  const cat = getCategory(product.category);
  const siblings = products.filter((p) => p.category === product.category && p.slug !== product.slug);
  const hero = product.hero || A('activewear-hero.jpg');
  const quoteTo = `request-a-quote?category=${encodeURIComponent(cat.title)}&product=${encodeURIComponent(product.display)}`;
  const custom = product.category === 'gloves'
    ? ['Palm grip, padding and protection', 'Materials, colours and closure systems', 'Logos, labels, packaging and retail presentation', 'Size grading and sport-specific construction']
    : product.category === 'sportswear'
      ? ['Team colours, artwork, names and numbers', 'Fabric weight, mesh zones and construction', 'Fit, trims, labels and private branding', 'Packaging, size runs and delivery requirements']
      : ['Fit, fabric weight and stretch level', 'Colours, panels, seams and garment details', 'Print, embroidery, labels and packaging', 'Size grading and coordinated collections'];

  return (
    <main className="bg-[#f3f5f7]">
      {/* HERO */}
      <section className="relative flex min-h-[520px] items-center overflow-hidden bg-[#050b11] text-white">
        <img src={hero} alt={`${product.display} collection`} className="absolute inset-0 h-full w-full object-cover object-right" />
        <div className="absolute inset-0" style={{ background: 'linear-gradient(90deg,#050b11 0%,rgba(5,11,17,.92) 30%,rgba(5,11,17,.45) 55%,rgba(5,11,17,0) 80%)' }} />
        <Wrap className="relative z-[2] py-20">
          <div className="max-w-[600px]">
            <Breadcrumb items={[['Home', ''], [cat.name, `products/${cat.id}`], [product.display]]} />
            <Eyebrow>Private Label Manufacturer</Eyebrow>
            <h1 className="tz-display my-5 text-[clamp(46px,6vw,82px)] leading-[.9]">{product.display}</h1>
            <p className="max-w-[520px] leading-[1.7] text-[#c7cfd5]">{product.description}</p>
            <div className="mt-6 flex flex-wrap gap-2">
              {['Custom fit & sizing', 'Fabric and colour options', 'Private label branding'].map((h) => <span key={h} className="border border-white/20 bg-white/[.06] px-3 py-1.5 text-[11px] font-semibold uppercase tracking-[.08em] text-[#e2e8ec]">{h}</span>)}
            </div>
            <div className="mt-7 flex flex-wrap gap-3">
              <Btn to={quoteTo}>Build this collection</Btn>
              <Btn href="#available-products" variant="outline" arrow={false}>Explore products</Btn>
            </div>
          </div>
        </Wrap>
      </section>

      {/* PRODUCTS IN THIS CATEGORY */}
      <section className="bg-white py-20" id="available-products">
        <Wrap>
          <div className="mb-8 grid items-start gap-10 lg:grid-cols-[1fr_.85fr]">
            <div><Eyebrow>{product.display} collection</Eyebrow><h2 className="tz-display mt-3 text-[clamp(34px,4.4vw,56px)] leading-[.95]">Products in this category</h2></div>
            <div className="border border-t-[3px] border-[#dce2e7] border-t-[#e11d2e] bg-[#f8fafc] px-6 py-[22px]">
              <p className="text-[14px] leading-[1.7] text-[#66717b]">Explore this activewear category with your preferred fit, fabric, stretch, colour and branding direction. Share the intended activity and size range so the collection can be developed around your brief.</p>
              <PLink to={`catalogue?collection=${cat.id}&product=${encodeURIComponent(product.title)}`} className="mt-4 inline-flex items-center gap-2 text-[12px] font-extrabold text-[#e11d2e]">View {cat.name.toLowerCase()} products in the catalogue <ArrowRight size={14} /></PLink>
            </div>
          </div>
          <PLink to={`catalogue?collection=${cat.id}`} className="tz-zoom group block w-full max-w-[360px] overflow-hidden border border-[#dce2e7] bg-white shadow-[0_8px_22px_rgba(8,20,32,.06)]">
            <span className="block aspect-[4/3] overflow-hidden bg-[#eef1f4]"><img src={product.image} alt={product.display} className="h-full w-full object-cover object-top" /></span>
            <span className="flex items-center justify-between gap-3 px-5 py-4">
              <span><span className="block text-[16px] font-bold">{product.display}</span><small className="text-[11px] font-semibold uppercase tracking-[.1em] text-[#e11d2e]">Click to view more</small></span>
              <ArrowRight size={17} className="text-[#e11d2e] transition group-hover:translate-x-1" />
            </span>
          </PLink>
        </Wrap>
      </section>

      {/* CUSTOMIZE */}
      <section className="bg-[#081420] py-20 text-white">
        <Wrap>
          <Eyebrow style={{ color: '#ff5260' }}>Made around your brief</Eyebrow>
          <h2 className="tz-display mb-8 mt-3 text-[clamp(34px,4.4vw,56px)] leading-[.95]">What can be customized?</h2>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {custom.map((c, i) => (
              <div key={c} className="border border-white/10 border-t-[3px] border-t-[#e11d2e] bg-white/[.04] p-6">
                <span className="tz-display text-[34px] text-[#e11d2e]">0{i + 1}</span>
                <strong className="mt-2 block text-[15px] leading-snug">{c}</strong>
              </div>
            ))}
          </div>
        </Wrap>
      </section>

      {/* GUIDANCE */}
      <section className="py-20">
        <Wrap>
          <Eyebrow>Build a clear product brief</Eyebrow>
          <h2 className="tz-display mt-3 text-[clamp(34px,4.4vw,56px)] leading-[.95]">Things to consider for {product.display}</h2>
          <p className="mb-8 mt-3 max-w-[640px] text-[15px] text-[#66717b]">Use these points to describe the design, review a sample and confirm the details for your range.</p>
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {guidanceFor(product).map(([t, b], i) => (
              <article key={t} className="border border-[#dce2e7] bg-white p-6 shadow-[0_5px_18px_#0814200b]">
                <span className="text-[12px] font-bold tracking-[.12em] text-[#e11d2e]">0{i + 1}</span>
                <h3 className="tz-display mb-2 mt-2 text-[22px]">{t}</h3>
                <p className="text-[13px] leading-[1.65] text-[#5d6873]">{b}</p>
              </article>
            ))}
          </div>
        </Wrap>
      </section>

      {/* WORKFLOW */}
      <section className="border-y border-[#dce2e7] bg-white py-20">
        <Wrap>
          <Eyebrow>Proposed project workflow</Eyebrow>
          <h2 className="tz-display mt-3 text-[clamp(34px,4.4vw,56px)] leading-[.95]">From Your Brief to an Agreed Order</h2>
          <p className="mb-8 mt-3 max-w-[700px] text-[15px] text-[#66717b]">The exact requirements, sample availability, quotation, and timing are confirmed for each project before production proceeds.</p>
          <ol className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {[['Share your requirements', 'Send references, quantities, sizing, intended use and branding details.'], ['Review and sample', 'Confirm materials, construction, artwork and sample requirements.'], ['Approve specifications', 'Agree the quotation, size run, finishing details and production timeline.'], ['Produce and deliver', 'Production, quality checks, packaging and shipping proceed after approval.']].map(([t, d], i) => (
              <li key={t} className="border-l-[3px] border-[#e11d2e] bg-[#f8fafc] p-6">
                <span className="tz-display text-[30px] text-[#081420]">0{i + 1}</span>
                <h3 className="mb-1.5 mt-1 text-[15px] font-bold">{t}</h3>
                <p className="text-[13px] leading-[1.6] text-[#5d6873]">{d}</p>
              </li>
            ))}
          </ol>
          <PLink to="manufacturing" className="mt-7 inline-flex items-center gap-2 border-b border-[#e11d2e] pb-1.5 text-[11px] font-bold uppercase tracking-[.14em]">See our manufacturing process <ArrowRight size={14} /></PLink>
        </Wrap>
      </section>

      {/* RELATED */}
      <section className="py-20">
        <Wrap>
          <Eyebrow>Keep exploring</Eyebrow>
          <h2 className="tz-display mt-3 text-[clamp(30px,4vw,48px)] leading-[.95]">Browse other {cat.name} categories</h2>
          <p className="mb-7 mt-3 text-[15px] text-[#66717b]">Choose another collection to see its products and customization options.</p>
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {siblings.map((s) => (
              <PLink key={s.slug} to={`products/${s.category}/categories/${s.slug}`} className="flex items-center justify-between gap-2 border border-[#dce2e7] bg-white px-5 py-4 text-[14px] font-bold hover:border-[#e11d2e] hover:text-[#e11d2e]">
                {s.display}<ArrowRight size={16} className="shrink-0 text-[#e11d2e]" />
              </PLink>
            ))}
          </div>
          <PLink to={`products/${cat.id}`} className="mt-7 inline-flex items-center gap-2 border-b border-[#e11d2e] pb-1.5 text-[11px] font-bold uppercase tracking-[.14em]">View all {cat.name} categories <ArrowRight size={15} /></PLink>
        </Wrap>
      </section>
    </main>
  );
}

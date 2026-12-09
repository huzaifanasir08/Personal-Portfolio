import React from 'react';
import { useParams } from 'react-router-dom';
import { ArrowRight, Globe2, Scissors, Tag } from 'lucide-react';
import { PLink } from '../../kit';
import { A, getCategory, products } from '../data';
import { Breadcrumb, Btn, Eyebrow, SectionTitle } from '../ui';

const CWrap = ({ children, className = '' }) => <div className={`mx-auto w-[min(1240px,calc(100%-32px))] sm:w-[min(1240px,calc(100%-56px))] ${className}`}>{children}</div>;

export default function Category({ id: forcedId }) {
  const params = useParams();
  const cat = getCategory(forcedId || params.category) || getCategory('activewear');
  const list = products.filter((p) => p.category === cat.id);
  const isActivewear = cat.id === 'activewear';
  const quoteTo = `request-a-quote?category=${encodeURIComponent(cat.title)}`;

  return (
    <main>
      {isActivewear ? (
        <section className="relative flex min-h-[520px] items-center overflow-hidden bg-[#081420] text-white">
          <img src={A('activewear-hero.jpg')} alt="TayznFIT activewear collection" className="absolute inset-y-0 right-0 h-full w-full object-cover object-[center_25%] md:left-[37%] md:w-[63%]" />
          <div className="absolute inset-0" style={{ background: 'linear-gradient(90deg,#081420 0%,#081420 35%,#081420cc 56%,#08142022)' }} />
          <CWrap className="relative z-[2] py-[75px]">
            <Breadcrumb items={[['Home', ''], [cat.name]]} />
            <div className="mb-5 flex flex-wrap gap-2">
              {[[Globe2, 'Sialkot, Pakistan'], [Tag, 'Private Label OEM / ODM'], [Scissors, 'MOQ: From 30 Pieces / Style']].map(([Icon, l]) => (
                <span key={l} className="inline-flex items-center gap-1.5 rounded-sm border border-white/20 bg-white/[.06] px-2.5 py-1.5 text-[11px] font-semibold text-[#dbe2e7]"><Icon size={13} className="text-[#ff5260]" /> {l}</span>
              ))}
            </div>
            <Eyebrow style={{ color: '#ff5260' }}>Custom product collection</Eyebrow>
            <h1 className="tz-display my-5 max-w-[700px] text-[clamp(46px,6vw,80px)] leading-[.92]">{cat.h1}</h1>
            <p className="max-w-[550px] leading-[1.7] text-[#c7cfd5]">{cat.intro}</p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Btn to={quoteTo}>Request a Quote</Btn>
              <Btn href="#category-products" variant="outline">Explore Activewear Products</Btn>
            </div>
          </CWrap>
        </section>
      ) : (
        <section className="overflow-hidden bg-[linear-gradient(135deg,#07111b_0%,#102132_100%)] pb-16 pt-[58px] text-white">
          <CWrap>
            <div className="max-w-[700px]">
              <Breadcrumb items={[['Home', ''], [cat.name]]} />
              <Eyebrow style={{ color: '#ff5260' }}>Custom product collection</Eyebrow>
              <h1 className="tz-display mb-[18px] mt-3 text-[clamp(42px,5.2vw,68px)] leading-[.98]">{cat.h1}</h1>
              <p className="max-w-[640px] text-[16px] leading-[1.75] text-[#d0d8df]">{cat.intro}</p>
              <div className="mt-[26px] flex flex-wrap gap-3">
                <Btn to={quoteTo}>Request a Quote</Btn>
                <Btn href="#category-products" variant="outline" arrow={false}>View Products</Btn>
              </div>
            </div>
          </CWrap>
        </section>
      )}

      {/* QUICK FACTS */}
      <section className="border-y border-[#20384c] bg-[#081420] text-white">
        <CWrap className="grid grid-cols-2 lg:grid-cols-4">
          {cat.facts.map(([l, v], i) => (
            <div key={l} className={`px-5 py-[22px] ${i < 3 ? 'lg:border-r' : ''} border-[#294154]`}>
              <span className="block text-[10px] font-bold uppercase tracking-[.12em] text-[#ff5260]">{l}</span>
              <strong className="mt-[7px] block text-[14px]">{v}</strong>
            </div>
          ))}
        </CWrap>
      </section>

      {/* PRODUCTS */}
      <section className="bg-white py-[100px]" id="category-products">
        <CWrap>
          <div className="mb-7 grid items-start gap-[52px] lg:grid-cols-[minmax(0,1fr)_minmax(320px,.82fr)]">
            <div>
              <Eyebrow>{cat.name} collection</Eyebrow>
              <SectionTitle className="mb-0">Explore {cat.name} Products</SectionTitle>
            </div>
            <div className="border border-t-[3px] border-[#dce2e7] border-t-[#e11d2e] bg-[#f8fafc] px-6 py-[22px] shadow-[0_8px_20px_rgba(8,20,32,.05)]">
              <p className="text-[14px] leading-[1.7] text-[#66717b]">{cat.description}</p>
              <PLink to={`catalogue?collection=${cat.id}`} className="mt-4 inline-flex items-center gap-2 text-[12px] font-extrabold text-[#e11d2e] hover:text-[#081420]">View {cat.name.toLowerCase()} products in the catalogue <ArrowRight size={15} /></PLink>
            </div>
          </div>
          <div className="mt-7 grid gap-[22px] sm:grid-cols-2 lg:grid-cols-3">
            {list.map((p, i) => (
              <article key={p.slug} className="tz-zoom min-w-0 overflow-hidden border border-[#dce2e7] bg-white shadow-[0_5px_18px_#0814200b]">
                <PLink to={`catalogue?collection=${cat.id}&product=${encodeURIComponent(p.title)}`} className="block aspect-[640/440] overflow-hidden bg-[#eef1f4]">
                  <img src={p.image} alt={p.display} className="h-full w-full object-cover object-top" />
                </PLink>
                <div className="p-5">
                  <h3 className="tz-display mb-[9px] text-[23px] leading-[1.15]"><PLink to={`products/${cat.id}/categories/${p.slug}`}>{p.display}</PLink></h3>
                  <p className="mb-[7px] text-[10px] font-bold uppercase tracking-[.1em] text-[#e11d2e]">Style code: {cat.id.slice(0, 3).toUpperCase()}-{String(i + 1).padStart(2, '0')}</p>
                  <p className="text-[13px] leading-[1.65] text-[#5d6873]">{p.description}</p>
                  <div className="mt-[18px] flex flex-wrap gap-2">
                    <PLink to={`products/${cat.id}/categories/${p.slug}`} className="inline-flex min-h-[38px] items-center gap-[7px] border border-[#cbd5e1] bg-white px-[13px] text-[10px] font-bold uppercase tracking-[.07em] text-[#081420] transition hover:border-[#e11d2e] hover:bg-[#e11d2e] hover:text-white">Explore category <ArrowRight size={14} /></PLink>
                    <PLink to={`request-a-quote?category=${encodeURIComponent(cat.title)}&product=${encodeURIComponent(p.display)}`} className="inline-flex min-h-[38px] items-center border border-[#e11d2e] bg-[#e11d2e] px-[13px] text-[10px] font-bold uppercase tracking-[.07em] text-white hover:bg-[#b7122a]">Request Quote</PLink>
                  </div>
                </div>
              </article>
            ))}
          </div>
          <PLink to={`catalogue?collection=${cat.id}`} className="mt-7 flex items-center justify-between gap-6 border border-[#29445b] bg-[linear-gradient(105deg,#081420,#172b40)] px-7 py-6 text-white transition hover:-translate-y-[3px] hover:border-[#e11d2e]">
            <span>
              <Eyebrow style={{ color: '#ff5260', marginBottom: 7 }}>Full {cat.name} catalogue</Eyebrow>
              <strong className="block text-[clamp(18px,2.2vw,26px)] leading-[1.15]">Click to view more {cat.name.toLowerCase()} products</strong>
              <small className="mt-2 block text-[13px] text-[#b9c5cf]">Open the dedicated catalogue and browse the complete collection.</small>
            </span>
            <ArrowRight size={22} />
          </PLink>
        </CWrap>
      </section>

      {/* RELATED */}
      <section className="bg-[#f3f5f7] py-[80px]">
        <CWrap>
          <Eyebrow>Explore more</Eyebrow>
          <SectionTitle>Other Product Collections</SectionTitle>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {cat.related.map((r) => (
              <PLink key={r} to={`products/${r}`} className="flex items-center justify-between gap-3.5 border border-[#dce2e7] bg-white px-[22px] py-5 font-bold text-[#081420] hover:border-[#e11d2e]">
                <span>{getCategory(r).name}</span><ArrowRight size={17} className="text-[#e11d2e]" />
              </PLink>
            ))}
          </div>
        </CWrap>
      </section>

      {/* FAQ */}
      <section className="bg-white py-[90px]">
        <CWrap className="grid gap-10 lg:grid-cols-[.8fr_1.2fr]">
          <div><Eyebrow>Frequently asked questions</Eyebrow><SectionTitle>{cat.name} Questions</SectionTitle></div>
          <div className="border-t border-[#dce2e7]">
            {cat.faqs.map(([q, a], i) => (
              <details key={q} open={i === 0} className="border-b border-[#dce2e7]">
                <summary className="flex items-center justify-between gap-4 py-[18px] text-[15px] font-bold text-[#081420]">{q}<span className="tz-plus text-[22px] font-normal text-[#e11d2e] transition">+</span></summary>
                <p className="pb-5 pr-8 text-[14px] leading-[1.7] text-[#5d6873]">{a}</p>
              </details>
            ))}
          </div>
        </CWrap>
      </section>

      {/* FINAL CTA */}
      <section className="bg-[#081420] py-[52px] text-white">
        <CWrap className="flex flex-col items-start justify-between gap-7 lg:flex-row lg:items-center">
          <div>
            <Eyebrow style={{ color: '#ff5260' }}>Start a project</Eyebrow>
            <h2 className="tz-display mb-2.5 mt-2 max-w-[700px] text-[clamp(30px,4vw,46px)] leading-[1.05]">Tell Us About Your {cat.name} Requirements</h2>
            <p className="text-[14px] leading-[1.65] text-[#cbd3da]">Share your product styles, quantities, sizing, materials, artwork, and branding needs.</p>
          </div>
          <Btn to={quoteTo}>Request a Quote</Btn>
        </CWrap>
      </section>
    </main>
  );
}

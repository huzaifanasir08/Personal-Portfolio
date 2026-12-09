import React from 'react';
import { Check } from 'lucide-react';
import { A, categories } from '../data';
import { Btn, Copy, CtaBand, Eyebrow, Faq, SectionTitle, Wrap } from '../ui';

function PageHero({ eyebrow, title, copy, image, primary }) {
  return (
    <section className="relative flex min-h-[440px] items-center overflow-hidden bg-[#081420] text-white">
      <img src={image} alt="" className="absolute inset-y-0 right-0 h-full w-full object-cover object-[center_20%] md:left-[37%] md:w-[63%]" />
      <div className="absolute inset-0" style={{ background: 'linear-gradient(90deg,#081420 0%,#081420 35%,#081420cc 56%,#08142022)' }} />
      <Wrap className="relative z-[2] py-[75px]">
        <Eyebrow style={{ letterSpacing: '.12em' }}>{eyebrow}</Eyebrow>
        <h1 className="tz-display my-5 max-w-[760px] text-[clamp(42px,5.6vw,74px)] leading-[.92]">{title}</h1>
        <p className="max-w-[560px] leading-[1.7] text-[#c7cfd5]">{copy}</p>
        <div className="mt-6 flex flex-wrap gap-3"><Btn to="request-a-quote">{primary}</Btn><Btn to="catalogue" variant="outline">View Catalogue</Btn></div>
      </Wrap>
    </section>
  );
}

const Card = ({ n, title, text }) => (
  <div className="rounded border border-t-[3px] border-[#dce2e7] border-t-[#e11d2e] bg-white p-6">
    {n && <div className="tz-display mb-2 text-[26px] leading-none text-[#e11d2e]">{n}</div>}
    <h3 className="tz-display mb-2 text-[20px]">{title}</h3>
    <p className="text-[13px] leading-[1.6] text-[#55626d]">{text}</p>
  </div>
);

export function PrivateLabel() {
  return (
    <main>
      <PageHero eyebrow="Custom & Private Label" title="Custom & Private Label Sportswear, Activewear & Gloves Manufacturing" copy="Put your brand on products made to your design. Tell us what you want to sell, and we manage sampling, branding, production and shipping from Sialkot, Pakistan." image={A('og.jpg')} primary="Start a Private Label Project" />
      <section className="bg-white py-[90px]">
        <Wrap>
          <Eyebrow>Clear Division of Roles</Eyebrow>
          <SectionTitle>What you decide, what we handle</SectionTitle>
          <div className="mt-8 grid gap-5 md:grid-cols-2">
            {[['Your Decisions', 'You decide', ['Products and styles to sell', 'Colours, fabric direction and fit', 'Logo, labels and packaging look', 'Quantities and target delivery date']],
              ['Our Execution', 'We handle', ['Tech pack and specification', 'Sampling and size grading', 'Production checked against your sample', 'Export packing and shipping documents']]].map(([e, t, list], i) => (
              <div key={t} className={`p-8 ${i ? 'bg-[#081420] text-white' : 'border border-[#dce2e7] bg-[#f8fafc]'}`}>
                <span className="text-[11px] font-bold uppercase tracking-[.17em] text-[#e11d2e]">{e}</span>
                <h3 className="tz-display mb-4 mt-2 text-[34px]">{t}</h3>
                <ul className="grid gap-3">{list.map((l) => <li key={l} className="flex items-center gap-3 text-[14px]"><Check size={16} className="text-[#e11d2e]" />{l}</li>)}</ul>
              </div>
            ))}
          </div>
        </Wrap>
      </section>
      <section className="border-y border-[#dce2e7] bg-[#f8fafc] py-[90px]">
        <Wrap>
          <Eyebrow>Branding &amp; Customization</Eyebrow>
          <SectionTitle>Your brand, down to the details</SectionTitle>
          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {[['Labels inside the product', 'Woven or printed neck labels and care labels.'], ['Your logo on the product', 'Embroidery, screen print, heat transfer or sublimation.'], ['Tags and packaging', 'Hangtags, polybags and branded boxes.'], ['Fabric, colour and fit', 'Matched to your references and size chart.'], ['Samples first', 'Approve a physical sample before bulk.']].map(([t, d]) => <Card key={t} title={t} text={d} />)}
          </div>
        </Wrap>
      </section>
      <section className="bg-white py-[90px]">
        <Wrap>
          <Eyebrow>Choose Your Route</Eyebrow>
          <SectionTitle>Pick your starting point</SectionTitle>
          <div className="mt-8 grid gap-5 md:grid-cols-3">
            {[['Starting a brand?', 'Launch a first capsule from 30 pieces per style, with design support if you do not have a final concept yet.'], ['Gym, club or team?', 'Coordinated training wear, kits and gloves in your colours, with names and numbers.'], ['Wholesaler or importer?', 'Repeatable styles with consistent sizing, labelling and export packing.']].map(([t, d]) => <Card key={t} title={t} text={d} />)}
          </div>
        </Wrap>
      </section>
      <section className="border-y border-[#dce2e7] bg-[#f8fafc] py-[90px]">
        <Wrap className="text-center">
          <Eyebrow center>Product Focus</Eyebrow>
          <SectionTitle center>What can you put under your brand?</SectionTitle>
          <div className="mt-8 grid gap-5 text-left md:grid-cols-3">
            {categories.map((c) => (
              <div key={c.id} className="overflow-hidden border border-[#dce2e7] bg-white">
                <img src={c.image} alt={c.title} className="aspect-[4/3] w-full object-cover" style={{ objectPosition: c.position }} />
                <div className="p-5"><h3 className="tz-display text-[22px]">{c.id === 'sportswear' ? 'Teamwear' : c.name}</h3><p className="mt-1 text-[13px] text-[#55626d]">{c.text}</p></div>
              </div>
            ))}
          </div>
        </Wrap>
      </section>
      <CtaBand eyebrow="Private label" title="Ready to launch products under your own brand?" copy="Tell us what you want to sell, your quantities and your branding, and we will prepare a sample plan." primary={['Start a Private Label Project', 'request-a-quote']} secondary={['Contact TayznFIT', 'contact']} />
    </main>
  );
}

export function About() {
  return (
    <main>
      <PageHero eyebrow="About Us" title="Custom & Private Label Sportswear, Activewear & Gloves Manufacturing" copy="TayznFIT is part of Tayzn Global, based in Sialkot, Pakistan. We help brands, clubs and distributors develop sportswear, activewear and gloves under their own label." image={A('hero-2.jpg')} primary="Request a Production Quote" />
      <section className="bg-white py-[90px]">
        <Wrap className="text-center">
          <Eyebrow center>Company Overview</Eyebrow>
          <h2 className="tz-display mb-4 mt-2.5 text-[clamp(28px,3.4vw,42px)] leading-[1.05]">Who we are</h2>
          <Copy className="mx-auto max-w-[860px]">TayznFIT coordinates product development, sampling and production through partner manufacturing units in Sialkot, a city known worldwide for sports goods. One team manages your order from first design to export shipment.</Copy>
        </Wrap>
      </section>
      <section className="border-y border-[#dce2e7] bg-[#f8fafc] py-[90px]">
        <Wrap>
          <Eyebrow>Operational Commitments</Eyebrow>
          <h2 className="tz-display mb-6 mt-2.5 text-[clamp(28px,3.4vw,42px)] leading-[1.05]">What you can expect from us</h2>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {[['Sample first, bulk second', 'Bulk production starts only after you approve the sample.'], ['Clear timelines', 'Sampling 7 to 10 working days, bulk 3 to 4 weeks.'], ['Review before dispatch', 'Orders are checked against your approved sample.'], ['Low MOQ', 'From 30 pieces per style.'], ['Clear communication', 'Direct English communication with milestone updates.'], ['Private label support', 'Labels, hangtags, logos and packaging handled for you.']].map(([t, d], i) => <Card key={t} n={`0${i + 1}`} title={t} text={d} />)}
          </div>
        </Wrap>
      </section>
      <Faq items={[['Where are you based?', 'Sialkot, Punjab, Pakistan.'], ['Who do you work with?', 'Brands, teams, gyms, schools, retailers and wholesalers.'], ['What is your MOQ?', 'From 30 pieces per style.']]} eyebrow="FAQ" title="Frequently asked questions" copy="Quick answers about TayznFIT and how we work." />
      <CtaBand eyebrow="Start Your Project" title="Need a private label sportswear partner in Pakistan?" copy="Share your brief and we will reply with a sample plan and quotation." primary={['Request a Production Quote', 'request-a-quote']} secondary={['Contact TayznFIT', 'contact']} />
    </main>
  );
}

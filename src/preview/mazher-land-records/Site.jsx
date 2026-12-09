import React, { useCallback, useEffect, useRef, useState } from 'react';
import { useDemoToast } from '../kit';
import { CONTACT, content } from './data';
import { Btn, Icon, MapIllustration, PreviewStyles, SectionHead, toUrduDigits } from './ui';

const FONT = {
  ur: "'Noto Nastaliq Urdu', 'Jameel Noori Nastaleeq', serif",
  en: "'Poppins', system-ui, -apple-system, 'Segoe UI', sans-serif",
};
const telHref = `tel:${CONTACT.phoneIntl}`;
const container = 'w-full max-w-[1160px] mx-auto px-5';

function Num({ children, className = '' }) {
  return (
    <bdi dir="ltr" className={`mz-num ${className}`}>
      {children}
    </bdi>
  );
}

/* ------------------------------------------------------------------ Header */
function Header({ t, ur, onNav, onToggleLang, onCall }) {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const go = (id) => (e) => {
    setOpen(false);
    onNav(id)(e);
  };

  return (
    <header
      className={`sticky top-0 z-50 bg-[#063d1f] text-white transition-shadow duration-300 ${
        scrolled ? 'shadow-[0_6px_24px_rgba(4,42,21,0.35)]' : ''
      }`}
    >
      <div className={`${container} h-[76px] flex items-center gap-5 relative`}>
        <a href="#home" onClick={go('home')} className="flex items-center gap-3 min-w-0">
          <span className="grid place-items-center w-10 h-10 min-[421px]:w-11 min-[421px]:h-11 rounded-xl bg-[#f6c90e] text-[#063d1f]">
            <Icon name="fard" size={22} />
          </span>
          <span className="flex flex-col min-w-0">
            <strong className={ur ? 'text-[1.15rem] leading-[1.7]' : 'text-[1.08rem] leading-[1.4]'}>{t.name}</strong>
            <small className={`text-[0.78rem] opacity-80 whitespace-nowrap hidden min-[421px]:block ${ur ? 'leading-[1.8]' : 'leading-[1.4]'}`}>
              {t.role}
            </small>
          </span>
        </a>

        <nav
          aria-label="Main"
          className={`lg:flex lg:items-center lg:gap-1 lg:ms-auto lg:static lg:p-0 lg:bg-transparent lg:border-0 lg:shadow-none lg:opacity-100 lg:visible lg:translate-y-0 lg:flex-row
            absolute top-[76px] inset-x-0 flex flex-col items-stretch gap-0.5 px-5 pt-3 pb-5 bg-[#063d1f] border-t border-white/10 shadow-[0_16px_30px_rgba(4,42,21,0.35)]
            transition-all duration-300 ${open ? 'opacity-100 visible translate-y-0' : 'opacity-0 invisible -translate-y-2'}`}
        >
          {t.nav.map((item) => (
            <a
              key={item.id}
              href={`#${item.id}`}
              onClick={go(item.id)}
              className="px-3 py-2.5 lg:py-1.5 rounded-lg font-semibold text-[1.05rem] lg:text-[0.95rem] text-white/90 hover:bg-white/10 hover:text-[#f6c90e] transition-colors"
            >
              {item.label}
            </a>
          ))}
          <Btn size="sm" ur={ur} href={telHref} onClick={(e) => { setOpen(false); onCall(e); }} className="mt-2.5 lg:mt-0 lg:ms-2">
            <Icon name="phone" size={18} />
            {t.cta.call}
          </Btn>
        </nav>

        <div className="flex items-center gap-2 ms-auto lg:ms-0">
          <button
            type="button"
            onClick={onToggleLang}
            lang={ur ? 'en' : 'ur'}
            style={{ fontFamily: ur ? FONT.en : FONT.ur }}
            className={`inline-flex items-center gap-1.5 rounded-full border-[1.5px] border-white/40 px-3.5 text-[0.9rem] font-semibold text-white hover:bg-white/10 hover:border-[#f6c90e] transition-colors ${
              ur ? 'py-1.5 leading-[1.5]' : 'pt-0.5 pb-1.5 leading-[1.9]'
            }`}
          >
            <Icon name="globe" size={18} />
            {t.switchTo}
          </button>
          <button
            type="button"
            className="lg:hidden grid place-items-center w-11 h-11 rounded-[10px] text-white hover:bg-white/10"
            aria-expanded={open}
            aria-label={t.menu}
            onClick={() => setOpen((o) => !o)}
          >
            <Icon name={open ? 'close' : 'menu'} size={24} />
          </button>
        </div>
      </div>
    </header>
  );
}

/* -------------------------------------------------------------------- Hero */
function Hero({ t, ur, onNav, onCall, onWhatsApp }) {
  return (
    <section
      id="home"
      className="relative overflow-hidden text-white pt-12 pb-16 md:pt-[72px] md:pb-24"
      style={{
        background:
          'radial-gradient(ellipse at 15% 20%, rgba(246,201,14,0.18), transparent 55%), radial-gradient(ellipse at 85% 90%, rgba(27,148,72,0.45), transparent 60%), linear-gradient(160deg, #0a5a2c 0%, #063d1f 55%, #042a15 100%)',
      }}
    >
      <div className="mz-deco absolute -end-10 top-7 flex gap-1.5 opacity-[0.12] pointer-events-none" aria-hidden="true">
        <span className="mz-chev" />
        <span className="mz-chev opacity-75" />
        <span className="mz-chev opacity-50" />
      </div>

      <div className={`${container} relative grid md:grid-cols-[1.25fr_1fr] gap-10 md:gap-14 items-center`}>
        <div className="mz-reveal">
          <p className="inline-flex items-center gap-2 px-4 py-1 rounded-full bg-white/10 border border-white/20 text-[#f6c90e] font-semibold text-[0.92rem]">
            <Icon name="pin" size={18} />
            {t.hero.eyebrow}
          </p>
          <h1
            className={`mz-h1 mt-[18px] mb-3.5 text-white ${
              ur ? 'text-[clamp(1.8rem,3.8vw,2.9rem)]' : 'text-[clamp(2rem,4.4vw,3.3rem)]'
            }`}
          >
            {t.hero.title}
          </h1>
          <p className="max-w-[560px] text-[1.1rem] text-white/85">{t.hero.lead}</p>

          <div className="flex flex-wrap gap-3.5 mt-[30px]">
            <Btn ur={ur} href={telHref} onClick={onCall}>
              <Icon name="phone" size={20} />
              {t.cta.call}
            </Btn>
            <Btn ur={ur} variant="outline" href="#contact" onClick={onWhatsApp}>
              <Icon name="chat" size={20} />
              {t.cta.whatsapp}
            </Btn>
          </div>

          <ul className="flex flex-wrap gap-x-[22px] gap-y-2.5 mt-[30px]">
            {t.hero.badges.map((b) => (
              <li key={b} className="inline-flex items-center gap-2 text-[0.92rem] text-white/85">
                <span className="grid place-items-center w-5 h-5 rounded-full bg-[#f6c90e] text-[#042a15]">
                  <Icon name="check" size={13} strokeWidth={3} />
                </span>
                {b}
              </li>
            ))}
          </ul>
        </div>

        <aside className="mz-reveal bg-[#042a15] border-2 border-[#f6c90e]/50 rounded-[22px] px-[18px] pb-[18px] shadow-[0_30px_60px_rgba(0,0,0,0.35)]" aria-label={t.glance.title}>
          <div
            className={`-mx-5 -mt-0.5 mb-4 px-5 pt-1.5 pb-2.5 rounded-t-[22px] rounded-b-[14px] text-[#042a15] text-center font-bold ${
              ur ? 'text-[1.7rem] leading-[2]' : 'text-[1.55rem]'
            }`}
            style={{ background: 'linear-gradient(180deg, #ffd93a, #dcaa00)' }}
          >
            {t.glance.title}
          </div>
          <ul className="grid grid-cols-1 min-[421px]:grid-cols-2 gap-2">
            {t.services.items.map((s) => (
              <li key={s.id} className={s.featured ? 'min-[421px]:col-span-2' : ''}>
                <a
                  href="#services"
                  onClick={onNav('services')}
                  className={`block h-full rounded-[10px] bg-[#eef5b8] border-2 border-[#0f7a3b] text-[#063d1f] font-bold text-center transition hover:-translate-y-0.5 hover:bg-[#f7fbcf] ${
                    s.featured ? 'text-[1.08rem]' : 'text-[0.9rem]'
                  } ${ur ? 'px-2.5 pt-0.5 pb-2' : 'px-3 py-1.5'}`}
                >
                  {s.title}
                </a>
              </li>
            ))}
          </ul>
          <a
            href={telHref}
            onClick={onCall}
            className="flex items-center justify-between flex-wrap gap-x-3 gap-y-1 mt-4 px-4 py-2.5 rounded-xl bg-white/[0.06] border border-dashed border-[#f6c90e]/40"
          >
            <span className="text-[#f6c90e] font-bold text-[1.05rem]">{t.name}</span>
            <Num className="text-[1.45rem] text-white">{CONTACT.phoneDisplay}</Num>
          </a>
        </aside>
      </div>
    </section>
  );
}

/* ---------------------------------------------------------------- Services */
function Services({ t }) {
  const s = t.services;
  return (
    <section id="services" className="scroll-mt-[76px] py-16 md:py-[88px]">
      <div className={container}>
        <SectionHead kicker={s.kicker} title={s.title} lead={s.lead} />
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {s.items.map((item) => (
            <article
              key={item.id}
              className={`mz-reveal mz-card-bar group relative px-6 py-[26px] rounded-[18px] shadow-[0_2px_10px_rgba(6,61,31,0.07)] transition duration-300 hover:-translate-y-1 hover:shadow-[0_14px_34px_rgba(6,61,31,0.13)] ${
                item.featured
                  ? 'lg:col-span-2 border-2 border-[#0f7a3b] bg-[linear-gradient(160deg,#fcfadf,#eef5b8)]'
                  : 'bg-white border border-[#d9e7d8] hover:border-[#1b9448]'
              }`}
            >
              <span
                className={`grid place-items-center w-[54px] h-[54px] rounded-[14px] mb-3.5 ${
                  item.featured ? 'bg-[#0a5a2c] text-[#f6c90e]' : 'bg-[#e2f2e3] text-[#0f7a3b]'
                }`}
              >
                <Icon name={item.id} size={26} />
              </span>
              <h3 className="text-[1.2rem] text-[#063d1f] mb-1.5">{item.title}</h3>
              <p className="text-[#4b6155] text-[0.97rem]">{item.desc}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ----------------------------------------------------------------- Process */
function Process({ t, ur }) {
  const p = t.process;
  return (
    <section id="process" className="scroll-mt-[76px] py-16 md:py-[88px] text-white bg-[linear-gradient(160deg,#0a5a2c,#042a15)]">
      <div className={container}>
        <SectionHead kicker={p.kicker} title={p.title} light />
        <ol className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {p.steps.map((step, i) => (
            <li key={step.title} className="mz-reveal relative p-[26px] rounded-[18px] bg-white/[0.06] border border-white/[0.12]">
              <span
                className={`grid place-items-center w-12 h-12 rounded-full bg-[#f6c90e] text-[#042a15] font-bold mb-3.5 ${
                  ur ? 'text-[1.3rem] leading-none pb-1.5' : 'text-[1.25rem] mz-num'
                }`}
              >
                {ur ? toUrduDigits(i + 1) : i + 1}
              </span>
              <h3 className="text-[1.2rem] text-white mb-1">{step.title}</h3>
              <p className="text-white/80 text-[0.97rem]">{step.desc}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

/* --------------------------------------------------------------- Documents */
function Documents({ t }) {
  const d = t.documents;
  return (
    <section id="documents" className="scroll-mt-[76px] py-16 md:py-[88px]">
      <div className={container}>
        <SectionHead kicker={d.kicker} title={d.title} />
        <div className="grid md:grid-cols-2 gap-[22px]">
          {d.groups.map((g, i) => (
            <div key={g.title} className="mz-reveal p-7 rounded-[18px] bg-white border border-[#d9e7d8] shadow-[0_2px_10px_rgba(6,61,31,0.07)]">
              <h3 className="flex items-center gap-2.5 text-[1.25rem] text-[#063d1f] pb-3 mb-3 border-b border-dashed border-[#d9e7d8]">
                <span className="text-[#0f7a3b]">
                  <Icon name={i === 0 ? 'fard' : 'eregistry'} size={22} />
                </span>
                {g.title}
              </h3>
              <ul>
                {g.items.map((item) => (
                  <li key={item} className="flex items-start gap-2.5 py-[5px]">
                    <span className="text-[#1b9448] mt-1.5">
                      <Icon name="check" size={18} strokeWidth={2.5} />
                    </span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <p className="mz-reveal flex items-start gap-3 mt-[22px] px-5 py-3.5 rounded-xl bg-[#fff8d6] border border-[#f6c90e]/60 text-[#5c4a00] text-[0.97rem]">
          <span className="text-[#dcaa00] mt-1">
            <Icon name="info" size={20} />
          </span>
          {d.note}
        </p>
      </div>
    </section>
  );
}

/* --------------------------------------------------------------------- FAQ */
function Faq({ t }) {
  const f = t.faq;
  const [openSet, setOpenSet] = useState(() => new Set([0]));
  const toggle = (i) =>
    setOpenSet((prev) => {
      const next = new Set(prev);
      if (next.has(i)) next.delete(i);
      else next.add(i);
      return next;
    });

  return (
    <section id="faq" className="scroll-mt-[76px] py-16 md:py-[88px] bg-[#f1f8ef]">
      <div className="w-full max-w-[860px] mx-auto px-5">
        <SectionHead kicker={f.kicker} title={f.title} />
        <div className="grid gap-3">
          {f.items.map((item, i) => {
            const open = openSet.has(i);
            return (
              <div key={item.q} className="mz-reveal rounded-xl bg-white border border-[#d9e7d8] shadow-[0_2px_10px_rgba(6,61,31,0.07)] overflow-hidden">
                <button
                  type="button"
                  onClick={() => toggle(i)}
                  aria-expanded={open}
                  className={`w-full flex items-center justify-between gap-4 px-[22px] py-4 text-start font-bold text-[1.08rem] text-[#063d1f] hover:bg-[#f1f8ef] transition-colors ${
                    open ? 'border-b border-[#d9e7d8]' : ''
                  }`}
                >
                  <span>{item.q}</span>
                  <span className={`text-[#0f7a3b] transition-transform duration-300 ${open ? 'rotate-180' : ''}`}>
                    <Icon name="chevron" size={20} />
                  </span>
                </button>
                {open && <p className="px-[22px] pt-3.5 pb-[18px] text-[#4b6155]">{item.a}</p>}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

/* ----------------------------------------------------------------- Contact */
function ContactCard({ icon, wa, label, children, ...rest }) {
  return (
    <a
      className="mz-reveal flex items-center gap-4 px-5 py-[18px] rounded-[18px] bg-white border border-[#d9e7d8] shadow-[0_2px_10px_rgba(6,61,31,0.07)] transition duration-300 hover:-translate-y-[3px] hover:border-[#1b9448] hover:shadow-[0_14px_34px_rgba(6,61,31,0.13)]"
      {...rest}
    >
      <span className={`grid place-items-center w-[52px] h-[52px] rounded-[14px] shrink-0 ${wa ? 'bg-[#1fa855] text-white' : 'bg-[#0a5a2c] text-[#f6c90e]'}`}>
        <Icon name={icon} size={24} />
      </span>
      <span className="flex flex-col min-w-0">
        <small className="text-[#4b6155] text-[0.85rem]">{label}</small>
        {children}
      </span>
    </a>
  );
}

function Contact({ t, ur, onCall, onWhatsApp, onMap }) {
  const c = t.contact;
  return (
    <section id="contact" className="scroll-mt-[76px] py-16 md:py-[88px]">
      <div className={container}>
        <SectionHead kicker={c.kicker} title={c.title} lead={c.lead} />
        <div className="grid lg:grid-cols-[1fr_1.3fr] gap-6 items-stretch">
          <div className="grid gap-3.5 content-start">
            <ContactCard icon="phone" label={c.phone} href={telHref} onClick={onCall}>
              <Num className="text-[1.3rem] text-[#063d1f]">{CONTACT.phoneDisplay}</Num>
            </ContactCard>
            <ContactCard icon="chat" wa label={c.whatsapp} href="#contact" onClick={onWhatsApp}>
              <Num className="text-[1.3rem] text-[#063d1f]">{CONTACT.phoneDisplay}</Num>
            </ContactCard>
            <ContactCard icon="pin" label={c.address} href="#contact" onClick={onMap}>
              <strong className="text-[#063d1f] text-[1.02rem]">{c.addressText}</strong>
            </ContactCard>
          </div>

          <div className="mz-reveal relative min-h-[340px] rounded-[18px] overflow-hidden border border-[#d9e7d8] bg-[#e2f2e3] shadow-[0_2px_10px_rgba(6,61,31,0.07)]">
            <MapIllustration t={t} ur={ur} />
            <div className="absolute top-3 right-3 flex flex-col rounded-lg bg-white shadow-md overflow-hidden text-[#4b6155]" dir="ltr">
              <button type="button" onClick={onMap} className="grid place-items-center w-9 h-9 hover:bg-[#f1f8ef] border-b border-[#e5e9e2]" aria-label="Zoom in">
                <Icon name="plus" size={18} />
              </button>
              <button type="button" onClick={onMap} className="grid place-items-center w-9 h-9 hover:bg-[#f1f8ef]" aria-label="Zoom out">
                <Icon name="minus" size={18} />
              </button>
            </div>
            <span className="absolute top-3 left-3 rounded-full bg-white/90 px-3 text-[0.75rem] font-semibold text-[#4b6155] shadow-sm">{c.mapNote}</span>
            <Btn size="sm" variant="green" ur={ur} href="#contact" onClick={onMap} className="absolute bottom-3.5 start-3.5 shadow-[0_14px_34px_rgba(6,61,31,0.13)]">
              <Icon name="pin" size={18} />
              {t.cta.directions}
            </Btn>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ Footer */
function Footer({ t, ur, onNav, onCall }) {
  return (
    <footer className="bg-[#042a15] text-white/75">
      <div className="bg-[#0a5a2c] text-white">
        <div className={`${container} flex flex-wrap items-center justify-between gap-x-6 gap-y-2 py-4 text-[1.1rem]`}>
          <span className="inline-flex items-center gap-2.5">
            <span className="text-[#f6c90e]"><Icon name="pin" size={20} /></span>
            {t.contact.addressText}
          </span>
          <a href={telHref} onClick={onCall} className="inline-flex items-center gap-2.5">
            <span className="text-[#f6c90e]"><Icon name="phone" size={20} /></span>
            <Num className="text-[1.3rem]">{CONTACT.phoneDisplay}</Num>
          </a>
        </div>
      </div>
      <div className={`${container} pt-9 pb-28 text-center`}>
        <div className="flex flex-col gap-0.5">
          <strong className="text-white text-[1.3rem]">{t.name}</strong>
          <span>{t.role} · {t.role2}</span>
        </div>
        <nav aria-label="Footer" className="flex flex-wrap justify-center gap-x-[18px] gap-y-1 my-4">
          {t.nav.map((item) => (
            <a key={item.id} href={`#${item.id}`} onClick={onNav(item.id)} className="hover:text-[#f6c90e] transition-colors">
              {item.label}
            </a>
          ))}
        </nav>
        <p className="max-w-[720px] mx-auto mb-2.5 text-[0.85rem] text-white/55">{t.footer.disclaimer}</p>
        <p className="text-[0.85rem] text-white/50">
          © <bdi className="mz-num font-normal">2026</bdi> {t.name}
          {ur ? '۔' : '.'} {t.footer.rights}
        </p>
      </div>
    </footer>
  );
}

/* -------------------------------------------------------- Floating buttons */
function FloatingActions({ t, onCall, onWhatsApp }) {
  // Raised above the preview dock (original sits at bottom: 18px).
  return (
    <div className="fixed bottom-[92px] right-[18px] z-40 flex flex-col gap-3" dir="ltr">
      <a
        href="#contact"
        onClick={onWhatsApp}
        aria-label={t.floating.whatsapp}
        title={t.floating.whatsapp}
        className="grid place-items-center w-14 h-14 rounded-full bg-[#1fa855] text-white shadow-[0_10px_24px_rgba(0,0,0,0.25)] transition-transform duration-300 hover:scale-[1.08]"
      >
        <Icon name="chat" size={26} />
      </a>
      <a
        href={telHref}
        onClick={onCall}
        aria-label={t.floating.call}
        title={t.floating.call}
        className="grid place-items-center w-14 h-14 rounded-full bg-[#063d1f] text-[#f6c90e] border-2 border-[#f6c90e] shadow-[0_10px_24px_rgba(0,0,0,0.25)] transition-transform duration-300 hover:scale-[1.08]"
      >
        <Icon name="phone" size={24} />
      </a>
    </div>
  );
}

/* -------------------------------------------------------------------- Page */
export default function Site({ initialLang = 'ur', section = '' }) {
  const [lang, setLang] = useState(initialLang);
  const t = content[lang];
  const ur = lang === 'ur';
  const rootRef = useRef(null);
  const toast = useDemoToast();

  useEffect(() => setLang(initialLang), [initialLang]);

  // Scroll-reveal, re-run when the language changes (new nodes).
  useEffect(() => {
    const root = rootRef.current;
    if (!root) return undefined;
    const els = root.querySelectorAll('.mz-reveal:not(.in)');
    if (!('IntersectionObserver' in window)) {
      els.forEach((el) => el.classList.add('in'));
      return undefined;
    }
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add('in');
            io.unobserve(e.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, [lang]);

  // Deep link (e.g. /services): jump to the section after the shell's scroll reset and font load.
  useEffect(() => {
    if (!section) return undefined;
    const jump = () => document.getElementById(section)?.scrollIntoView({ block: 'start' });
    const timer = setTimeout(jump, 60);
    let cancelled = false;
    document.fonts?.ready?.then(() => !cancelled && setTimeout(jump, 30));
    return () => {
      cancelled = true;
      clearTimeout(timer);
    };
  }, [section]);

  const onNav = useCallback(
    (id) => (e) => {
      e.preventDefault();
      if (id === 'home') window.scrollTo({ top: 0, behavior: 'smooth' });
      else document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    },
    []
  );

  const demo = (msg) => (e) => {
    e.preventDefault();
    toast(msg, 'info');
  };
  const onCall = demo(t.toast.call);
  const onWhatsApp = demo(t.toast.whatsapp);
  const onMap = demo(t.toast.map);

  return (
    <div
      ref={rootRef}
      dir={t.dir}
      lang={lang}
      data-lang={lang}
      style={{ fontFamily: FONT[lang] }}
      className="mz-root min-h-screen bg-[#f7faf3] text-[#0f2418] overflow-x-clip"
    >
      <PreviewStyles />
      <Header t={t} ur={ur} onNav={onNav} onCall={onCall} onToggleLang={() => setLang((l) => (l === 'ur' ? 'en' : 'ur'))} />
      <main>
        <Hero t={t} ur={ur} onNav={onNav} onCall={onCall} onWhatsApp={onWhatsApp} />
        <Services t={t} />
        <Process t={t} ur={ur} />
        <Documents t={t} />
        <Faq key={lang} t={t} />
        <Contact t={t} ur={ur} onCall={onCall} onWhatsApp={onWhatsApp} onMap={onMap} />
      </main>
      <Footer t={t} ur={ur} onNav={onNav} onCall={onCall} />
      <FloatingActions t={t} onCall={onCall} onWhatsApp={onWhatsApp} />
    </div>
  );
}

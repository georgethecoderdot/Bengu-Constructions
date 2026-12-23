import Icon from './Icon.jsx';
import { asset, phone, displayPhone, whatsapp, quoteLink } from '../data/site.js';

function SectionHead({ data }) {
  return <div className="mb-10 max-w-3xl lg:mb-14"><p className="kicker">{data.kicker}</p><h2 className="section-title">{data.title}</h2>{data.description && <p className="lead mt-4">{data.description}</p>}</div>;
}
export function Hero({ copy }) {
  const { hero } = copy;
  return <section id="home" className="hero relative isolate overflow-hidden border-b border-white/10">
    <div aria-hidden="true" className="hero-grid absolute inset-0 -z-10" />
    <div className="shell grid items-center gap-12 py-16 sm:py-24 lg:min-h-[640px] lg:grid-cols-[1.15fr_.85fr] lg:gap-10 lg:py-24">
      <div>
        <div className="flex items-center gap-3"><span className="h-px w-8 shrink-0 bg-gold"/><p className="kicker">{hero.kicker}</p></div>
        <h1 className="mt-6 text-[clamp(2.5rem,5vw,4.35rem)] leading-[1.08] font-extrabold tracking-[-.045em] text-white">{hero.prefix}<span className="text-gold">{hero.accent}</span><br/>{hero.second}</h1>
        <p className="lead mt-6 max-w-xl text-base sm:text-lg">{hero.description}</p>
        <div className="mt-8 flex flex-wrap gap-3"><a className="btn btn-gold" href="#contact">{hero.quote}<Icon name="arrow"/></a><a className="btn btn-outline" href={whatsapp} target="_blank" rel="noopener noreferrer">{hero.contact}</a></div>
        <p className="mt-8 flex items-center gap-2 text-sm text-stone-400"><Icon name="pin" className="size-4 text-gold"/>{copy.area}</p>
      </div>
      <div className="relative mx-auto w-full max-w-[500px] p-5 sm:p-8 lg:mx-0">
        <div aria-hidden="true" className="absolute inset-0 border border-gold/25"/><div aria-hidden="true" className="absolute top-0 left-0 size-12 border-t-2 border-l-2 border-gold"/><div aria-hidden="true" className="absolute right-0 bottom-0 size-12 border-r-2 border-b-2 border-gold"/>
        <img src={asset('images/logo.webp')} width="471" height="340" alt="BENGU CONSTRUCTIONS" className="mx-auto w-full mix-blend-screen" fetchPriority="high"/>
        <p className="mt-2 border-t border-gold/25 pt-5 text-center text-lg font-semibold italic tracking-wide text-gold">{copy.slogan}</p>
      </div>
    </div>
  </section>;
}
const serviceIcons = ['tiles','bath','layers','brick','drop','house'];
export function Services({ copy }) {
  return <section id="services" className="section-space"><div className="shell"><SectionHead data={copy.services}/><div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
    {copy.services.items.map((service,i) => <article key={service.number} className="group relative flex min-h-56 flex-col border border-white/10 bg-panel p-7 transition hover:-translate-y-1 hover:border-gold/55 motion-reduce:transform-none"><div className="flex items-center justify-between gap-3"><span className="grid size-12 place-items-center border border-gold/30 bg-gold/5 text-gold"><Icon name={serviceIcons[i]} className="size-7"/></span><span className="text-[11px] font-semibold tracking-[.13em] text-gold">{service.number}</span></div><h3 className="mt-5 text-xl font-bold text-white">{service.title}</h3><p className="mt-2 text-sm leading-7 text-stone-400">{service.description}</p></article>)}
  </div></div></section>;
}
export function About({ copy }) {
  const { about } = copy;
  return <section id="about" className="section-space border-y border-white/10 bg-panel/70"><div className="shell grid items-center gap-10 lg:grid-cols-2 lg:gap-20"><div><p className="kicker">{about.kicker}</p><h2 className="section-title">{about.title}</h2><p className="lead mt-5">{about.description}</p><ul className="mt-7 grid gap-4">{about.features.map(feature => <li key={feature} className="flex items-start gap-3 text-sm text-stone-200 sm:text-base"><span className="grid size-6 shrink-0 place-items-center border border-gold/35 text-gold"><Icon name="check" className="size-4"/></span>{feature}</li>)}</ul></div><aside className="statement relative overflow-hidden border border-gold/35 p-8 sm:p-12"><div aria-hidden="true" className="mb-7 h-1 w-12 bg-gold"/><p className="max-w-md text-3xl leading-tight font-bold text-gold-light sm:text-4xl">{about.statement}</p><p className="lead mt-5">{about.detail}</p><a href="#contact" className="mt-7 inline-flex items-center gap-2 text-sm font-bold text-gold hover:text-white">{copy.hero.quote}<Icon name="arrow"/></a></aside></div></section>;
}
export function Process({ copy }) {
  return <section id="process" className="section-space"><div className="shell"><SectionHead data={copy.process}/><ol className="grid gap-7 md:grid-cols-3">{copy.process.items.map(step => <li key={step.number} className="border-t-2 border-gold pt-6"><span className="text-4xl font-light tracking-tight text-gold">{step.number}</span><h3 className="mt-4 text-xl font-bold text-white">{step.title}</h3><p className="mt-2 text-sm leading-7 text-stone-400">{step.description}</p></li>)}</ol></div></section>;
}
export function Contact({ copy }) {
  const { contact } = copy;
  return <section id="contact" className="section-space contact-gradient border-t border-gold/15"><div className="shell grid items-center gap-10 lg:grid-cols-[1.1fr_.9fr] lg:gap-20"><div><p className="kicker">{contact.kicker}</p><h2 className="section-title">{contact.title}</h2><p className="lead mt-5">{contact.description}</p><p className="mt-6 flex items-center gap-2 text-sm text-stone-400"><Icon name="pin" className="size-4 text-gold"/>{copy.area}</p></div><div className="border border-gold/25 bg-ink p-7 sm:p-9"><p className="kicker">BENGU CONSTRUCTIONS</p><p className="mt-4 text-sm text-stone-400">{contact.phoneLabel}</p><a href={`tel:${phone}`} className="mt-2 flex items-center gap-3 text-[clamp(1.35rem,4vw,2rem)] font-bold text-gold-light hover:text-white"><Icon name="phone" className="size-6 shrink-0"/>{displayPhone}</a><a href={quoteLink(copy.whatsappMessage)} target="_blank" rel="noopener noreferrer" className="btn btn-gold mt-6"><Icon name="message"/>{contact.button}</a><p className="mt-5 text-xs text-stone-400">{contact.note}</p></div></div></section>;
}
export function Footer({ copy, year }) {
  return (
    <>
      <footer className="border-t border-gold/20 bg-ink py-8 pb-24 text-sm text-stone-400 lg:pb-8">
        <div className="shell flex flex-col items-center gap-6 text-center lg:flex-row lg:justify-between lg:pr-36 lg:text-left">

          <div className="flex flex-col gap-1">
            <p className="font-bold tracking-wide text-gold">
              BENGU CONSTRUCTIONS
            </p>

            <p className="text-xs">
              © {year} BENGU CONSTRUCTIONS. {copy.footer.rights}
            </p>
          </div>

          <p className="text-xs leading-relaxed">
            {copy.footer.tagline}
          </p>

          <div className="flex shrink-0 items-center justify-center gap-1.5 text-xs">
            <span>Made with</span>

            <svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 24 24"
              fill="currentColor"
              className="size-4 text-red-500"
              role="img"
              aria-label="love"
            >
              <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
            </svg>

            <span>by</span>

            <span className="font-semibold text-gold">
              Diakos
            </span>
          </div>

        </div>
      </footer>

      <a
        className="fixed right-4 bottom-4 z-30 flex min-h-12 items-center gap-2 rounded-full bg-[#1f9d59] px-4 text-sm font-bold text-white shadow-xl transition hover:bg-[#167c46] sm:right-6 sm:bottom-6"
        href={whatsapp}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="WhatsApp"
      >
        <Icon name="message" className="size-6" />
        <span className="hidden sm:inline">WhatsApp</span>
      </a>
    </>
  );
}

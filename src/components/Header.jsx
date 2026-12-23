import { useEffect, useRef, useState } from 'react';
import Icon from './Icon.jsx';
import { asset, languagePath, phone } from '../data/site.js';

export default function Header({ lang, copy }) {
  const [open, setOpen] = useState(false);
  const toggle = useRef(null);
  const otherLang = lang === 'el' ? 'en' : 'el';
  useEffect(() => {
    if (!open) return;
    function onKey(event) {
      if (event.key === 'Escape') { setOpen(false); toggle.current?.focus(); }
    }
    function onResize() { if (window.innerWidth >= 1024) setOpen(false); }
    window.addEventListener('keydown', onKey);
    window.addEventListener('resize', onResize);
    return () => { window.removeEventListener('keydown', onKey); window.removeEventListener('resize', onResize); };
  }, [open]);
  return <header className="sticky top-0 z-40 border-b border-white/10 bg-ink/95 backdrop-blur-xl">
    <div className="shell flex h-20 items-center justify-between gap-4 lg:h-24">
      <a href="#home" aria-label="BENGU CONSTRUCTIONS" className="shrink-0" onClick={() => setOpen(false)}>
        <img src={asset('images/logo.webp')} alt="BENGU CONSTRUCTIONS" width="471" height="340" className="h-[62px] w-auto object-contain mix-blend-screen lg:h-[76px]" />
      </a>
      <nav aria-label={copy.menu} className="hidden items-center gap-6 lg:flex">
        {copy.nav.map(item => <a key={item.id} href={`#${item.id}`} className="text-[12px] font-semibold tracking-wide text-stone-300 transition hover:text-gold">{item.label}</a>)}
      </nav>
      <div className="flex items-center gap-2 sm:gap-3">
        <a href={`tel:${phone}`} aria-label={copy.phone} className="grid size-10 place-items-center border border-white/15 text-gold transition hover:border-gold sm:size-11"><Icon name="phone"/></a>
        <a href={languagePath(otherLang)} hrefLang={otherLang} lang={otherLang} aria-label={copy.language} className="grid size-10 place-items-center border border-gold/45 text-xs font-bold text-gold transition hover:bg-gold hover:text-ink sm:size-11">{otherLang === 'en' ? 'EN' : 'ΕΛ'}</a>
        <button ref={toggle} type="button" className="grid size-10 place-items-center border border-white/15 text-white lg:hidden" aria-expanded={open} aria-controls="mobile-nav" aria-label={open ? copy.close : copy.menu} onClick={() => setOpen(v => !v)}><Icon name={open ? 'close' : 'menu'}/></button>
      </div>
    </div>
    <nav id="mobile-nav" aria-label={copy.menu} hidden={!open} className="border-t border-white/10 bg-ink lg:hidden">
      <div className="shell grid py-3">{copy.nav.map(item => <a key={item.id} href={`#${item.id}`} onClick={() => setOpen(false)} className="border-b border-white/10 py-4 text-sm font-semibold text-stone-200 last:border-0 hover:text-gold">{item.label}</a>)}</div>
    </nav>
  </header>;
}

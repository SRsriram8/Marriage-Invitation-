import { useEffect, useState } from 'react';
import { useLanguage } from '../context/LanguageContext';
import { NAV_ITEMS } from '../data/weddingData';
import { LanguageToggle } from './Ornaments';

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const { t } = useLanguage();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-30 transition-all duration-500 ${
        scrolled ? 'bg-primary/90 shadow-elegant backdrop-blur-md' : 'bg-transparent'
      }`}
    >
      <nav className="mx-auto flex max-w-5xl items-center justify-between px-5 py-3.5">
        <a
          href="#home"
          className="font-display text-lg tracking-[0.18em] text-accent"
          onClick={() => setMenuOpen(false)}
        >
          V &amp; S
        </a>
        <ul className="hidden items-center gap-7 md:flex">
          {NAV_ITEMS.map((item, idx) => (
            <li key={item.href}>
              <a
                href={item.href}
                className="story-link text-[0.6rem] uppercase tracking-[0.22em] text-ivory/75 transition-colors hover:text-accent"
              >
                {t.nav[idx] ?? item.label}
              </a>
            </li>
          ))}
        </ul>
        <div className="flex items-center gap-3">
          <LanguageToggle />
          <button
            type="button"
            aria-label={menuOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((prev) => !prev)}
            className="flex h-9 w-9 items-center justify-center rounded-sm border border-accent/50 text-accent md:hidden"
          >
            <span className="text-sm">{menuOpen ? '✕' : '☰'}</span>
          </button>
        </div>
      </nav>
      <div
        className={`overflow-hidden bg-primary/95 backdrop-blur-md transition-[max-height] duration-500 md:hidden ${
          menuOpen ? 'max-h-96' : 'max-h-0'
        }`}
      >
        <ul className="space-y-1 px-5 pb-5">
          {NAV_ITEMS.map((item, idx) => (
            <li key={item.href}>
              <a
                href={item.href}
                onClick={() => setMenuOpen(false)}
                className="block border-b border-accent/15 py-3 text-[0.65rem] uppercase tracking-[0.22em] text-ivory/80"
              >
                {t.nav[idx] ?? item.label}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </header>
  );
}

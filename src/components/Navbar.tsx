import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { ASSETS, buildWhatsAppUrl } from '../data/storeData';

const NAV_LINKS = [
  { label: 'Instagram', href: '#instagram' },
  { label: 'Coleção', href: '#colecao' },
  { label: 'Sobre', href: '#sobre' },
  { label: 'Localização', href: '#localizacao' },
] as const;

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header
      className={`sticky top-0 z-30 h-16 bg-black border-b transition-[border-color,box-shadow] duration-300 ${
        scrolled
          ? 'border-white/15 shadow-[0_8px_28px_rgba(0,0,0,0.45)]'
          : 'border-white/10'
      }`}
    >
      <div className="mx-auto flex h-full max-w-[1280px] items-center justify-between gap-3 sm:gap-8 px-4 sm:px-8">
        {/* Zone 1: Store Monogram + Thin Multimarcas Wordmark */}
        <a
          href="#inicio"
          aria-label="MeM Multimarcas — Início"
          className="group inline-flex min-w-0 items-center gap-2 sm:gap-2.5 text-white whitespace-nowrap shrink-0 touch-press hover:opacity-90 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
        >
          <img
            src={ASSETS.logo}
            alt="Logo da MeM Multimarcas, loja de moda masculina em Itaipava, Itapemirim - ES"
            className="h-6 sm:h-7 w-auto object-contain shrink-0 transition-transform duration-300 group-hover:scale-[1.03]"
          />
          <span className="font-brand-thin text-[22px] sm:text-[26px] leading-none text-white">
            Multimarcas
          </span>
        </a>

        {/* Zone 2: 4 clean single-line navigation links with sliding red underline */}
        <nav
          aria-label="Navegação principal"
          className="hidden md:flex items-center gap-8 text-sm font-medium text-zinc-300"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="relative whitespace-nowrap shrink-0 py-1.5 text-zinc-300 transition-colors duration-200 hover:text-white after:content-[''] after:absolute after:left-0 after:bottom-0 after:h-[2px] after:w-full after:bg-[#DC2626] after:origin-left after:scale-x-0 after:transition-transform after:duration-250 after:ease-out hover:after:scale-x-100 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: Single primary action (Desktop CTA / Mobile menu toggle) */}
        <div className="flex items-center shrink-0">
          <a
            href={buildWhatsAppUrl()}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden md:inline-flex items-center justify-center px-5 py-2.5 text-sm font-semibold text-white bg-[#DC2626] hover:bg-[#B91C1C] cta-sheen touch-press whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
          >
            Falar no WhatsApp
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? 'Fechar menu' : 'Abrir menu de navegação'}
            className="md:hidden inline-flex h-11 w-11 items-center justify-center text-white hover:bg-white/10 active:bg-white/15 touch-press focus-visible:outline-2 focus-visible:outline-white"
          >
            <span
              className={`inline-flex transition-transform duration-200 ${
                mobileOpen ? 'rotate-90' : 'rotate-0'
              }`}
            >
              {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </span>
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <div className="md:hidden bg-black border-b border-white/15 px-5 py-5 animate-drawer-in shadow-2xl shadow-black/60">
          <nav aria-label="Navegação mobile" className="flex flex-col gap-1">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="py-3.5 text-base font-medium text-zinc-200 border-b border-white/10 last:border-b-0 hover:text-white active:text-[#DC2626] active:translate-x-1 transition-all duration-150"
              >
                {link.label}
              </a>
            ))}
            <a
              href={buildWhatsAppUrl()}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setMobileOpen(false)}
              className="mt-4 inline-flex h-12 items-center justify-center bg-[#DC2626] px-5 text-sm font-semibold text-white hover:bg-[#B91C1C] cta-sheen touch-press whitespace-nowrap"
            >
              Falar no WhatsApp
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}

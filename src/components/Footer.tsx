import { ArrowUpRight, Instagram } from 'lucide-react';
import { ASSETS, STORE_INFO, buildWhatsAppUrl } from '../data/storeData';
import { Reveal } from './Reveal';

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-black text-zinc-300 border-t border-white/10">
      <div className="mx-auto max-w-[1280px] px-5 sm:px-8 py-14 lg:py-16">
        <Reveal className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-12 border-b border-white/10">
          {/* Brand Summary */}
          <div className="md:col-span-5">
            <a
              href="#inicio"
              aria-label="MeM Multimarcas — Início"
              className="inline-flex items-center gap-3 text-white transition-opacity hover:opacity-90"
            >
              <img
                src={ASSETS.logo}
                alt="Logo da MeM Multimarcas, loja de moda masculina em Itaipava, Itapemirim - ES"
                loading="lazy"
                className="h-8 w-auto object-contain shrink-0"
              />
              <span className="font-brand-thin text-[30px] leading-none text-white">
                Multimarcas
              </span>
            </a>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-zinc-400">
              Loja de moda masculina multimarcas em {STORE_INFO.cityRegion}. Camisas, bermudas tactel e jeans, cuecas boxer, tênis, chinelos Kenner e Reef, bonés, acessórios, mochilas e perfumaria.
            </p>
          </div>

          {/* Navigation Mirror */}
          <div className="md:col-span-3">
            <h2 className="text-xs font-semibold uppercase tracking-wider text-zinc-400">
              Navegação
            </h2>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li>
                <a href="#inicio" className="text-zinc-300 hover:text-white transition-colors">
                  Início
                </a>
              </li>
              <li>
                <a href="#instagram" className="text-zinc-300 hover:text-white transition-colors">
                  Instagram
                </a>
              </li>
              <li>
                <a href="#colecao" className="text-zinc-300 hover:text-white transition-colors">
                  Coleção Masculina
                </a>
              </li>
              <li>
                <a href="#sobre" className="text-zinc-300 hover:text-white transition-colors">
                  Sobre a Loja
                </a>
              </li>
              <li>
                <a href="#localizacao" className="text-zinc-300 hover:text-white transition-colors">
                  Localização em Itaipava
                </a>
              </li>
            </ul>
          </div>

          {/* Contact & Social */}
          <div className="md:col-span-4">
            <h2 className="text-xs font-semibold uppercase tracking-wider text-zinc-400">
              Contato e Redes
            </h2>
            <ul className="mt-4 space-y-3 text-sm">
              <li>
                <a
                  href={buildWhatsAppUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-zinc-300 hover:text-white transition-colors tabular-nums"
                >
                  <span>WhatsApp: {STORE_INFO.whatsappDisplay}</span>
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </li>
              <li>
                <a
                  href={STORE_INFO.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-zinc-300 hover:text-white transition-colors"
                >
                  <Instagram className="h-4 w-4" aria-hidden="true" />
                  <span>{STORE_INFO.instagramHandle}</span>
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </li>
              <li className="text-zinc-400">
                {STORE_INFO.streetAddress} — {STORE_INFO.neighborhood}, {STORE_INFO.city} - {STORE_INFO.state} · CEP {STORE_INFO.zipCode}
              </li>
            </ul>
          </div>
        </Reveal>

        {/* Bottom Bar: Desktop 3 columns (Left Copyright | Center Kolmme Logo with Shake | Right Local SEO)
            Mobile: Kolmme Logo centered above Copyright, Local SEO hidden */}
        <div className="pt-8 flex flex-col items-center gap-4 text-center md:grid md:grid-cols-3 md:items-center md:gap-4 text-xs text-zinc-400">
          {/* Center on Desktop, Top on Mobile */}
          <a
            href="https://kolmme.com.br"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Desenvolvido por Agência Kolmme"
            className="order-1 md:order-2 md:justify-self-center inline-flex items-center opacity-90 transition-opacity duration-150 hover:opacity-100 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
          >
            <img
              src={ASSETS.kolmmeLogo}
              alt="Agência Kolmme"
              loading="lazy"
              className="h-5 w-auto object-contain animate-kolmme-shake"
            />
          </a>

          {/* Left on Desktop, Bottom on Mobile — also redirects to Kolmme */}
          <a
            href="https://kolmme.com.br"
            target="_blank"
            rel="noopener noreferrer"
            className="order-2 md:order-1 md:justify-self-start md:text-left text-zinc-400 hover:text-white transition-colors focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
          >
            © {currentYear} {STORE_INFO.name}. Todos os direitos reservados.
          </a>

          {/* Right on Desktop only (hidden on Mobile) */}
          <p className="hidden md:block md:order-3 md:justify-self-end md:text-right text-zinc-400">
            Moda Masculina · {STORE_INFO.cityRegion}
          </p>
        </div>
      </div>
    </footer>
  );
}

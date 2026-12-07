import { useState, type CSSProperties } from 'react';
import { ArrowDownRight, ArrowUpRight } from 'lucide-react';
import { ASSETS, STORE_INFO, STORE_PILLARS, buildWhatsAppUrl } from '../data/storeData';
import { Reveal } from './Reveal';

export function HeroSection() {
  const [heroImgFailed, setHeroImgFailed] = useState(false);

  return (
    <section id="inicio" className="bg-[#0A0A0B] text-white">
      {/* Full-bleed Campaign Hero */}
      <div className="relative overflow-hidden min-h-[560px] lg:min-h-[680px] flex items-end">
        {!heroImgFailed ? (
          <img
            src={ASSETS.hero}
            alt="Campanha de moda masculina multimarcas da loja MeM Multimarcas em Itaipava, Itapemirim - ES"
            referrerPolicy="no-referrer"
            onError={() => setHeroImgFailed(true)}
            className="absolute inset-0 h-full w-full object-cover object-center hero-ken-burns"
          />
        ) : (
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-br from-[#1A1A1E] via-[#0E0E10] to-[#1F1F24]"
          />
        )}

        {/* Measured multi-stop scrim guaranteeing > 4.5:1 text contrast */}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-[#0A0A0B] via-[#0A0A0B]/65 to-[#0A0A0B]/25"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-[#0A0A0B]/90 via-[#0A0A0B]/45 to-transparent"
        />

        <div className="relative z-10 mx-auto w-full max-w-[1280px] px-5 sm:px-8 pt-20 pb-14 lg:pt-24 lg:pb-20">
          <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-10 lg:gap-12">
            <div className="max-w-2xl">
              <p
                style={{ '--enter-delay': '40ms' } as CSSProperties}
                className="hero-enter text-xs sm:text-sm font-medium tracking-wide text-zinc-300"
              >
                <span>{STORE_INFO.subtitle}</span>
                <span aria-hidden="true" className="mx-2 text-zinc-500">·</span>
                <span>{STORE_INFO.cityRegion}</span>
              </p>

              <h1
                style={{ '--enter-delay': '120ms' } as CSSProperties}
                className="hero-enter mt-4 font-display text-[clamp(2.65rem,5.4vw,4.5rem)] font-extrabold leading-[0.98] tracking-tight text-white"
              >
                Moda Masculina Multimarcas em Itaipava
              </h1>

              <p
                style={{ '--enter-delay': '210ms' } as CSSProperties}
                className="hero-enter mt-5 max-w-xl text-base sm:text-lg leading-relaxed text-zinc-200 tracking-[0.01em]"
              >
                Camisas, bermudas tactel com elastano e jeans, tênis, chinelos Kenner e Reef, bonés, relógios, óculos de sol, mochilas e perfumes masculinos no coração de Itaipava, Itapemirim - ES.
              </p>

              <div
                style={{ '--enter-delay': '290ms' } as CSSProperties}
                className="hero-enter mt-8 flex flex-wrap items-center gap-4 sm:gap-6"
              >
                <a
                  href="#colecao"
                  className="group inline-flex h-12 items-center justify-center gap-2 bg-[#DC2626] px-7 text-sm font-semibold text-white hover:bg-[#B91C1C] cta-sheen touch-press whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                >
                  <span>Ver Coleção Atual</span>
                  <ArrowDownRight
                    className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:translate-y-0.5"
                    aria-hidden="true"
                  />
                </a>

                <a
                  href={buildWhatsAppUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex h-12 items-center gap-2 text-sm font-semibold text-white underline underline-offset-8 decoration-white/40 transition-colors duration-200 hover:decoration-white active:opacity-80 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
                >
                  <span>Atendimento pelo WhatsApp</span>
                  <ArrowUpRight
                    className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    aria-hidden="true"
                  />
                </a>
              </div>
            </div>

            {/* Reinauguração Feature Poster — Right side of Hero H1 */}
            <a
              href="https://www.instagram.com/p/DgnCxU6o8Hg/"
              target="_blank"
              rel="noopener noreferrer"
              title="Os 100 primeiros pagam R$ 1 na bermuda! Reinauguração da MeM Multimarcas com chopp liberado, picolé e coffee break"
              style={{ '--enter-delay': '340ms' } as CSSProperties}
              className="hero-enter group relative mx-auto lg:mx-0 block w-full max-w-[320px] lg:w-[340px] xl:w-[360px] shrink-0 border border-white/20 bg-black shadow-2xl shadow-black/70 overflow-hidden touch-press transition-[transform,border-color,box-shadow] duration-300 ease-out hover:-translate-y-1 hover:border-white/40 hover:shadow-[0_20px_45px_-15px_rgba(220,38,38,0.35)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
            >
              <div className="relative aspect-square w-full overflow-hidden bg-black">
                <img
                  src={ASSETS.reinauguracaoPoster}
                  alt="Os 100 primeiros pagam R$ 1 na bermuda! Reinauguração da MeM Multimarcas com chopp liberado, picolé e coffee break"
                  className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.04]"
                />

                {/* Hover brief description overlay */}
                <div className="pointer-events-none absolute inset-0 flex flex-col justify-end bg-gradient-to-t from-black/95 via-black/75 to-black/10 p-5 opacity-0 translate-y-2 transition-all duration-300 ease-out group-hover:opacity-100 group-hover:translate-y-0 group-focus-visible:opacity-100 group-focus-visible:translate-y-0">
                  <p className="text-xs sm:text-sm font-medium leading-relaxed text-white">
                    Os 100 primeiros pagam R$ 1 na bermuda! Reinauguração da MeM Multimarcas com chopp liberado, picolé e coffee break.
                  </p>
                  <span className="mt-2.5 inline-flex items-center gap-1 text-xs font-semibold text-[#DC2626]">
                    <span>Ver post no Instagram</span>
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </span>
                </div>
              </div>

              {/* Subtle mobile caption bar (since touch devices don't hover) */}
              <div className="lg:hidden border-t border-white/15 bg-black/90 px-4 py-3 flex items-center justify-between gap-2 text-xs text-zinc-200">
                <span className="font-medium">Reinauguração · 12/12 às 10h</span>
                <span className="inline-flex items-center gap-1 font-semibold text-white shrink-0">
                  <span>Instagram</span>
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </span>
              </div>
            </a>
          </div>
        </div>
      </div>

      {/* Full-width Architectural Pillar Strip below Hero */}
      <div className="border-t border-white/10 bg-[#0F0F12]">
        <div className="mx-auto max-w-[1280px] px-5 sm:px-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 divide-y sm:divide-y-0 sm:divide-x divide-white/10">
            {STORE_PILLARS.map((pillar, idx) => (
              <Reveal
                key={pillar.index}
                delay={idx * 65}
                className="group py-7 sm:px-6 first:sm:pl-0 last:sm:pr-0 transition-colors duration-200 hover:bg-white/[0.02]"
              >
                <p className="text-xs font-medium text-zinc-400 group-hover:text-[#DC2626] transition-colors duration-200 tabular-nums">
                  {pillar.index}.
                </p>
                <h2 className="mt-2 text-base font-semibold text-white">{pillar.title}</h2>
                <p className="mt-1.5 text-sm leading-relaxed text-zinc-400">{pillar.detail}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

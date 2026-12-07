import { useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { ASSETS, STORE_INFO, buildWhatsAppUrl } from '../data/storeData';
import { Reveal } from './Reveal';

const BRAND_COMMITMENTS = [
  {
    number: '01',
    title: 'Moda Masculina Completa no Litoral Sul',
    description:
      'Reunimos em Itaipava tudo o que o homem precisa em um só lugar: camisas, bermudas tactel com elastano e jeans, cuecas boxer, tênis, chinelos Kenner e Reef, bonés, acessórios e perfumes.',
  },
  {
    number: '02',
    title: 'Curadoria Multimarcas de Confiança',
    description:
      'Cada peça e acessório passa pela nossa seleção focada em qualidade, caimento atual e durabilidade — do visual leve de litoral ao look casual alinhado.',
  },
  {
    number: '03',
    title: 'Atendimento Próximo e Direto',
    description:
      'Seja provando pessoalmente na nossa loja em Itaipava ou consultando numerações e modelos no WhatsApp, ajudamos você a montar o visual completo do seu jeito.',
  },
] as const;

export function AboutSection() {
  const [imgFailed, setImgFailed] = useState(false);

  return (
    <section id="sobre" className="bg-white py-20 lg:py-28 border-y border-[#E4E4DE]">
      <div className="mx-auto max-w-[1280px] px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-stretch">
          {/* Editorial Store Visual */}
          <Reveal variant="scale" className="lg:col-span-6 flex min-w-0">
            <div className="group relative w-full min-h-[340px] lg:min-h-full overflow-hidden bg-[#ECECE8] border border-[#E4E4DE]">
              {!imgFailed ? (
                <img
                  src={ASSETS.storeInterior}
                  alt="Interior da loja de moda masculina MeM Multimarcas em Itaipava, Itapemirim - ES com camisas, bermudas, calçados e acessórios"
                  referrerPolicy="no-referrer"
                  loading="lazy"
                  onError={() => setImgFailed(true)}
                  className="h-full w-full object-cover object-left transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                />
              ) : (
                <div className="flex h-full w-full flex-col items-center justify-center bg-[#18181B] p-10 text-center text-white">
                  <span className="font-display text-4xl font-bold">{STORE_INFO.name}</span>
                  <span className="mt-2 text-sm text-zinc-400">{STORE_INFO.cityRegion}</span>
                </div>
              )}
            </div>
          </Reveal>

          {/* Brand Story & Local SEO Narrative */}
          <div className="lg:col-span-6 flex flex-col justify-between py-1">
            <div>
              <Reveal>
                <p className="text-xs font-semibold text-[#52525B]">
                  <span>Sobre a Loja</span>
                  <span aria-hidden="true" className="mx-2 text-[#A1A1AA]">·</span>
                  <span>{STORE_INFO.cityRegion}</span>
                </p>

                <h2 className="mt-3 font-display text-4xl sm:text-5xl font-bold leading-[1.02] tracking-tight text-[#111113]">
                  A referência em moda masculina multimarcas em Itaipava
                </h2>

                <p className="mt-5 text-base leading-relaxed text-[#3F3F46]">
                  A <strong>{STORE_INFO.name}</strong> nasceu para oferecer moda masculina completa em <strong>Itaipava, Itapemirim - ES</strong>. Do look casual de camisas e bermudas aos tênis, chinelos <strong>Kenner e Reef</strong>, relógios, óculos de sol, mochilas e perfumaria, nossa curadoria reúne estilo, conforto e praticidade no dia a dia.
                </p>
              </Reveal>

              <div className="mt-8 divide-y divide-[#ECECE8] border-t border-[#ECECE8]">
                {BRAND_COMMITMENTS.map((item, idx) => (
                  <Reveal
                    key={item.number}
                    delay={70 + idx * 65}
                    className="py-5 flex gap-4 sm:gap-6"
                  >
                    <span className="text-xs font-semibold text-[#DC2626] tabular-nums pt-1 shrink-0">
                      {item.number}.
                    </span>
                    <div>
                      <h3 className="text-base font-semibold text-[#111113]">{item.title}</h3>
                      <p className="mt-1.5 text-sm leading-relaxed text-[#52525B]">
                        {item.description}
                      </p>
                    </div>
                  </Reveal>
                ))}
              </div>
            </div>

            <Reveal delay={220} className="mt-6 pt-2 flex flex-wrap items-center gap-6">
              <a
                href="#localizacao"
                className="inline-flex h-12 items-center justify-center bg-[#111113] px-7 text-sm font-semibold text-white hover:bg-[#27272A] cta-sheen touch-press whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#111113]"
              >
                Como Chegar na Loja
              </a>
              <a
                href={buildWhatsAppUrl('Olá! Quero saber mais sobre a loja MeM Multimarcas em Itaipava.')}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex h-12 items-center gap-1.5 text-sm font-semibold text-[#111113] underline underline-offset-8 decoration-[#A1A1AA] hover:decoration-[#111113] transition-colors active:opacity-75 whitespace-nowrap shrink-0"
              >
                <span>Falar com a equipe</span>
                <ArrowUpRight
                  className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  aria-hidden="true"
                />
              </a>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}

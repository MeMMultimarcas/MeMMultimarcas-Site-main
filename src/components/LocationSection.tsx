import { ArrowUpRight, Clock, Instagram, MapPin, Phone } from 'lucide-react';
import { STORE_INFO, buildWhatsAppUrl } from '../data/storeData';
import { Reveal } from './Reveal';

export function LocationSection() {
  return (
    <section id="localizacao" className="bg-[#F6F6F4] py-20 lg:py-28">
      <div className="mx-auto max-w-[1280px] px-5 sm:px-8">
        <Reveal className="max-w-2xl pb-10">
          <p className="text-xs font-semibold text-[#52525B]">
            <span>Onde Estamos</span>
            <span aria-hidden="true" className="mx-2 text-[#A1A1AA]">·</span>
            <span>Visite Nossa Loja Física</span>
          </p>
          <h2 className="mt-2 font-display text-4xl sm:text-5xl font-bold leading-[1.02] tracking-tight text-[#111113]">
            Localização em Itaipava, Itapemirim - ES
          </h2>
          <p className="mt-3 text-base leading-relaxed text-[#52525B]">
            Venha conhecer de perto a coleção masculina da {STORE_INFO.name} em Itaipava. Atendemos clientes de todo o município de Itapemirim, Itaoca, Marataízes e litoral sul do Espírito Santo.
          </p>
        </Reveal>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* Structured Local SEO Details Card */}
          <Reveal className="lg:col-span-5 flex min-w-0">
            <div className="w-full min-w-0 bg-white border border-[#E4E4DE] p-6 sm:p-9 flex flex-col justify-between transition-[box-shadow,border-color] duration-300 hover:border-[#D4D4CE] hover:shadow-[0_14px_30px_-18px_rgba(17,17,19,0.18)]">
              <div className="space-y-6">
                <div>
                  <h3 className="text-xs font-semibold text-[#52525B]">
                    Endereço e Região
                  </h3>
                  <address className="mt-2.5 not-italic text-base font-medium text-[#111113] leading-relaxed">
                    {STORE_INFO.name}
                    <br />
                    {STORE_INFO.streetAddress} — {STORE_INFO.neighborhood}, {STORE_INFO.city} - {STORE_INFO.state}
                    <br />
                    <span className="text-sm font-normal text-[#52525B] tabular-nums">
                      CEP {STORE_INFO.zipCode} · Litoral Sul Capixaba
                    </span>
                  </address>
                </div>

                <div className="border-t border-[#ECECE8] pt-6">
                  <h3 className="text-xs font-semibold text-[#52525B] flex items-center gap-2">
                    <Clock className="h-3.5 w-3.5 text-[#111113]" aria-hidden="true" />
                    <span>Horário de Atendimento</span>
                  </h3>
                  <dl className="mt-3 space-y-2 text-sm">
                    {STORE_INFO.hours.map((entry) => (
                      <div key={entry.days} className="flex items-center justify-between gap-4">
                        <dt className="text-[#52525B]">{entry.days}</dt>
                        <dd className="font-medium text-[#111113] tabular-nums">{entry.time}</dd>
                      </div>
                    ))}
                  </dl>
                </div>

                <div className="border-t border-[#ECECE8] pt-6">
                  <h3 className="text-xs font-semibold text-[#52525B]">
                    Canais Diretos
                  </h3>
                  <div className="mt-3 space-y-2.5 text-sm">
                    <a
                      href={buildWhatsAppUrl('Olá! Gostaria de receber a localização exata da MeM Multimarcas em Itaipava.')}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group flex items-center gap-2.5 font-medium text-[#111113] hover:text-[#DC2626] transition-colors"
                    >
                      <Phone className="h-4 w-4 text-[#52525B] group-hover:text-[#DC2626] transition-colors shrink-0" aria-hidden="true" />
                      <span className="tabular-nums">WhatsApp: {STORE_INFO.whatsappDisplay}</span>
                    </a>
                    <a
                      href={STORE_INFO.instagramUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group flex items-center gap-2.5 font-medium text-[#111113] hover:text-[#DC2626] transition-colors"
                    >
                      <Instagram className="h-4 w-4 text-[#52525B] group-hover:text-[#DC2626] transition-colors shrink-0" aria-hidden="true" />
                      <span>Instagram: {STORE_INFO.instagramHandle}</span>
                    </a>
                  </div>
                </div>

                <div className="border-t border-[#ECECE8] pt-6">
                  <p className="text-xs leading-relaxed text-[#52525B]">
                    <span className="font-semibold text-[#111113]">Região atendida:</span>{' '}
                    {STORE_INFO.serviceAreas.join(' · ')}
                  </p>
                </div>
              </div>

              <div className="mt-8 pt-6 border-t border-[#ECECE8] flex flex-col sm:flex-row gap-3">
                <a
                  href={STORE_INFO.mapsQueryUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex h-12 flex-1 items-center justify-center gap-2 bg-[#111113] px-5 text-sm font-semibold text-white hover:bg-[#27272A] cta-sheen touch-press whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#111113]"
                >
                  <MapPin className="h-4 w-4 transition-transform duration-200 group-hover:-translate-y-0.5" aria-hidden="true" />
                  <span>Abrir no Google Maps</span>
                </a>
                <a
                  href={buildWhatsAppUrl('Olá! Pode me enviar a localização da MeM Multimarcas em Itaipava?')}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex h-12 flex-1 items-center justify-center gap-2 border border-[#111113] bg-white px-5 text-sm font-semibold text-[#111113] hover:bg-[#ECECE8] touch-press whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#111113]"
                >
                  <span>Pedir Rota no Whats</span>
                  <ArrowUpRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden="true" />
                </a>
              </div>
            </div>
          </Reveal>

          {/* Embedded Map of Av. Itapemirim, 429 - Itaipava, Itapemirim - ES */}
          <Reveal delay={100} variant="scale" className="lg:col-span-7 flex min-w-0">
            <div className="flex w-full min-w-0 flex-col bg-white border border-[#E4E4DE] overflow-hidden min-h-[380px] lg:min-h-[520px]">
              <iframe
                title="Mapa de localização da MeM Multimarcas — Av. Itapemirim, 429 - Itaipava, Itapemirim - ES"
                src={STORE_INFO.mapsEmbedUrl}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="h-full w-full flex-1 min-h-[380px] border-0 grayscale-[20%] contrast-[1.02] transition-[filter] duration-500 hover:grayscale-0"
                allowFullScreen
              />
              <div className="border-t border-[#ECECE8] bg-white px-5 py-3.5 flex flex-wrap items-center justify-between gap-3 text-xs text-[#52525B]">
                <span>{STORE_INFO.fullAddress}</span>
                <a
                  href={STORE_INFO.mapsQueryUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group font-semibold text-[#111113] hover:text-[#DC2626] transition-colors inline-flex items-center gap-1 whitespace-nowrap"
                >
                  <span>Ver mapa ampliado</span>
                  <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden="true" />
                </a>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

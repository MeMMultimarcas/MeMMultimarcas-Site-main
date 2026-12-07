import { useState } from 'react';
import { Plus } from 'lucide-react';
import { FAQ_ITEMS } from '../data/storeData';
import { Reveal } from './Reveal';

export function FaqSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section
      aria-labelledby="faq-heading"
      className="bg-[#F6F6F4] pt-20 pb-4 lg:pt-24 lg:pb-6"
    >
      <div className="mx-auto max-w-[1280px] px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-14 items-start border-b border-[#DEDED8] pb-16">
          <Reveal className="lg:col-span-4">
            <p className="text-xs font-semibold text-[#52525B]">
              Dúvidas Frequentes
            </p>
            <h2
              id="faq-heading"
              className="mt-2 font-display text-3xl sm:text-4xl font-bold leading-[1.04] tracking-tight text-[#111113]"
            >
              Perguntas sobre a loja
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[#52525B]">
              Informações rápidas sobre nossa linha masculina, marcas e atendimento em Itaipava.
            </p>
          </Reveal>

          <div className="lg:col-span-8 divide-y divide-[#DEDED8] border-t border-[#DEDED8]">
            {FAQ_ITEMS.map((item, idx) => {
              const isOpen = openIndex === idx;
              return (
                <Reveal key={item.question} delay={idx * 55} className="py-5">
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenIndex(isOpen ? null : idx)}
                    className="group flex w-full items-center justify-between gap-4 text-left touch-press focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#111113]"
                  >
                    <span className="text-base font-semibold text-[#111113] group-hover:text-[#DC2626] transition-colors duration-200">
                      {item.question}
                    </span>
                    <span
                      aria-hidden="true"
                      className={`inline-flex h-8 w-8 shrink-0 items-center justify-center border transition-all duration-250 ${
                        isOpen
                          ? 'border-[#111113] bg-[#111113] text-white'
                          : 'border-[#D4D4CE] bg-white text-[#111113] group-hover:border-[#111113]'
                      }`}
                    >
                      <Plus
                        className={`h-3.5 w-3.5 transition-transform duration-250 ease-out ${
                          isOpen ? 'rotate-45' : 'rotate-0'
                        }`}
                      />
                    </span>
                  </button>

                  {/* Smooth GPU-friendly grid-row height transition */}
                  <div
                    className={`grid transition-[grid-template-rows,opacity] duration-300 ease-out ${
                      isOpen ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'
                    }`}
                  >
                    <div className="overflow-hidden">
                      <p className="pt-3 pr-10 text-sm leading-relaxed text-[#52525B]">
                        {item.answer}
                      </p>
                    </div>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

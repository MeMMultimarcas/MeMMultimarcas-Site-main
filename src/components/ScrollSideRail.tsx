import { useEffect, useState } from 'react';
import { motion, useScroll, useSpring } from 'motion/react';

const SECTIONS = [
  { id: 'inicio', label: 'Início' },
  { id: 'instagram', label: 'Instagram' },
  { id: 'colecao', label: 'Coleção' },
  { id: 'sobre', label: 'Sobre' },
  { id: 'localizacao', label: 'Localização' },
] as const;

type SectionId = (typeof SECTIONS)[number]['id'];

export function ScrollSideRail() {
  const { scrollYProgress } = useScroll();
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 28,
    restDelta: 0.001,
  });

  const [activeSection, setActiveSection] = useState<SectionId>('inicio');
  const [scrollPercent, setScrollPercent] = useState(0);

  useEffect(() => {
    const updateOnScroll = () => {
      const scrollTop = window.scrollY;
      const docHeight =
        document.documentElement.scrollHeight - window.innerHeight;
      const pct =
        docHeight > 0
          ? Math.min(100, Math.max(0, Math.round((scrollTop / docHeight) * 100)))
          : 0;
      setScrollPercent(pct);

      const triggerY = scrollTop + window.innerHeight * 0.35;
      let current: SectionId = 'inicio';

      for (const section of SECTIONS) {
        const el = document.getElementById(section.id);
        if (!el) continue;
        const rect = el.getBoundingClientRect();
        const sectionTop = rect.top + scrollTop;
        if (triggerY >= sectionTop) {
          current = section.id;
        }
      }

      if (docHeight > 0 && scrollTop >= docHeight - 24) {
        current = 'localizacao';
      }

      setActiveSection(current);
    };

    updateOnScroll();
    window.addEventListener('scroll', updateOnScroll, { passive: true });
    window.addEventListener('resize', updateOnScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', updateOnScroll);
      window.removeEventListener('resize', updateOnScroll);
    };
  }, []);

  return (
    <>
      {/* Subtle full-height lateral progress bar on mobile/tablet */}
      <div
        aria-hidden="true"
        className="lg:hidden fixed right-0 top-16 bottom-0 z-20 w-[3px] bg-black/10 pointer-events-none"
      >
        <motion.div
          style={{ scaleY: smoothProgress, transformOrigin: 'top' }}
          className="h-full w-full bg-[#DC2626]"
        />
      </div>

      {/* Desktop editorial lateral scroll rail */}
      <aside
        aria-label="Indicador de rolagem da página"
        className="hidden lg:flex fixed right-4 xl:right-6 top-1/2 -translate-y-1/2 z-30 flex-col items-end gap-4 pointer-events-none select-none"
      >
        {/* Section markers + animated vertical progress bar */}
        <div className="flex items-stretch gap-3 pointer-events-auto">
          <nav
            aria-label="Atalhos laterais de seções"
            className="flex flex-col justify-between gap-2.5 py-0.5"
          >
            {SECTIONS.map((section) => {
              const isActive = activeSection === section.id;
              return (
                <a
                  key={section.id}
                  href={`#${section.id}`}
                  aria-current={isActive ? 'location' : undefined}
                  className="group flex items-center justify-end gap-2.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#DC2626]"
                >
                  <span
                    className={`px-2 py-0.5 text-[11px] font-semibold tracking-wide transition-all duration-200 ${
                      isActive
                        ? 'opacity-100 translate-x-0 bg-[#0A0A0B] text-white shadow-sm'
                        : 'opacity-0 translate-x-2 bg-[#0A0A0B]/90 text-zinc-200 group-hover:opacity-100 group-hover:translate-x-0'
                    }`}
                  >
                    {section.label}
                  </span>
                  <span
                    className={`block transition-all duration-200 ${
                      isActive
                        ? 'h-2.5 w-2.5 bg-[#DC2626] ring-4 ring-[#DC2626]/20'
                        : 'h-1.5 w-1.5 bg-zinc-400 group-hover:bg-[#111113] group-hover:scale-125'
                    }`}
                  />
                </a>
              );
            })}
          </nav>

          {/* Animated vertical progress rail */}
          <div
            aria-hidden="true"
            className="relative w-[3px] bg-black/15 overflow-hidden"
          >
            <motion.div
              style={{ scaleY: smoothProgress, transformOrigin: 'top' }}
              className="h-full w-full bg-[#DC2626]"
            />
          </div>
        </div>

        {/* Live scroll percentage */}
        <span className="tabular-nums font-display text-xs font-bold tracking-wider text-[#111113] bg-[#F6F6F4]/85 backdrop-blur-sm px-1.5 py-0.5 border border-black/10">
          {String(scrollPercent).padStart(2, '0')}%
        </span>
      </aside>
    </>
  );
}

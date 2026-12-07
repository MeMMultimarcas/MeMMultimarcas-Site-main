import { useState, type CSSProperties } from 'react';
import { ArrowUpRight, Instagram } from 'lucide-react';
import {
  CATEGORIES,
  FEATURED_PRODUCTS,
  INSTAGRAM_POSTS,
  STORE_CATALOG_INDEX,
  STORE_INFO,
  type ProductCategory,
  type ProductItem,
} from '../data/storeData';
import { Reveal } from './Reveal';

interface CollectionSectionProps {
  onSelectProduct: (product: ProductItem) => void;
}

export function CollectionSection({ onSelectProduct }: CollectionSectionProps) {
  const [activeCategory, setActiveCategory] = useState<ProductCategory>('Todos');
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});

  const visibleProducts =
    activeCategory === 'Todos'
      ? FEATURED_PRODUCTS
      : FEATURED_PRODUCTS.filter((item) => item.category === activeCategory);

  const handleImageError = (id: string) => {
    setFailedImages((prev) => ({ ...prev, [id]: true }));
  };

  return (
    <section className="bg-[#F6F6F4] py-20 lg:py-28">
      <div className="mx-auto max-w-[1280px] px-5 sm:px-8">
        {/* 1. Instagram Feed Preview Block (4 Selected Posts) */}
        <Reveal variant="scale" className="mb-20">
          <div
            id="instagram"
            className="scroll-mt-24 bg-[#111113] text-white p-7 sm:p-10 lg:p-12"
          >
            <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between pb-8 border-b border-white/10">
              <div className="max-w-xl">
                <p className="text-xs font-medium text-zinc-400">
                  <span>Destaques do Feed</span>
                  <span aria-hidden="true" className="mx-2">·</span>
                  <span>{STORE_INFO.instagramHandle}</span>
                </p>
                <h2 className="mt-2 font-display text-3xl sm:text-4xl font-bold tracking-tight text-white">
                  Nossas últimas atualizações no Instagram
                </h2>
                <p className="mt-2 text-sm sm:text-base text-zinc-300 leading-relaxed">
                  Confira 4 publicações selecionadas do nosso perfil oficial. Clique em qualquer prévia para abrir o post completo no Instagram.
                </p>
              </div>

              <a
                href={STORE_INFO.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex h-12 items-center justify-center gap-2.5 bg-white px-6 text-sm font-semibold text-[#111113] hover:bg-zinc-200 touch-press whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
              >
                <Instagram className="h-4 w-4 transition-transform duration-200 group-hover:scale-110" aria-hidden="true" />
                <span>Confira o nosso Instagram!</span>
                <ArrowUpRight
                  className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  aria-hidden="true"
                />
              </a>
            </div>

            <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {INSTAGRAM_POSTS.map((post, idx) => {
                const postImgFailed = Boolean(failedImages[`insta-${post.id}`]);

                return (
                  <Reveal key={post.id} delay={idx * 65} className="flex min-w-0">
                    <a
                      href={post.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`Abrir post ${post.label} de ${STORE_INFO.instagramHandle} no Instagram em nova aba`}
                      className="group flex flex-1 min-w-0 flex-col bg-[#18181B] border border-white/10 overflow-hidden transition-[transform,border-color,box-shadow] duration-250 ease-out hover:-translate-y-1 hover:border-white/25 hover:shadow-[0_14px_28px_-14px_rgba(0,0,0,0.65)] active:scale-[0.985] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                    >
                      <div className="relative aspect-square w-full overflow-hidden bg-[#222226]">
                        {!postImgFailed ? (
                          <img
                            src={post.image}
                            alt={post.imageAlt}
                            referrerPolicy="no-referrer"
                            loading="lazy"
                            onError={() => handleImageError(`insta-${post.id}`)}
                            className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.05]"
                          />
                        ) : (
                          <div className="flex h-full w-full flex-col items-center justify-center p-6 text-center">
                            <Instagram className="h-6 w-6 text-zinc-400" aria-hidden="true" />
                            <span className="mt-2 text-xs font-medium text-zinc-300">
                              {post.label}
                            </span>
                          </div>
                        )}
                      </div>

                      <div className="flex flex-1 flex-col justify-between p-4">
                        <div>
                          <p className="text-xs font-semibold text-white group-hover:text-[#DC2626] transition-colors duration-200">
                            {post.label}
                          </p>
                          <p className="mt-1.5 text-xs leading-relaxed text-zinc-400">
                            {post.caption}
                          </p>
                        </div>

                        <div className="mt-4 pt-3 border-t border-white/10 flex items-center justify-between text-xs font-medium text-zinc-300 group-hover:text-white transition-colors">
                          <span>Ver no Instagram</span>
                          <ArrowUpRight
                            className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                            aria-hidden="true"
                          />
                        </div>
                      </div>
                    </a>
                  </Reveal>
                );
              })}
            </div>
          </div>
        </Reveal>

        {/* 2. Collection Header + Interactive Category Filter Bar */}
        <div id="colecao" className="scroll-mt-24">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between pb-10 border-b border-[#DEDED8]">
            <Reveal className="max-w-xl">
              <p className="text-xs font-semibold text-[#52525B]">
                <span>Moda Masculina</span>
                <span aria-hidden="true" className="mx-2 text-[#A1A1AA]">·</span>
                <span>Curadoria em {STORE_INFO.neighborhood}</span>
              </p>
              <h2 className="mt-2 font-display text-4xl sm:text-5xl font-bold leading-[1.02] tracking-tight text-[#111113]">
                Destaques da Coleção Masculina
              </h2>
              <p className="mt-3 text-base leading-relaxed text-[#52525B]">
                Roupas masculinas, tênis variados, chinelos Kenner e Reef, bonés, acessórios e perfumaria masculina. Clique em qualquer destaque para consultar disponibilidade pelo WhatsApp.
              </p>
            </Reveal>

            {/* Interactive Filter Controls */}
            <Reveal delay={90}>
              <div
                role="tablist"
                aria-label="Filtrar coleção por categoria"
                className="flex flex-wrap items-center gap-1.5 bg-[#ECECE8] p-1.5"
              >
                {CATEGORIES.map((category) => {
                  const isActive = activeCategory === category;
                  return (
                    <button
                      key={category}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      onClick={() => setActiveCategory(category)}
                      className={`px-4 py-2.5 sm:py-2 text-xs sm:text-sm font-medium whitespace-nowrap shrink-0 touch-press focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#111113] ${
                        isActive
                          ? 'bg-[#111113] text-white shadow-xs'
                          : 'text-[#3F3F46] hover:text-[#111113] hover:bg-white/70 active:bg-white'
                      }`}
                    >
                      {category}
                    </button>
                  );
                })}
              </div>
            </Reveal>
          </div>

          {/* Lookbook Product Grid */}
          <div
            key={activeCategory}
            className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8"
          >
            {visibleProducts.map((product, index) => {
              const hasFailed = Boolean(failedImages[product.id]);

              return (
                <Reveal
                  key={product.id}
                  delay={Math.min(index, 3) * 55}
                  className="flex min-w-0"
                >
                  <article
                    style={{ animationDelay: `${Math.min(index, 5) * 35}ms` } as CSSProperties}
                    className="animate-filter-in group flex flex-1 min-w-0 w-full flex-col bg-white border border-[#E4E4DE] transition-[transform,box-shadow,border-color] duration-250 ease-out hover:-translate-y-1 hover:border-[#CFCFC8] hover:shadow-[0_14px_30px_-16px_rgba(17,17,19,0.22)] active:scale-[0.985]"
                  >
                    <button
                      type="button"
                      onClick={() => onSelectProduct(product)}
                      className="flex flex-1 min-w-0 w-full flex-col text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#111113]"
                    >
                      {/* Uniform 3:4 Editorial Portrait Container */}
                      <div className="relative aspect-[3/4] w-full overflow-hidden bg-[#ECECE8]">
                        {!hasFailed ? (
                          <img
                            src={product.image}
                            alt={product.imageAlt}
                            referrerPolicy="no-referrer"
                            loading="lazy"
                            onError={() => handleImageError(product.id)}
                            className="h-full w-full object-cover object-top transition-transform duration-500 ease-out group-hover:scale-[1.04]"
                          />
                        ) : (
                          <div className="flex h-full w-full flex-col items-center justify-center bg-[#E4E4DE] p-6 text-center">
                            <span className="font-display text-2xl font-bold text-[#111113]">
                              {STORE_INFO.name}
                            </span>
                            <span className="mt-2 text-xs text-[#52525B]">{product.name}</span>
                          </div>
                        )}
                      </div>

                      {/* Uniform Card Metadata Hierarchy (Zero Pills) */}
                      <div className="flex flex-1 min-w-0 w-full flex-col justify-between p-5">
                        <div className="min-w-0">
                          <div className="flex items-center gap-1.5 text-xs font-medium text-[#52525B]">
                            <span>{product.category}</span>
                            <span aria-hidden="true">·</span>
                            <span className="text-[#DC2626]">{product.dropLabel}</span>
                          </div>

                          <h3 className="mt-2 text-base font-semibold leading-snug text-[#111113] group-hover:text-[#DC2626] transition-colors duration-200">
                            {product.name}
                          </h3>

                          <p className="mt-1.5 text-xs text-[#52525B]">
                            {product.fit}
                            <span aria-hidden="true" className="mx-1.5">·</span>
                            {product.colorway}
                          </p>
                        </div>

                        <div className="mt-5 pt-4 border-t border-[#ECECE8] flex min-w-0 items-center justify-between gap-2">
                          <span className="min-w-0 flex-1 text-xs font-medium text-[#3F3F46] tabular-nums truncate">
                            {product.sizes.length > 2
                              ? `Opções: ${product.sizes.slice(0, 4).join(' / ')}`
                              : product.sizes.join(' / ')}
                          </span>
                          <span className="inline-flex items-center gap-1 text-xs font-semibold text-[#111113] group-hover:text-[#DC2626] transition-colors whitespace-nowrap shrink-0">
                            <span>Consultar</span>
                            <ArrowUpRight
                              className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                              aria-hidden="true"
                            />
                          </span>
                        </div>
                      </div>
                    </button>
                  </article>
                </Reveal>
              );
            })}
          </div>

          {/* Minimalist Full Men's Catalog Index Strip (High SEO Signal, Zero Visual Clutter) */}
          <Reveal className="mt-12 border-y border-[#DEDED8] py-7">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {STORE_CATALOG_INDEX.map((category) => (
                <div key={category.group}>
                  <h3 className="text-xs font-semibold uppercase tracking-wider text-[#111113]">
                    {category.group}
                  </h3>
                  <p className="mt-1.5 text-xs sm:text-sm leading-relaxed text-[#52525B]">
                    {category.items.join(' · ')}
                  </p>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

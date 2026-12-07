import { useEffect, useState } from 'react';
import { ArrowUpRight, X } from 'lucide-react';
import { STORE_INFO, buildWhatsAppUrl, type ProductItem } from '../data/storeData';

interface ProductDetailModalProps {
  product: ProductItem | null;
  onClose: () => void;
}

export function ProductDetailModal({ product, onClose }: ProductDetailModalProps) {
  const [selectedSize, setSelectedSize] = useState<string>('');
  const [imgFailed, setImgFailed] = useState(false);

  useEffect(() => {
    if (product) {
      setSelectedSize(product.sizes[0] ?? 'M');
      setImgFailed(false);
    }
  }, [product]);

  useEffect(() => {
    if (!product) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [product, onClose]);

  if (!product) {
    return null;
  }

  const whatsappMessage = product.whatsappMessage;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-product-title"
      className="animate-modal-backdrop fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 sm:p-6 backdrop-blur-xs"
      onClick={onClose}
    >
      <div
        className="animate-modal-panel relative w-full max-w-3xl bg-[#F6F6F4] text-[#111113] border border-[#DEDED8] overflow-hidden max-h-[90vh] overflow-y-auto"
        onClick={(event) => event.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Fechar detalhes da peça"
          className="absolute right-4 top-4 z-10 inline-flex h-10 w-10 items-center justify-center bg-[#111113] text-white hover:bg-[#DC2626] touch-press focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#111113]"
        >
          <X className="h-5 w-5" />
        </button>

        <div className="grid grid-cols-1 md:grid-cols-2 items-stretch">
          {/* Editorial Photo */}
          <div className="bg-[#ECECE8] aspect-[3/4] md:aspect-auto md:min-h-[460px]">
            {!imgFailed ? (
              <img
                src={product.image}
                alt={product.imageAlt}
                referrerPolicy="no-referrer"
                onError={() => setImgFailed(true)}
                className="h-full w-full object-cover object-top"
              />
            ) : (
              <div className="flex h-full w-full items-center justify-center p-8 text-center">
                <span className="font-display text-3xl font-bold text-[#111113]">
                  {STORE_INFO.name}
                </span>
              </div>
            )}
          </div>

          {/* Contiguous Inquiry & Size Module */}
          <div className="flex flex-col justify-between p-6 sm:p-8 bg-white">
            <div>
              <p className="text-xs font-medium text-[#52525B]">
                <span>{product.category}</span>
                <span aria-hidden="true" className="mx-1.5">·</span>
                <span className="text-[#DC2626]">{product.dropLabel}</span>
              </p>

              <h3
                id="modal-product-title"
                className="mt-2 font-display text-3xl font-bold leading-tight text-[#111113]"
              >
                {product.name}
              </h3>

              <p className="mt-3 text-sm leading-relaxed text-[#52525B]">
                {product.description}
              </p>

              <dl className="mt-6 space-y-2.5 border-y border-[#ECECE8] py-4 text-sm">
                <div className="flex justify-between gap-4">
                  <dt className="text-[#52525B]">Modelagem</dt>
                  <dd className="font-medium text-[#111113] text-right">{product.fit}</dd>
                </div>
                <div className="flex justify-between gap-4">
                  <dt className="text-[#52525B]">Acabamento</dt>
                  <dd className="font-medium text-[#111113] text-right">{product.fabric}</dd>
                </div>
                <div className="flex justify-between gap-4">
                  <dt className="text-[#52525B]">Cor</dt>
                  <dd className="font-medium text-[#111113] text-right">{product.colorway}</dd>
                </div>
                <div className="flex justify-between gap-4">
                  <dt className="text-[#52525B]">Estoque</dt>
                  <dd className="font-medium text-[#111113] text-right">{product.availability}</dd>
                </div>
              </dl>

              {/* Interactive Size Picker */}
              <div className="mt-6">
                <span className="block text-xs font-semibold text-[#3F3F46]">
                  {product.sizeLabel ?? 'Selecione o tamanho desejado'}
                </span>
                <div className="mt-2.5 flex flex-wrap gap-2">
                  {product.sizes.map((size) => {
                    const active = selectedSize === size;
                    return (
                      <button
                        key={size}
                        type="button"
                        onClick={() => setSelectedSize(size)}
                        className={`min-w-[48px] h-11 px-4 text-sm font-semibold border touch-press focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#111113] ${
                          active
                            ? 'bg-[#111113] text-white border-[#111113]'
                            : 'bg-white text-[#111113] border-[#D4D4CE] hover:border-[#111113] active:bg-[#ECECE8]'
                        }`}
                      >
                        {size}
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>

            <div className="mt-8 space-y-3">
              <a
                href={buildWhatsAppUrl(whatsappMessage)}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex h-12 w-full items-center justify-center gap-2 bg-[#16A34A] px-6 text-sm font-semibold text-white hover:bg-[#15803D] cta-sheen touch-press whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#111113]"
              >
                <span>Consultar no WhatsApp</span>
                <ArrowUpRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden="true" />
              </a>
              <p className="text-center text-xs text-[#52525B]">
                Atendimento direto da loja em {STORE_INFO.cityRegion}
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

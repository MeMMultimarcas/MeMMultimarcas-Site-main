import { useEffect, useState } from 'react';
import { X } from 'lucide-react';
import { buildWhatsAppUrl } from '../data/storeData';

const FLOATING_WHATSAPP_MESSAGE = 'Olá, vim do Site e gostaria de saber mais!';

export function WhatsAppFloatingButton() {
  const [showBubble, setShowBubble] = useState(false);
  const [dismissed, setDismissed] = useState(false);
  const [shaking, setShaking] = useState(false);

  useEffect(() => {
    let shakeTimer: number | undefined;

    const bubbleTimer = window.setTimeout(() => {
      setShowBubble(true);
      setShaking(true);
      shakeTimer = window.setTimeout(() => {
        setShaking(false);
      }, 800);
    }, 12000);

    return () => {
      window.clearTimeout(bubbleTimer);
      if (shakeTimer !== undefined) {
        window.clearTimeout(shakeTimer);
      }
    };
  }, []);

  const whatsappUrl = buildWhatsAppUrl(FLOATING_WHATSAPP_MESSAGE);
  const isBubbleVisible = showBubble && !dismissed;

  return (
    <div className="fixed bottom-4 right-4 sm:bottom-5 sm:right-5 z-40 flex max-w-[calc(100vw-2rem)] items-center gap-3">
      {/* Speech Bubble appearing after 12s */}
      {isBubbleVisible && (
        <div className="animate-whatsapp-bubble relative min-w-0 max-w-[220px] sm:max-w-[260px]">
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="block rounded-xl bg-white px-4 py-3 pr-8 md:pr-4 text-[13px] sm:text-sm font-medium leading-snug text-[#334155] shadow-[0_10px_30px_rgba(0,0,0,0.22)] ring-1 ring-black/5 transition-transform duration-150 hover:-translate-y-0.5 active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#25D366]"
          >
            Olá, tem alguma dúvida ou precisa de ajuda?
          </a>

          {/* Right-pointing bubble tail */}
          <span
            aria-hidden="true"
            className="pointer-events-none absolute right-[-6px] top-1/2 -translate-y-1/2 h-3.5 w-3.5 rotate-45 bg-white shadow-[2px_-2px_4px_rgba(0,0,0,0.04)]"
          />

          {/* Discreet close button on mobile */}
          <button
            type="button"
            onClick={() => setDismissed(true)}
            aria-label="Fechar mensagem do WhatsApp"
            className="md:hidden absolute right-1.5 top-1.5 inline-flex h-6 w-6 items-center justify-center rounded-full text-zinc-400 hover:bg-zinc-100 hover:text-zinc-700 active:scale-90 transition-colors focus-visible:outline-2 focus-visible:outline-[#111113]"
          >
            <X className="h-3.5 w-3.5" aria-hidden="true" />
          </button>
        </div>
      )}

      {/* Circular WhatsApp Button */}
      <a
        href={whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Falar com a MeM Multimarcas no WhatsApp"
        className={`relative inline-flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-[#25D366] text-white transition-colors duration-150 ease-out hover:bg-[#20BD5A] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#111113] ${
          shaking ? 'animate-whatsapp-shake' : 'animate-whatsapp-pulse'
        }`}
      >
        <svg
          viewBox="0 0 24 24"
          fill="currentColor"
          aria-hidden="true"
          className="h-7 w-7 shrink-0"
        >
          <path d="M12.031 2c-5.516 0-9.969 4.453-9.969 9.969 0 1.766.469 3.484 1.344 5.016L2 22l5.156-1.344a9.93 9.93 0 0 0 4.875 1.281h.008c5.516 0 9.961-4.453 9.961-9.969 0-2.664-1.039-5.172-2.922-7.055A9.908 9.908 0 0 0 12.031 2Zm5.82 14.188c-.242.688-1.422 1.313-1.977 1.391-.508.078-1.164.109-1.883-.117-.438-.141-1-.328-1.719-.641-3.023-1.305-4.992-4.352-5.141-4.555-.148-.203-1.227-1.633-1.227-3.117 0-1.484.773-2.211 1.047-2.516.273-.305.602-.383.805-.383.203 0 .406.008.586.016.188.008.438-.07.688.523.25.602.852 2.086.93 2.234.078.148.125.328.023.531-.102.203-.148.328-.297.508-.148.18-.313.398-.445.531-.148.148-.305.313-.133.609.172.297.766 1.266 1.648 2.055 1.133 1.008 2.086 1.32 2.383 1.469.297.148.469.125.641-.078.172-.203.742-.867.938-1.164.195-.297.398-.25.664-.148.273.102 1.727.813 2.023.961.297.148.492.219.563.344.07.125.07.727-.172 1.414Z" />
        </svg>

        {/* Red Notification Badge "1" when bubble appears */}
        {isBubbleVisible && (
          <span
            aria-hidden="true"
            className="animate-whatsapp-bubble absolute -right-0.5 -top-0.5 inline-flex h-5 w-5 items-center justify-center rounded-full bg-[#EF4444] text-[11px] font-bold leading-none text-white shadow-sm"
          >
            1
          </span>
        )}
      </a>
    </div>
  );
}

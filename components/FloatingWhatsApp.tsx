import { WhatsAppIcon } from "./WhatsAppButton";
import { WHATSAPP_LINK } from "@/lib/site";

/**
 * Botão WhatsApp flutuante — fixo no canto inferior direito (HANDOFF: specs).
 * Anel de "ping" sutil para chamar atenção sem biblioteca.
 */
export default function FloatingWhatsApp() {
  return (
    <a
      href={WHATSAPP_LINK}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Pedir agora pelo WhatsApp"
      className="group fixed bottom-5 right-5 z-50 flex h-14 w-14 items-center justify-center rounded-full bg-whatsapp text-white shadow-lg shadow-whatsapp/40 transition-transform duration-200 hover:scale-110 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-whatsapp sm:h-16 sm:w-16"
    >
      <span
        aria-hidden="true"
        className="absolute inset-0 -z-10 rounded-full bg-whatsapp opacity-20 motion-safe:animate-ping"
      />
      <WhatsAppIcon className="h-7 w-7 sm:h-8 sm:w-8" />
    </a>
  );
}

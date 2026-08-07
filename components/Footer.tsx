import Logo from "./Logo";
import { WhatsAppIcon } from "./WhatsAppButton";
import { WHATSAPP_LINK, SITE } from "@/lib/site";

/**
 * Seção 9 — FOOTER
 * Fundo carvão. Logo, localização, link WhatsApp e copyright.
 */
export default function Footer() {
  return (
    <footer className="border-t border-light/10 bg-dark">
      <div className="mx-auto max-w-6xl px-5 py-10">
        <div className="flex flex-col items-center gap-6 text-center md:flex-row md:justify-between md:text-left">
          <div>
            <Logo className="mx-auto h-24 w-auto md:mx-0" />
            <p className="mt-3 font-body text-sm text-light/55">
              {SITE.location}
            </p>
          </div>

          <a
            href={WHATSAPP_LINK}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-full border border-light/15 px-5 py-2.5 font-body text-sm font-semibold text-light transition-colors hover:border-whatsapp hover:text-whatsapp focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-whatsapp"
          >
            <WhatsAppIcon className="h-5 w-5 text-whatsapp" />
            Fale no WhatsApp
          </a>
        </div>

        <div className="mt-8 border-t border-light/10 pt-6 text-center font-body text-xs text-light/40">
          © 2026 71Burguer. Todos os direitos reservados.
        </div>
      </div>
    </footer>
  );
}

import Reveal from "./Reveal";
import WhatsAppButton from "./WhatsAppButton";

/**
 * Seção 8 — CTA FINAL
 * Fundo vermelho (#C0272D). Tipografia Bebas grande, centralizado.
 */
export default function CTAFinal() {
  return (
    <section id="pedir" className="relative overflow-hidden bg-primary">
      {/* Brilho de cheddar nas bordas */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-24 top-1/2 h-72 w-72 -translate-y-1/2 rounded-full bg-accent/10 blur-3xl"
      />
      <div className="relative mx-auto max-w-3xl px-5 py-20 text-center sm:py-24">
        <Reveal>
          <h2 className="font-title text-[clamp(48px,9vw,88px)] uppercase leading-[0.92] text-light">
            Chega de enrolar.
          </h2>
        </Reveal>

        <Reveal delay={100}>
          <p className="mx-auto mt-5 max-w-xl font-title text-2xl uppercase tracking-wide text-accent sm:text-3xl">
            O burguer perfeito está a uma mensagem de distância.
          </p>
        </Reveal>

        <Reveal delay={180}>
          <p className="mx-auto mt-4 max-w-lg font-body text-base leading-relaxed text-light/85 sm:text-lg">
            Peça agora pelo WhatsApp — rápido, sem complicação, sem
            arrependimento.
          </p>
        </Reveal>

        <Reveal delay={260}>
          <div className="mt-9 flex justify-center">
            <WhatsAppButton
              size="lg"
              ariaLabel="Quero meu 71 agora pelo WhatsApp"
              className="bg-whatsapp text-white"
            >
              Quero meu 71 agora
            </WhatsAppButton>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

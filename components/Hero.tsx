import Image from "next/image";
import Reveal from "./Reveal";
import WhatsAppButton from "./WhatsAppButton";

/**
 * Seção 2 — HERO
 * Fundo carvão com textura de grão. Texto à esquerda, foto do burguer à direita.
 * Foto real (1:1) servida via next/image com priority (é o LCP da página).
 */
export default function Hero() {
  return (
    <section
      id="inicio"
      className="relative overflow-hidden bg-dark bg-grain"
    >
      {/* Brilho de cheddar sutil no fundo */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-32 -top-32 h-96 w-96 rounded-full bg-accent/10 blur-3xl"
      />

      <div className="mx-auto flex max-w-6xl flex-col-reverse items-center gap-10 px-5 py-16 sm:py-20 lg:flex-row lg:gap-14 lg:py-28">
        {/* ---------- Coluna de texto ---------- */}
        <div className="w-full text-center lg:w-1/2 lg:text-left">
          <Reveal>
            <span className="inline-flex items-center gap-2 rounded-full border border-accent/40 bg-accent/10 px-4 py-1.5 font-body text-xs font-semibold uppercase tracking-widest text-accent">
              🍔 Pituba · Salvador — BA
            </span>
          </Reveal>

          <Reveal delay={80}>
            <h1 className="mt-6 font-title text-[clamp(56px,10vw,96px)] uppercase leading-[0.9] tracking-tight text-light">
              Três carnes.
              <br />
              <span className="text-accent">Muito cheddar.</span>
            </h1>
          </Reveal>

          <Reveal delay={160}>
            <p className="mx-auto mt-6 max-w-xl font-body text-lg leading-relaxed text-light/75 sm:text-xl lg:mx-0">
              O burguer mais farto de Pituba — e o preço não vai te surpreender{" "}
              <span className="text-light/90">(pelo bom motivo).</span>
            </p>
          </Reveal>

          <Reveal delay={240}>
            <div className="mt-9 flex justify-center lg:justify-start">
              <WhatsAppButton
                size="lg"
                ariaLabel="Pedir agora pelo WhatsApp"
              >
                Pedir agora pelo WhatsApp
              </WhatsAppButton>
            </div>
          </Reveal>

          <Reveal delay={320}>
            <p className="mt-5 font-body text-sm text-light/50">
              Sem app, sem cadastro. Feito na hora, direto da chapa.
            </p>
          </Reveal>
        </div>

        {/* ---------- Coluna da imagem ---------- */}
        <div className="w-full lg:w-1/2">
          <Reveal delay={120}>
            <div className="relative mx-auto aspect-square w-full max-w-md">
              {/* Anel de destaque cheddar */}
              <div
                aria-hidden="true"
                className="absolute -inset-3 rounded-3xl border border-accent/30"
              />
              <div className="relative h-full w-full overflow-hidden rounded-3xl shadow-2xl shadow-primary/40">
                <Image
                  src="/hero-burguer.png"
                  alt="Burguer da 71Burguer: três carnes, muito cheddar derretido"
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 28rem"
                  className="object-cover"
                />
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

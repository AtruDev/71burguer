import Reveal from "./Reveal";
import WhatsAppButton from "./WhatsAppButton";

/**
 * Seção 5 — COMO FUNCIONA
 * Fundo carvão (#1A1A1A). 3 passos em linha com número em amarelo.
 * CTA WhatsApp ao final. Mobile: empilha em 1 coluna.
 */
const passos = [
  {
    titulo: "Manda o zap",
    texto:
      "Clica no botão, fala o que quer e o endereço de entrega. Sem app, sem cadastro.",
  },
  {
    titulo: "A gente confirma",
    texto:
      "Em minutos você recebe a confirmação e o tempo estimado. Transparente do início ao fim.",
  },
  {
    titulo: "Chega quentinho",
    texto:
      "Seu burguer sai fresquinho da chapa direto pra sua mão. Só aproveitar.",
  },
];

export default function ComoFunciona() {
  return (
    <section id="como-funciona" className="bg-dark bg-grain">
      <div className="mx-auto max-w-6xl px-5 py-16 sm:py-20 lg:py-24">
        <Reveal className="text-center">
          <p className="font-body text-sm font-bold uppercase tracking-[0.2em] text-accent">
            Simples assim
          </p>
          <h2 className="mt-2 font-title text-[clamp(36px,6vw,56px)] uppercase leading-tight text-light">
            Como funciona
          </h2>
        </Reveal>

        <ol className="mt-14 grid grid-cols-1 gap-10 md:grid-cols-3 md:gap-8">
          {passos.map((passo, i) => (
            <Reveal key={passo.titulo} delay={i * 120}>
              <li className="relative flex flex-col items-center text-center md:items-start md:text-left">
                {/* Número em amarelo */}
                <span className="flex h-14 w-14 items-center justify-center rounded-full bg-accent font-title text-3xl text-dark shadow-lg shadow-accent/20">
                  {i + 1}
                </span>
                <h3 className="mt-5 font-title text-2xl uppercase tracking-wide text-light sm:text-3xl">
                  {passo.titulo}
                </h3>
                <p className="mt-2 max-w-xs font-body text-base leading-relaxed text-light/65 md:max-w-none">
                  {passo.texto}
                </p>
              </li>
            </Reveal>
          ))}
        </ol>

        <Reveal delay={120} className="mt-14 flex justify-center">
          <WhatsAppButton size="lg" ariaLabel="Fazer pedido pelo WhatsApp">
            Fazer meu pedido
          </WhatsAppButton>
        </Reveal>
      </div>
    </section>
  );
}

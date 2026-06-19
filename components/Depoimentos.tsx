import Reveal from "./Reveal";

/**
 * Seção 6 — DEPOIMENTOS
 * Fundo off-white (#F7F4EF). 3 cards em linha (mobile: stack).
 * Aspas decorativas em vermelho (#C0272D), texto, nome + bairro.
 *
 * ⚠️ Checklist: substituir por avaliações reais antes do deploy.
 */
const depoimentos = [
  {
    texto:
      "Pedi o 71 Clássico sem muita expectativa e me surpreendi. Três carnes e o cheddar ainda escorria. Preço justo demais pra Pituba.",
    nome: "João M.",
    bairro: "cliente recorrente",
  },
  {
    texto:
      "Melhor hambúrguer da região, sem comparação. Chega rápido, chega quente e chega do jeito certo. Já virei cliente fiel.",
    nome: "Camila R.",
    bairro: "Pituba",
  },
  {
    texto:
      "Finalmente um lugar que entrega o que promete. O bacon duplo é outro nível. Virou ritual de sexta-feira aqui em casa.",
    nome: "Rafael S.",
    bairro: "Salvador",
  },
];

export default function Depoimentos() {
  return (
    <section id="depoimentos" className="bg-light text-dark">
      <div className="mx-auto max-w-6xl px-5 py-16 sm:py-20 lg:py-24">
        <Reveal className="text-center">
          <p className="font-body text-sm font-bold uppercase tracking-[0.2em] text-primary">
            Depoimentos
          </p>
          <h2 className="mt-2 font-title text-[clamp(36px,6vw,56px)] uppercase leading-tight text-dark">
            Quem provou, virou cliente
          </h2>
        </Reveal>

        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-3 lg:gap-8">
          {depoimentos.map((dep, i) => (
            <Reveal key={dep.nome} delay={i * 120}>
              <figure className="flex h-full flex-col rounded-2xl bg-white p-7 shadow-md shadow-dark/5 ring-1 ring-dark/5">
                {/* Aspas decorativas */}
                <span
                  aria-hidden="true"
                  className="font-title text-6xl leading-none text-primary"
                >
                  &ldquo;
                </span>
                <blockquote className="-mt-3 grow font-body text-base leading-relaxed text-dark/80">
                  {dep.texto}
                </blockquote>
                <figcaption className="mt-5 border-t border-dark/10 pt-4">
                  <span className="block font-title text-xl uppercase tracking-wide text-dark">
                    {dep.nome}
                  </span>
                  <span className="font-body text-sm text-dark/55">
                    {dep.bairro}
                  </span>
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

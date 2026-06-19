import Image from "next/image";
import Reveal from "./Reveal";

/**
 * Seção 4 — CARDÁPIO
 * Fundo off-white (#F7F4EF). Grid 2x2 (mobile: 1 coluna).
 * Cada card: foto real (16:10) via next/image, nome (Bebas), descrição (Inter)
 * e badge de preço em amarelo (#F5A623).
 *
 * ⚠️ Os PREÇOS não constam no HANDOFF — usando "R$ 00,00" como placeholder.
 *    Substituir pelos valores reais antes do deploy.
 */
const itens = [
  {
    nome: "71 Clássico",
    descricao:
      "Triple smash de carne bovina, cheddar derretido, alface, tomate e molho especial da casa. O original que virou favorito.",
    preco: "R$ 00,00",
    img: "/classico.png",
  },
  {
    nome: "71 Bacon Duplo",
    descricao:
      "Tudo que você ama no Clássico mais duas fatias de bacon crocante e cheddar extra generoso. Sem arrependimento.",
    preco: "R$ 00,00",
    img: "/bacon-duplo.png",
  },
  {
    nome: "71 Frango Cheddar",
    descricao:
      "Filé de frango empanado, cheddar cremoso, maionese temperada e pickles. Leve na carne, pesado no sabor.",
    preco: "R$ 00,00",
    img: "/frango.png",
  },
  {
    nome: "Combo 71",
    descricao:
      "Burguer à escolha + fritas crocantes + refrigerante gelado. A refeição completa com o melhor custo-benefício de Pituba.",
    preco: "R$ 00,00",
    img: "/combo.png",
  },
];

export default function Servicos() {
  return (
    <section id="cardapio" className="bg-light text-dark">
      <div className="mx-auto max-w-6xl px-5 py-16 sm:py-20 lg:py-24">
        <Reveal className="text-center">
          <p className="font-body text-sm font-bold uppercase tracking-[0.2em] text-primary">
            O Cardápio
          </p>
          <h2 className="mt-2 font-title text-[clamp(36px,6vw,56px)] uppercase leading-tight text-dark">
            Escolha o seu favorito
          </h2>
        </Reveal>

        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2 lg:gap-8">
          {itens.map((item, i) => (
            <Reveal key={item.nome} delay={(i % 2) * 120}>
              <article className="group h-full overflow-hidden rounded-2xl bg-white shadow-md shadow-dark/5 ring-1 ring-dark/5 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-dark/10">
                {/* Foto do produto (16:10) */}
                <div className="relative aspect-[16/10] overflow-hidden bg-dark">
                  <Image
                    src={item.img}
                    alt={item.nome}
                    fill
                    sizes="(max-width: 768px) 100vw, 50vw"
                    className="object-cover transition-transform duration-300 group-hover:scale-105"
                  />
                  {/* Badge de preço (amarelo cheddar) */}
                  <span className="absolute right-3 top-3 rounded-full bg-accent px-3.5 py-1.5 font-body text-sm font-bold text-dark shadow-md">
                    {item.preco}
                  </span>
                </div>

                <div className="p-6">
                  <h3 className="font-title text-2xl uppercase tracking-wide text-dark sm:text-3xl">
                    {item.nome}
                  </h3>
                  <p className="mt-2 font-body text-base leading-relaxed text-dark/70">
                    {item.descricao}
                  </p>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

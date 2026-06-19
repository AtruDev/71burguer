import Reveal from "./Reveal";

/**
 * Seção 3 — PROVA SOCIAL (barra de números)
 * Fundo vermelho (#C0272D). 3 métricas em linha, números grandes em Bebas Neue.
 * Mobile: empilha em 1 coluna; sm+: 3 colunas com divisores.
 *
 * ⚠️ Checklist pré-lançamento: confirmar/substituir os números reais
 * (500 burguers, nota 4,9) antes do deploy.
 */

function StarIcon({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
      className={className}
    >
      <path d="M12 .587l3.668 7.431 8.2 1.192-5.934 5.784 1.401 8.168L12 18.896l-7.335 3.866 1.401-8.168L.132 9.21l8.2-1.192z" />
    </svg>
  );
}

const stats = [
  { value: "+500", label: "burguers vendidos por mês", star: false },
  { value: "4,9", label: "de avaliação no Google", star: true },
  { value: "100%", label: "feito na hora, sem congelar", star: false },
];

export default function ProvasSocial() {
  return (
    <section className="bg-primary">
      <div className="mx-auto max-w-6xl px-5 py-10 sm:py-14">
        <dl className="grid grid-cols-1 divide-y divide-light/20 sm:grid-cols-3 sm:divide-x sm:divide-y-0">
          {stats.map((stat, i) => (
            <Reveal key={stat.label} delay={i * 120} className="h-full">
              <div className="flex flex-col items-center px-4 py-6 text-center sm:py-2">
                <dd className="flex items-center justify-center gap-2 font-title text-6xl leading-none text-light sm:text-7xl">
                  {stat.star && (
                    <StarIcon className="h-8 w-8 text-accent sm:h-9 sm:w-9" />
                  )}
                  {stat.value}
                </dd>
                <dt className="mt-3 max-w-[18ch] font-body text-sm font-semibold uppercase tracking-wider text-light/85 sm:text-base">
                  {stat.label}
                </dt>
              </div>
            </Reveal>
          ))}
        </dl>
      </div>
    </section>
  );
}

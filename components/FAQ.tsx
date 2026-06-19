import Reveal from "./Reveal";

/**
 * Seção 7 — FAQ
 * Fundo carvão (#1A1A1A). Accordion em <details>/<summary> — CSS puro, zero JS.
 * Inclui JSON-LD (FAQPage) para SEO / rich results.
 */
const perguntas = [
  {
    q: "Vocês entregam em qual área de Salvador?",
    a: "Atendemos Pituba e bairros próximos. Manda mensagem no WhatsApp com o seu endereço e confirmamos se chegamos até você.",
  },
  {
    q: "Quanto tempo demora a entrega?",
    a: "Em média 30 a 45 minutos após a confirmação do pedido. Nos horários de pico pode ter uma pequena variação — mas vale a espera.",
  },
  {
    q: "Quais formas de pagamento vocês aceitam?",
    a: "Aceitamos Pix, dinheiro e cartão na entrega. Pix tem prioridade no preparo.",
  },
  {
    q: "Posso retirar no local?",
    a: "Sim! Retirada no balcão está disponível. Informe no WhatsApp que vai retirar e seu pedido sai com prioridade.",
  },
  {
    q: "Tem opção sem glúten ou para vegetarianos?",
    a: "No momento nosso cardápio é focado em carnes. Se tiver alguma restrição específica, nos manda mensagem e tentamos adaptar.",
  },
];

const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: perguntas.map((p) => ({
    "@type": "Question",
    name: p.q,
    acceptedAnswer: { "@type": "Answer", text: p.a },
  })),
};

function ChevronIcon({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={className}
    >
      <path d="M6 9l6 6 6-6" />
    </svg>
  );
}

export default function FAQ() {
  return (
    <section id="faq" className="bg-dark bg-grain">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />
      <div className="mx-auto max-w-3xl px-5 py-16 sm:py-20 lg:py-24">
        <Reveal className="text-center">
          <p className="font-body text-sm font-bold uppercase tracking-[0.2em] text-accent">
            Tira-dúvidas
          </p>
          <h2 className="mt-2 font-title text-[clamp(36px,6vw,56px)] uppercase leading-tight text-light">
            Perguntas frequentes
          </h2>
        </Reveal>

        <div className="mt-12 space-y-4">
          {perguntas.map((item, i) => (
            <Reveal key={item.q} delay={i * 80}>
              <details className="group rounded-xl border border-light/10 bg-light/[0.03] px-5 transition-colors open:border-accent/40 open:bg-light/[0.05] sm:px-6">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 py-5 font-body text-base font-semibold text-light marker:hidden [&::-webkit-details-marker]:hidden sm:text-lg">
                  {item.q}
                  <ChevronIcon className="h-5 w-5 shrink-0 text-accent transition-transform duration-300 group-open:rotate-180" />
                </summary>
                <p className="pb-5 font-body text-base leading-relaxed text-light/65">
                  {item.a}
                </p>
              </details>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

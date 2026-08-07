import Logo from "./Logo";
import WhatsAppButton from "./WhatsAppButton";

/**
 * Seção 1 — NAVBAR
 * Logo à esquerda, botão WhatsApp à direita. Sticky no scroll, fundo carvão.
 * Sem menu hambúrguer (página única).
 */
export default function Navbar() {
  return (
    <header className="sticky top-0 z-40 border-b border-light/10 bg-dark/90 backdrop-blur supports-[backdrop-filter]:bg-dark/80">
      <nav className="mx-auto flex max-w-6xl items-center justify-between px-5 py-3.5">
        <a
          href="#inicio"
          aria-label="71Burguer — voltar ao topo"
          className="rounded transition-opacity hover:opacity-80 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent"
        >
          <Logo variant="mark" className="h-10 w-auto" priority />
        </a>

        <WhatsAppButton size="sm" ariaLabel="Pedir agora pelo WhatsApp">
          Pedir Agora
        </WhatsAppButton>
      </nav>
    </header>
  );
}

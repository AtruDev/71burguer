import Image from "next/image";

/**
 * Logo da 71Burguer, em duas variantes:
 *
 * - `mark` — só o "71". Compacto, para a Navbar, onde o lockup empilhado
 *   deixaria o "BURGUER" pequeno demais para ler.
 * - `full` — lockup completo ("71" sobre "BURGUER"), para o Footer.
 *
 * Ambos são PNG com fundo transparente, derivados da arte original
 * (`public/Logo.png`). As dimensões abaixo são as intrínsecas do arquivo;
 * o tamanho de exibição vem do `className` (ex.: "h-10 w-auto").
 */
const VARIANTES = {
  mark: { src: "/logo-71.png", width: 274, height: 240 },
  full: { src: "/logo-71burguer.png", width: 522, height: 420 },
} as const;

type LogoProps = {
  variant?: keyof typeof VARIANTES;
  className?: string;
  /** Usar na Navbar: o logo aparece acima da dobra. */
  priority?: boolean;
};

export default function Logo({
  variant = "full",
  className = "h-11 w-auto",
  priority = false,
}: LogoProps) {
  const { src, width, height } = VARIANTES[variant];

  return (
    <Image
      src={src}
      alt="71Burguer"
      width={width}
      height={height}
      priority={priority}
      className={className}
    />
  );
}

import Image from "next/image";

/**
 * Logo da 71Burguer — usado na Navbar e no Footer.
 *
 * Lockup empilhado ("71" sobre "BURGUER") em PNG com fundo transparente,
 * derivado da arte original (public/Logo.png). Dimensões intrínsecas abaixo;
 * o tamanho de exibição vem do `className` (ex.: "h-11 w-auto").
 */
const LOGO_SRC = "/logo-71burguer.png";
const LOGO_W = 522;
const LOGO_H = 420;

type LogoProps = {
  className?: string;
  /** Usar na Navbar: o logo aparece acima da dobra. */
  priority?: boolean;
};

export default function Logo({
  className = "h-11 w-auto",
  priority = false,
}: LogoProps) {
  return (
    <Image
      src={LOGO_SRC}
      alt="71Burguer"
      width={LOGO_W}
      height={LOGO_H}
      priority={priority}
      className={className}
    />
  );
}

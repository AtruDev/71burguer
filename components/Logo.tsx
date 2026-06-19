/** Logo tipográfico "71BURGUER" — usado na Navbar e no Footer. */
export default function Logo({ className = "" }: { className?: string }) {
  return (
    <span
      className={`font-title text-2xl uppercase leading-none tracking-wide ${className}`}
    >
      <span className="text-accent">71</span>
      <span className="text-light">Burguer</span>
    </span>
  );
}

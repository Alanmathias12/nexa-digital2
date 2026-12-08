type Props = { variant?: "footer" | "inline" | "mark"; className?: string };

/** Assinatura discreta do desenvolvedor. Use poucas vezes e nunca no lugar da marca NEXA DIGITAL. */
export function DevAlanSignature({ variant = "footer", className = "" }: Props) {
  const name = (
    <span className="font-display font-medium text-white/60">
      Dev<span className="text-violet-nexa">.</span>Alan
    </span>
  );
  if (variant === "mark") return <span className={`text-xs ${className}`} aria-label="Dev.Alan">{name}</span>;
  return (
    <span className={`text-xs text-white/40 ${className}`}>
      {variant === "footer" ? "Desenvolvido por " : "Projeto e desenvolvimento: "}
      {name}
    </span>
  );
}

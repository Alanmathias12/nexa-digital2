import Link from "next/link";
import type { ComponentProps } from "react";

type Variant = "primary" | "ghost";
const styles: Record<Variant, string> = {
  primary: "bg-nexa-gradient text-white shadow-glow hover:brightness-110",
  ghost: "border border-line text-white/90 hover:bg-white/5",
};

export function ButtonLink({ variant = "primary", className = "", ...props }: ComponentProps<typeof Link> & { variant?: Variant }) {
  return (
    <Link
      {...props}
      className={`inline-flex min-h-12 items-center justify-center rounded-xl px-6 text-sm font-semibold transition focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-azure-nexa ${styles[variant]} ${className}`}
    />
  );
}

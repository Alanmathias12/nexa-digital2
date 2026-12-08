import { LogoMark } from "@/components/brand/Logo";
import { DevAlanSignature } from "@/components/brand/DevAlanSignature";

export default function Loading() {
  return (
    <div role="status" aria-label="Carregando" className="relative grid min-h-dvh place-items-center bg-ink-950">
      <div className="flex flex-col items-center gap-4">
        <div className="animate-pulse"><LogoMark size={44} /></div>
        <p className="font-display text-sm tracking-[0.14em] text-white/70">NEXA DIGITAL</p>
      </div>
      <DevAlanSignature variant="mark" className="absolute bottom-6" />
    </div>
  );
}

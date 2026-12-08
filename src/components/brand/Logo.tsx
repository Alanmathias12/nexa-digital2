import Link from "next/link";

export function LogoMark({ size = 28 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 32 32" fill="none" aria-hidden="true">
      <defs>
        <linearGradient id="nexa-g" x1="2" y1="2" x2="30" y2="30" gradientUnits="userSpaceOnUse">
          <stop stopColor="#8b5cf6" /><stop offset="1" stopColor="#3b82f6" />
        </linearGradient>
      </defs>
      <path d="M5 27V5l22 22V5" stroke="url(#nexa-g)" strokeWidth="3.4" strokeLinejoin="round" strokeLinecap="round" />
    </svg>
  );
}

export function Logo() {
  return (
    <Link href="/" aria-label="NEXA DIGITAL, página inicial" className="flex items-center gap-2.5 rounded-md focus-visible:outline focus-visible:outline-2 focus-visible:outline-violet-nexa">
      <LogoMark />
      <span className="font-display text-[15px] font-semibold tracking-[0.14em] text-white">
        NEXA <span className="font-medium text-white/60">DIGITAL</span>
      </span>
    </Link>
  );
}

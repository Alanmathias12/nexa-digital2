import Link from "next/link";
import { Logo } from "@/components/brand/Logo";
import { site } from "@/lib/site";

export function Header() {
  return (
    <header className="sticky top-0 z-40 border-b border-line bg-ink-950/80 backdrop-blur-xl">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5">
        <Logo />
        <nav aria-label="Principal" className="hidden items-center gap-8 md:flex">
          {site.nav.map((i) => (
            <Link key={i.href} href={i.href} className="text-sm text-white/70 transition hover:text-white">{i.label}</Link>
          ))}
        </nav>
        <div className="flex items-center gap-2">
          <Link href="/entrar" className="rounded-lg px-3 py-2 text-sm text-white/80 hover:text-white">Entrar</Link>
          <Link href="/cadastro" className="hidden rounded-lg border border-line px-4 py-2 text-sm font-medium text-white hover:bg-white/5 sm:block">Criar conta</Link>
        </div>
      </div>
      <nav aria-label="Principal (celular)" className="flex gap-6 overflow-x-auto border-t border-line px-5 py-2.5 md:hidden">
        {site.nav.map((i) => (
          <Link key={i.href} href={i.href} className="shrink-0 text-sm text-white/70">{i.label}</Link>
        ))}
      </nav>
    </header>
  );
}

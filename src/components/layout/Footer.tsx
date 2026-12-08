import Link from "next/link";
import { Logo } from "@/components/brand/Logo";
import { DevAlanSignature } from "@/components/brand/DevAlanSignature";
import { site } from "@/lib/site";

export function Footer() {
  return (
    <footer className="border-t border-line">
      <div className="mx-auto grid max-w-6xl gap-10 px-5 py-14 md:grid-cols-[1.4fr_1fr_1fr]">
        <div className="space-y-4">
          <Logo />
          <p className="max-w-xs text-sm leading-relaxed text-white/55">{site.tagline}.</p>
        </div>
        <nav aria-label="Loja" className="space-y-3 text-sm">
          <p className="font-medium text-white">Loja</p>
          {site.categories.slice(0, 4).map((c) => (
            <Link key={c.slug} href={`/produtos?categoria=${c.slug}`} className="block text-white/55 hover:text-white">{c.title}</Link>
          ))}
        </nav>
        <nav aria-label="Conta" className="space-y-3 text-sm">
          <p className="font-medium text-white">Conta</p>
          <Link href="/entrar" className="block text-white/55 hover:text-white">Entrar</Link>
          <Link href="/membros" className="block text-white/55 hover:text-white">Área de membros</Link>
          <Link href="/sobre" className="block text-white/55 hover:text-white">Sobre</Link>
        </nav>
      </div>
      <div className="border-t border-line">
        <div className="mx-auto flex max-w-6xl flex-col gap-2 px-5 py-5 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-xs text-white/40">© {new Date().getFullYear()} NEXA DIGITAL. Todos os direitos reservados.</p>
          <DevAlanSignature variant="footer" />
        </div>
      </div>
    </footer>
  );
}

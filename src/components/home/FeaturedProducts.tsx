import { ButtonLink } from "@/components/ui/Button";

/** Os produtos reais virão do Supabase. Sem dados fictícios: enquanto não houver produto, exibimos um estado vazio. */
export function FeaturedProducts() {
  return (
    <section className="mx-auto max-w-6xl px-5 py-16">
      <h2 className="font-display text-2xl font-semibold text-white sm:text-3xl">Produtos em destaque</h2>
      <div className="mt-8 rounded-2xl border border-dashed border-line px-6 py-12 text-center">
        <p className="font-medium text-white">Os primeiros produtos estão a caminho.</p>
        <p className="mx-auto mt-2 max-w-md text-sm leading-relaxed text-white/55">Crie uma conta para acompanhar a abertura do catálogo.</p>
        <ButtonLink href="/cadastro" className="mt-6">Criar minha conta</ButtonLink>
      </div>
    </section>
  );
}

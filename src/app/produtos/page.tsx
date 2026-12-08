import type { Metadata } from "next";
import Link from "next/link";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { ProductCard } from "@/components/products/ProductCard";
import { getPublishedProducts } from "@/lib/products";
import { site } from "@/lib/site";

export const metadata: Metadata = { title: "Produtos" };

export default async function CatalogPage({ searchParams }: { searchParams: Promise<{ categoria?: string }> }) {
  const { categoria } = await searchParams;
  const valid = site.categories.some((c) => c.slug === categoria) ? categoria : undefined;
  const products = await getPublishedProducts(valid);
  const chip = (active: boolean) =>
    `shrink-0 rounded-full border px-4 py-2 text-sm transition ${active ? "border-transparent bg-nexa-gradient text-white" : "border-line text-white/70 hover:bg-white/5"}`;

  return (
    <>
      <Header />
      <main className="mx-auto max-w-6xl px-5 py-12">
        <h1 className="font-display text-3xl font-semibold text-white sm:text-4xl">Produtos</h1>
        <div className="-mx-5 mt-6 flex gap-2 overflow-x-auto px-5 pb-2">
          <Link href="/produtos" className={chip(!valid)}>Todos</Link>
          {site.categories.map((c) => (
            <Link key={c.slug} href={`/produtos?categoria=${c.slug}`} className={chip(valid === c.slug)}>{c.title}</Link>
          ))}
        </div>
        {products.length === 0 ? (
          <div className="mt-8 rounded-2xl border border-dashed border-line px-6 py-14 text-center">
            <p className="font-medium text-white">Nenhum produto disponível nesta categoria ainda.</p>
            <p className="mt-2 text-sm text-white/55">Volte em breve ou veja outras categorias.</p>
          </div>
        ) : (
          <ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {products.map((p) => <li key={p.id}><ProductCard product={p} /></li>)}
          </ul>
        )}
      </main>
      <Footer />
    </>
  );
}

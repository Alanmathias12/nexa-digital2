import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { ButtonLink } from "@/components/ui/Button";
import { categoryLabel, getProductBySlug } from "@/lib/products";
import { formatBRL } from "@/lib/format";

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const product = await getProductBySlug((await params).slug);
  return product ? { title: product.title, description: product.description ?? undefined } : {};
}

export default async function ProductPage({ params }: Props) {
  const product = await getProductBySlug((await params).slug);
  if (!product) notFound();

  return (
    <>
      <Header />
      <main className="mx-auto grid max-w-6xl gap-10 px-5 py-12 lg:grid-cols-[1.3fr_0.7fr]">
        <div>
          <p className="text-sm text-white/50">{categoryLabel(product.category)}</p>
          <h1 className="mt-3 font-display text-3xl font-semibold leading-tight text-white sm:text-4xl">{product.title}</h1>
          {product.description && <p className="mt-6 max-w-2xl leading-relaxed text-white/70">{product.description}</p>}
        </div>
        <aside className="h-fit rounded-3xl border border-line bg-ink-800/70 p-6 shadow-glow lg:sticky lg:top-24">
          <p className="font-display text-3xl font-semibold text-white">{formatBRL(product.price_cents)}</p>
          <ul className="mt-5 space-y-2 text-sm text-white/60">
            {product.format && <li>Formato: {product.format}</li>}
            <li>Pagamento por Pix ou cartão</li>
            <li>Acesso liberado após a confirmação</li>
          </ul>
          <ButtonLink href={`/checkout/${product.slug}`} className="mt-6 w-full">Comprar agora</ButtonLink>
        </aside>
      </main>
      <Footer />
    </>
  );
}

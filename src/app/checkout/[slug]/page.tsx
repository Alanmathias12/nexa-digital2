import type { Metadata } from "next";
import { notFound, redirect } from "next/navigation";
import { Header } from "@/components/layout/Header";
import { CheckoutClient } from "@/components/checkout/CheckoutClient";
import { getProductBySlug } from "@/lib/products";
import { createClient } from "@/lib/supabase/server";

export const metadata: Metadata = { title: "Finalizar compra" };

export default async function CheckoutPage({ params }: { params: Promise<{ slug: string }> }) {
  const product = await getProductBySlug((await params).slug);
  if (!product) notFound();

  const supabase = await createClient();
  const { data: owned } = await supabase.from("entitlements").select("id").eq("product_id", product.id).is("revoked_at", null).maybeSingle();
  if (owned) redirect("/membros");

  const publicKey = process.env.NEXT_PUBLIC_MERCADOPAGO_PUBLIC_KEY;
  const ready = Boolean(publicKey && process.env.MERCADOPAGO_ACCESS_TOKEN);

  return (
    <>
      <Header />
      <main className="mx-auto max-w-lg px-5 py-12">
        <h1 className="mb-8 font-display text-2xl font-semibold text-white">Finalizar compra</h1>
        <div className="rounded-3xl border border-line bg-ink-800/70 p-6 shadow-glow">
          {ready ? (
            <CheckoutClient slug={product.slug} title={product.title} priceCents={product.price_cents} publicKey={publicKey!} />
          ) : (
            <p className="text-sm leading-relaxed text-white/70">Os pagamentos ainda não foram ativados nesta loja. Volte em breve.</p>
          )}
        </div>
      </main>
    </>
  );
}

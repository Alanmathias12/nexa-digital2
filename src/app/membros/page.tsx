import type { Metadata } from "next";
import Link from "next/link";
import { Header } from "@/components/layout/Header";
import { createClient } from "@/lib/supabase/server";
import { signOut } from "@/app/auth/actions";
import { formatBRL } from "@/lib/format";

export const metadata: Metadata = { title: "Área de membros" };

type Access = { id: string; product: { id: string; title: string; format: string | null } };
type OrderRow = { id: string; amount_cents: number; status: string; created_at: string; product: { title: string } | null };
const statusLabel: Record<string, string> = { pending: "Aguardando pagamento", approved: "Aprovado", rejected: "Recusado", refunded: "Reembolsado", cancelled: "Cancelado" };

export default async function MembersPage() {
  const supabase = await createClient();
  const [{ data: access }, { data: orders }] = await Promise.all([
    supabase.from("entitlements").select("id, product:products(id, title, format)").is("revoked_at", null).order("created_at", { ascending: false }),
    supabase.from("orders").select("id, amount_cents, status, created_at, product:products(title)").order("created_at", { ascending: false }),
  ]);
  const items = (access as unknown as Access[] | null) ?? [];
  const history = (orders as unknown as OrderRow[] | null) ?? [];

  return (
    <>
      <Header />
      <main className="mx-auto max-w-4xl space-y-14 px-5 py-12">
        <section>
          <div className="flex items-center justify-between gap-4">
            <h1 className="font-display text-3xl font-semibold text-white">Meus produtos</h1>
            <form action={signOut}><button className="rounded-lg border border-line px-4 py-2 text-sm text-white/80 hover:bg-white/5">Sair</button></form>
          </div>
          {items.length === 0 ? (
            <div className="mt-6 rounded-2xl border border-dashed border-line px-6 py-12 text-center">
              <p className="font-medium text-white">Você ainda não tem produtos.</p>
              <Link href="/produtos" className="mt-3 inline-block text-sm text-white underline underline-offset-4">Ver produtos</Link>
            </div>
          ) : (
            <ul className="mt-6 space-y-3">
              {items.map((a) => (
                <li key={a.id} className="flex items-center justify-between gap-4 rounded-2xl border border-line bg-ink-900 p-5">
                  <div><p className="font-medium text-white">{a.product.title}</p>{a.product.format && <p className="mt-1 text-sm text-white/50">{a.product.format}</p>}</div>
                  <a href={`/api/download/${a.product.id}`} className="shrink-0 rounded-xl bg-nexa-gradient px-5 py-3 text-sm font-semibold text-white">Baixar</a>
                </li>
              ))}
            </ul>
          )}
        </section>
        <section>
          <h2 className="font-display text-xl font-semibold text-white">Histórico de pedidos</h2>
          {history.length === 0 ? <p className="mt-4 text-sm text-white/55">Nenhum pedido ainda.</p> : (
            <ul className="mt-4 divide-y divide-line rounded-2xl border border-line">
              {history.map((o) => (
                <li key={o.id} className="flex flex-wrap items-center justify-between gap-2 p-4 text-sm">
                  <span className="text-white">{o.product?.title ?? "Produto"}</span>
                  <span className="text-white/55">{new Date(o.created_at).toLocaleDateString("pt-BR")} · {formatBRL(o.amount_cents)} · {statusLabel[o.status] ?? o.status}</span>
                </li>
              ))}
            </ul>
          )}
        </section>
      </main>
    </>
  );
}

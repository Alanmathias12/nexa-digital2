import { NextResponse } from "next/server";
import { z } from "zod";
import { createClient } from "@/lib/supabase/server";
import { getProductBySlug } from "@/lib/products";
import { priceWithCoupon } from "@/lib/orders";

const schema = z.object({ slug: z.string().min(1).max(120), code: z.string().min(1).max(40) });

export async function POST(req: Request) {
  const { data: { user } } = await (await createClient()).auth.getUser();
  if (!user) return NextResponse.json({ error: "Faça login para continuar." }, { status: 401 });
  const parsed = schema.safeParse(await req.json().catch(() => null));
  if (!parsed.success) return NextResponse.json({ error: "Dados inválidos." }, { status: 400 });
  const product = await getProductBySlug(parsed.data.slug);
  if (!product) return NextResponse.json({ error: "Produto não encontrado." }, { status: 404 });
  const r = await priceWithCoupon(product.price_cents, parsed.data.code);
  if (r.error) return NextResponse.json({ error: r.error }, { status: 400 });
  return NextResponse.json({ amountCents: r.amount });
}

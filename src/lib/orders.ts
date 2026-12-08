import "server-only";
import { createServiceClient } from "@/lib/supabase/server";

export type PriceResult = { amount: number; couponId: string | null; error?: string };

/** O valor final é SEMPRE calculado aqui, no servidor. Códigos de cupom são guardados em MAIÚSCULAS. */
export async function priceWithCoupon(priceCents: number, code?: string): Promise<PriceResult> {
  if (!code?.trim()) return { amount: priceCents, couponId: null };
  const { data: c } = await createServiceClient().from("coupons").select("*").eq("code", code.trim().toUpperCase()).maybeSingle();
  const invalid = !c || !c.is_active
    || (c.expires_at && new Date(c.expires_at) < new Date())
    || (c.max_uses !== null && c.used_count >= c.max_uses);
  if (invalid) return { amount: priceCents, couponId: null, error: "Cupom inválido ou expirado." };
  const discount = c.percent_off ? Math.floor((priceCents * c.percent_off) / 100) : (c.amount_off_cents ?? 0);
  return { amount: Math.max(priceCents - discount, 0), couponId: c.id };
}

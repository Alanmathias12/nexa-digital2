import { createHmac, timingSafeEqual } from "node:crypto";
import { NextResponse } from "next/server";
import { createServiceClient } from "@/lib/supabase/server";
import { getPaymentClient } from "@/lib/mercadopago/config";

function validSignature(req: Request, dataId: string) {
  const signature = req.headers.get("x-signature");
  const requestId = req.headers.get("x-request-id");
  const secret = process.env.MERCADOPAGO_WEBHOOK_SECRET;
  if (!signature || !requestId || !secret) return false;
  const parts = Object.fromEntries(signature.split(",").map((p) => p.trim().split("=", 2) as [string, string]));
  if (!parts.ts || !parts.v1) return false;
  const manifest = `id:${dataId.toLowerCase()};request-id:${requestId};ts:${parts.ts};`;
  const expected = Buffer.from(createHmac("sha256", secret).update(manifest).digest("hex"));
  const received = Buffer.from(parts.v1);
  return expected.length === received.length && timingSafeEqual(expected, received);
}

export async function POST(req: Request) {
  const url = new URL(req.url);
  const body = await req.json().catch(() => null);
  const dataId = String(url.searchParams.get("data.id") ?? body?.data?.id ?? "");
  const type = url.searchParams.get("type") ?? body?.type;
  if (type !== "payment" || !dataId) return NextResponse.json({ ok: true });

  // 1) A notificação precisa ter sido assinada pelo Mercado Pago.
  if (!validSignature(req, dataId)) return NextResponse.json({ error: "Assinatura inválida." }, { status: 401 });

  // 2) Nunca confiamos no corpo: o pagamento é consultado direto na API do Mercado Pago.
  const payment = await getPaymentClient().get({ id: dataId });
  const orderId = payment.external_reference;
  if (!orderId) return NextResponse.json({ ok: true });

  const db = createServiceClient();
  const { data: order } = await db.from("orders").select("id, amount_cents, status").eq("id", orderId).maybeSingle();
  if (!order) return NextResponse.json({ ok: true });

  // 3) O valor pago precisa ser igual ao valor do pedido.
  if (Math.round((payment.transaction_amount ?? 0) * 100) !== order.amount_cents) {
    return NextResponse.json({ error: "Valor divergente." }, { status: 422 });
  }

  if (payment.status === "approved") {
    await db.rpc("fulfill_order", { p_order_id: order.id, p_mp_payment_id: String(payment.id) });
  } else if (payment.status === "refunded" || payment.status === "charged_back") {
    await db.from("orders").update({ status: "refunded" }).eq("id", order.id);
    await db.from("entitlements").update({ revoked_at: new Date().toISOString() }).eq("order_id", order.id);
  } else if ((payment.status === "rejected" || payment.status === "cancelled") && order.status === "pending") {
    await db.from("orders").update({ status: payment.status }).eq("id", order.id);
  }
  return NextResponse.json({ ok: true });
}

import { NextResponse } from "next/server";
import { z } from "zod";
import { createClient, createServiceClient } from "@/lib/supabase/server";
import { getProductBySlug } from "@/lib/products";
import { priceWithCoupon } from "@/lib/orders";
import { getPaymentClient, isMercadoPagoConfigured } from "@/lib/mercadopago/config";

const schema = z.object({
  slug: z.string().min(1).max(120),
  coupon: z.string().max(40).optional(),
  // Só campos conhecidos do Brick; preço e e-mail NUNCA vêm do navegador.
  formData: z.object({
    token: z.string().optional(),
    installments: z.number().int().min(1).max(12).optional(),
    payment_method_id: z.string().max(40),
    issuer_id: z.union([z.string(), z.number()]).optional(),
    payer: z.object({ identification: z.object({ type: z.string().max(20), number: z.string().max(30) }).optional() }).optional(),
  }),
});

const fail = (error: string, status = 400) => NextResponse.json({ error }, { status });

export async function POST(req: Request) {
  if (!isMercadoPagoConfigured()) return fail("Pagamentos ainda não estão configurados.", 503);
  const { data: { user } } = await (await createClient()).auth.getUser();
  if (!user?.email) return fail("Faça login para continuar.", 401);
  const parsed = schema.safeParse(await req.json().catch(() => null));
  if (!parsed.success) return fail("Dados de pagamento inválidos.");
  const { slug, coupon, formData } = parsed.data;

  const product = await getProductBySlug(slug);
  if (!product) return fail("Produto não encontrado.", 404);

  const db = createServiceClient();
  const { data: owned } = await db.from("entitlements").select("id").eq("user_id", user.id).eq("product_id", product.id).is("revoked_at", null).maybeSingle();
  if (owned) return fail("Você já possui este produto.", 409);

  const price = await priceWithCoupon(product.price_cents, coupon);
  if (price.error) return fail(price.error);
  if (price.amount < 100) return fail("Valor mínimo de pagamento não atingido.");

  const { data: order, error: orderError } = await db.from("orders").insert({
    user_id: user.id, product_id: product.id, coupon_id: price.couponId, amount_cents: price.amount, status: "pending",
  }).select("id").single();
  if (orderError || !order) return fail("Não foi possível criar o pedido.", 500);

  try {
    const payment = await getPaymentClient().create({
      body: {
        transaction_amount: price.amount / 100,
        description: product.title,
        token: formData.token,
        installments: formData.installments ?? 1,
        payment_method_id: formData.payment_method_id,
        issuer_id: formData.issuer_id ? Number(formData.issuer_id) : undefined,
        payer: { email: user.email, identification: formData.payer?.identification },
        external_reference: order.id,
        notification_url: `${process.env.NEXT_PUBLIC_SITE_URL}/api/webhooks/mercadopago`,
      },
      requestOptions: { idempotencyKey: order.id },
    });

    await db.from("orders").update({ mp_payment_id: String(payment.id), payment_method: payment.payment_type_id }).eq("id", order.id);

    if (payment.status === "approved") {
      await db.rpc("fulfill_order", { p_order_id: order.id, p_mp_payment_id: String(payment.id) });
      return NextResponse.json({ orderId: order.id, status: "approved" });
    }
    if (payment.status === "rejected") {
      await db.from("orders").update({ status: "rejected" }).eq("id", order.id);
      return fail("Pagamento recusado. Confira os dados ou tente outro cartão.");
    }
    const tx = payment.point_of_interaction?.transaction_data;
    return NextResponse.json({
      orderId: order.id, status: "pending",
      pix: tx?.qr_code ? { code: tx.qr_code, qrBase64: tx.qr_code_base64 } : undefined,
    });
  } catch {
    await db.from("orders").update({ status: "cancelled" }).eq("id", order.id);
    return fail("Não foi possível processar o pagamento agora. Tente novamente.", 502);
  }
}

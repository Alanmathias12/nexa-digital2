"use client";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { initMercadoPago, Payment as PaymentBrick } from "@mercadopago/sdk-react";
import { formatBRL } from "@/lib/format";

type Props = { slug: string; title: string; priceCents: number; publicKey: string };
type Pix = { code: string; qrBase64?: string };

const field = "min-h-12 flex-1 rounded-xl border border-line bg-ink-900 px-4 text-base text-white placeholder:text-white/30 focus:border-violet-nexa focus:outline-none";

export function CheckoutClient({ slug, title, priceCents, publicKey }: Props) {
  const router = useRouter();
  const [amount, setAmount] = useState(priceCents);
  const [code, setCode] = useState("");
  const [applied, setApplied] = useState<string>();
  const [couponMsg, setCouponMsg] = useState<string>();
  const [error, setError] = useState<string>();
  const [pix, setPix] = useState<Pix>();
  const [orderId, setOrderId] = useState<string>();
  const [copied, setCopied] = useState(false);

  useEffect(() => { initMercadoPago(publicKey, { locale: "pt-BR" }); }, [publicKey]);

  // Pix: consulta o status até o webhook confirmar o pagamento.
  useEffect(() => {
    if (!orderId) return;
    const t = setInterval(async () => {
      const r = await fetch(`/api/orders/${orderId}/status`);
      if (r.ok && (await r.json()).status === "approved") router.push("/membros");
    }, 4000);
    return () => clearInterval(t);
  }, [orderId, router]);

  async function applyCoupon() {
    setCouponMsg(undefined);
    const r = await fetch("/api/coupon", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ slug, code }) });
    const d = await r.json();
    if (!r.ok) return setCouponMsg(d.error);
    setApplied(code); setAmount(d.amountCents); setCouponMsg("Cupom aplicado.");
  }

  async function onSubmit({ formData }: { formData: unknown }) {
    setError(undefined);
    const r = await fetch("/api/checkout", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ slug, coupon: applied, formData }) });
    const d = await r.json();
    if (!r.ok) { setError(d.error); throw new Error(d.error); }
    if (d.status === "approved") return router.push("/membros");
    setOrderId(d.orderId);
    if (d.pix) setPix(d.pix);
  }

  if (pix) {
    return (
      <div className="space-y-5 text-center">
        <h2 className="font-display text-xl font-semibold text-white">Pague com Pix</h2>
        {pix.qrBase64 && <img alt="QR Code Pix" className="mx-auto h-56 w-56 rounded-2xl bg-white p-3" src={`data:image/png;base64,${pix.qrBase64}`} />}
        <p className="text-sm text-white/60">Escaneie o QR Code ou copie o código abaixo no app do seu banco.</p>
        <button className="min-h-12 w-full rounded-xl border border-line text-sm font-semibold text-white" onClick={async () => { await navigator.clipboard.writeText(pix.code); setCopied(true); }}>
          {copied ? "Código copiado" : "Copiar código Pix"}
        </button>
        <p role="status" className="text-sm text-white/50">Aguardando confirmação. Seu acesso é liberado automaticamente.</p>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex items-baseline justify-between gap-4">
        <p className="font-medium text-white">{title}</p>
        <p className="font-display text-xl font-semibold text-white">{formatBRL(amount)}</p>
      </div>
      <div>
        <div className="flex gap-2">
          <input value={code} onChange={(e) => setCode(e.target.value)} placeholder="Cupom de desconto" aria-label="Cupom de desconto" className={field} />
          <button type="button" onClick={applyCoupon} disabled={!code.trim()} className="min-h-12 rounded-xl border border-line px-5 text-sm font-semibold text-white disabled:opacity-50">Aplicar</button>
        </div>
        {couponMsg && <p role="status" className="mt-2 text-sm text-white/60">{couponMsg}</p>}
      </div>
      <PaymentBrick
        key={amount}
        initialization={{ amount: amount / 100 }}
        customization={{ paymentMethods: { creditCard: "all", bankTransfer: ["pix"], maxInstallments: 1 }, visual: { style: { theme: "dark" } } }}
        onSubmit={onSubmit}
      />
      {error && <p role="alert" className="text-sm text-red-300">{error}</p>}
    </div>
  );
}

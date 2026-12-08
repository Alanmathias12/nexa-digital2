import "server-only";
import { MercadoPagoConfig, Payment } from "mercadopago";

/** Preparado para suas credenciais reais (.env.local). Sem token, o checkout fica desativado. */
export const isMercadoPagoConfigured = () => Boolean(process.env.MERCADOPAGO_ACCESS_TOKEN);

export function getPaymentClient() {
  const accessToken = process.env.MERCADOPAGO_ACCESS_TOKEN;
  if (!accessToken) throw new Error("MERCADOPAGO_ACCESS_TOKEN não configurado.");
  return new Payment(new MercadoPagoConfig({ accessToken }));
}

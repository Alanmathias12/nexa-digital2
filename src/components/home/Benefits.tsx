const items = [
  { title: "Pix e cartão", text: "Pagamentos processados pelo Mercado Pago, com confirmação automática." },
  { title: "Acesso automático", text: "Assim que o pagamento é aprovado, o produto é liberado na sua conta." },
  { title: "Materiais protegidos", text: "Arquivos privados, entregues por links temporários só para quem comprou." },
  { title: "Histórico de pedidos", text: "Consulte compras, status e acessos sempre que precisar." },
];

export function Benefits() {
  return (
    <section className="border-y border-line bg-ink-900/60">
      <div className="mx-auto grid max-w-6xl gap-10 px-5 py-16 lg:grid-cols-[0.8fr_1.2fr]">
        <h2 className="font-display text-2xl font-semibold leading-tight text-white sm:text-3xl">Compra simples, entrega sem espera.</h2>
        <dl className="grid gap-x-10 gap-y-8 sm:grid-cols-2">
          {items.map((i) => (
            <div key={i.title}>
              <dt className="font-medium text-white">{i.title}</dt>
              <dd className="mt-1.5 text-sm leading-relaxed text-white/55">{i.text}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}

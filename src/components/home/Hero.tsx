import { ButtonLink } from "@/components/ui/Button";

const flow = [
  { title: "Pedido criado", text: "Você escolhe o produto e aplica seu cupom." },
  { title: "Pagamento confirmado", text: "Pix ou cartão, confirmado pelo Mercado Pago." },
  { title: "Acesso liberado", text: "O produto aparece na sua área de membros." },
];

export function Hero() {
  return (
    <section className="relative overflow-hidden">
      <div aria-hidden className="pointer-events-none absolute -top-40 left-1/2 h-[520px] w-[820px] -translate-x-1/2 rounded-full bg-violet-nexa/20 blur-[120px]" />
      <div aria-hidden className="pointer-events-none absolute right-[-120px] top-40 h-[320px] w-[320px] rounded-full bg-azure-nexa/20 blur-[110px]" />
      <div className="relative mx-auto grid max-w-6xl gap-14 px-5 pb-20 pt-16 md:pt-24 lg:grid-cols-[1.15fr_0.85fr] lg:items-center">
        <div>
          <h1 className="font-display text-[2.5rem] font-semibold leading-[1.05] tracking-tight text-white sm:text-6xl">
            Conhecimento e ferramentas digitais, liberados na hora.
          </h1>
          <p className="mt-6 max-w-xl text-base leading-relaxed text-white/65 sm:text-lg">
            Cursos, e-books, templates e materiais em um só lugar. Pague com Pix ou cartão e acesse o conteúdo assim que o pagamento for confirmado.
          </p>
          <div className="mt-9 flex flex-col gap-3 sm:flex-row">
            <ButtonLink href="/produtos">Ver produtos</ButtonLink>
            <ButtonLink href="/cadastro" variant="ghost">Criar minha conta</ButtonLink>
          </div>
        </div>

        <aside aria-label="Como funciona a entrega" className="rounded-3xl border border-line bg-ink-800/70 p-6 shadow-glow backdrop-blur">
          <p className="text-sm font-medium text-white/80">Da compra ao acesso</p>
          <ol className="mt-6">
            {flow.map((s, i) => (
              <li key={s.title} className="relative flex gap-4 pb-7 last:pb-0">
                {i < flow.length - 1 && <span aria-hidden className="absolute left-[15px] top-9 h-[calc(100%-2rem)] w-px bg-gradient-to-b from-violet-nexa/70 to-azure-nexa/20" />}
                <span aria-hidden className="relative z-10 grid h-8 w-8 shrink-0 place-items-center rounded-full bg-nexa-gradient text-xs font-semibold text-white">{i + 1}</span>
                <div>
                  <p className="text-[15px] font-medium text-white">{s.title}</p>
                  <p className="mt-1 text-sm leading-relaxed text-white/55">{s.text}</p>
                </div>
              </li>
            ))}
          </ol>
        </aside>
      </div>
    </section>
  );
}

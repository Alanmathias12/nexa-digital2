# NEXA DIGITAL

Plataforma de venda de produtos digitais (cursos, e-books, templates, ferramentas e materiais).
Stack: Next.js 15 (App Router), TypeScript, Tailwind CSS, Supabase, Mercado Pago.

## Instalação

1. Requisito: Node.js 20+.
2. `npm install`
3. `cp .env.example .env.local` e preencha as variáveis.
4. No Supabase, crie um projeto e rode `supabase/migrations/001_init.sql` no SQL Editor.
5. `npm run dev` e abra http://localhost:3000

## Credenciais (suas, reais)

| Variável | Onde obter |
| --- | --- |
| `NEXT_PUBLIC_SUPABASE_URL`, `NEXT_PUBLIC_SUPABASE_ANON_KEY`, `SUPABASE_SERVICE_ROLE_KEY` | Supabase > Settings > API |
| `MERCADOPAGO_ACCESS_TOKEN`, `NEXT_PUBLIC_MERCADOPAGO_PUBLIC_KEY` | Mercado Pago > Suas integrações > Credenciais |
| `MERCADOPAGO_WEBHOOK_SECRET` | Mercado Pago > Suas integrações > Webhooks |

Comece com as credenciais de teste. Nunca envie `.env.local` ao Git e nunca use a service role no navegador.

## Primeiro produto e conta de administrador

1. Supabase > SQL Editor: rode `001_init.sql`, `002_product_format_and_first_product.sql` e `003_fulfillment.sql` (cria "Biblioteca de Prompts de IA", **não publicado** e sem arquivo).
2. Crie sua conta em `/cadastro`, confirme o e-mail e rode `supabase/make_admin.sql` com o seu e-mail.
3. Quando o PDF verdadeiro existir: envie para Storage > `products-private` e rode `supabase/publish_first_product.sql`.

## Pagamentos e webhook

1. Preencha as credenciais do Mercado Pago no `.env.local` (comece pelas de teste).
2. Em Suas integrações > Webhooks, cadastre `https://SEU-DOMINIO/api/webhooks/mercadopago`, marque o evento **Pagamentos** e copie o segredo para `MERCADOPAGO_WEBHOOK_SECRET`.
3. O webhook precisa de URL pública. Em desenvolvimento local, use um túnel (ex.: ngrok) e ajuste `NEXT_PUBLIC_SITE_URL`.
4. Fluxo: checkout cria o pedido com o valor calculado no servidor, o Mercado Pago cobra, o webhook valida assinatura, consulta o pagamento e confere o valor, e `fulfill_order` libera o acesso.
5. Cupons: cadastre o código em MAIÚSCULAS na tabela `coupons` (o painel admin fará isso).

## Estrutura

```
src/app/                 rotas (App Router)
src/components/brand/    Logo NEXA DIGITAL e assinatura Dev.Alan
src/components/layout/   Header e Footer
src/components/home/     seções da página inicial
src/components/ui/       componentes reutilizáveis
src/lib/supabase/        clientes de navegador, servidor e admin
src/lib/mercadopago/     configuração do Mercado Pago (servidor)
supabase/migrations/     schema, RLS e bucket privado
```

## Segurança

- Preço, cupom e valor final são calculados no servidor.
- O acesso (`entitlements`) só é criado pelo webhook, com a service role, após validar a assinatura e consultar o pagamento na API do Mercado Pago.
- Arquivos ficam em bucket privado; o download usa URL assinada de curta duração, só para quem tem acesso ativo.
- RLS ativa em todas as tabelas; o painel admin exige `profiles.role = 'admin'`.

## Marcas

NEXA DIGITAL é a marca principal. Dev.Alan aparece só como assinatura discreta: rodapé, página Sobre, painel admin e tela de carregamento (`DevAlanSignature`).

## Próximas etapas

Painel administrativo (produtos, upload do PDF, cupons, clientes e vendas) e página Sobre.

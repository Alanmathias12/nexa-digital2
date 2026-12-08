-- Formato do arquivo (PDF, vídeo, planilha...)
alter table products add column if not exists format text;

-- Primeiro produto para validar a loja.
-- NÃO publicado (is_published = false) e SEM arquivo (file_path = null).
insert into products (slug, title, description, category, price_cents, format, file_path, is_published)
values (
  'biblioteca-de-prompts-de-ia',
  'Biblioteca de Prompts de IA — Edição Completa',
  'Coleção organizada de prompts práticos para inteligência artificial, com aplicações em produtividade, estudos, criação de conteúdo, marketing e negócios.',
  'ebooks', 1990, 'PDF', null, false
)
on conflict (slug) do nothing;

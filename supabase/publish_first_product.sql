-- Rode SOMENTE quando o PDF verdadeiro estiver no bucket products-private.
-- 1) Envie o PDF em Storage > products-private (ex.: biblioteca-de-prompts-de-ia.pdf)
-- 2) Rode:
update products
set file_path = 'biblioteca-de-prompts-de-ia.pdf', is_published = true
where slug = 'biblioteca-de-prompts-de-ia';

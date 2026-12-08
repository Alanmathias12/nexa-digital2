-- Rode DEPOIS de criar sua conta pelo site (/cadastro) e confirmar o e-mail.
-- Troque o e-mail abaixo pelo que você usou no cadastro.
update profiles set role = 'admin'
where id = (select id from auth.users where email = 'SEU_EMAIL_AQUI');

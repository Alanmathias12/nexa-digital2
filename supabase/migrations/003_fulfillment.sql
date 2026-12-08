-- Liberação de acesso: atômica e idempotente (webhooks podem chegar repetidos).
create or replace function fulfill_order(p_order_id uuid, p_mp_payment_id text)
returns void language plpgsql security definer set search_path = public as $$
declare o orders;
begin
  select * into o from orders where id = p_order_id for update;
  if not found or o.status = 'approved' then return; end if;
  update orders set status = 'approved', paid_at = now(), mp_payment_id = p_mp_payment_id where id = p_order_id;
  insert into entitlements (user_id, product_id, order_id) values (o.user_id, o.product_id, o.id)
    on conflict (user_id, product_id) do update set revoked_at = null, order_id = excluded.order_id;
  if o.coupon_id is not null then update coupons set used_count = used_count + 1 where id = o.coupon_id; end if;
end $$;

-- Somente o servidor (service role) pode executar.
revoke all on function fulfill_order(uuid, text) from public, anon, authenticated;
grant execute on function fulfill_order(uuid, text) to service_role;

-- Quem comprou continua enxergando o produto, mesmo se ele for despublicado depois.
create policy "produtos: compradores" on products for select using (
  exists (select 1 from entitlements e where e.product_id = products.id and e.user_id = auth.uid() and e.revoked_at is null)
);

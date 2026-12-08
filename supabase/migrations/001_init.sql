-- NEXA DIGITAL: schema inicial (rode no SQL Editor do Supabase)
create extension if not exists "pgcrypto";

create table profiles (
  id uuid primary key references auth.users on delete cascade,
  full_name text, role text not null default 'customer' check (role in ('customer','admin')),
  created_at timestamptz not null default now()
);

create table products (
  id uuid primary key default gen_random_uuid(),
  slug text unique not null, title text not null, description text,
  category text not null check (category in ('cursos','ebooks','templates','ferramentas','materiais')),
  price_cents integer not null check (price_cents >= 0),
  cover_path text, file_path text,            -- file_path aponta para bucket PRIVADO
  is_published boolean not null default false,
  created_at timestamptz not null default now()
);

create table coupons (
  id uuid primary key default gen_random_uuid(),
  code text unique not null, percent_off integer check (percent_off between 1 and 100),
  amount_off_cents integer check (amount_off_cents > 0),
  max_uses integer, used_count integer not null default 0,
  expires_at timestamptz, is_active boolean not null default true
);

create table orders (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references profiles(id),
  product_id uuid not null references products(id),
  coupon_id uuid references coupons(id),
  amount_cents integer not null,
  status text not null default 'pending' check (status in ('pending','approved','rejected','refunded','cancelled')),
  payment_method text, mp_payment_id text unique,
  created_at timestamptz not null default now(), paid_at timestamptz
);

-- Acesso é criado SOMENTE pelo webhook (service role), nunca pelo navegador.
create table entitlements (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references profiles(id),
  product_id uuid not null references products(id),
  order_id uuid not null references orders(id),
  revoked_at timestamptz, created_at timestamptz not null default now(),
  unique (user_id, product_id)
);

alter table profiles enable row level security;
alter table products enable row level security;
alter table coupons enable row level security;
alter table orders enable row level security;
alter table entitlements enable row level security;

create function is_admin() returns boolean language sql stable security definer as
$$ select exists (select 1 from profiles where id = auth.uid() and role = 'admin') $$;

create policy "perfil: próprio" on profiles for select using (id = auth.uid() or is_admin());
create policy "produtos: publicados" on products for select using (is_published or is_admin());
create policy "produtos: admin escreve" on products for all using (is_admin()) with check (is_admin());
create policy "cupons: admin" on coupons for all using (is_admin()) with check (is_admin());
create policy "pedidos: próprios" on orders for select using (user_id = auth.uid() or is_admin());
create policy "acessos: próprios" on entitlements for select using (user_id = auth.uid() or is_admin());

create function handle_new_user() returns trigger language plpgsql security definer as
$$ begin insert into profiles (id, full_name) values (new.id, new.raw_user_meta_data->>'full_name'); return new; end $$;
create trigger on_auth_user_created after insert on auth.users for each row execute function handle_new_user();

-- Bucket privado para os arquivos vendidos (acesso por URL assinada gerada no servidor)
insert into storage.buckets (id, name, public) values ('products-private','products-private', false) on conflict do nothing;

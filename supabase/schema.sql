-- ---------------------------------------------------------------------------
-- Vittoria Vitt — schema base do catálogo, pedidos e prova social
-- Execute no SQL Editor do Supabase.
-- ---------------------------------------------------------------------------

-- Categorias -----------------------------------------------------------------
create table if not exists categories (
  slug     text primary key,
  name     text not null,
  blurb    text not null default '',
  position int  not null default 0
);

-- Produtos -------------------------------------------------------------------
-- Preços SEMPRE em centavos (integer) para evitar erro de ponto flutuante.
create table if not exists products (
  id               text primary key,
  slug             text unique not null,
  name             text not null,
  category         text not null references categories(slug),
  price            integer not null check (price > 0),
  compare_at_price integer check (compare_at_price is null or compare_at_price > price),
  description      text not null default '',
  composition      text,
  colors           text[] not null default '{}',
  -- [{ "size": "M", "inStock": true }]
  variants         jsonb  not null default '[]',
  -- [{ "url": "https://<projeto>.supabase.co/storage/v1/object/public/produtos/x.jpg",
  --    "alt": "descrição da foto" }]
  -- IMPORTANTE: use apenas Supabase Storage ou Vercel Blob. Nunca WordPress
  -- antigo ou domínio externo — foi o que quebrou as imagens do site anterior.
  images           jsonb  not null default '[]',
  is_new           boolean not null default false,
  is_best_seller   boolean not null default false,
  active           boolean not null default true,
  created_at       timestamptz not null default now()
);

create index if not exists products_category_idx on products (category) where active;
create index if not exists products_created_idx  on products (created_at desc);

-- Prova social ---------------------------------------------------------------
-- REGRA: só entra depoimento REAL e autorizado pela cliente.
create table if not exists testimonials (
  id           uuid primary key default gen_random_uuid(),
  author       text not null,
  city         text,
  quote        text not null,
  source       text not null check (source in ('instagram','whatsapp','google','formulario')),
  collected_at date not null default current_date,
  approved     boolean not null default false,
  created_at   timestamptz not null default now()
);

-- Pedidos --------------------------------------------------------------------
create table if not exists orders (
  id                        uuid primary key default gen_random_uuid(),
  user_id                   uuid references auth.users(id) on delete set null,
  email                     text not null,
  stripe_session_id         text unique,
  stripe_payment_intent_id  text,
  status                    text not null default 'pending'
                            check (status in ('pending','paid','shipped','delivered','canceled','refunded')),
  total                     integer not null,  -- centavos
  shipping_address          jsonb,
  tracking_code             text,
  created_at                timestamptz not null default now()
);

create table if not exists order_items (
  id          uuid primary key default gen_random_uuid(),
  order_id    uuid not null references orders(id) on delete cascade,
  product_id  text not null,
  name        text not null,
  size        text not null,
  color       text not null,
  unit_price  integer not null,  -- centavos
  quantity    integer not null check (quantity > 0)
);

-- Newsletter -----------------------------------------------------------------
create table if not exists newsletter_subscribers (
  email      text primary key,
  created_at timestamptz not null default now()
);

-- ---------------------------------------------------------------------------
-- Row Level Security
-- ---------------------------------------------------------------------------
alter table categories   enable row level security;
alter table products     enable row level security;
alter table testimonials enable row level security;
alter table orders       enable row level security;
alter table order_items  enable row level security;

-- Catálogo é público (somente leitura)
create policy "categories_public_read" on categories
  for select using (true);

create policy "products_public_read" on products
  for select using (active);

-- Só depoimentos aprovados são visíveis
create policy "testimonials_public_read" on testimonials
  for select using (approved);

-- Cada cliente vê apenas os próprios pedidos
create policy "orders_owner_read" on orders
  for select using (auth.uid() = user_id);

create policy "order_items_owner_read" on order_items
  for select using (
    exists (
      select 1 from orders
      where orders.id = order_items.order_id
        and orders.user_id = auth.uid()
    )
  );

-- Escrita de pedidos acontece só via service role (webhook da Stripe),
-- que ignora RLS por padrão. Nenhuma policy de insert para `anon`.

-- ---------------------------------------------------------------------------
-- Storage: bucket público para as fotos de produto
-- ---------------------------------------------------------------------------
insert into storage.buckets (id, name, public)
values ('produtos', 'produtos', true)
on conflict (id) do nothing;

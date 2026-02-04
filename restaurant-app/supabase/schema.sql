create table if not exists public.products (
  id text primary key,
  name text not null,
  description text,
  price numeric not null,
  category_id text not null,
  unit text not null,
  current_stock int not null default 0,
  min_stock int not null default 0,
  image_url text,
  is_active boolean not null default true,
  created_at timestamptz default now(),
  updated_at timestamptz default now()
);

create table if not exists public.orders (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null,
  table_number int not null default 0,
  status text not null default 'pending',
  total_amount numeric not null default 0,
  created_at timestamptz default now(),
  updated_at timestamptz default now()
);

create table if not exists public.order_items (
  id uuid primary key default gen_random_uuid(),
  order_id uuid not null references public.orders(id) on delete cascade,
  product_id text not null,
  name text not null,
  unit_price numeric not null,
  quantity int not null,
  created_at timestamptz default now(),
  updated_at timestamptz default now()
);

create table if not exists public.inventory_movements (
  id uuid primary key default gen_random_uuid(),
  product_id text not null,
  type text not null check (type in ('in','out')),
  quantity int not null,
  reason text,
  created_at timestamptz default now()
);

create table if not exists public.reservations (
  id uuid primary key default gen_random_uuid(),
  customer_name text not null,
  phone text,
  party_size int not null,
  date date not null,
  time time not null,
  table_number int,
  status text not null default 'pending',
  created_at timestamptz default now(),
  updated_at timestamptz default now()
);

create table if not exists public.recipes (
  id uuid primary key default gen_random_uuid(),
  dish_id text not null references public.products(id) on delete cascade,
  created_at timestamptz default now(),
  updated_at timestamptz default now()
);

create table if not exists public.recipe_items (
  id uuid primary key default gen_random_uuid(),
  recipe_id uuid not null references public.recipes(id) on delete cascade,
  ingredient_id text not null references public.products(id),
  quantity numeric not null,
  unit text not null,
  created_at timestamptz default now(),
  updated_at timestamptz default now()
);

create table if not exists public.tables (
  table_number int primary key,
  capacity int not null,
  created_at timestamptz default now(),
  updated_at timestamptz default now()
);

create table if not exists public.settings (
  key text primary key,
  pending_threshold_min int not null default 15,
  preparing_threshold_min int not null default 10,
  updated_at timestamptz default now()
);

create table if not exists public.settings_audit (
  id uuid primary key default gen_random_uuid(),
  key text not null,
  user_id text,
  old_pending_threshold_min int,
  old_preparing_threshold_min int,
  new_pending_threshold_min int not null,
  new_preparing_threshold_min int not null,
  updated_at timestamptz default now()
);

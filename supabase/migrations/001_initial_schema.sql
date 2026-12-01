-- SkillNest — initial schema (Supabase / PostgreSQL)
-- Run with: supabase db push   (or paste into the Supabase SQL editor)
-- RLS is enabled on every table. Admin checks use a boolean flag on
-- profiles.is_admin; in production prefer a dedicated admin role claim.

create extension if not exists "pgcrypto";

-- ---------------------------------------------------------------- categories
create table if not exists public.categories (
  id uuid primary key default gen_random_uuid(),
  name text not null unique,
  slug text not null unique,
  description text,
  image_url text,
  created_at timestamptz not null default now()
);

-- ---------------------------------------------------------------- profiles
create table if not exists public.profiles (
  id uuid primary key references auth.users (id) on delete cascade,
  full_name text not null,
  email text not null unique,
  phone text,
  role text not null check (role in ('buyer', 'seller', 'admin')) default 'buyer',
  avatar_url text,
  is_admin boolean not null default false,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.seller_profiles (
  id uuid primary key default gen_random_uuid(),
  profile_id uuid not null references public.profiles (id) on delete cascade unique,
  university text not null,
  department text,
  student_id text,
  bio text,
  skills text[] not null default '{}',
  verified boolean not null default false,
  verified_at timestamptz,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- ---------------------------------------------------------------- services
create table if not exists public.services (
  id uuid primary key default gen_random_uuid(),
  seller_id uuid not null references public.profiles (id) on delete cascade,
  category_id uuid references public.categories (id) on delete set null,
  title text not null,
  description text not null,
  price integer not null check (price >= 0),
  delivery_days integer not null check (delivery_days >= 1) default 3,
  revisions integer not null check (revisions >= 0) default 2,
  image_url text,
  status text not null check (status in ('approved', 'pending', 'rejected')) default 'pending',
  featured boolean not null default false,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
create index if not exists idx_services_category on public.services (category_id);
create index if not exists idx_services_seller on public.services (seller_id);
create index if not exists idx_services_status on public.services (status);

-- ---------------------------------------------------------------- orders
create table if not exists public.orders (
  id uuid primary key default gen_random_uuid(),
  ref text not null unique,
  service_id uuid not null references public.services (id) on delete restrict,
  buyer_id uuid not null references public.profiles (id) on delete cascade,
  seller_id uuid not null references public.profiles (id) on delete cascade,
  amount integer not null check (amount >= 0),
  commission integer not null check (commission >= 0) default 0,
  seller_earnings integer not null check (seller_earnings >= 0) default 0,
  status text not null check (status in (
    'Pending Payment','Payment Confirmed','Order Accepted','In Progress',
    'Work Submitted','Revision Requested','Completed','Cancelled','Disputed','Refunded'
  )) default 'Pending Payment',
  requirements text,
  delivery_days integer not null default 3,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  constraint commission_split check (amount = commission + seller_earnings)
);
create index if not exists idx_orders_buyer on public.orders (buyer_id);
create index if not exists idx_orders_seller on public.orders (seller_id);
create index if not exists idx_orders_status on public.orders (status);

create table if not exists public.order_messages (
  id uuid primary key default gen_random_uuid(),
  order_id uuid not null references public.orders (id) on delete cascade,
  sender_id uuid not null references public.profiles (id) on delete cascade,
  body text not null,
  attachment_url text,
  created_at timestamptz not null default now()
);
create index if not exists idx_order_messages_order on public.order_messages (order_id);

-- ---------------------------------------------------------------- reviews
create table if not exists public.reviews (
  id uuid primary key default gen_random_uuid(),
  order_id uuid not null references public.orders (id) on delete cascade,
  service_id uuid not null references public.services (id) on delete cascade,
  buyer_id uuid not null references public.profiles (id) on delete cascade,
  rating integer not null check (rating between 1 and 5),
  comment text,
  created_at timestamptz not null default now(),
  unique (order_id)
);

-- ------------------------------------------------------- money: transactions
create table if not exists public.transactions (
  id uuid primary key default gen_random_uuid(),
  order_id uuid references public.orders (id) on delete set null,
  ref text not null unique,
  kind text not null check (kind in ('payment','commission','payout','refund','featured','subscription')),
  amount integer not null,
  provider text,
  provider_ref text,
  status text not null check (status in ('pending','confirmed','failed','refunded')) default 'pending',
  created_at timestamptz not null default now()
);
create index if not exists idx_transactions_order on public.transactions (order_id);

create table if not exists public.commissions (
  id uuid primary key default gen_random_uuid(),
  order_id uuid not null references public.orders (id) on delete cascade unique,
  rate numeric(5,4) not null default 0.10,
  amount integer not null check (amount >= 0),
  created_at timestamptz not null default now()
);

create table if not exists public.withdrawals (
  id uuid primary key default gen_random_uuid(),
  seller_id uuid not null references public.profiles (id) on delete cascade,
  amount integer not null check (amount >= 500),
  method text not null check (method in ('bKash','Nagad','Bank Transfer')),
  account text not null,
  status text not null check (status in ('Pending','Approved','Paid','Rejected')) default 'Pending',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
create index if not exists idx_withdrawals_seller on public.withdrawals (seller_id);

-- ------------------------------------------------- featured / subscriptions
create table if not exists public.featured_services (
  id uuid primary key default gen_random_uuid(),
  service_id uuid not null references public.services (id) on delete cascade,
  price integer not null check (price >= 0),
  starts_at timestamptz not null default now(),
  ends_at timestamptz not null,
  status text not null check (status in ('active','expired','pending')) default 'pending'
);

create table if not exists public.subscriptions (
  id uuid primary key default gen_random_uuid(),
  seller_id uuid not null references public.profiles (id) on delete cascade,
  plan text not null check (plan in ('free','premium')),
  price integer not null default 0,
  status text not null check (status in ('active','cancelled','expired')) default 'active',
  started_at timestamptz not null default now(),
  ends_at timestamptz
);

-- ---------------------------------------------------------------- misc
create table if not exists public.notifications (
  id uuid primary key default gen_random_uuid(),
  profile_id uuid not null references public.profiles (id) on delete cascade,
  title text not null,
  body text,
  read boolean not null default false,
  created_at timestamptz not null default now()
);
create index if not exists idx_notifications_profile on public.notifications (profile_id);

create table if not exists public.disputes (
  id uuid primary key default gen_random_uuid(),
  order_id uuid not null references public.orders (id) on delete cascade,
  raised_by uuid not null references public.profiles (id) on delete cascade,
  reason text not null,
  status text not null check (status in ('open','under_review','resolved','closed')) default 'open',
  resolution text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.platform_settings (
  id integer primary key default 1,
  commission_rate numeric(5,4) not null default 0.10 check (commission_rate >= 0 and commission_rate <= 0.5),
  featured_price integer not null default 500,
  featured_duration_days integer not null default 7,
  premium_price integer not null default 999,
  currency text not null default 'BDT',
  constraint single_row check (id = 1)
);
insert into public.platform_settings (id) values (1) on conflict (id) do nothing;

-- ---------------------------------------------------------------- RLS
alter table public.profiles enable row level security;
alter table public.seller_profiles enable row level security;
alter table public.categories enable row level security;
alter table public.services enable row level security;
alter table public.orders enable row level security;
alter table public.order_messages enable row level security;
alter table public.reviews enable row level security;
alter table public.transactions enable row level security;
alter table public.commissions enable row level security;
alter table public.withdrawals enable row level security;
alter table public.featured_services enable row level security;
alter table public.subscriptions enable row level security;
alter table public.notifications enable row level security;
alter table public.disputes enable row level security;
alter table public.platform_settings enable row level security;

create or replace function public.is_admin() returns boolean
language sql stable security definer as $$
  select exists (select 1 from public.profiles where id = auth.uid() and is_admin);
$$;

-- profiles: anyone can read public fields; only the owner (or admin) writes
create policy "profiles readable" on public.profiles for select using (true);
create policy "profiles self-update" on public.profiles for update using (auth.uid() = id) with check (auth.uid() = id and not is_admin);
create policy "profiles admin-update" on public.profiles for update using (public.is_admin());

-- seller_profiles: readable by all; owner edits; only admin verifies
create policy "seller_profiles readable" on public.seller_profiles for select using (true);
create policy "seller_profiles self-insert" on public.seller_profiles for insert with check (profile_id = auth.uid());
create policy "seller_profiles self-update" on public.seller_profiles for update using (profile_id = auth.uid()) with check (profile_id = auth.uid() and verified = (select verified from public.seller_profiles where id = seller_profiles.id));
create policy "seller_profiles admin-update" on public.seller_profiles for update using (public.is_admin());

-- categories: public read, admin write
create policy "categories readable" on public.categories for select using (true);
create policy "categories admin-write" on public.categories for all using (public.is_admin());

-- services: approved services are public; sellers manage their own; admin approves
create policy "services public read" on public.services for select using (status = 'approved' or seller_id = auth.uid() or public.is_admin());
create policy "services seller insert" on public.services for insert with check (seller_id = auth.uid());
create policy "services seller update" on public.services for update using (seller_id = auth.uid()) with check (seller_id = auth.uid() and status = (select status from public.services where id = services.id));
create policy "services seller delete" on public.services for delete using (seller_id = auth.uid());
create policy "services admin all" on public.services for all using (public.is_admin());

-- orders: only the buyer, the seller, or an admin can read; only buyer creates;
-- status changes go through Edge Functions (service role) — clients cannot
-- change amounts or commission fields.
create policy "orders party read" on public.orders for select using (buyer_id = auth.uid() or seller_id = auth.uid() or public.is_admin());
create policy "orders buyer insert" on public.orders for insert with check (buyer_id = auth.uid());
create policy "orders admin all" on public.orders for all using (public.is_admin());

-- order_messages: only the two parties on the order (or admin)
create policy "order_messages party read" on public.order_messages for select using (
  exists (select 1 from public.orders o where o.id = order_id and (o.buyer_id = auth.uid() or o.seller_id = auth.uid())) or public.is_admin()
);
create policy "order_messages party insert" on public.order_messages for insert with check (
  sender_id = auth.uid() and exists (select 1 from public.orders o where o.id = order_id and (o.buyer_id = auth.uid() or o.seller_id = auth.uid()))
);

-- reviews: public read; only the buyer on the order can write
create policy "reviews readable" on public.reviews for select using (true);
create policy "reviews buyer insert" on public.reviews for insert with check (
  buyer_id = auth.uid() and exists (select 1 from public.orders o where o.id = order_id and o.buyer_id = auth.uid() and o.status = 'Completed')
);

-- money tables: read-only for the parties involved; writes via Edge Functions
create policy "transactions party read" on public.transactions for select using (
  public.is_admin() or exists (select 1 from public.orders o where o.id = order_id and (o.buyer_id = auth.uid() or o.seller_id = auth.uid()))
);
create policy "commissions party read" on public.commissions for select using (
  public.is_admin() or exists (select 1 from public.orders o where o.id = order_id and o.seller_id = auth.uid())
);
create policy "withdrawals seller read" on public.withdrawals for select using (seller_id = auth.uid() or public.is_admin());
create policy "withdrawals seller insert" on public.withdrawals for insert with check (seller_id = auth.uid());
create policy "withdrawals admin update" on public.withdrawals for update using (public.is_admin());

create policy "featured readable" on public.featured_services for select using (true);
create policy "featured admin write" on public.featured_services for all using (public.is_admin());
create policy "subscriptions owner read" on public.subscriptions for select using (seller_id = auth.uid() or public.is_admin());
create policy "notifications owner read" on public.notifications for select using (profile_id = auth.uid() or public.is_admin());
create policy "disputes party read" on public.disputes for select using (
  raised_by = auth.uid() or public.is_admin() or exists (select 1 from public.orders o where o.id = order_id and (o.buyer_id = auth.uid() or o.seller_id = auth.uid()))
);
create policy "disputes party insert" on public.disputes for insert with check (raised_by = auth.uid());
create policy "platform_settings readable" on public.platform_settings for select using (true);
create policy "platform_settings admin update" on public.platform_settings for update using (public.is_admin());

-- ---------------------------------------------------------------- seed data
insert into public.categories (name, slug, description) values
  ('Graphic Design','graphic-design','Logos, branding, posters and social creatives.'),
  ('Video & Animation','video-animation','Editing, motion graphics and short-form video.'),
  ('Photography','photography','Portraits, events and product photography.'),
  ('Social Media Management','social-media','Content calendars, posting and growth.'),
  ('Presentation Design','presentation-design','Pitch decks and academic presentations.'),
  ('Content Writing','content-writing','Articles, copywriting and academic writing.'),
  ('Web Development','web-development','Websites, landing pages and web apps.'),
  ('Programming','programming','Python, Java, C++ and problem solving.'),
  ('Digital Marketing','digital-marketing','SEO, ads and analytics that grow brands.'),
  ('Education & Tutoring','education-tutoring','One-to-one tutoring across subjects.')
on conflict (slug) do nothing;

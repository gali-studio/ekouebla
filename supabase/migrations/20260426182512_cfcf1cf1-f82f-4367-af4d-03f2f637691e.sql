create table public.orders (
  id uuid primary key default gen_random_uuid(),
  stripe_session_id text not null unique,
  stripe_payment_intent_id text,
  customer_email text,
  customer_name text,
  amount_total integer not null,
  currency text not null,
  price_id text,
  status text not null default 'paid',
  environment text not null default 'sandbox',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index idx_orders_session on public.orders(stripe_session_id);
create index idx_orders_email on public.orders(customer_email);

alter table public.orders enable row level security;

-- Only the service role (webhook) can read or write orders.
-- No public/authenticated policies — orders are private to the artist.
create policy "Service role full access"
  on public.orders for all
  to service_role
  using (true)
  with check (true);

create or replace function public.update_updated_at_column()
returns trigger
language plpgsql
set search_path = public
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

create trigger update_orders_updated_at
  before update on public.orders
  for each row
  execute function public.update_updated_at_column();

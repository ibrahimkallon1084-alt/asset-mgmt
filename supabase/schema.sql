-- Asset Management System — schema
-- Safe to run multiple times against the same Supabase project.

create extension if not exists pgcrypto;

-- ---------------------------------------------------------------------
-- Table
-- ---------------------------------------------------------------------
create table if not exists public.assets (
  id uuid primary key default gen_random_uuid(),
  asset_name text not null check (btrim(asset_name) <> ''),
  asset_category text not null check (
    asset_category in (
      'Computers', 'Printers', 'Networking', 'Furniture',
      'Electronics', 'Vehicles', 'Other'
    )
  ),
  asset_description text,
  asset_serial_number text not null unique,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- ---------------------------------------------------------------------
-- Indexes
-- ---------------------------------------------------------------------
create index if not exists assets_asset_category_idx
  on public.assets (asset_category);

create index if not exists assets_created_at_idx
  on public.assets (created_at desc);

create index if not exists assets_asset_serial_number_idx
  on public.assets (asset_serial_number);

-- ---------------------------------------------------------------------
-- updated_at trigger
-- ---------------------------------------------------------------------
create or replace function public.set_updated_at()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

drop trigger if exists set_assets_updated_at on public.assets;

create trigger set_assets_updated_at
  before update on public.assets
  for each row
  execute function public.set_updated_at();

-- ---------------------------------------------------------------------
-- Row Level Security
-- ---------------------------------------------------------------------
alter table public.assets enable row level security;

drop policy if exists "Authenticated users can read assets" on public.assets;
create policy "Authenticated users can read assets"
  on public.assets for select
  to authenticated
  using (true);

drop policy if exists "Authenticated users can insert assets" on public.assets;
create policy "Authenticated users can insert assets"
  on public.assets for insert
  to authenticated
  with check (true);

drop policy if exists "Authenticated users can update assets" on public.assets;
create policy "Authenticated users can update assets"
  on public.assets for update
  to authenticated
  using (true)
  with check (true);

drop policy if exists "Authenticated users can delete assets" on public.assets;
create policy "Authenticated users can delete assets"
  on public.assets for delete
  to authenticated
  using (true);

-- ---------------------------------------------------------------------
-- NOTE: No organization scoping yet — every authenticated user has full
-- read/write access to every row. The natural next step for real
-- multi-tenancy is to add an `organization_id uuid` column (referencing
-- an `organizations` table) and rewrite the policies above to filter on
-- `organization_id = (select organization_id from public.profiles where
-- id = auth.uid())`, or similar.
-- ---------------------------------------------------------------------

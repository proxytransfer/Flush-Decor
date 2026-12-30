-- FlushDecor REV 0.3
-- Apply only to the dedicated FlushDecor Supabase project.
create table if not exists public.products (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique,
  name text not null,
  category text not null default 'Poltrona lounge',
  short_description text not null,
  description text not null,
  dimensions jsonb not null default '{}'::jsonb,
  materials text[] not null default '{}'::text[],
  specifications jsonb not null default '{}'::jsonb,
  hero_image_url text,
  technical_image_url text,
  status text not null default 'draft' check (status in ('draft','published','archived')),
  sort_order integer not null default 100,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.sales_leads (
  id uuid primary key default gen_random_uuid(),
  name text not null check (char_length(trim(name)) between 2 and 120),
  email text not null check (char_length(email) between 5 and 254 and email ~* '^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$'),
  phone text check (phone is null or char_length(phone) <= 40),
  product_slug text not null check (product_slug in ('sao-paulo','nordeste','colecao')),
  message text check (message is null or char_length(message) <= 2000),
  source text not null default 'website' check (source = 'website'),
  request_token uuid not null unique,
  status text not null default 'new' check (status in ('new','contacted','qualified','closed','spam')),
  created_at timestamptz not null default now()
);

create index if not exists sales_leads_created_at_idx on public.sales_leads (created_at desc);
create index if not exists sales_leads_status_idx on public.sales_leads (status);

alter table public.products enable row level security;
alter table public.sales_leads enable row level security;

drop policy if exists "Published products are publicly readable" on public.products;
create policy "Published products are publicly readable"
  on public.products for select to anon, authenticated
  using (status = 'published');

drop policy if exists "Public website can submit qualified leads" on public.sales_leads;
create policy "Public website can submit qualified leads"
  on public.sales_leads for insert to anon
  with check (
    status = 'new'
    and source = 'website'
    and char_length(trim(name)) between 2 and 120
    and char_length(email) between 5 and 254
    and email ~* '^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$'
    and product_slug in ('sao-paulo','nordeste','colecao')
    and (message is null or char_length(message) <= 2000)
  );

-- Data API access is explicit: public can read published catalogue entries
-- and insert leads only. It cannot read, edit or delete commercial leads.
grant usage on schema public to anon, authenticated;
revoke all on public.products from anon, authenticated;
grant select on public.products to anon, authenticated;
revoke all on public.sales_leads from anon, authenticated;
grant insert (name,email,phone,product_slug,message,source,request_token)
  on public.sales_leads to anon;

insert into public.products
(slug,name,category,short_description,description,dimensions,materials,specifications,status,sort_order)
values
(
 'sao-paulo','Cadeira São Paulo','Poltrona lounge',
 'Ferro chato espelhado, nogueira curva e couro preto.',
 'Poltrona lounge reclinada com estrutura lateral em ferro chato espelhado no desenho vetor-flecha, encosto traseiro em nogueira curva e estofamento em couro preto.',
 '{"width_cm":70,"height_cm":78,"depth_cm":96,"seat_height_cm":40}'::jsonb,
 array['Ferro chato espelhado','Nogueira curva','Couro preto'],
 '{"structure":"Ferro chato espelhado (vetor flecha)","backrest":"Nogueira curva","upholstery":"Couro preto","posture":"Lounge reclinada"}'::jsonb,
 'published',10
),
(
 'nordeste','Cadeira Nordeste','Poltrona lounge',
 'Policarbonato transparente moldado, lâmina inox espelhada e pé traseiro em madeira.',
 'Poltrona ergonômica de assento amplo sobre base escultural de três pés. A lateral em policarbonato maciço moldado desenha a foice; a lâmina estrutural em inox espelhado integra a região central sem parafusos aparentes; a coluna central traseira é em madeira e o assento utiliza espuma D33 de alta resiliência.',
 '{"width_cm":78,"height_cm":82,"depth_cm":85,"seat_height_cm":42,"seat_useful_width_cm":62,"seat_useful_depth_cm":56,"arm_height_cm":62,"base_width_cm":74}'::jsonb,
 array['Policarbonato maciço transparente moldado','Aço inox espelhado','Madeira maciça','Espuma D33'],
 '{"structure":"Base de três pés: dois apoios frontais em inox e coluna central traseira em madeira","polycarbonate":"Lateral maciça moldada, 12 mm","blade":"Inox espelhado, 6 mm","upholstery":"Espuma D33 de alta resiliência","continuous_curve_cm":84,"backrest_angle_degrees":105,"visible_fasteners":false}'::jsonb,
 'published',20
)
on conflict (slug) do update set
 name=excluded.name, category=excluded.category,
 short_description=excluded.short_description, description=excluded.description,
 dimensions=excluded.dimensions, materials=excluded.materials,
 specifications=excluded.specifications, status=excluded.status,
 sort_order=excluded.sort_order, updated_at=now();

-- Public product photography bucket. Public means download by known URL;
-- no anonymous upload/list/update/delete policies are created.
insert into storage.buckets (id,name,public,file_size_limit,allowed_mime_types)
values ('flushdecor-products','flushdecor-products',true,8388608,array['image/jpeg','image/png','image/webp'])
on conflict (id) do update set
 public=true,
 file_size_limit=8388608,
 allowed_mime_types=array['image/jpeg','image/png','image/webp'];

-- Tabelas básicas no Supabase (rodar na aba SQL do seu projeto)
create table if not exists public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  name text,
  bio text,
  created_at timestamp with time zone default now()
);

create table if not exists public.places (
  id bigserial primary key,
  name text not null,
  address text,
  owner uuid references auth.users(id) on delete set null,
  created_at timestamp with time zone default now()
);

create table if not exists public.ratings (
  id bigserial primary key,
  place_id bigint references public.places(id) on delete cascade,
  user_id uuid references auth.users(id) on delete cascade,
  rate int check (rate between 1 and 5),
  created_at timestamp with time zone default now()
);

-- Política de Row Level Security
alter table public.profiles enable row level security;
alter table public.places enable row level security;
alter table public.ratings enable row level security;

-- Perfis: usuário pode ver todos e editar apenas o seu
create policy "select profiles for all" on public.profiles for select using (true);
create policy "upsert own profile" on public.profiles for insert with check (auth.uid() = id);
create policy "update own profile" on public.profiles for update using (auth.uid() = id);

-- Places: todos leem; criar exige login; dono pode atualizar/excluir (não implementado na UI)
create policy "select places for all" on public.places for select using (true);
create policy "insert place auth" on public.places for insert with check (auth.uid() = owner);

-- Ratings: todos leem; usuário logado pode avaliar
create policy "select ratings" on public.ratings for select using (true);
create policy "insert rating" on public.ratings for insert with check (auth.role() = 'authenticated');

-- Função SQL para ranking (score = soma das notas)
create or replace function public.get_places_ranking()
returns table(id bigint, name text, score bigint)
language sql
as $$
  select p.id, p.name, coalesce(sum(r.rate),0) as score
  from public.places p
  left join public.ratings r on r.place_id = p.id
  group by p.id, p.name
  order by score desc, name asc
$$;

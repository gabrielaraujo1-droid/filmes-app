-- ============================================================
-- schema.sql — modelo EXATO do enunciado (nomes em português)
-- Rode tudo no SQL Editor do Supabase. Pode rodar por cima do
-- schema antigo: o bloco 0 apaga as tabelas anteriores.
-- ============================================================

-- 0) Limpeza do schema antigo (em inglês) e deste, se já rodou
drop trigger if exists on_auth_user_created on auth.users;
drop function if exists public.handle_new_user() cascade;
drop table if exists public.favorites, public.reviews, public.movies, public.genres, public.profiles cascade;
drop table if exists public.favoritos, public.avaliacoes, public.filmes, public.generos, public.perfis cascade;
drop function if exists public.is_admin() cascade;

-- 1) Tabelas
create table public.perfis (
  id_perfil  bigint generated always as identity primary key,
  user_id    uuid not null unique references auth.users(id) on delete cascade,
  nome       text not null,
  perfil     text not null default 'usuario' check (perfil in ('admin','usuario')),
  created_at timestamptz not null default now()
);

create table public.generos (
  id_genero bigint generated always as identity primary key,
  nome      text not null unique,
  descricao text,
  ativo     boolean not null default true
);

create table public.filmes (
  id_filme       bigint generated always as identity primary key,
  id_genero      bigint not null references public.generos(id_genero) on delete restrict, -- gênero com filmes não pode ser excluído
  titulo         text not null,
  diretor        text,
  ano_lancamento integer check (ano_lancamento > 0),
  duracao        integer check (duracao > 0),   -- em minutos
  classificacao  text
);

create table public.avaliacoes (
  id_avaliacao bigint generated always as identity primary key,
  id_filme     bigint not null references public.filmes(id_filme) on delete cascade,
  user_id      uuid   not null references public.perfis(user_id) on delete cascade,
  nota         smallint not null check (nota between 1 and 5),
  comentario   text,
  created_at   timestamptz not null default now(),
  unique (user_id, id_filme)                    -- uma avaliação por usuário por filme
);

create table public.favoritos (
  id_favorito bigint generated always as identity primary key,
  id_filme    bigint not null references public.filmes(id_filme) on delete cascade,
  user_id     uuid   not null references public.perfis(user_id) on delete cascade,
  created_at  timestamptz not null default now(),
  unique (user_id, id_filme)                    -- não favorita duas vezes
);

create index on public.filmes (id_genero);
create index on public.avaliacoes (id_filme);

-- 2) Cadastro cria o perfil sozinho (sempre como 'usuario')
create function public.handle_new_user() returns trigger
language plpgsql security definer set search_path = public as $$
begin
  insert into public.perfis (user_id, nome)
  values (new.id, coalesce(nullif(new.raw_user_meta_data->>'nome',''), split_part(new.email,'@',1)));
  return new;
end; $$;

create trigger on_auth_user_created after insert on auth.users
for each row execute function public.handle_new_user();

-- Quem já tinha cadastro antes desta migração ganha perfil também
insert into public.perfis (user_id, nome)
select id, split_part(email,'@',1) from auth.users on conflict (user_id) do nothing;

-- 3) is_admin(): security definer para não cair em loop na RLS de perfis
create function public.is_admin() returns boolean
language sql stable security definer set search_path = public as $$
  select exists (select 1 from public.perfis where user_id = auth.uid() and perfil = 'admin');
$$;

-- 4) Permissões de tabela (a RLS abaixo é quem filtra de verdade)
grant select, insert, update, delete on all tables in schema public to authenticated;
grant usage, select on all sequences in schema public to authenticated;

-- 5) RLS
alter table public.perfis     enable row level security;
alter table public.generos    enable row level security;
alter table public.filmes     enable row level security;
alter table public.avaliacoes enable row level security;
alter table public.favoritos  enable row level security;

-- perfis: logado lê todos (precisa do nome do autor); só admin edita; ninguém cria/exclui à mão
create policy perfis_select on public.perfis for select to authenticated using (true);
create policy perfis_update_admin on public.perfis for update to authenticated using (is_admin()) with check (is_admin());

-- generos e filmes: logado lê; só admin grava
create policy generos_select on public.generos for select to authenticated using (true);
create policy generos_admin  on public.generos for all to authenticated using (is_admin()) with check (is_admin());
create policy filmes_select  on public.filmes  for select to authenticated using (true);
create policy filmes_admin   on public.filmes  for all to authenticated using (is_admin()) with check (is_admin());

-- avaliacoes: logado lê; cria/edita só as próprias; exclui as próprias OU qualquer uma se admin (moderação)
create policy aval_select on public.avaliacoes for select to authenticated using (true);
create policy aval_insert on public.avaliacoes for insert to authenticated with check (user_id = auth.uid());
create policy aval_update on public.avaliacoes for update to authenticated using (user_id = auth.uid()) with check (user_id = auth.uid());
create policy aval_delete on public.avaliacoes for delete to authenticated using (user_id = auth.uid() or is_admin());

-- favoritos: só o dono vê, cria e remove (nem o admin vê os dos outros)
create policy fav_select on public.favoritos for select to authenticated using (user_id = auth.uid());
create policy fav_insert on public.favoritos for insert to authenticated with check (user_id = auth.uid());
create policy fav_delete on public.favoritos for delete to authenticated using (user_id = auth.uid());

-- 6) Primeiro admin: cadastre-se no app e depois rode (troque o e-mail):
-- update public.perfis set perfil = 'admin' where user_id = (select id from auth.users where email = 'SEU-EMAIL@exemplo.com');

-- Conferência: todas devem mostrar rowsecurity = true
-- select tablename, rowsecurity from pg_tables where schemaname = 'public';

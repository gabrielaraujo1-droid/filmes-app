-- =====================================================================
-- schema.sql — Filmes App (Supabase / PostgreSQL)
-- Execute este arquivo inteiro, uma única vez, no SQL Editor do Supabase.
--
-- Ordem do arquivo:
--   1. Tabelas
--   2. Trigger: cria o perfil automaticamente quando alguém se cadastra
--   3. Função is_admin()
--   4. RLS (Row Level Security): quem pode fazer o quê
--   5. Como promover o primeiro admin (rodar à mão, depois do cadastro)
-- =====================================================================


-- ---------------------------------------------------------------------
-- 1. TABELAS
-- ---------------------------------------------------------------------

-- profiles: uma linha por pessoa que faz login.
-- O "id" é o MESMO id do usuário em auth.users (a tabela de login do Supabase).
-- "role" só aceita 'admin' ou 'usuario'; todo cadastro nasce 'usuario'.
create table public.profiles (
  id         uuid primary key references auth.users (id) on delete cascade,
  nome       text not null,
  role       text not null default 'usuario' check (role in ('admin', 'usuario')),
  created_at timestamptz not null default now()
);

-- genres: Ação, Comédia, Drama...
create table public.genres (
  id   uuid primary key default gen_random_uuid(),
  nome text not null unique            -- não permite dois gêneros com o mesmo nome
);

-- movies: o catálogo. Cada filme tem UM gênero (relação 1:N).
-- "on delete restrict": não deixa excluir um gênero que ainda tem filmes.
create table public.movies (
  id              uuid primary key default gen_random_uuid(),
  titulo          text not null,
  sinopse         text,
  ano_lancamento  integer check (ano_lancamento > 0),
  duracao_min     integer check (duracao_min > 0),
  poster_url      text,                -- só um link; não fazemos upload de imagem
  genre_id        uuid not null references public.genres (id) on delete restrict,
  created_at      timestamptz not null default now()
);

-- reviews: nota + comentário de um usuário sobre um filme.
-- "unique (user_id, movie_id)": cada usuário avalia cada filme uma única vez.
-- "status": o admin modera ocultando ('oculta'), nunca apagando.
create table public.reviews (
  id         uuid primary key default gen_random_uuid(),
  movie_id   uuid not null references public.movies (id) on delete cascade,
  user_id    uuid not null references public.profiles (id) on delete cascade,
  nota       smallint not null check (nota between 1 and 5),
  comentario text,
  status     text not null default 'visivel' check (status in ('visivel', 'oculta')),
  created_at timestamptz not null default now(),
  unique (user_id, movie_id)
);

-- favorites: tabela de ligação (N:N) entre usuários e filmes.
-- A chave primária composta impede favoritar o mesmo filme duas vezes.
create table public.favorites (
  user_id    uuid not null references public.profiles (id) on delete cascade,
  movie_id   uuid not null references public.movies (id) on delete cascade,
  created_at timestamptz not null default now(),
  primary key (user_id, movie_id)
);

-- Índices: o PostgreSQL NÃO cria índice automático em chave estrangeira.
-- Estes dois aceleram "filmes de um gênero" e "avaliações de um filme".
create index movies_genre_id_idx  on public.movies (genre_id);
create index reviews_movie_id_idx on public.reviews (movie_id);


-- ---------------------------------------------------------------------
-- 2. TRIGGER: cria o perfil quando alguém se cadastra
-- ---------------------------------------------------------------------
-- Quando uma linha nasce em auth.users (cadastro), o banco insere sozinho
-- a linha correspondente em profiles. O "role" não é informado aqui, então
-- vale o padrão 'usuario': NINGUÉM consegue se cadastrar como admin.
-- O nome vem do cadastro (options.data.nome no signUp); se não vier,
-- usamos a parte do e-mail antes do @.
-- "security definer" = a função roda com permissão do dono, porque quem
-- está se cadastrando ainda não tem permissão de escrever em profiles.
create or replace function public.handle_new_user()
returns trigger
language plpgsql
security definer
set search_path = ''
as $$
begin
  insert into public.profiles (id, nome)
  values (
    new.id,
    coalesce(nullif(new.raw_user_meta_data ->> 'nome', ''), split_part(new.email, '@', 1))
  );
  return new;
end;
$$;

create trigger on_auth_user_created
  after insert on auth.users
  for each row execute function public.handle_new_user();


-- ---------------------------------------------------------------------
-- 3. FUNÇÃO is_admin()
-- ---------------------------------------------------------------------
-- Devolve true se o usuário logado (auth.uid()) tem role = 'admin'.
-- É "security definer" para ler profiles SEM passar pela RLS de profiles;
-- senão uma policy de profiles precisaria ler profiles para saber quem é
-- admin e ficaria presa num loop.
create or replace function public.is_admin()
returns boolean
language sql
stable
security definer
set search_path = ''
as $$
  select exists (
    select 1
    from public.profiles
    where id = auth.uid() and role = 'admin'
  );
$$;


-- ---------------------------------------------------------------------
-- 4. RLS — Row Level Security
-- ---------------------------------------------------------------------
-- Ligar a RLS faz o banco NEGAR tudo por padrão. Só passa o que alguma
-- policy permitir. "to authenticated" = só quem está logado.
-- Esconder um link no front-end não protege o dado; a RLS protege.
alter table public.profiles enable row level security;
alter table public.genres   enable row level security;
alter table public.movies   enable row level security;
alter table public.reviews  enable row level security;
alter table public.favorites enable row level security;

-- ===== profiles =====
-- Ler: todo usuário logado lê os perfis. Precisamos disso para mostrar o
-- NOME de quem escreveu cada avaliação. (Efeito colateral aceito: o role
-- de cada pessoa também fica legível para quem está logado.)
create policy "profiles: logado le"
  on public.profiles for select to authenticated
  using (true);

-- Editar: só o admin (é o que impede o usuário de mudar o próprio role).
-- Não há policy de INSERT (quem cria é o trigger) nem de DELETE.
create policy "profiles: admin edita"
  on public.profiles for update to authenticated
  using (public.is_admin())
  with check (public.is_admin());

-- ===== genres =====
-- Todo usuário logado lê; só o admin cria, edita e exclui.
create policy "genres: logado le"
  on public.genres for select to authenticated
  using (true);

create policy "genres: admin gerencia"
  on public.genres for all to authenticated
  using (public.is_admin())
  with check (public.is_admin());

-- ===== movies =====
create policy "movies: logado le"
  on public.movies for select to authenticated
  using (true);

create policy "movies: admin gerencia"
  on public.movies for all to authenticated
  using (public.is_admin())
  with check (public.is_admin());

-- ===== reviews =====
-- Ler: avaliações visíveis, as minhas (mesmo ocultas) e, se admin, todas.
create policy "reviews: ler"
  on public.reviews for select to authenticated
  using (status = 'visivel' or user_id = auth.uid() or public.is_admin());

-- Criar: só em meu nome e sempre como 'visivel'.
create policy "reviews: criar a propria"
  on public.reviews for insert to authenticated
  with check (user_id = auth.uid() and status = 'visivel');

-- Editar nota/comentário: só a minha, enquanto estiver visível.
-- O with check também impede o usuário de se "auto-ocultar" ou mudar o dono.
create policy "reviews: editar a propria"
  on public.reviews for update to authenticated
  using (user_id = auth.uid() and status = 'visivel')
  with check (user_id = auth.uid() and status = 'visivel');

-- Moderar: o admin muda o status (ocultar / reexibir).
create policy "reviews: admin modera"
  on public.reviews for update to authenticated
  using (public.is_admin())
  with check (public.is_admin());

-- Excluir: só a minha. O admin modera ocultando, não apagando.
create policy "reviews: excluir a propria"
  on public.reviews for delete to authenticated
  using (user_id = auth.uid());

-- ===== favorites =====
-- Cada um vê, cria e remove apenas os próprios. Não há UPDATE:
-- favorito não se edita, ou existe ou não existe.
create policy "favorites: ler os proprios"
  on public.favorites for select to authenticated
  using (user_id = auth.uid());

create policy "favorites: criar o proprio"
  on public.favorites for insert to authenticated
  with check (user_id = auth.uid());

create policy "favorites: excluir o proprio"
  on public.favorites for delete to authenticated
  using (user_id = auth.uid());


-- ---------------------------------------------------------------------
-- 5. PRIMEIRO ADMIN (rodar À MÃO, depois de se cadastrar pelo app)
-- ---------------------------------------------------------------------
-- 1) Cadastre-se normalmente pela tela de cadastro (nasce como 'usuario').
-- 2) Troque o e-mail abaixo pelo seu, descomente e rode no SQL Editor.
--    O SQL Editor roda com permissão total, por isso consegue mudar o role.
--
-- update public.profiles
--    set role = 'admin'
--  where id = (select id from auth.users where email = 'SEU_EMAIL@exemplo.com');


-- ---------------------------------------------------------------------
-- CONFERÊNCIA (opcional): todas as tabelas devem aparecer com rowsecurity = true
-- ---------------------------------------------------------------------
-- select tablename, rowsecurity from pg_tables where schemaname = 'public';

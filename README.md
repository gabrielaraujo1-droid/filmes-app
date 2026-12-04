# Filmes App — Avaliação de Filmes

Projeto da disciplina de Desenvolvimento Front-end. Usuários consultam filmes,
dão nota, comentam e montam uma lista de favoritos. O admin cuida do catálogo
e modera as avaliações.

## Tecnologias
React + Vite (JavaScript) · Tailwind v4 · react-router-dom · TanStack Query ·
Supabase (Auth, PostgreSQL, RLS) · GitHub · Vercel

## Perfis
- `admin`: gerencia gêneros e filmes e modera avaliações.
- `usuario`: consulta filmes, avalia e favorita.

## Como a pasta está organizada
- `docs/`: visão, modelo de dados, permissões e rotas (o "porquê").
- `specs/`: uma especificação por funcionalidade, com critérios de aceite (o "o quê").
- `frontend/`: aplicação React (o "como", lado do navegador).
- `database/schema.sql`: tabelas, trigger, função `is_admin()` e RLS (o "como", lado do banco).

## Como rodar
1. No Supabase, rode `database/schema.sql` no SQL Editor e desative a confirmação de e-mail no Auth.
2. Em `frontend/`, copie `.env.example` para `.env` e preencha:
   - `VITE_SUPABASE_URL`
   - `VITE_SUPABASE_PUBLISHABLE_KEY` (só a chave pública, nunca a `service_role`)
3. No terminal, dentro de `frontend/`:
   ```
   npm install
   npm run dev
   ```
4. Abra `http://localhost:5173`.

## Primeiro admin
Cadastre-se pelo app e, no SQL Editor do Supabase, rode o `update` comentado
no fim do `database/schema.sql`, trocando pelo seu e-mail.

## Ordem de construção
1. [SEG] Banco, autenticação, rotas protegidas e layout.
2. [QUA] CRUD de gêneros e filmes, avaliações, favoritos, moderação, visual e deploy.

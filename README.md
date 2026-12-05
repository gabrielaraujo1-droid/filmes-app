# Filmes App — Avaliação de Filmes

Aplicação web da disciplina de Desenvolvimento Front-end. Usuários consultam o catálogo, avaliam filmes com nota e comentário e montam uma lista de favoritos. O administrador cuida do catálogo e modera as avaliações.

- **Site publicado:** https://filmes-app-alpha.vercel.app
- **Repositório:** https://github.com/gabrielaraujo1-droid/filmes-app

## Tecnologias
React + Vite (JavaScript), Tailwind CSS v4, react-router-dom, TanStack Query, Supabase (Auth, PostgreSQL e RLS), GitHub e Vercel.

## Perfis
| Perfil | O que pode fazer |
|---|---|
| `admin` | Cadastrar, editar e excluir gêneros e filmes; excluir avaliações inadequadas (moderação) |
| `usuario` | Ver e filtrar filmes, avaliar (nota de 1 a 5 e comentário), editar ou excluir a própria avaliação, favoritar e desfavoritar |

## Modelo de dados
- `perfis` (id_perfil, user_id, nome, perfil, created_at)
- `generos` (id_genero, nome, descricao, ativo)
- `filmes` (id_filme, id_genero, titulo, diretor, ano_lancamento, duracao, classificacao)
- `avaliacoes` (id_avaliacao, id_filme, user_id, nota, comentario, created_at)
- `favoritos` (id_favorito, id_filme, user_id, created_at)

Relacionamentos: um gênero tem vários filmes; um filme tem várias avaliações; um usuário escreve várias avaliações e favorita vários filmes. Cada usuário tem no máximo uma avaliação e um favorito por filme. A média das notas é calculada na tela, não é coluna.

## Segurança (RLS)
As regras de permissão ficam no banco, não no front-end. Esconder um botão não protege o dado; quem barra de verdade é a Row Level Security do Supabase.

- `generos` e `filmes`: todo usuário logado lê; só o admin grava.
- `avaliacoes`: todo usuário logado lê; cada um cria e edita só as suas; exclui as suas, e o admin exclui qualquer uma.
- `favoritos`: cada usuário vê e altera somente os seus.
- Todo cadastro nasce como `usuario`; o primeiro admin é promovido por SQL.

## Rotas
| Rota | Acesso |
|---|---|
| `/login`, `/cadastro` | Pública |
| `/filmes`, `/filmes/:id`, `/favoritos` | Usuário logado |
| `/admin/generos`, `/admin/filmes`, `/admin/filmes/novo`, `/admin/filmes/:id/editar`, `/admin/avaliacoes` | Somente admin |

## Como rodar localmente
1. No Supabase, rode `database/schema.sql` e depois `database/seed.sql` no SQL Editor.
2. Em Authentication, desative a confirmação de e-mail.
3. Em `frontend/`, crie o arquivo `.env` a partir do `.env.example`:
   ```
   VITE_SUPABASE_URL=https://SEU-PROJETO.supabase.co
   VITE_SUPABASE_PUBLISHABLE_KEY=sua_chave_publica
   ```
4. Instale e rode:
   ```
   cd frontend
   npm install
   npm run dev
   ```
5. Para virar admin, cadastre-se no app e rode no SQL Editor (trocando o e-mail):
   ```sql
   update public.perfis set perfil = 'admin'
   where user_id = (select id from auth.users where email = 'SEU-EMAIL');
   ```

## Estrutura
```
database/   schema.sql (tabelas, trigger, RLS) e seed.sql (dados de exemplo)
docs/       design.md (direção visual)
frontend/   aplicação React (src/pages, components, contexts, routes, services)
```

## Design
Tema de cinema: fundo vinho, detalhes em ouro e cada filme apresentado como um ingresso. Detalhes em `docs/design.md`.

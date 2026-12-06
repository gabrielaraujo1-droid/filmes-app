# Filmes App — Aplicativo de Avaliação de Filmes

Aplicação web completa da disciplina de Desenvolvimento Front-end — Etapa 2 (UNIVALE).
Os usuários consultam o catálogo de filmes, avaliam com nota de 1 a 5 e comentário,
montam uma lista de favoritos e acompanham a nota média de cada filme.
O administrador cuida do catálogo (gêneros e filmes) e modera as avaliações.

- **Site publicado:** https://filmes-app-alpha.vercel.app
- **Repositório:** https://github.com/gabrielaraujo1-droid/filmes-app

## O problema

Quem gosta de cinema não tem um lugar simples para registrar o que achou de cada
filme, ver a opinião de outras pessoas e guardar os favoritos. O Filmes App resolve
isso em um só lugar: catálogo, avaliação, nota média e favoritos, com dois perfis
bem separados — quem assiste e avalia, e quem administra o catálogo.

## Funcionalidades

### Para o usuário (`usuario`)
- Ver o catálogo de filmes, com mini-poster, gênero, ano, duração, classificação
  indicativa e a **nota média com estrelas** calculada das avaliações reais.
- **Buscar** por título ou diretor (sem acento: "inter" encontra "Interestelar").
- Filtrar por gênero.
- Abrir o detalhe do filme e ver todas as avaliações do público.
- Avaliar com nota de 1 a 5 e comentário, **editar ou excluir a própria avaliação**.
- Favoritar e desfavoritar filmes, e ver a lista em `/favoritos`.
- Receber confirmação de cada ação em um **toast** no canto inferior direito,
  que some sozinho (ex.: "Avaliação publicada com sucesso.").

### Para o administrador (`admin`)
- Tudo o que o usuário faz, mais:
- Cadastrar, editar e excluir **gêneros** (com a contagem de filmes de cada um)
  e **filmes**.
- Moderar avaliações: **excluir** qualquer avaliação inadequada.
- Um gênero com filmes não pode ser excluído.

### Em todas as telas
- Tratamento visual de **Carregando, Erro e Sucesso** (e de lista vazia).
- Interface responsiva, com tema de cinema: fundo vinho, detalhes em ouro,
  cada filme apresentado como um ingresso. Detalhes em `docs/design.md`.

## Tecnologias

| Camada | Tecnologia |
|---|---|
| Interface | React 19 + Vite (JavaScript) |
| Estilo | Tailwind CSS v4 |
| Rotas | react-router-dom |
| Dados remotos | TanStack Query (`useQuery` / `useMutation`) |
| Backend | Supabase (Auth, PostgreSQL e RLS) — sem servidor próprio |
| Deploy | Vercel (front-end) e Supabase (banco + autenticação) |
| Versionamento | Git e GitHub |

## Arquitetura

```
Navegador (React + Vite)
  └─ Páginas e componentes (src/pages, src/components)
       └─ Camada de serviços (src/services) — único lugar que fala com o Supabase
            └─ Supabase: Auth + PostgreSQL + RLS
```

Os componentes **não chamam o Supabase diretamente**. Eles usam os serviços
(`movies.js`, `reviews.js`, `genres.js`, `favorites.js`, `auth.js`) e o
TanStack Query, que cuida de buscar, guardar em cache, atualizar a tela
depois de cada ação e mostrar os estados de carregamento, erro e sucesso.

## Modelo de dados

Tabelas em português, exatamente como no `database/schema.sql`:

- `perfis` (id_perfil, user_id, nome, perfil, created_at)
- `generos` (id_genero, nome, descricao, ativo)
- `filmes` (id_filme, id_genero, titulo, diretor, ano_lancamento, duracao, classificacao)
- `avaliacoes` (id_avaliacao, id_filme, user_id, nota, comentario, created_at)
- `favoritos` (id_favorito, id_filme, user_id, created_at)

Relacionamentos: um gênero tem vários filmes; um filme tem várias avaliações;
um usuário escreve várias avaliações e favorita vários filmes. Cada usuário tem
no máximo **uma avaliação e um favorito por filme** (`unique(user_id, id_filme)`).
A média das notas é **calculada na tela**, não é coluna do banco.

## Perfis e segurança (RLS)

| Perfil | O que pode fazer |
|---|---|
| `admin` | Cadastrar, editar e excluir gêneros e filmes; excluir avaliações inadequadas (moderação) |
| `usuario` | Ver e filtrar filmes, avaliar (nota de 1 a 5 e comentário), editar ou excluir a própria avaliação, favoritar e desfavoritar |

As regras de permissão ficam no banco, não no front-end. Esconder um botão não
protege o dado; quem barra de verdade é a Row Level Security do Supabase:

- `generos` e `filmes`: todo usuário logado lê; só o admin grava.
- `avaliacoes`: todo usuário logado lê; cada um cria e edita só as suas;
  exclui as suas, e o admin exclui qualquer uma.
- `favoritos`: cada usuário vê e altera somente os seus.
- `perfis`: todo usuário logado lê; só o admin edita.
- Todo cadastro nasce como `usuario` (criado por trigger no cadastro);
  o primeiro admin é promovido por SQL. Detalhes em `docs/permissoes.md`.

## Rotas

| Rota | Acesso |
|---|---|
| `/login`, `/cadastro` | Pública |
| `/filmes`, `/filmes/:id`, `/favoritos` | Usuário logado |
| `/admin/generos`, `/admin/filmes`, `/admin/filmes/novo`, `/admin/filmes/:id/editar`, `/admin/avaliacoes` | Somente admin |
| Qualquer outra rota | Página 404 |

## Estrutura do projeto

```
.
├── ENTREGA.txt            dados da entrega (aluno, links do site, do repositório e do vídeo)
├── database/
│   ├── schema.sql         tabelas, trigger de perfil, unique e RLS
│   └── seed.sql           6 gêneros e 6 filmes de exemplo
├── docs/
│   ├── design.md          direção visual (paleta, tipografia, componentes)
│   ├── modelo-de-dados.md tabelas e relacionamentos
│   ├── permissoes.md      perfis e regras de RLS
│   ├── rotas.md           rotas e proteção de acesso
│   └── visao.md           visão geral do produto
└── frontend/
    ├── index.html         título, fontes (Fraunces + Figtree) e cor do tema
    ├── vercel.json        configuração do deploy na Vercel
    └── src/
        ├── App.jsx            rotas da aplicação
        ├── main.jsx           entrada (QueryClient, AuthContext, Router)
        ├── index.css          tokens do tema e animações
        ├── contexts/
        │   └── AuthContext.jsx    sessão, perfil do usuário e login/logout
        ├── routes/
        │   ├── RotaPrivada.jsx   bloqueia páginas de quem não está logado
        │   └── RotaAdmin.jsx     bloqueia páginas de quem não é admin
        ├── services/            único lugar que chama o Supabase
        │   ├── supabase.js      cliente do Supabase
        │   ├── auth.js          login, cadastro e perfil
        │   ├── movies.js        listar/criar/editar/excluir filmes
        │   ├── genres.js        listar/criar/editar/excluir gêneros
        │   ├── reviews.js       criar/editar/excluir avaliações
        │   ├── favorites.js     favoritar/desfavoritar e listar favoritos
        │   └── erros.js         mensagens de erro em português
        ├── components/          componentes reutilizáveis
        │   ├── CartaoFilme.jsx, CartaoAvaliacao.jsx, NotaMedia.jsx,
        │   ├── Estrelas.jsx, FormularioAvaliacao.jsx, Botao.jsx,
        │   ├── BotaoFavorito.jsx, Campo.jsx, Aviso.jsx, Toast.jsx,
        │   ├── Estados.jsx (Carregando/Erro/Vazio) e Layout.jsx
        ├── pages/               telas (Login, Cadastro, Filmes, FilmeDetalhe,
        │                        Favoritos, AdminGeneros, AdminFilmes,
        │                        AdminFilmeForm, AdminAvaliacoes, NotFound)
        └── utils/
            └── visual.js         gradientes por gênero, cores da classificação
                                  indicativa e cálculo da média das notas
```

## Como rodar localmente

Pré-requisitos: Node.js 20+ e npm, e um projeto no Supabase.

1. No Supabase, rode `database/schema.sql` e depois `database/seed.sql`
   no SQL Editor. **Atenção:** o `schema.sql` apaga e recria as tabelas —
   rode só na primeira vez, nunca para atualizar um banco com dados.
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

## Scripts

Na pasta `frontend/`:

| Comando | O que faz |
|---|---|
| `npm run dev` | Roda o app em desenvolvimento |
| `npm run build` | Gera a versão de produção (precisa passar sem erro antes de enviar) |
| `npm run preview` | Serve a versão gerada pelo `build` para testar |
| `npm run lint` | Verifica o código com o oxlint |

## Dados de exemplo

O `seed.sql` cadastra 6 gêneros (Drama, Ficção científica, Comédia, Suspense,
Animação e Ação) e 6 filmes: Cidade de Deus, Interestelar, O Auto da
Compadecida, Parasita, Divertida Mente e Tropa de Elite. O catálogo em
produção tem 18 filmes — os 6 do seed mais 12 cadastrados depois, 2 por gênero.

## Entrega

A entrega no AVA é um único `.zip` do projeto, **sem `node_modules`, sem
`dist` e sem `frontend/.env`**, com o `ENTREGA.txt` na raiz, contendo aluno,
projeto, URL da aplicação publicada, repositório GitHub e vídeo no YouTube
(não listado, até 2 minutos).

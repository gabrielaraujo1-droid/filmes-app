# Telas e rotas

| Rota | Acesso | Tela | Aula |
|---|---|---|---|
| /login | Pública | Entrar | SEG |
| /cadastro | Pública | Criar conta | SEG |
| /filmes | Logado | Catálogo + filtro por gênero | SEG |
| /filmes/:id | Logado | Detalhe, média, avaliações e favoritar | SEG/QUA |
| /favoritos | Logado | Minha lista | QUA |
| /admin/generos | Admin | CRUD de gêneros | SEG |
| /admin/filmes | Admin | Lista de filmes | SEG |
| /admin/filmes/novo | Admin | Novo filme | SEG |
| /admin/filmes/:id/editar | Admin | Editar filme | SEG |
| /admin/avaliacoes | Admin | Moderação | QUA |
| * | Pública | 404 | SEG |

## Guardas
- `RotaPrivada`: sem sessão → /login.
- `RotaAdmin`: role ≠ admin → /filmes.
- Dados do servidor com TanStack Query; sessão e perfil em `AuthContext`.

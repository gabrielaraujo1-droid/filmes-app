# Permissões (RLS)

Regra de ouro: o front-end esconde botões; **o banco bloqueia de verdade**.
A função `is_admin()` (security definer) lê `perfis.perfil` de `auth.uid()`.

| Tabela | Ação | admin | usuario | Regra RLS |
|---|---|---|---|---|
| perfis | Ler | todos | todos (logado) | authenticated (precisamos do nome do autor das avaliações) |
| perfis | Criar | ✗ | ✗ | trigger no cadastro, perfil = 'usuario' |
| perfis | Editar | ✓ | ✗ | is_admin() |
| perfis | Excluir | ✗ | ✗ | sem policy |
| generos | Ler | ✓ | ✓ | authenticated |
| generos | Criar/Editar/Excluir | ✓ | ✗ | is_admin() |
| filmes | Ler | ✓ | ✓ | authenticated |
| filmes | Criar/Editar/Excluir | ✓ | ✗ | is_admin() |
| avaliacoes | Ler | todas | todas (logado) | authenticated |
| avaliacoes | Criar | ✓ | ✓ | user_id = auth.uid() |
| avaliacoes | Editar nota/comentário | só as próprias | próprias | user_id = auth.uid() |
| avaliacoes | Excluir | qualquer uma (moderação) | só as próprias | user_id = auth.uid() ou is_admin() |
| favoritos | Ler/Criar/Excluir | próprios | próprios | user_id = auth.uid() |
| favoritos | Editar | ✗ | ✗ | sem policy |

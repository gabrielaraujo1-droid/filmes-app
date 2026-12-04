# Permissões (RLS)

Regra de ouro: o front-end esconde botões; **o banco bloqueia de verdade**.
A função `is_admin()` (security definer) lê `profiles.role` de `auth.uid()`.

| Tabela | Ação | admin | usuario | Regra RLS |
|---|---|---|---|---|
| profiles | Ler | todos | todos (logado) | authenticated (precisamos do nome do autor das avaliações) |
| profiles | Criar | ✗ | ✗ | trigger no cadastro, role = 'usuario' |
| profiles | Editar | ✓ | ✗ | is_admin() |
| profiles | Excluir | ✗ | ✗ | sem policy |
| genres | Ler | ✓ | ✓ | authenticated |
| genres | Criar/Editar/Excluir | ✓ | ✗ | is_admin() |
| movies | Ler | ✓ | ✓ | authenticated |
| movies | Criar/Editar/Excluir | ✓ | ✗ | is_admin() |
| reviews | Ler | todas | visíveis + próprias | status='visivel' ou user_id=auth.uid() ou is_admin() |
| reviews | Criar | ✓ | ✓ | user_id = auth.uid() e status='visivel' |
| reviews | Editar nota/comentário | ✗ | próprias, se visíveis | user_id = auth.uid() e status='visivel' |
| reviews | Ocultar | ✓ | ✗ | is_admin() |
| reviews | Excluir | ✗ | próprias | user_id = auth.uid() |
| favorites | Ler/Criar/Excluir | próprios | próprios | user_id = auth.uid() |
| favorites | Editar | ✗ | ✗ | sem policy |

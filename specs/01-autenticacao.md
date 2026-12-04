# Spec 01 — Autenticação e perfis [SEG]

**História:** Como visitante, quero criar conta e entrar, para usar o sistema.

## Critérios de aceite
- Cadastro com nome, e-mail e senha cria o usuário no Supabase Auth.
- Um trigger cria a linha em `profiles` com `role = 'usuario'`.
- Login válido leva a `/filmes`; inválido mostra mensagem de erro.
- Rotas logadas redirecionam visitante para `/login`.
- Rotas `/admin/*` redirecionam não-admin para `/filmes`.
- Há estados de Loading e Erro nos formulários.

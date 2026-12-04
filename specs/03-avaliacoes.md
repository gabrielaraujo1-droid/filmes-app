# Spec 03 — Avaliações e moderação [QUA]

**Histórias:**
- Como usuário, quero dar nota (1 a 5) e comentar, para compartilhar minha opinião.
- Como usuário, quero editar ou excluir minha avaliação.
- Como usuário, quero ver a média e os comentários de um filme, com o nome de quem comentou.
- Como admin, quero ocultar avaliações inadequadas.

## Critérios de aceite
- Só uma avaliação por usuário por filme (a tela mostra "editar" se já existe).
- Nota fora de 1–5 é recusada.
- A média é calculada na consulta, ignorando avaliações ocultas.
- Avaliação oculta some para os outros usuários; o autor ainda a vê, marcada como oculta.
- Admin vê todas em `/admin/avaliacoes` e pode ocultar ou reexibir.
- Usuário não consegue alterar a avaliação de outra pessoa (testar direto na API).

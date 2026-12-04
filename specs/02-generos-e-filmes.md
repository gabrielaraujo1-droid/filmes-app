# Spec 02 — Gêneros e filmes [SEG]

**Histórias:**
- Como admin, quero cadastrar, editar e excluir gêneros, para organizar o catálogo.
- Como admin, quero cadastrar, editar e excluir filmes, para manter o catálogo.
- Como usuário, quero listar e filtrar filmes por gênero e ver detalhes.

## Critérios de aceite
- Gênero com nome duplicado é recusado com mensagem clara.
- Gênero com filmes vinculados não pode ser excluído (mensagem explicando).
- Filme exige título e gênero; ano e duração são números positivos.
- Catálogo mostra Loading, Erro (com "Tentar novamente") e "nenhum filme encontrado".
- Filtro por gênero atualiza a lista sem recarregar a página.
- Usuário comum não vê o menu Admin e é barrado ao acessar `/admin/*`.
- Excluir sempre pede confirmação.

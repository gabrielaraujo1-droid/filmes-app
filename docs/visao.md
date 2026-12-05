# Visão

**Problema:** quem gosta de cinema não tem um lugar simples para registrar o que
achou dos filmes, guardar favoritos e ver a opinião de outras pessoas.

**Público:** pessoas que querem descobrir filmes por avaliações (`usuario`) e quem
mantém o catálogo e modera comentários (`admin`).

## Fora do escopo
- Upload de imagem ou pôster (não há imagem nem `poster_url` no modelo; o cartão representa o filme com gradiente por gênero e a inicial do título)
- APIs externas (TMDB etc.)
- Seguir usuários, recomendações e notificações
- Vários gêneros por filme
- Edição do próprio perfil

## Decisões
- Moderar = **excluir** a avaliação. Não há coluna `status` nem opção de ocultar.
- A média das notas **não é coluna**: é calculada na tela, a partir das avaliações.
- Cada filme tem **um** gênero.
- Qualquer usuário logado lê `perfis`, para mostrar o nome de quem avaliou.

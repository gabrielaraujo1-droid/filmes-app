# Visão

**Problema:** quem gosta de cinema não tem um lugar simples para registrar o que
achou dos filmes, guardar favoritos e ver a opinião de outras pessoas.

**Público:** pessoas que querem descobrir filmes por avaliações (`usuario`) e quem
mantém o catálogo e modera comentários (`admin`).

## Fora do escopo
- Upload de imagem (o pôster é um link, `poster_url`)
- APIs externas (TMDB etc.)
- Seguir usuários, recomendações e notificações
- Vários gêneros por filme
- Edição do próprio perfil

## Decisões
- Moderar = **ocultar** (`status = 'oculta'`), nunca apagar.
- A média das notas **não é coluna**: é calculada na consulta.
- Cada filme tem **um** gênero.
- Qualquer usuário logado lê `profiles`, para mostrar o nome de quem avaliou.

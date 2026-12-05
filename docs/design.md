# Direção visual

**Conceito:** sala de cinema. Fundo em veludo vinho, detalhes em ouro e cada filme apresentado como um ingresso de papel.

## Cores (tokens em `frontend/src/index.css`)
- veludo-950 `#14090d` (fundo), veludo-900 `#1f0f15` (painéis), veludo-700 `#44212e` (bordas)
- ouro-400 `#e0b04f` (ações e destaques), ouro-300 `#ecc983` (hover e links)
- papel `#f4ead8` (texto e cartões), tinta `#2a1a14` (texto sobre papel)

## Tipografia
- Títulos: Fraunces (serifada, peso forte). Texto: Figtree (sem serifa).

## Princípios
- O ingresso (`CartaoFilme`) é o elemento marcante: faixa dourada, corte tracejado e classificação no canhoto. O resto é discreto.
- Movimento só em resposta ao usuário (hover e clique) e uma abertura suave de página. Respeita `prefers-reduced-motion`.
- Responsivo (1 coluna no celular, 2 no desktop), foco visível, labels em todos os campos e contraste alto.

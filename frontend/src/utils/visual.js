// Helpers visuais do tema cinema (vinho/ouro/papel) — usados pelo cartão,
// pelo detalhe do filme e pelo admin. Só aparência: nada aqui muda dados,
// rotas, RLS ou comportamento.

// Normaliza o nome do gênero para achar o gradiente (tira acento e caixa)
const ACENTOS = { 'á': 'a', 'à': 'a', 'ã': 'a', 'â': 'a', 'é': 'e', 'ê': 'e', 'í': 'i', 'ó': 'o', 'ô': 'o', 'õ': 'o', 'ú': 'u', 'ç': 'c' }
function normalizar(texto) {
  return (texto ?? '')
    .toLowerCase()
    .trim()
    .split('')
    .map((c) => ACENTOS[c] ?? c)
    .join('')
}

// Gradientes 135° da prévia aprovada, um por gênero
const GRADIENTES = {
  drama: 'linear-gradient(135deg, #5B1F2E, #8A6420)',
  animacao: 'linear-gradient(135deg, #0F766E, #7C3AED)',
  'ficcao cientifica': 'linear-gradient(135deg, #172554, #6D28D9)',
  comedia: 'linear-gradient(135deg, #B45309, #DC2626)',
  acao: 'linear-gradient(135deg, #111827, #991B1B)',
  suspense: 'linear-gradient(135deg, #1F2937, #365314)',
}

export function gradienteGenero(nomeGenero) {
  return GRADIENTES[normalizar(nomeGenero)] ?? 'linear-gradient(135deg, #44212E, #8A6420)'
}

// Cores oficiais brasileiras de classificação indicativa
const CLASSIFICACOES = {
  L: { fundo: '#00A651', texto: '#FFFFFF' },
  LIVRE: { fundo: '#00A651', texto: '#FFFFFF' },
  10: { fundo: '#0091DA', texto: '#FFFFFF' },
  12: { fundo: '#F2C200', texto: '#231A00' },
  14: { fundo: '#F58220', texto: '#FFFFFF' },
  16: { fundo: '#E31E24', texto: '#FFFFFF' },
  18: { fundo: '#111111', texto: '#FFFFFF', borda: '#444444' },
}

export function corClassificacao(classificacao) {
  const chave = String(classificacao ?? '').trim().toUpperCase()
  return CLASSIFICACOES[chave] ?? { fundo: '#44212E', texto: '#F4EAD8', borda: null }
}

// Média das notas de um filme (as avaliações vêm no select de listMovies).
// Retorna null quando ainda não há avaliações — o cartão mostra "Sem avaliações".
export function mediaAvaliacoes(filme) {
  const avaliacoes = filme?.avaliacoes
  if (!Array.isArray(avaliacoes) || avaliacoes.length === 0) return null
  const soma = avaliacoes.reduce((total, a) => total + (a.nota ?? 0), 0)
  return { media: soma / avaliacoes.length, total: avaliacoes.length }
}

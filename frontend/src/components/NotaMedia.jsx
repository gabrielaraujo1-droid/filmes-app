import Estrelas from './Estrelas'

// Recebe a lista de avaliações e CALCULA a média aqui (ela não é coluna no banco)
export default function NotaMedia({ avaliacoes }) {
  if (avaliacoes.length === 0) {
    return <div className="painel"><p className="text-papel/70">Ainda sem avaliações. Seja o primeiro a avaliar.</p></div>
  }
  const media = avaliacoes.reduce((soma, a) => soma + a.nota, 0) / avaliacoes.length
  return (
    <div className="painel flex items-center gap-4">
      <span className="font-display text-5xl font-extrabold text-ouro-400">{media.toFixed(1)}</span>
      <div>
        <Estrelas nota={media} />
        <p className="text-sm text-papel/60">{avaliacoes.length} {avaliacoes.length === 1 ? 'avaliação' : 'avaliações'}</p>
      </div>
    </div>
  )
}

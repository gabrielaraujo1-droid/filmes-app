import { Link } from 'react-router-dom'
import Estrelas from './Estrelas'
import { corClassificacao, gradienteGenero, mediaAvaliacoes } from '../utils/visual'

// O card é um mini-pôster: faixa com o gradiente do gênero e a inicial do
// título, corpo em papel com selo do gênero, título, diretor, ano/duração e,
// embaixo do tracejado, estrelas + média e o selo de classificação colorido.
// A média vem de filme.avaliacoes (select de listMovies); quando o filme
// chega sem avaliações (ex.: lista de favoritos), mostra "Sem avaliações".
export default function CartaoFilme({ filme }) {
  const nota = mediaAvaliacoes(filme)
  const classif = corClassificacao(filme.classificacao)
  const inicial = (filme.titulo ?? '?').trim().charAt(0).toUpperCase()

  return (
    <Link
      to={`/filmes/${filme.id_filme}`}
      className="group flex flex-col overflow-hidden rounded-xl bg-[#FFF8EA] text-tinta shadow-md transition duration-300 hover:-translate-y-1 hover:shadow-2xl hover:shadow-black/60 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ouro-400"
    >
      <div
        className="relative flex h-32 items-center justify-center"
        style={{ background: gradienteGenero(filme.generos?.nome) }}
        aria-hidden="true"
      >
        <span className="font-display text-6xl font-black text-white/90 drop-shadow-md transition-transform duration-300 group-hover:scale-110">
          {inicial}
        </span>
        {filme.ano_lancamento && (
          <span className="absolute right-3 top-2 text-xs font-bold text-white/90 drop-shadow">
            {filme.ano_lancamento}
          </span>
        )}
      </div>

      <div className="flex flex-1 flex-col p-4">
        {filme.generos?.nome && (
          <span className="mb-2 self-start rounded-full bg-ouro-400/20 px-2 py-0.5 text-[11px] font-bold uppercase tracking-wide text-[#8A6420]">
            {filme.generos.nome}
          </span>
        )}
        <h3 className="font-display text-xl font-extrabold leading-tight">{filme.titulo}</h3>
        <p className="mt-1 text-sm text-[#6B5D4F]">{filme.diretor}</p>
        <p className="mt-1 text-xs text-[#8A7A66]">
          {filme.ano_lancamento}
          {filme.duracao ? ` · ${filme.duracao} min` : ''}
        </p>

        <div className="mt-3 flex items-center justify-between gap-2 border-t-2 border-dashed border-tinta/20 pt-3">
          {nota ? (
            <span className="flex items-center gap-1.5 text-sm">
              <Estrelas nota={nota.media} />
              <strong>{nota.media.toFixed(1).replace('.', ',')}</strong>
              <span className="text-xs text-tinta/60">({nota.total})</span>
            </span>
          ) : (
            <span className="text-xs text-tinta/60">Sem avaliações</span>
          )}
          <span
            className="rounded-md px-2 py-0.5 text-xs font-bold"
            style={{
              backgroundColor: classif.fundo,
              color: classif.texto,
              border: classif.borda ? `1px solid ${classif.borda}` : 'none',
            }}
          >
            {filme.classificacao || '-'}
          </span>
        </div>
      </div>
    </Link>
  )
}

import { Link } from 'react-router-dom'
import Poster from './Poster'
import NotaMedia from './NotaMedia'

// Card de um filme no catálogo. Recebe o filme por PROPS.
export default function FilmeCard({ filme }) {
  const detalhes = [filme.genres?.nome, filme.ano_lancamento].filter(Boolean).join(', ')

  return (
    <Link
      to={`/filmes/${filme.id}`}
      className="block overflow-hidden rounded-lg border border-slate-200 bg-white hover:shadow-md focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600"
    >
      <Poster url={filme.poster_url} titulo={filme.titulo} />
      <div className="space-y-1 p-3">
        <h3 className="font-semibold text-slate-900">{filme.titulo}</h3>
        {detalhes && <p className="text-sm text-slate-500">{detalhes}</p>}
        <NotaMedia reviews={filme.reviews ?? []} />
      </div>
    </Link>
  )
}

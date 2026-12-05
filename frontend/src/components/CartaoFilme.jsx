import { Link } from 'react-router-dom'

// O card é um ingresso: faixa dourada, corte tracejado e a classificação no "canhoto"
export default function CartaoFilme({ filme }) {
  return (
    <Link
      to={`/filmes/${filme.id_filme}`}
      className="group flex overflow-hidden rounded-lg bg-papel text-tinta shadow-md transition duration-300 hover:-translate-y-1 hover:-rotate-1 hover:shadow-2xl hover:shadow-black/60 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ouro-400"
    >
      <div className="w-3 bg-ouro-500 transition-all duration-300 group-hover:w-5" />
      <div className="flex-1 border-r-2 border-dashed border-tinta/30 p-4">
        <h3 className="font-display text-xl font-extrabold leading-tight">{filme.titulo}</h3>
        <p className="mt-1 text-sm">{filme.diretor}</p>
        <p className="mt-3 text-xs text-tinta/70">{filme.generos?.nome}</p>
        <p className="text-xs text-tinta/70">{filme.ano_lancamento}{filme.duracao ? `, ${filme.duracao} min` : ''}</p>
      </div>
      <div className="flex w-16 flex-col items-center justify-center bg-tinta/5 text-center transition-colors group-hover:bg-ouro-400/30">
        <span className="text-[10px] text-tinta/70">Classif.</span>
        <span className="font-display text-lg font-bold">{filme.classificacao || '-'}</span>
      </div>
    </Link>
  )
}

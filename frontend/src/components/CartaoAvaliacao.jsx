import { Link } from 'react-router-dom'
import Estrelas from './Estrelas'

// Props: avaliacao (objeto), mostrarFilme (true na moderação) e children (botões de ação, opcionais)
export default function CartaoAvaliacao({ avaliacao, mostrarFilme = false, children }) {
  return (
    <article className="painel transition-colors hover:border-ouro-500/60">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div>
          {mostrarFilme && (
            <>
              <Link to={`/filmes/${avaliacao.id_filme}`} className="font-bold text-ouro-300 underline">{avaliacao.filmes?.titulo}</Link>
              <span className="text-sm text-papel/60"> por </span>
            </>
          )}
          <strong>{avaliacao.perfis?.nome ?? 'Usuário'}</strong>
        </div>
        <Estrelas nota={avaliacao.nota} />
      </div>
      <p className="mt-2 text-papel/80">{avaliacao.comentario || 'Sem comentário.'}</p>
      {children && <div className="mt-3 flex gap-2">{children}</div>}
    </article>
  )
}

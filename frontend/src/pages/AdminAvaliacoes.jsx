import { Link } from 'react-router-dom'
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { deleteReview, listAllReviews } from '../services/reviews'
import { mensagemErro } from '../services/erros'
import { Carregando, Erro, Vazio } from '../components/Estados'
import Estrelas from '../components/Estrelas'

// Moderação = excluir a avaliação inadequada (a RLS só permite ao admin apagar as de outros)
export default function AdminAvaliacoes() {
  const qc = useQueryClient()
  const { data, isLoading, error, refetch } = useQuery({ queryKey: ['reviews', 'todas'], queryFn: listAllReviews })
  const excluir = useMutation({
    mutationFn: deleteReview,
    onSuccess: () => qc.invalidateQueries({ queryKey: ['reviews'] }),
  })

  function handleExcluir(a) {
    if (window.confirm(`Excluir a avaliação de ${a.perfis?.nome ?? 'usuário'}? Esta ação não pode ser desfeita.`)) excluir.mutate(a.id_avaliacao)
  }

  return (
    <section>
      <h1 className="mb-6 text-3xl font-extrabold">Moderação de avaliações</h1>
      {isLoading && <Carregando />}
      {error && <Erro error={error} onRetry={refetch} />}
      {data?.length === 0 && <Vazio>Nenhuma avaliação para moderar.</Vazio>}
      {excluir.error && <p role="alert" className="mb-3 text-sm text-red-300">{mensagemErro(excluir.error)}</p>}
      <ul className="space-y-3">
        {data?.map((a) => (
          <li key={a.id_avaliacao} className="painel transition-colors hover:border-ouro-500/60">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div>
                <Link to={`/filmes/${a.id_filme}`} className="font-bold text-ouro-300 underline">{a.filmes?.titulo}</Link>
                <span className="text-sm text-papel/60"> por {a.perfis?.nome ?? 'usuário'}</span>
              </div>
              <Estrelas nota={a.nota} />
            </div>
            <p className="mt-2 text-papel/80">{a.comentario || 'Sem comentário.'}</p>
            <button onClick={() => handleExcluir(a)} disabled={excluir.isPending} className="btn btn-perigo mt-3">Excluir avaliação</button>
          </li>
        ))}
      </ul>
    </section>
  )
}

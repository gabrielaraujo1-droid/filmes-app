import { useState } from 'react'
import { Link } from 'react-router-dom'
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { listAllReviews, setReviewStatus } from '../services/reviews'
import { mensagemErro } from '../services/erros'
import Botao from '../components/Botao'
import Estrelas from '../components/Estrelas'
import { Carregando, ErroMsg, Vazio, Mensagem } from '../components/Estados'

// Moderação: o admin vê TODAS as avaliações e oculta ou reexibe.
// Moderar = mudar o status; nada é apagado.
export default function AdminAvaliacoes() {
  const queryClient = useQueryClient()
  const [mensagem, setMensagem] = useState(null)

  const { data, isLoading, error, refetch } = useQuery({
    queryKey: ['admin-reviews'],
    queryFn: listAllReviews,
  })

  const alterar = useMutation({
    mutationFn: ({ id, status }) => setReviewStatus(id, status),
    onSuccess: (_dados, { status }) => {
      setMensagem({
        tipo: 'sucesso',
        texto: status === 'oculta' ? 'Avaliação ocultada.' : 'Avaliação reexibida.',
      })
      queryClient.invalidateQueries({ queryKey: ['admin-reviews'] })
      queryClient.invalidateQueries({ queryKey: ['reviews'] })
      queryClient.invalidateQueries({ queryKey: ['movies'] })
      queryClient.invalidateQueries({ queryKey: ['favorites'] })
    },
    onError: (e) => setMensagem({ tipo: 'erro', texto: mensagemErro(e) }),
  })

  function handleAlterar(avaliacao) {
    setMensagem(null)
    const novoStatus = avaliacao.status === 'visivel' ? 'oculta' : 'visivel'
    alterar.mutate({ id: avaliacao.id, status: novoStatus })
  }

  return (
    <section className="space-y-6">
      <h1 className="text-2xl font-bold text-slate-900">Moderação de avaliações</h1>

      {mensagem && <Mensagem tipo={mensagem.tipo}>{mensagem.texto}</Mensagem>}

      {isLoading && <Carregando texto="Carregando avaliações..." />}
      {error && <ErroMsg error={error} onRetry={refetch} />}

      {data && data.length === 0 && <Vazio titulo="Nenhuma avaliação ainda" />}

      {data && data.length > 0 && (
        <ul className="space-y-3">
          {data.map((a) => (
            <li key={a.id} className="rounded border border-slate-200 bg-white p-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex flex-wrap items-center gap-2">
                  <Link
                    to={`/filmes/${a.movie_id}`}
                    className="font-semibold text-indigo-600 underline"
                  >
                    {a.movies?.titulo ?? 'Filme removido'}
                  </Link>
                  <span className="text-sm text-slate-500">por {a.profiles?.nome ?? 'Usuário'}</span>
                  <Estrelas nota={a.nota} />
                  {a.status === 'oculta' && (
                    <span className="rounded bg-amber-100 px-2 py-0.5 text-xs text-amber-900">
                      oculta
                    </span>
                  )}
                </div>
                <Botao
                  variante={a.status === 'visivel' ? 'perigo' : 'secundario'}
                  onClick={() => handleAlterar(a)}
                  disabled={alterar.isPending}
                >
                  {a.status === 'visivel' ? 'Ocultar' : 'Reexibir'}
                </Botao>
              </div>
              {a.comentario && <p className="mt-2 text-slate-700">{a.comentario}</p>}
              <p className="mt-1 text-xs text-slate-500">
                {new Date(a.created_at).toLocaleDateString('pt-BR')}
              </p>
            </li>
          ))}
        </ul>
      )}
    </section>
  )
}

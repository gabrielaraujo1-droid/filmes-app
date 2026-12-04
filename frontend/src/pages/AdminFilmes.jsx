import { useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { listMovies, deleteMovie } from '../services/movies'
import { mensagemErro } from '../services/erros'
import Botao from '../components/Botao'
import { Carregando, ErroMsg, Vazio, Mensagem } from '../components/Estados'

// Lista de filmes do admin, com Editar e Excluir.
export default function AdminFilmes() {
  const queryClient = useQueryClient()
  const location = useLocation()

  // A tela do formulário avisa o sucesso pelo "state" da navegação
  const [mensagem, setMensagem] = useState(
    location.state?.sucesso ? { tipo: 'sucesso', texto: location.state.sucesso } : null,
  )

  const { data: filmes, isLoading, error, refetch } = useQuery({
    queryKey: ['movies', ''],
    queryFn: () => listMovies(''),
  })

  const excluir = useMutation({
    mutationFn: (filme) => deleteMovie(filme.id),
    onSuccess: () => {
      setMensagem({ tipo: 'sucesso', texto: 'Filme excluído.' })
      queryClient.invalidateQueries({ queryKey: ['movies'] })
      queryClient.invalidateQueries({ queryKey: ['favorites'] })
      queryClient.invalidateQueries({ queryKey: ['admin-reviews'] })
    },
    onError: (e) => setMensagem({ tipo: 'erro', texto: mensagemErro(e) }),
  })

  function handleExcluir(filme) {
    const aviso = `Excluir "${filme.titulo}"? Isso apaga também as avaliações e os favoritos dele.`
    if (!window.confirm(aviso)) return
    setMensagem(null)
    excluir.mutate(filme)
  }

  return (
    <section className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h1 className="text-2xl font-bold text-slate-900">Gerenciar filmes</h1>
        <Link
          to="/admin/filmes/novo"
          className="rounded bg-indigo-600 px-3 py-1.5 text-sm font-medium text-white hover:bg-indigo-700"
        >
          Novo filme
        </Link>
      </div>

      {mensagem && <Mensagem tipo={mensagem.tipo}>{mensagem.texto}</Mensagem>}

      {isLoading && <Carregando texto="Carregando filmes..." />}
      {error && <ErroMsg error={error} onRetry={refetch} />}

      {filmes && filmes.length === 0 && (
        <Vazio titulo="Nenhum filme cadastrado">
          <Link to="/admin/filmes/novo" className="text-indigo-600 underline">
            Cadastrar o primeiro filme
          </Link>
        </Vazio>
      )}

      {filmes && filmes.length > 0 && (
        <ul className="divide-y divide-slate-200 rounded border border-slate-200 bg-white">
          {filmes.map((f) => (
            <li key={f.id} className="flex flex-wrap items-center justify-between gap-2 px-4 py-3">
              <div>
                <p className="font-medium text-slate-900">{f.titulo}</p>
                <p className="text-sm text-slate-500">
                  {[f.genres?.nome, f.ano_lancamento].filter(Boolean).join(', ')}
                </p>
              </div>
              <div className="flex gap-2">
                <Link
                  to={`/admin/filmes/${f.id}/editar`}
                  className="rounded border border-slate-300 bg-white px-3 py-1.5 text-sm font-medium text-slate-700 hover:bg-slate-50"
                >
                  Editar
                </Link>
                <Botao variante="perigo" onClick={() => handleExcluir(f)} disabled={excluir.isPending}>
                  Excluir
                </Botao>
              </div>
            </li>
          ))}
        </ul>
      )}
    </section>
  )
}

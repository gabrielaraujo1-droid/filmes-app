import { useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { deleteMovie, listMovies } from '../services/movies'
import { mensagemErro } from '../services/erros'
import { Carregando, Erro, Vazio } from '../components/Estados'
import Aviso from '../components/Aviso'
import Botao from '../components/Botao'

export default function AdminFilmes() {
  const qc = useQueryClient()
  const location = useLocation()
  // O formulário de filme manda a mensagem de sucesso pelo state da navegação
  const [sucesso, setSucesso] = useState(location.state?.sucesso ?? '')
  const { data, isLoading, error, refetch } = useQuery({ queryKey: ['movies', ''], queryFn: () => listMovies() })
  const excluir = useMutation({
    mutationFn: deleteMovie,
    onSuccess: () => qc.invalidateQueries({ queryKey: ['movies'] }),
  })

  function handleExcluir(f) {
    if (!window.confirm(`Excluir "${f.titulo}"? As avaliações e favoritos dele também serão apagados.`)) return
    setSucesso('')
    excluir.mutate(f.id_filme, { onSuccess: () => setSucesso('Filme excluído.') })
  }

  return (
    <section>
      <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
        <h1 className="text-3xl font-extrabold">Gerenciar filmes</h1>
        <Link to="/admin/filmes/novo" className="btn btn-ouro">Novo filme</Link>
      </div>
      <Aviso onFechar={() => setSucesso('')}>{sucesso}</Aviso>
      {isLoading && <Carregando />}
      {error && <Erro error={error} onRetry={refetch} />}
      {data?.length === 0 && <Vazio>Nenhum filme cadastrado. Clique em Novo filme.</Vazio>}
      <Aviso tipo="erro">{excluir.error && mensagemErro(excluir.error)}</Aviso>
      <ul className="space-y-2">
        {data?.map((f) => (
          <li key={f.id_filme} className="painel flex flex-wrap items-center justify-between gap-3 py-3 transition-colors hover:border-ouro-500/60">
            <div>
              <strong>{f.titulo}</strong>
              <p className="text-sm text-papel/60">{f.generos?.nome}, {f.ano_lancamento}</p>
            </div>
            <div className="flex gap-2">
              <Link to={`/admin/filmes/${f.id_filme}/editar`} className="btn btn-contorno">Editar</Link>
              <Botao variante="perigo" onClick={() => handleExcluir(f)}>Excluir</Botao>
            </div>
          </li>
        ))}
      </ul>
    </section>
  )
}

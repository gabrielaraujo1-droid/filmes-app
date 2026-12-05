import { useState } from 'react'
import { useQuery } from '@tanstack/react-query'
import { listMovies } from '../services/movies'
import { listGenres } from '../services/genres'
import CartaoFilme from '../components/CartaoFilme'
import { Carregando, Erro, Vazio } from '../components/Estados'

export default function Filmes() {
  const [idGenero, setIdGenero] = useState('') // '' = todos
  const generos = useQuery({ queryKey: ['genres', 'ativos'], queryFn: () => listGenres({ apenasAtivos: true }) })
  // A queryKey inclui o filtro: ao mudar o gênero, o useQuery busca de novo sozinho
  const filmes = useQuery({ queryKey: ['movies', idGenero], queryFn: () => listMovies(idGenero) })

  // Média geral dos filmes listados (soma de todas as notas / total de notas)
  const todasNotas = (filmes.data ?? []).flatMap((f) => f.avaliacoes ?? [])
  const mediaGeral =
    todasNotas.length > 0
      ? todasNotas.reduce((soma, a) => soma + (a.nota ?? 0), 0) / todasNotas.length
      : null

  return (
    <section>
      <div className="mb-6 flex flex-wrap items-end justify-between gap-4 border-b border-ouro-400/30 pb-5">
        <div>
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-ouro-400">Sua sala de cinema</p>
          <h1 className="mt-1 text-4xl font-extrabold">Em cartaz</h1>
          <p className="mt-1 text-papel/70">Descubra, avalie e guarde os filmes que marcaram você.</p>
        </div>
        <div className="flex gap-6 text-right">
          <div>
            <p className="font-display text-3xl font-extrabold text-ouro-400">{filmes.data?.length ?? '—'}</p>
            <p className="text-xs text-papel/60">{filmes.data?.length === 1 ? 'filme' : 'filmes'}</p>
          </div>
          <div>
            <p className="font-display text-3xl font-extrabold text-ouro-400">
              {mediaGeral === null ? '—' : mediaGeral.toFixed(1).replace('.', ',')}
            </p>
            <p className="text-xs text-papel/60">média geral</p>
          </div>
        </div>
      </div>

      <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
        <p className="text-sm text-papel/60">
          {idGenero ? 'Mostrando os filmes do gênero escolhido.' : 'Todos os gêneros, ordenados pelo título.'}
        </p>
        <div>
          <label htmlFor="filtro" className="rotulo">Filtrar por gênero</label>
          <select id="filtro" className="campo" value={idGenero} onChange={(e) => setIdGenero(e.target.value)}>
            <option value="">Todos os gêneros</option>
            {generos.data?.map((g) => <option key={g.id_genero} value={g.id_genero}>{g.nome}</option>)}
          </select>
        </div>
      </div>

      {filmes.isLoading && <Carregando />}
      {filmes.error && <Erro error={filmes.error} onRetry={filmes.refetch} />}
      {filmes.data?.length === 0 && <Vazio>Nenhum filme encontrado para este gênero.</Vazio>}
      <div className="grid gap-4 sm:grid-cols-2">
        {filmes.data?.map((f) => <CartaoFilme key={f.id_filme} filme={f} />)}
      </div>
    </section>
  )
}

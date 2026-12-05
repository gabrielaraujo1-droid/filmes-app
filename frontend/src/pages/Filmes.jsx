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

  return (
    <section>
      <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
        <h1 className="text-3xl font-extrabold">Em cartaz</h1>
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

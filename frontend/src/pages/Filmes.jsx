import { useState } from 'react'
import { Link } from 'react-router-dom'
import { useQuery } from '@tanstack/react-query'
import { useAuth } from '../contexts/AuthContext'
import { listGenres } from '../services/genres'
import { listMovies } from '../services/movies'
import FilmeCard from '../components/FilmeCard'
import CampoSelect from '../components/CampoSelect'
import { Carregando, ErroMsg, Vazio } from '../components/Estados'

// Catálogo. O filtro é um STATE: ao mudar, a queryKey muda e o useQuery busca de novo.
export default function Filmes() {
  const { isAdmin } = useAuth()
  const [genreId, setGenreId] = useState('')

  const generos = useQuery({ queryKey: ['genres'], queryFn: listGenres })
  const filmes = useQuery({
    queryKey: ['movies', genreId],
    queryFn: () => listMovies(genreId),
  })

  return (
    <section className="space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <h1 className="text-2xl font-bold text-slate-900">Filmes</h1>
        <div className="w-full sm:w-64">
          <CampoSelect
            label="Filtrar por gênero"
            id="filtro-genero"
            value={genreId}
            onChange={(e) => setGenreId(e.target.value)}
          >
            <option value="">Todos os gêneros</option>
            {(generos.data ?? []).map((g) => (
              <option key={g.id} value={g.id}>
                {g.nome}
              </option>
            ))}
          </CampoSelect>
        </div>
      </div>

      {filmes.isLoading && <Carregando texto="Carregando filmes..." />}

      {filmes.error && <ErroMsg error={filmes.error} onRetry={filmes.refetch} />}

      {filmes.data && filmes.data.length === 0 && (
        <Vazio titulo="Nenhum filme encontrado">
          {isAdmin ? (
            <Link to="/admin/filmes/novo" className="text-indigo-600 underline">
              Cadastrar um filme
            </Link>
          ) : (
            'Volte mais tarde ou escolha outro gênero.'
          )}
        </Vazio>
      )}

      {filmes.data && filmes.data.length > 0 && (
        <ul className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4">
          {filmes.data.map((filme) => (
            <li key={filme.id}>
              <FilmeCard filme={filme} />
            </li>
          ))}
        </ul>
      )}
    </section>
  )
}

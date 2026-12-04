import { Link } from 'react-router-dom'
import { useQuery } from '@tanstack/react-query'
import { useAuth } from '../contexts/AuthContext'
import { listFavorites } from '../services/favorites'
import FilmeCard from '../components/FilmeCard'
import { Carregando, ErroMsg, Vazio } from '../components/Estados'

export default function Favoritos() {
  const { user } = useAuth()
  const { data, isLoading, error, refetch } = useQuery({
    queryKey: ['favorites'],
    queryFn: () => listFavorites(user.id),
  })

  return (
    <section className="space-y-6">
      <h1 className="text-2xl font-bold text-slate-900">Meus favoritos</h1>

      {isLoading && <Carregando texto="Carregando favoritos..." />}
      {error && <ErroMsg error={error} onRetry={refetch} />}

      {data && data.length === 0 && (
        <Vazio titulo="Você ainda não tem favoritos">
          <Link to="/filmes" className="text-indigo-600 underline">
            Explorar o catálogo
          </Link>
        </Vazio>
      )}

      {data && data.length > 0 && (
        <ul className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4">
          {/* Cada linha de favorites traz o filme dentro de "movies" */}
          {data
            .filter((fav) => fav.movies)
            .map((fav) => (
              <li key={fav.movies.id}>
                <FilmeCard filme={fav.movies} />
              </li>
            ))}
        </ul>
      )}
    </section>
  )
}

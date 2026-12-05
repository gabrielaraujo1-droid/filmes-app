import { useQuery } from '@tanstack/react-query'
import { useAuth } from '../contexts/AuthContext'
import { listFavorites } from '../services/favorites'
import CartaoFilme from '../components/CartaoFilme'
import { Carregando, Erro, Vazio } from '../components/Estados'

export default function Favoritos() {
  const { user } = useAuth()
  const { data, isLoading, error, refetch } = useQuery({ queryKey: ['favorites', user.id], queryFn: () => listFavorites(user.id) })

  return (
    <section>
      <h1 className="mb-6 text-3xl font-extrabold">Meus favoritos</h1>
      {isLoading && <Carregando />}
      {error && <Erro error={error} onRetry={refetch} />}
      {data?.length === 0 && <Vazio>Você ainda não favoritou nenhum filme. Abra um filme e toque em Favoritar.</Vazio>}
      <div className="grid gap-4 sm:grid-cols-2">
        {data?.map((fav) => <CartaoFilme key={fav.id_favorito} filme={fav.filmes} />)}
      </div>
    </section>
  )
}

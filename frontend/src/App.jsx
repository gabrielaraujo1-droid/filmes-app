import { useQuery } from '@tanstack/react-query'
import { listGenres } from './services/genres'

export default function App() {
  // useQuery cuida de buscar os dados e nos entrega os estados da tela
  const { data, isLoading, error, refetch } = useQuery({
    queryKey: ['genres'],
    queryFn: listGenres,
  })

  return (
    <main className="mx-auto max-w-md p-6">
      <h1 className="text-2xl font-bold text-indigo-600">Filmes App</h1>

      {/* Loading */}
      {isLoading && <p className="mt-4">Carregando...</p>}

      {/* Erro, com "Tentar novamente" */}
      {error && (
        <div className="mt-4">
          <p className="text-red-600">Erro: {error.message}</p>
          <button
            onClick={() => refetch()}
            className="mt-2 rounded bg-indigo-600 px-3 py-1 text-white"
          >
            Tentar novamente
          </button>
        </div>
      )}

      {/* Sucesso (aqui, "vazio" também chega como lista de tamanho 0) */}
      {data && <p className="mt-4">Conexão OK. Gêneros encontrados: {data.length}</p>}
    </main>
  )
}
import { Link, useParams } from 'react-router-dom'
import { useQuery } from '@tanstack/react-query'
import { useAuth } from '../contexts/AuthContext'
import { getMovie } from '../services/movies'
import { listReviewsByMovie } from '../services/reviews'
import Poster from '../components/Poster'
import NotaMedia from '../components/NotaMedia'
import Estrelas from '../components/Estrelas'
import BotaoFavorito from '../components/BotaoFavorito'
import AvaliacaoForm from '../components/AvaliacaoForm'
import { Carregando, ErroMsg, Vazio } from '../components/Estados'

export default function FilmeDetalhe() {
  // useParams lê o :id da rota /filmes/:id
  const { id } = useParams()
  const { user, isAdmin } = useAuth()

  const filme = useQuery({ queryKey: ['movie', id], queryFn: () => getMovie(id) })
  const avaliacoes = useQuery({ queryKey: ['reviews', id], queryFn: () => listReviewsByMovie(id) })

  if (filme.isLoading) return <Carregando />
  if (filme.error) return <ErroMsg error={filme.error} onRetry={filme.refetch} />
  if (!filme.data) {
    return (
      <Vazio titulo="Filme não encontrado">
        <Link to="/filmes" className="text-indigo-600 underline">
          Voltar ao catálogo
        </Link>
      </Vazio>
    )
  }

  const f = filme.data
  const detalhes = [f.genres?.nome, f.ano_lancamento, f.duracao_min && `${f.duracao_min} min`]
    .filter(Boolean)
    .join(', ')
  const minha = avaliacoes.data?.find((a) => a.user_id === user.id)

  return (
    <article className="space-y-8">
      <Link to="/filmes" className="text-sm text-indigo-600 underline">
        Voltar ao catálogo
      </Link>

      <div className="grid gap-6 md:grid-cols-[240px_1fr]">
        <div className="max-w-xs overflow-hidden rounded-lg">
          <Poster url={f.poster_url} titulo={f.titulo} />
        </div>

        <div className="space-y-3">
          <h1 className="text-3xl font-bold text-slate-900">{f.titulo}</h1>
          {detalhes && <p className="text-slate-500">{detalhes}</p>}
          {avaliacoes.data && <NotaMedia reviews={avaliacoes.data} />}
          {f.sinopse && <p className="max-w-prose text-slate-700">{f.sinopse}</p>}
          <div className="flex flex-wrap items-start gap-3">
            <BotaoFavorito filmeId={f.id} />
            {isAdmin && (
              <Link
                to={`/admin/filmes/${f.id}/editar`}
                className="rounded border border-slate-300 bg-white px-3 py-1.5 text-sm font-medium text-slate-700 hover:bg-slate-50"
              >
                Editar filme
              </Link>
            )}
          </div>
        </div>
      </div>

      <section className="space-y-4" aria-labelledby="titulo-avaliacoes">
        <h2 id="titulo-avaliacoes" className="text-xl font-semibold text-slate-900">
          Avaliações
        </h2>

        {avaliacoes.isLoading && <Carregando texto="Carregando avaliações..." />}
        {avaliacoes.error && <ErroMsg error={avaliacoes.error} onRetry={avaliacoes.refetch} />}

        {avaliacoes.data && (
          <>
            {/* key = filmeId: o formulário mantém o que foi digitado enquanto a lista atualiza */}
            <AvaliacaoForm key={f.id} filmeId={f.id} minha={minha} />

            {avaliacoes.data.length === 0 ? (
              <Vazio titulo="Ainda não há avaliações">Seja a primeira pessoa a avaliar.</Vazio>
            ) : (
              <ul className="space-y-3">
                {avaliacoes.data.map((a) => (
                  <li key={a.id} className="rounded border border-slate-200 bg-white p-4">
                    <div className="flex flex-wrap items-center gap-2">
                      <strong className="text-slate-900">{a.profiles?.nome ?? 'Usuário'}</strong>
                      {a.user_id === user.id && (
                        <span className="rounded bg-indigo-50 px-2 py-0.5 text-xs text-indigo-700">
                          sua avaliação
                        </span>
                      )}
                      <Estrelas nota={a.nota} />
                      {a.status === 'oculta' && (
                        <span className="rounded bg-amber-100 px-2 py-0.5 text-xs text-amber-900">
                          oculta pela moderação
                        </span>
                      )}
                    </div>
                    {a.comentario && <p className="mt-2 text-slate-700">{a.comentario}</p>}
                    <p className="mt-1 text-xs text-slate-500">
                      {new Date(a.created_at).toLocaleDateString('pt-BR')}
                    </p>
                  </li>
                ))}
              </ul>
            )}
          </>
        )}
      </section>
    </article>
  )
}

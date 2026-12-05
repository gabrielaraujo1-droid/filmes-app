import { useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { useAuth } from '../contexts/AuthContext'
import { getMovie } from '../services/movies'
import { createReview, deleteReview, listReviewsByMovie, updateReview } from '../services/reviews'
import { addFavorite, listFavorites, removeFavorite } from '../services/favorites'
import { mensagemErro } from '../services/erros'
import { Carregando, Erro } from '../components/Estados'
import Estrelas from '../components/Estrelas'

export default function FilmeDetalhe() {
  const { id } = useParams()
  const { user } = useAuth()
  const qc = useQueryClient()
  const [nota, setNota] = useState(5)
  const [comentario, setComentario] = useState('')
  const [editando, setEditando] = useState(false)

  const filme = useQuery({ queryKey: ['movie', id], queryFn: () => getMovie(id) })
  const avaliacoes = useQuery({ queryKey: ['reviews', id], queryFn: () => listReviewsByMovie(id) })
  const favoritos = useQuery({ queryKey: ['favorites', user.id], queryFn: () => listFavorites(user.id) })

  const lista = avaliacoes.data ?? []
  const minha = lista.find((a) => a.user_id === user.id)
  // A média NÃO é coluna: é calculada aqui, a partir das avaliações buscadas
  const media = lista.length ? lista.reduce((soma, a) => soma + a.nota, 0) / lista.length : null
  const ehFavorito = favoritos.data?.some((f) => f.id_filme === Number(id))

  const salvar = useMutation({
    mutationFn: () =>
      minha
        ? updateReview(minha.id_avaliacao, { nota, comentario: comentario.trim() })
        : createReview({ id_filme: Number(id), user_id: user.id, nota, comentario: comentario.trim() }),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ['reviews', id] }) // recarrega a lista depois de gravar
      setEditando(false)
      setComentario('')
    },
  })
  const excluir = useMutation({
    mutationFn: () => deleteReview(minha.id_avaliacao),
    onSuccess: () => qc.invalidateQueries({ queryKey: ['reviews', id] }),
  })
  const alternarFavorito = useMutation({
    mutationFn: () => (ehFavorito ? removeFavorite(user.id, Number(id)) : addFavorite(user.id, Number(id))),
    onSuccess: () => qc.invalidateQueries({ queryKey: ['favorites', user.id] }),
  })

  function iniciarEdicao() {
    setNota(minha.nota)
    setComentario(minha.comentario ?? '')
    setEditando(true)
  }
  function handleExcluir() {
    if (window.confirm('Excluir a sua avaliação?')) excluir.mutate()
  }

  if (filme.isLoading) return <Carregando />
  if (filme.error) return <Erro error={filme.error} onRetry={filme.refetch} />
  const f = filme.data

  return (
    <article>
      <Link to="/filmes" className="text-sm text-ouro-300 underline">Voltar ao catálogo</Link>

      <header className="mt-4 flex flex-wrap items-start justify-between gap-4">
        <div>
          <h1 className="text-4xl font-extrabold">{f.titulo}</h1>
          <p className="mt-1 text-papel/70">Direção de {f.diretor || 'não informado'}</p>
          <p className="mt-1 text-sm text-papel/60">
            {f.generos?.nome}, {f.ano_lancamento}{f.duracao ? `, ${f.duracao} min` : ''}, classificação {f.classificacao || 'não informada'}
          </p>
        </div>
        <button
          onClick={() => alternarFavorito.mutate()}
          disabled={alternarFavorito.isPending || favoritos.isLoading}
          aria-pressed={!!ehFavorito}
          className={`btn ${ehFavorito ? 'btn-ouro' : 'btn-contorno'}`}
        >
          {ehFavorito ? '★ Nos favoritos' : '☆ Favoritar'}
        </button>
      </header>
      {alternarFavorito.error && <p role="alert" className="mt-2 text-sm text-red-300">{mensagemErro(alternarFavorito.error)}</p>}

      <div className="painel mt-6 flex items-center gap-4">
        {media === null ? (
          <p className="text-papel/70">Ainda sem avaliações. Seja o primeiro a avaliar.</p>
        ) : (
          <>
            <span className="font-display text-5xl font-extrabold text-ouro-400">{media.toFixed(1)}</span>
            <div><Estrelas nota={media} /><p className="text-sm text-papel/60">{lista.length} {lista.length === 1 ? 'avaliação' : 'avaliações'}</p></div>
          </>
        )}
      </div>

      <section className="mt-8">
        <h2 className="mb-3 text-2xl font-extrabold">{minha ? 'Sua avaliação' : 'Avalie este filme'}</h2>
        {(!minha || editando) ? (
          <form onSubmit={(e) => { e.preventDefault(); salvar.mutate() }} className="painel space-y-3">
            <div>
              <label htmlFor="nota" className="rotulo">Nota</label>
              <select id="nota" className="campo max-w-40" value={nota} onChange={(e) => setNota(Number(e.target.value))}>
                {[5, 4, 3, 2, 1].map((n) => <option key={n} value={n}>{n} {n === 1 ? 'estrela' : 'estrelas'}</option>)}
              </select>
            </div>
            <div>
              <label htmlFor="comentario" className="rotulo">Comentário</label>
              <textarea id="comentario" rows={3} className="campo" value={comentario} onChange={(e) => setComentario(e.target.value)} />
            </div>
            {salvar.error && <p role="alert" className="text-sm text-red-300">{mensagemErro(salvar.error)}</p>}
            <div className="flex gap-2">
              <button type="submit" disabled={salvar.isPending} className="btn btn-ouro">{salvar.isPending ? 'Salvando...' : 'Salvar avaliação'}</button>
              {editando && <button type="button" onClick={() => setEditando(false)} className="btn btn-contorno">Cancelar</button>}
            </div>
          </form>
        ) : (
          <div className="painel">
            <Estrelas nota={minha.nota} />
            <p className="mt-2">{minha.comentario || 'Sem comentário.'}</p>
            <div className="mt-3 flex gap-2">
              <button onClick={iniciarEdicao} className="btn btn-contorno">Editar</button>
              <button onClick={handleExcluir} disabled={excluir.isPending} className="btn btn-perigo">Excluir</button>
            </div>
            {excluir.error && <p role="alert" className="mt-2 text-sm text-red-300">{mensagemErro(excluir.error)}</p>}
          </div>
        )}
      </section>

      <section className="mt-8">
        <h2 className="mb-3 text-2xl font-extrabold">O que o público achou</h2>
        {avaliacoes.isLoading && <Carregando />}
        {avaliacoes.error && <Erro error={avaliacoes.error} onRetry={avaliacoes.refetch} />}
        <ul className="space-y-3">
          {lista.map((a) => (
            <li key={a.id_avaliacao} className="painel transition-colors hover:border-ouro-500/60">
              <div className="flex items-center justify-between gap-2">
                <strong>{a.perfis?.nome ?? 'Usuário'}</strong>
                <Estrelas nota={a.nota} />
              </div>
              {a.comentario && <p className="mt-2 text-papel/80">{a.comentario}</p>}
            </li>
          ))}
        </ul>
      </section>
    </article>
  )
}

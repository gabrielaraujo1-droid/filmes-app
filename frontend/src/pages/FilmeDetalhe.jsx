import { useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { useAuth } from '../contexts/AuthContext'
import { getMovie } from '../services/movies'
import { createReview, deleteReview, listReviewsByMovie, updateReview } from '../services/reviews'
import { addFavorite, listFavorites, removeFavorite } from '../services/favorites'
import { mensagemErro } from '../services/erros'
import { Carregando, Erro } from '../components/Estados'
import Aviso from '../components/Aviso'
import Toast from '../components/Toast'
import Botao from '../components/Botao'
import NotaMedia from '../components/NotaMedia'
import { corClassificacao, gradienteGenero } from '../utils/visual'
import CartaoAvaliacao from '../components/CartaoAvaliacao'
import FormularioAvaliacao from '../components/FormularioAvaliacao'

export default function FilmeDetalhe() {
  const { id } = useParams()
  const { user } = useAuth()
  const qc = useQueryClient()
  const [editando, setEditando] = useState(false)
  const [sucesso, setSucesso] = useState('')

  const filme = useQuery({ queryKey: ['movie', id], queryFn: () => getMovie(id) })
  const avaliacoes = useQuery({ queryKey: ['reviews', id], queryFn: () => listReviewsByMovie(id) })
  const favoritos = useQuery({ queryKey: ['favorites', user.id], queryFn: () => listFavorites(user.id) })

  const lista = avaliacoes.data ?? []
  const minha = lista.find((a) => a.user_id === user.id)
  const ehFavorito = favoritos.data?.some((f) => f.id_filme === Number(id))

  const salvar = useMutation({
    mutationFn: ({ nota, comentario }) =>
      minha
        ? updateReview(minha.id_avaliacao, { nota, comentario })
        : createReview({ id_filme: Number(id), user_id: user.id, nota, comentario }),
    onSuccess: () => { qc.invalidateQueries({ queryKey: ['reviews', id] }); setEditando(false) },
  })
  const excluir = useMutation({
    mutationFn: () => deleteReview(minha.id_avaliacao),
    onSuccess: () => qc.invalidateQueries({ queryKey: ['reviews', id] }),
  })
  const alternarFavorito = useMutation({
    mutationFn: () => (ehFavorito ? removeFavorite(user.id, Number(id)) : addFavorite(user.id, Number(id))),
    onSuccess: () => qc.invalidateQueries({ queryKey: ['favorites', user.id] }),
  })

  function handleSalvar(dados) {
    setSucesso('')
    salvar.mutate(dados, { onSuccess: () => setSucesso(minha ? 'Avaliação atualizada com sucesso.' : 'Avaliação publicada com sucesso.') })
  }
  function handleExcluir() {
    if (!window.confirm('Excluir a sua avaliação?')) return
    setSucesso('')
    excluir.mutate(undefined, { onSuccess: () => setSucesso('Avaliação excluída.') })
  }
  function handleFavorito() {
    setSucesso('')
    alternarFavorito.mutate(undefined, { onSuccess: () => setSucesso(ehFavorito ? 'Filme removido dos favoritos.' : 'Filme adicionado aos favoritos.') })
  }

  if (filme.isLoading) return <Carregando />
  if (filme.error) return <Erro error={filme.error} onRetry={filme.refetch} />
  const f = filme.data
  const classif = corClassificacao(f.classificacao)
  const inicial = (f.titulo ?? '?').trim().charAt(0).toUpperCase()

  return (
    <article>
      <Link to="/filmes" className="text-sm text-ouro-300 underline">Voltar ao catálogo</Link>

      {/* Pôster grande com o gradiente do gênero e a inicial do título */}
      <div
        className="mt-4 flex h-48 items-center justify-center rounded-xl shadow-lg shadow-black/40"
        style={{ background: gradienteGenero(f.generos?.nome) }}
        aria-hidden="true"
      >
        <span className="font-display text-8xl font-black text-white/90 drop-shadow-md">{inicial}</span>
      </div>

      <header className="mb-6 mt-4 flex flex-wrap items-start justify-between gap-4">
        <div>
          <div className="mb-2 flex flex-wrap items-center gap-2">
            {f.generos?.nome && (
              <span className="rounded-full bg-ouro-400/20 px-2 py-0.5 text-[11px] font-bold uppercase tracking-wide text-ouro-300">
                {f.generos.nome}
              </span>
            )}
            <span
              className="rounded-md px-2 py-0.5 text-xs font-bold"
              style={{
                backgroundColor: classif.fundo,
                color: classif.texto,
                border: classif.borda ? `1px solid ${classif.borda}` : 'none',
              }}
            >
              {f.classificacao || 'Sem classificação'}
            </span>
          </div>
          <h1 className="text-4xl font-extrabold">{f.titulo}</h1>
          <p className="mt-1 text-papel/70">Direção de {f.diretor || 'não informado'}</p>
          <p className="mt-1 text-sm text-papel/60">
            {f.generos?.nome}, {f.ano_lancamento}{f.duracao ? `, ${f.duracao} min` : ''}, classificação {f.classificacao || 'não informada'}
          </p>
        </div>
        <Botao variante={ehFavorito ? 'ouro' : 'contorno'} onClick={handleFavorito} carregando={alternarFavorito.isPending} textoCarregando="Aguarde..." disabled={favoritos.isLoading} aria-pressed={!!ehFavorito}>
          {ehFavorito ? '★ Nos favoritos' : '☆ Favoritar'}
        </Botao>
      </header>

      <Toast mensagem={sucesso} onFechar={() => setSucesso('')} />
      <Aviso tipo="erro">{alternarFavorito.error && mensagemErro(alternarFavorito.error)}</Aviso>

      <NotaMedia avaliacoes={lista} />

      {(!minha || editando) && (
        <section className="mt-8">
          <h2 className="mb-3 text-2xl font-extrabold">{editando ? 'Editar sua avaliação' : 'Avalie este filme'}</h2>
          <FormularioAvaliacao
            key={editando ? 'edicao' : 'novo'}
            notaInicial={minha?.nota}
            comentarioInicial={minha?.comentario ?? ''}
            onSalvar={handleSalvar}
            salvando={salvar.isPending}
            erro={salvar.error && mensagemErro(salvar.error)}
            onCancelar={editando ? () => setEditando(false) : undefined}
          />
        </section>
      )}

      <section className="mt-8">
        <h2 className="mb-3 text-2xl font-extrabold">O que o público achou</h2>
        {avaliacoes.isLoading && <Carregando />}
        {avaliacoes.error && <Erro error={avaliacoes.error} onRetry={avaliacoes.refetch} />}
        {!avaliacoes.isLoading && !avaliacoes.error && lista.length === 0 && (
          <p className="text-papel/70">Ainda sem avaliações. Seja o primeiro a avaliar.</p>
        )}
        <ul className="space-y-3">
          {lista.map((a) => (
            <li key={a.id_avaliacao}>
              {minha && a.id_avaliacao === minha.id_avaliacao ? (
                <CartaoAvaliacao avaliacao={a}>
                  <Botao variante="contorno" onClick={() => { setSucesso(''); setEditando(true) }}>Editar</Botao>
                  <Botao variante="perigo" onClick={handleExcluir} carregando={excluir.isPending} textoCarregando="Excluindo...">Excluir</Botao>
                </CartaoAvaliacao>
              ) : (
                <CartaoAvaliacao avaliacao={a} />
              )}
            </li>
          ))}
        </ul>
        <Aviso tipo="erro">{excluir.error && mensagemErro(excluir.error)}</Aviso>
      </section>
    </article>
  )
}

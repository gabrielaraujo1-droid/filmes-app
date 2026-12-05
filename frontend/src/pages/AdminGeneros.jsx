import { useState } from 'react'
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { createGenre, deleteGenre, listGenres, updateGenre } from '../services/genres'
import { listMovies } from '../services/movies'
import { mensagemErro } from '../services/erros'
import { Carregando, Erro, Vazio } from '../components/Estados'
import Aviso from '../components/Aviso'
import Botao from '../components/Botao'
import Campo from '../components/Campo'

const VAZIO = { nome: '', descricao: '', ativo: true }

export default function AdminGeneros() {
  const qc = useQueryClient()
  const [form, setForm] = useState(VAZIO)
  const [editId, setEditId] = useState(null) // null = criando; número = editando
  const [sucesso, setSucesso] = useState('')
  const { data, isLoading, error, refetch } = useQuery({ queryKey: ['genres', 'todos'], queryFn: () => listGenres() })
  // Contagem de filmes por gênero (só visual: usa o mesmo listMovies do catálogo)
  const filmes = useQuery({ queryKey: ['movies', ''], queryFn: () => listMovies() })
  const contarFilmes = (idGenero) => (filmes.data ?? []).filter((f) => f.id_genero === idGenero).length

  // O mesmo formulário serve para criar e editar
  const salvar = useMutation({
    mutationFn: () => {
      const g = { nome: form.nome.trim(), descricao: form.descricao.trim(), ativo: form.ativo }
      return editId ? updateGenre(editId, g) : createGenre(g)
    },
    onSuccess: () => { qc.invalidateQueries({ queryKey: ['genres'] }); cancelar() },
  })
  const excluir = useMutation({
    mutationFn: deleteGenre,
    onSuccess: () => qc.invalidateQueries({ queryKey: ['genres'] }),
  })

  function cancelar() { setForm(VAZIO); setEditId(null) }
  function editar(g) { setSucesso(''); setEditId(g.id_genero); setForm({ nome: g.nome, descricao: g.descricao ?? '', ativo: g.ativo }) }
  function handleSubmit(e) {
    e.preventDefault()
    setSucesso('')
    salvar.mutate(undefined, { onSuccess: () => setSucesso(editId ? 'Gênero atualizado com sucesso.' : 'Gênero criado com sucesso.') })
  }
  function handleExcluir(g) {
    if (!window.confirm(`Excluir o gênero "${g.nome}"?`)) return
    setSucesso('')
    excluir.mutate(g.id_genero, { onSuccess: () => setSucesso('Gênero excluído.') })
  }

  return (
    <section>
      <h1 className="mb-1 text-3xl font-extrabold">Gêneros</h1>
      <p className="mb-6 text-papel/70">Cada gênero mostra quantos filmes tem — assim dá pra ver de relance o que está em uso antes de editar ou excluir.</p>
      <Aviso onFechar={() => setSucesso('')}>{sucesso}</Aviso>

      <form onSubmit={handleSubmit} className="painel mb-6 space-y-3">
        <h2 className="text-xl font-extrabold">{editId ? 'Editar gênero' : 'Novo gênero'}</h2>
        <Campo id="g-nome" rotulo="Nome" required value={form.nome} onChange={(e) => setForm({ ...form, nome: e.target.value })} />
        <Campo id="g-desc" rotulo="Descrição" value={form.descricao} onChange={(e) => setForm({ ...form, descricao: e.target.value })} />
        <label className="flex items-center gap-2 text-sm">
          <input type="checkbox" checked={form.ativo} onChange={(e) => setForm({ ...form, ativo: e.target.checked })} className="size-4 accent-ouro-400" />
          Ativo (aparece no filtro do catálogo)
        </label>
        <Aviso tipo="erro">{salvar.error && mensagemErro(salvar.error)}</Aviso>
        <div className="flex gap-2">
          <Botao type="submit" carregando={salvar.isPending}>{editId ? 'Salvar alterações' : 'Adicionar gênero'}</Botao>
          {editId && <Botao type="button" variante="contorno" onClick={cancelar}>Cancelar</Botao>}
        </div>
      </form>

      {isLoading && <Carregando />}
      {error && <Erro error={error} onRetry={refetch} />}
      {data?.length === 0 && <Vazio>Nenhum gênero cadastrado. Use o formulário acima.</Vazio>}
      <Aviso tipo="erro">{excluir.error && mensagemErro(excluir.error)}</Aviso>
      <ul className="space-y-2">
        {data?.map((g) => (
          <li key={g.id_genero} className="painel flex flex-wrap items-center justify-between gap-3 py-3 transition-colors hover:border-ouro-500/60">
            <div>
              <strong>{g.nome}</strong> {!g.ativo && <span className="ml-1 text-xs text-papel/50">(inativo)</span>}
              <span className="ml-2 rounded-full bg-ouro-400/20 px-2 py-0.5 text-xs font-bold text-ouro-300">
                {contarFilmes(g.id_genero)} {contarFilmes(g.id_genero) === 1 ? 'filme' : 'filmes'}
              </span>
              {g.descricao && <p className="text-sm text-papel/60">{g.descricao}</p>}
            </div>
            <div className="flex gap-2">
              <Botao variante="contorno" onClick={() => editar(g)}>Editar</Botao>
              <Botao variante="perigo" onClick={() => handleExcluir(g)}>Excluir</Botao>
            </div>
          </li>
        ))}
      </ul>
    </section>
  )
}

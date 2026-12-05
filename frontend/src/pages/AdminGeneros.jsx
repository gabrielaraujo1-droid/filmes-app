import { useState } from 'react'
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { createGenre, deleteGenre, listGenres, updateGenre } from '../services/genres'
import { mensagemErro } from '../services/erros'
import { Carregando, Erro, Vazio } from '../components/Estados'

const VAZIO = { nome: '', descricao: '', ativo: true }

export default function AdminGeneros() {
  const qc = useQueryClient()
  const [form, setForm] = useState(VAZIO)
  const [editId, setEditId] = useState(null) // null = criando; número = editando
  const { data, isLoading, error, refetch } = useQuery({ queryKey: ['genres', 'todos'], queryFn: () => listGenres() })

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
  function editar(g) { setEditId(g.id_genero); setForm({ nome: g.nome, descricao: g.descricao ?? '', ativo: g.ativo }) }
  function handleExcluir(g) {
    if (window.confirm(`Excluir o gênero "${g.nome}"?`)) excluir.mutate(g.id_genero)
  }

  return (
    <section>
      <h1 className="mb-6 text-3xl font-extrabold">Gêneros</h1>

      <form onSubmit={(e) => { e.preventDefault(); salvar.mutate() }} className="painel mb-6 space-y-3">
        <h2 className="text-xl font-extrabold">{editId ? 'Editar gênero' : 'Novo gênero'}</h2>
        <div>
          <label htmlFor="g-nome" className="rotulo">Nome</label>
          <input id="g-nome" required className="campo" value={form.nome} onChange={(e) => setForm({ ...form, nome: e.target.value })} />
        </div>
        <div>
          <label htmlFor="g-desc" className="rotulo">Descrição</label>
          <input id="g-desc" className="campo" value={form.descricao} onChange={(e) => setForm({ ...form, descricao: e.target.value })} />
        </div>
        <label className="flex items-center gap-2 text-sm">
          <input type="checkbox" checked={form.ativo} onChange={(e) => setForm({ ...form, ativo: e.target.checked })} className="size-4 accent-ouro-400" />
          Ativo (aparece no filtro do catálogo)
        </label>
        {salvar.error && <p role="alert" className="text-sm text-red-300">{mensagemErro(salvar.error)}</p>}
        <div className="flex gap-2">
          <button type="submit" disabled={salvar.isPending} className="btn btn-ouro">{salvar.isPending ? 'Salvando...' : editId ? 'Salvar alterações' : 'Adicionar gênero'}</button>
          {editId && <button type="button" onClick={cancelar} className="btn btn-contorno">Cancelar</button>}
        </div>
      </form>

      {isLoading && <Carregando />}
      {error && <Erro error={error} onRetry={refetch} />}
      {data?.length === 0 && <Vazio>Nenhum gênero cadastrado. Use o formulário acima.</Vazio>}
      {excluir.error && <p role="alert" className="mb-3 text-sm text-red-300">{mensagemErro(excluir.error)}</p>}
      <ul className="space-y-2">
        {data?.map((g) => (
          <li key={g.id_genero} className="painel flex flex-wrap items-center justify-between gap-3 py-3 transition-colors hover:border-ouro-500/60">
            <div>
              <strong>{g.nome}</strong> {!g.ativo && <span className="ml-1 text-xs text-papel/50">(inativo)</span>}
              {g.descricao && <p className="text-sm text-papel/60">{g.descricao}</p>}
            </div>
            <div className="flex gap-2">
              <button onClick={() => editar(g)} className="btn btn-contorno">Editar</button>
              <button onClick={() => handleExcluir(g)} className="btn btn-perigo">Excluir</button>
            </div>
          </li>
        ))}
      </ul>
    </section>
  )
}

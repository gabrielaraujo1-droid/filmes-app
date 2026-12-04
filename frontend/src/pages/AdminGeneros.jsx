import { useState } from 'react'
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { listGenres, createGenre, updateGenre, deleteGenre } from '../services/genres'
import { mensagemErro } from '../services/erros'
import Campo from '../components/Campo'
import Botao from '../components/Botao'
import { Carregando, ErroMsg, Vazio, Mensagem } from '../components/Estados'

// CRUD de gêneros. UM formulário serve para criar e editar:
// "editandoId" vazio = criando; com id = editando aquele gênero.
export default function AdminGeneros() {
  const queryClient = useQueryClient()
  const { data: generos, isLoading, error, refetch } = useQuery({
    queryKey: ['genres'],
    queryFn: listGenres,
  })

  const [nome, setNome] = useState('')
  const [editandoId, setEditandoId] = useState(null)
  const [mensagem, setMensagem] = useState(null)

  function limparFormulario() {
    setNome('')
    setEditandoId(null)
  }

  // Depois de gravar, invalidamos as consultas: o useQuery busca de novo sozinho
  function atualizarListas() {
    queryClient.invalidateQueries({ queryKey: ['genres'] })
    queryClient.invalidateQueries({ queryKey: ['movies'] })
  }

  const salvar = useMutation({
    mutationFn: ({ id, nome }) => (id ? updateGenre(id, nome) : createGenre(nome)),
    onSuccess: (_dados, { id }) => {
      setMensagem({ tipo: 'sucesso', texto: id ? 'Gênero atualizado.' : 'Gênero criado.' })
      limparFormulario()
      atualizarListas()
    },
    onError: (e) => {
      const texto = e.code === '23505' ? 'Já existe um gênero com esse nome.' : mensagemErro(e)
      setMensagem({ tipo: 'erro', texto })
    },
  })

  const excluir = useMutation({
    mutationFn: (genero) => deleteGenre(genero.id),
    onSuccess: () => {
      setMensagem({ tipo: 'sucesso', texto: 'Gênero excluído.' })
      limparFormulario()
      atualizarListas()
    },
    onError: (e) => {
      // 23503 = o banco recusou porque ainda existem filmes nesse gênero
      const texto =
        e.code === '23503'
          ? 'Este gênero ainda tem filmes. Mude ou exclua esses filmes antes.'
          : mensagemErro(e)
      setMensagem({ tipo: 'erro', texto })
    },
  })

  function handleSubmit(e) {
    e.preventDefault()
    setMensagem(null)
    salvar.mutate({ id: editandoId, nome: nome.trim() })
  }

  function handleEditar(genero) {
    setEditandoId(genero.id)
    setNome(genero.nome)
    setMensagem(null)
  }

  function handleExcluir(genero) {
    if (!window.confirm(`Excluir o gênero "${genero.nome}"?`)) return
    setMensagem(null)
    excluir.mutate(genero)
  }

  const ocupado = salvar.isPending || excluir.isPending

  return (
    <section className="space-y-6">
      <h1 className="text-2xl font-bold text-slate-900">Gêneros</h1>

      <form
        onSubmit={handleSubmit}
        className="flex flex-wrap items-end gap-3 rounded border border-slate-200 bg-white p-4"
      >
        <div className="min-w-48 flex-1">
          <Campo
            label={editandoId ? 'Editar gênero' : 'Novo gênero'}
            id="nome-genero"
            required
            maxLength={60}
            value={nome}
            onChange={(e) => setNome(e.target.value)}
          />
        </div>
        <Botao type="submit" disabled={ocupado}>
          {salvar.isPending ? 'Salvando...' : editandoId ? 'Salvar' : 'Adicionar'}
        </Botao>
        {editandoId && (
          <Botao variante="secundario" onClick={limparFormulario} disabled={ocupado}>
            Cancelar
          </Botao>
        )}
      </form>

      {mensagem && <Mensagem tipo={mensagem.tipo}>{mensagem.texto}</Mensagem>}

      {isLoading && <Carregando texto="Carregando gêneros..." />}
      {error && <ErroMsg error={error} onRetry={refetch} />}

      {generos && generos.length === 0 && (
        <Vazio titulo="Nenhum gênero cadastrado">Use o campo acima para criar o primeiro.</Vazio>
      )}

      {generos && generos.length > 0 && (
        <ul className="divide-y divide-slate-200 rounded border border-slate-200 bg-white">
          {generos.map((g) => (
            <li key={g.id} className="flex flex-wrap items-center justify-between gap-2 px-4 py-3">
              <span className="text-slate-900">{g.nome}</span>
              <div className="flex gap-2">
                <Botao variante="secundario" onClick={() => handleEditar(g)} disabled={ocupado}>
                  Editar
                </Botao>
                <Botao variante="perigo" onClick={() => handleExcluir(g)} disabled={ocupado}>
                  Excluir
                </Botao>
              </div>
            </li>
          ))}
        </ul>
      )}
    </section>
  )
}

import { useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { listGenres } from '../services/genres'
import { getMovie, createMovie, updateMovie } from '../services/movies'
import { mensagemErro } from '../services/erros'
import Campo from '../components/Campo'
import CampoSelect from '../components/CampoSelect'
import CampoTextarea from '../components/CampoTextarea'
import Botao from '../components/Botao'
import { Carregando, ErroMsg, Vazio, Mensagem } from '../components/Estados'

// Esta página atende DUAS rotas: /admin/filmes/novo (sem id) e
// /admin/filmes/:id/editar (com id). Se há id, buscamos o filme para preencher.
export default function AdminFilmeForm() {
  const { id } = useParams()
  const generos = useQuery({ queryKey: ['genres'], queryFn: listGenres })
  const filme = useQuery({
    queryKey: ['movie', id],
    queryFn: () => getMovie(id),
    enabled: Boolean(id), // sem id (criando), não busca nada
  })

  if (generos.isLoading || filme.isLoading) return <Carregando />
  if (generos.error) return <ErroMsg error={generos.error} onRetry={generos.refetch} />
  if (filme.error) return <ErroMsg error={filme.error} onRetry={filme.refetch} />
  if (id && !filme.data) return <Vazio titulo="Filme não encontrado" />
  if (generos.data.length === 0) {
    return (
      <Vazio titulo="Cadastre um gênero antes de criar filmes">
        <Link to="/admin/generos" className="text-indigo-600 underline">
          Ir para Gêneros
        </Link>
      </Vazio>
    )
  }

  // Os dados já chegaram: o formulário nasce com os valores iniciais certos
  return <Formulario filme={filme.data ?? null} generos={generos.data} />
}

function Formulario({ filme, generos }) {
  const navigate = useNavigate()
  const queryClient = useQueryClient()

  // Formulário controlado: um state por campo
  const [titulo, setTitulo] = useState(filme?.titulo ?? '')
  const [genreId, setGenreId] = useState(filme?.genre_id ?? '')
  const [ano, setAno] = useState(filme?.ano_lancamento ?? '')
  const [duracao, setDuracao] = useState(filme?.duracao_min ?? '')
  const [poster, setPoster] = useState(filme?.poster_url ?? '')
  const [sinopse, setSinopse] = useState(filme?.sinopse ?? '')
  const [erro, setErro] = useState('')

  const salvar = useMutation({
    mutationFn: () => {
      // Campo vazio vira null no banco; número vira number
      const dados = {
        titulo: titulo.trim(),
        genre_id: genreId,
        ano_lancamento: ano === '' ? null : Number(ano),
        duracao_min: duracao === '' ? null : Number(duracao),
        poster_url: poster.trim() || null,
        sinopse: sinopse.trim() || null,
      }
      return filme ? updateMovie(filme.id, dados) : createMovie(dados)
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['movies'] })
      queryClient.invalidateQueries({ queryKey: ['movie'] })
      queryClient.invalidateQueries({ queryKey: ['favorites'] })
      navigate('/admin/filmes', {
        state: { sucesso: filme ? 'Filme atualizado.' : 'Filme cadastrado.' },
      })
    },
    onError: (e) => setErro(mensagemErro(e)),
  })

  function handleSubmit(e) {
    e.preventDefault()
    setErro('')
    salvar.mutate()
  }

  return (
    <section className="max-w-xl space-y-6">
      <h1 className="text-2xl font-bold text-slate-900">
        {filme ? 'Editar filme' : 'Novo filme'}
      </h1>

      <form onSubmit={handleSubmit} className="space-y-4">
        <Campo
          label="Título"
          id="titulo"
          required
          value={titulo}
          onChange={(e) => setTitulo(e.target.value)}
        />

        <CampoSelect
          label="Gênero"
          id="genero"
          required
          value={genreId}
          onChange={(e) => setGenreId(e.target.value)}
        >
          <option value="">Escolha um gênero...</option>
          {generos.map((g) => (
            <option key={g.id} value={g.id}>
              {g.nome}
            </option>
          ))}
        </CampoSelect>

        <div className="grid grid-cols-2 gap-4">
          <Campo
            label="Ano de lançamento"
            id="ano"
            type="number"
            min="1"
            value={ano}
            onChange={(e) => setAno(e.target.value)}
          />
          <Campo
            label="Duração (minutos)"
            id="duracao"
            type="number"
            min="1"
            value={duracao}
            onChange={(e) => setDuracao(e.target.value)}
          />
        </div>

        <Campo
          label="Link do pôster (opcional)"
          id="poster"
          type="url"
          placeholder="https://..."
          value={poster}
          onChange={(e) => setPoster(e.target.value)}
        />

        <CampoTextarea
          label="Sinopse (opcional)"
          id="sinopse"
          value={sinopse}
          onChange={(e) => setSinopse(e.target.value)}
        />

        {erro && <Mensagem tipo="erro">{erro}</Mensagem>}

        <div className="flex gap-2">
          <Botao type="submit" disabled={salvar.isPending}>
            {salvar.isPending ? 'Salvando...' : 'Salvar filme'}
          </Botao>
          <Link
            to="/admin/filmes"
            className="rounded border border-slate-300 bg-white px-3 py-1.5 text-sm font-medium text-slate-700 hover:bg-slate-50"
          >
            Cancelar
          </Link>
        </div>
      </form>
    </section>
  )
}

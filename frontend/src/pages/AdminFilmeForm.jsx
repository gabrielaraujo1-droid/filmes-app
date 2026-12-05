import { useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { createMovie, getMovie, updateMovie } from '../services/movies'
import { listGenres } from '../services/genres'
import { mensagemErro } from '../services/erros'
import { Carregando, Erro } from '../components/Estados'

const CLASSIFICACOES = ['Livre', '10', '12', '14', '16', '18']

// Página: carrega o filme (se for edição) e só então mostra o formulário
export default function AdminFilmeForm() {
  const { id } = useParams() // undefined em /admin/filmes/novo
  const filme = useQuery({ queryKey: ['movie', id], queryFn: () => getMovie(id), enabled: !!id })
  if (id && filme.isLoading) return <Carregando />
  if (id && filme.error) return <Erro error={filme.error} onRetry={filme.refetch} />
  return <FormFilme id={id} inicial={filme.data} />
}

function FormFilme({ id, inicial }) {
  const navigate = useNavigate()
  const qc = useQueryClient()
  const generos = useQuery({ queryKey: ['genres', 'todos'], queryFn: () => listGenres() })
  const [erro, setErro] = useState('')
  const [form, setForm] = useState({
    titulo: inicial?.titulo ?? '',
    diretor: inicial?.diretor ?? '',
    id_genero: inicial?.id_genero ?? '',
    ano_lancamento: inicial?.ano_lancamento ?? '',
    duracao: inicial?.duracao ?? '',
    classificacao: inicial?.classificacao ?? 'Livre',
  })
  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value })

  const salvar = useMutation({
    mutationFn: (dados) => (id ? updateMovie(id, dados) : createMovie(dados)),
    onSuccess: () => { qc.invalidateQueries({ queryKey: ['movies'] }); qc.invalidateQueries({ queryKey: ['movie'] }); navigate('/admin/filmes') },
  })

  function handleSubmit(e) {
    e.preventDefault()
    setErro('')
    const ano = form.ano_lancamento === '' ? null : Number(form.ano_lancamento)
    const duracao = form.duracao === '' ? null : Number(form.duracao)
    if (!form.id_genero) return setErro('Escolha um gênero.')
    if ((ano !== null && ano <= 0) || (duracao !== null && duracao <= 0)) return setErro('Ano e duração precisam ser números positivos.')
    salvar.mutate({ titulo: form.titulo.trim(), diretor: form.diretor.trim(), id_genero: Number(form.id_genero), ano_lancamento: ano, duracao, classificacao: form.classificacao })
  }

  return (
    <section className="max-w-xl">
      <Link to="/admin/filmes" className="text-sm text-ouro-300 underline">Voltar</Link>
      <h1 className="mb-6 mt-3 text-3xl font-extrabold">{id ? 'Editar filme' : 'Novo filme'}</h1>
      <form onSubmit={handleSubmit} className="painel space-y-4">
        <div>
          <label htmlFor="titulo" className="rotulo">Título</label>
          <input id="titulo" name="titulo" required className="campo" value={form.titulo} onChange={handleChange} />
        </div>
        <div>
          <label htmlFor="diretor" className="rotulo">Diretor</label>
          <input id="diretor" name="diretor" className="campo" value={form.diretor} onChange={handleChange} />
        </div>
        <div>
          <label htmlFor="id_genero" className="rotulo">Gênero</label>
          <select id="id_genero" name="id_genero" required className="campo" value={form.id_genero} onChange={handleChange}>
            <option value="">Selecione...</option>
            {generos.data?.map((g) => <option key={g.id_genero} value={g.id_genero}>{g.nome}</option>)}
          </select>
        </div>
        <div className="grid grid-cols-3 gap-3">
          <div>
            <label htmlFor="ano" className="rotulo">Ano</label>
            <input id="ano" name="ano_lancamento" type="number" min="1" className="campo" value={form.ano_lancamento} onChange={handleChange} />
          </div>
          <div>
            <label htmlFor="duracao" className="rotulo">Duração (min)</label>
            <input id="duracao" name="duracao" type="number" min="1" className="campo" value={form.duracao} onChange={handleChange} />
          </div>
          <div>
            <label htmlFor="classificacao" className="rotulo">Classificação</label>
            <select id="classificacao" name="classificacao" className="campo" value={form.classificacao} onChange={handleChange}>
              {CLASSIFICACOES.map((c) => <option key={c}>{c}</option>)}
            </select>
          </div>
        </div>
        {(erro || salvar.error) && <p role="alert" className="text-sm text-red-300">{erro || mensagemErro(salvar.error)}</p>}
        <button type="submit" disabled={salvar.isPending} className="btn btn-ouro">{salvar.isPending ? 'Salvando...' : 'Salvar filme'}</button>
      </form>
    </section>
  )
}

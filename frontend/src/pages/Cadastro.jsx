import { useState } from 'react'
import { Link, Navigate, useNavigate } from 'react-router-dom'
import { useAuth } from '../contexts/AuthContext'
import { mensagemErro } from '../services/erros'

export default function Cadastro() {
  const { session, cadastrar } = useAuth()
  const navigate = useNavigate()
  const [form, setForm] = useState({ nome: '', email: '', senha: '' })
  const [erro, setErro] = useState('')
  const [enviando, setEnviando] = useState(false)

  if (session) return <Navigate to="/filmes" replace />

  // Um único handler para todos os campos (usa o atributo name do input)
  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value })

  async function handleSubmit(e) {
    e.preventDefault()
    setErro('')
    if (form.senha.length < 6) return setErro('A senha precisa ter pelo menos 6 caracteres.')
    setEnviando(true)
    try {
      await cadastrar(form.nome.trim(), form.email, form.senha)
      navigate('/filmes')
    } catch (err) {
      setErro(mensagemErro(err))
    } finally {
      setEnviando(false)
    }
  }

  return (
    <div className="flex min-h-screen items-center justify-center px-4">
      <form onSubmit={handleSubmit} className="painel entrada w-full max-w-sm space-y-4">
        <h1 className="text-3xl font-extrabold text-ouro-400">Criar conta</h1>
        <div>
          <label htmlFor="nome" className="rotulo">Nome</label>
          <input id="nome" name="nome" required className="campo" value={form.nome} onChange={handleChange} />
        </div>
        <div>
          <label htmlFor="email" className="rotulo">E-mail</label>
          <input id="email" name="email" type="email" required className="campo" value={form.email} onChange={handleChange} />
        </div>
        <div>
          <label htmlFor="senha" className="rotulo">Senha (mínimo 6 caracteres)</label>
          <input id="senha" name="senha" type="password" required className="campo" value={form.senha} onChange={handleChange} />
        </div>
        {erro && <p role="alert" className="text-sm text-red-300">{erro}</p>}
        <button type="submit" disabled={enviando} className="btn btn-ouro w-full">{enviando ? 'Criando...' : 'Criar conta'}</button>
        <p className="text-center text-sm text-papel/70">
          Já tem conta? <Link to="/login" className="text-ouro-300 underline">Entrar</Link>
        </p>
      </form>
    </div>
  )
}

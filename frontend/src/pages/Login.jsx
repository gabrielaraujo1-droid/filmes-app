import { useState } from 'react'
import { Link, Navigate, useNavigate } from 'react-router-dom'
import { useAuth } from '../contexts/AuthContext'
import { mensagemErro } from '../services/erros'

export default function Login() {
  const { session, entrar } = useAuth()
  const navigate = useNavigate()
  const [email, setEmail] = useState('')
  const [senha, setSenha] = useState('')
  const [erro, setErro] = useState('')
  const [enviando, setEnviando] = useState(false)

  if (session) return <Navigate to="/filmes" replace />

  async function handleSubmit(e) {
    e.preventDefault()
    setErro('')
    setEnviando(true)
    try {
      await entrar(email, senha)
      navigate('/filmes')
    } catch (err) {
      setErro(err.message === 'Invalid login credentials' ? 'E-mail ou senha incorretos.' : mensagemErro(err))
    } finally {
      setEnviando(false)
    }
  }

  return (
    <div className="flex min-h-screen items-center justify-center px-4">
      <form onSubmit={handleSubmit} className="painel entrada w-full max-w-sm space-y-4">
        <h1 className="text-3xl font-extrabold text-ouro-400">Entrar</h1>
        <div>
          <label htmlFor="email" className="rotulo">E-mail</label>
          <input id="email" type="email" required className="campo" value={email} onChange={(e) => setEmail(e.target.value)} />
        </div>
        <div>
          <label htmlFor="senha" className="rotulo">Senha</label>
          <input id="senha" type="password" required className="campo" value={senha} onChange={(e) => setSenha(e.target.value)} />
        </div>
        {erro && <p role="alert" className="text-sm text-red-300">{erro}</p>}
        <button type="submit" disabled={enviando} className="btn btn-ouro w-full">{enviando ? 'Entrando...' : 'Entrar'}</button>
        <p className="text-center text-sm text-papel/70">
          Ainda não tem conta? <Link to="/cadastro" className="text-ouro-300 underline">Criar conta</Link>
        </p>
      </form>
    </div>
  )
}

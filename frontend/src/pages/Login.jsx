import { useState } from 'react'
import { Link, Navigate } from 'react-router-dom'
import { useAuth } from '../contexts/AuthContext'
import { traduzirErroAuth } from '../services/auth'
import Campo from '../components/Campo'

export default function Login() {
  const { session, loading, entrar } = useAuth()

  // Formulário CONTROLADO: cada campo tem um state, e o state manda no input.
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [erro, setErro] = useState('')
  const [enviando, setEnviando] = useState(false)

  async function handleSubmit(e) {
    e.preventDefault() // impede o navegador de recarregar a página
    setErro('')
    setEnviando(true)
    try {
      await entrar({ email, password })
      // Não precisa navegar aqui: quando a sessão chegar ao Context,
      // o <Navigate> lá embaixo leva o usuário para /filmes.
    } catch (err) {
      setErro(traduzirErroAuth(err))
    } finally {
      setEnviando(false)
    }
  }

  // Quem já está logado não precisa ver a tela de login
  if (!loading && session) return <Navigate to="/filmes" replace />

  return (
    <main className="mx-auto mt-16 max-w-sm rounded-lg border border-slate-200 p-6 shadow-sm">
      <h1 className="text-2xl font-bold text-indigo-600">Entrar</h1>

      <form onSubmit={handleSubmit} className="mt-6 space-y-4">
        <Campo
          label="E-mail"
          id="email"
          type="email"
          required
          autoComplete="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />
        <Campo
          label="Senha"
          id="password"
          type="password"
          required
          autoComplete="current-password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />

        {erro && (
          <p role="alert" className="text-sm text-red-600">
            {erro}
          </p>
        )}

        <button
          type="submit"
          disabled={enviando}
          className="w-full rounded bg-indigo-600 px-3 py-2 font-medium text-white hover:bg-indigo-700 disabled:opacity-50"
        >
          {enviando ? 'Entrando...' : 'Entrar'}
        </button>
      </form>

      <p className="mt-4 text-sm text-slate-600">
        Não tem conta?{' '}
        <Link to="/cadastro" className="text-indigo-600 underline">
          Cadastre-se
        </Link>
      </p>
    </main>
  )
}

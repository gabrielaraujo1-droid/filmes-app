import { useState } from 'react'
import { Link, Navigate } from 'react-router-dom'
import { useAuth } from '../contexts/AuthContext'
import { traduzirErroAuth } from '../services/auth'
import Campo from '../components/Campo'

export default function Cadastro() {
  const { session, loading, cadastrar } = useAuth()

  const [nome, setNome] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [erro, setErro] = useState('')
  const [aviso, setAviso] = useState('')
  const [enviando, setEnviando] = useState(false)

  async function handleSubmit(e) {
    e.preventDefault()
    setErro('')
    setAviso('')
    setEnviando(true)
    try {
      const data = await cadastrar({ nome, email, password })
      // Com a confirmação de e-mail desativada, o cadastro já devolve a sessão
      // e o redirecionamento acontece sozinho. Sem sessão = falta confirmar o e-mail.
      if (!data.session) setAviso('Conta criada! Confirme seu e-mail para entrar.')
    } catch (err) {
      setErro(traduzirErroAuth(err))
    } finally {
      setEnviando(false)
    }
  }

  if (!loading && session) return <Navigate to="/filmes" replace />

  return (
    <main className="mx-auto mt-16 max-w-sm rounded-lg border border-slate-200 p-6 shadow-sm">
      <h1 className="text-2xl font-bold text-indigo-600">Criar conta</h1>

      <form onSubmit={handleSubmit} className="mt-6 space-y-4">
        <Campo
          label="Nome"
          id="nome"
          required
          autoComplete="name"
          value={nome}
          onChange={(e) => setNome(e.target.value)}
        />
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
          label="Senha (mínimo 6 caracteres)"
          id="password"
          type="password"
          required
          minLength={6}
          autoComplete="new-password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />

        {erro && (
          <p role="alert" className="text-sm text-red-600">
            {erro}
          </p>
        )}
        {aviso && (
          <p role="status" className="text-sm text-green-700">
            {aviso}
          </p>
        )}

        <button
          type="submit"
          disabled={enviando}
          className="w-full rounded bg-indigo-600 px-3 py-2 font-medium text-white hover:bg-indigo-700 disabled:opacity-50"
        >
          {enviando ? 'Criando...' : 'Criar conta'}
        </button>
      </form>

      <p className="mt-4 text-sm text-slate-600">
        Já tem conta?{' '}
        <Link to="/login" className="text-indigo-600 underline">
          Entrar
        </Link>
      </p>
    </main>
  )
}

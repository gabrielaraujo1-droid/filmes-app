import { useState } from 'react'
import { Link, Navigate, useNavigate } from 'react-router-dom'
import { useAuth } from '../contexts/AuthContext'
import { mensagemErro } from '../services/erros'
import Campo from '../components/Campo'
import Botao from '../components/Botao'
import Aviso from '../components/Aviso'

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
    <div className="flex min-h-screen flex-col items-center justify-center gap-6 px-4">
      <div className="text-center">
        <p className="font-display text-3xl font-extrabold text-ouro-400"><span className="text-ouro-300">★</span> Filmes App</p>
        <p className="mt-2 text-papel/70">Sua sala de cinema pessoal. Entre para avaliar e favoritar.</p>
      </div>
      <form onSubmit={handleSubmit} className="painel-destaque entrada w-full max-w-sm space-y-4">
        <h1 className="text-3xl font-extrabold text-ouro-400">Entrar</h1>
        <Campo id="email" rotulo="E-mail" type="email" required value={email} onChange={(e) => setEmail(e.target.value)} />
        <Campo id="senha" rotulo="Senha" type="password" required value={senha} onChange={(e) => setSenha(e.target.value)} />
        <Aviso tipo="erro">{erro}</Aviso>
        <Botao type="submit" carregando={enviando} textoCarregando="Entrando..." className="w-full">Entrar</Botao>
        <p className="text-center text-sm text-papel/70">
          Ainda não tem conta? <Link to="/cadastro" className="text-ouro-300 underline">Criar conta</Link>
        </p>
      </form>
    </div>
  )
}

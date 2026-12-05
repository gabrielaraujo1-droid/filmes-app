import { useState } from 'react'
import { Link, Navigate, useNavigate } from 'react-router-dom'
import { useAuth } from '../contexts/AuthContext'
import { mensagemErro } from '../services/erros'
import Campo from '../components/Campo'
import Botao from '../components/Botao'
import Aviso from '../components/Aviso'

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
        <Campo id="nome" name="nome" rotulo="Nome" required value={form.nome} onChange={handleChange} />
        <Campo id="email" name="email" rotulo="E-mail" type="email" required value={form.email} onChange={handleChange} />
        <Campo id="senha" name="senha" rotulo="Senha (mínimo 6 caracteres)" type="password" required value={form.senha} onChange={handleChange} />
        <Aviso tipo="erro">{erro}</Aviso>
        <Botao type="submit" carregando={enviando} textoCarregando="Criando..." className="w-full">Criar conta</Botao>
        <p className="text-center text-sm text-papel/70">
          Já tem conta? <Link to="/login" className="text-ouro-300 underline">Entrar</Link>
        </p>
      </form>
    </div>
  )
}

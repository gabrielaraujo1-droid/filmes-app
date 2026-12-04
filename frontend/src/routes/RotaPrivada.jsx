import { Navigate, Outlet } from 'react-router-dom'
import { useAuth } from '../contexts/AuthContext'

// Guarda das rotas que exigem login.
// Se há sessão, <Outlet /> mostra a rota filha; se não, manda para /login.
export default function RotaPrivada() {
  const { session, loading } = useAuth()

  // Enquanto ainda não sabemos se há sessão (ou o perfil não chegou), esperamos.
  // Sem isso, quem aperta F5 seria jogado para o login por engano.
  if (loading) return <p className="p-6">Carregando...</p>

  // "replace" troca a entrada do histórico: o botão Voltar não cai num loop.
  if (!session) return <Navigate to="/login" replace />

  return <Outlet />
}

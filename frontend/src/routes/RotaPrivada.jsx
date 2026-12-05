import { Navigate, Outlet } from 'react-router-dom'
import { useAuth } from '../contexts/AuthContext'
import { Carregando } from '../components/Estados'

// Sem login -> manda para /login. Lembrete: isto só esconde a tela; quem protege o dado é a RLS.
export default function RotaPrivada() {
  const { session, loading } = useAuth()
  if (loading) return <Carregando />
  if (!session) return <Navigate to="/login" replace />
  return <Outlet />
}

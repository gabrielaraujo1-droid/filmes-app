import { Navigate, Outlet } from 'react-router-dom'
import { useAuth } from '../contexts/AuthContext'
import { Carregando } from '../components/Estados'

// Logado mas não admin -> volta para /filmes
export default function RotaAdmin() {
  const { isAdmin, loading } = useAuth()
  if (loading) return <Carregando />
  if (!isAdmin) return <Navigate to="/filmes" replace />
  return <Outlet />
}

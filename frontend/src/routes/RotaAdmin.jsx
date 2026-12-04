import { Navigate, Outlet } from 'react-router-dom'
import { useAuth } from '../contexts/AuthContext'

// Guarda das rotas só do admin. Ela fica DENTRO da RotaPrivada, então quando
// chega aqui o login e o perfil já foram resolvidos (o loading já passou).
export default function RotaAdmin() {
  const { isAdmin } = useAuth()

  if (!isAdmin) return <Navigate to="/filmes" replace />

  return <Outlet />
}

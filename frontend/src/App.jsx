import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import { AuthProvider } from './contexts/AuthContext'
import RotaPrivada from './routes/RotaPrivada'
import RotaAdmin from './routes/RotaAdmin'
import Layout from './components/Layout'
import Login from './pages/Login'
import Cadastro from './pages/Cadastro'
import Filmes from './pages/Filmes'
import AdminGeneros from './pages/AdminGeneros'
import NaoEncontrada from './pages/NaoEncontrada'

export default function App() {
  return (
    <BrowserRouter>
      {/* O Provider envolve as rotas: toda tela abaixo pode usar useAuth() */}
      <AuthProvider>
        <Routes>
          {/* Públicas */}
          <Route path="/login" element={<Login />} />
          <Route path="/cadastro" element={<Cadastro />} />

          {/* Exigem login: RotaPrivada (guarda) > Layout (esqueleto) > página */}
          <Route element={<RotaPrivada />}>
            <Route element={<Layout />}>
              <Route path="/" element={<Navigate to="/filmes" replace />} />
              <Route path="/filmes" element={<Filmes />} />

              {/* Só admin: mais uma guarda por dentro da anterior */}
              <Route element={<RotaAdmin />}>
                <Route path="/admin/generos" element={<AdminGeneros />} />
              </Route>
            </Route>
          </Route>

          {/* Qualquer outro endereço */}
          <Route path="*" element={<NaoEncontrada />} />
        </Routes>
      </AuthProvider>
    </BrowserRouter>
  )
}

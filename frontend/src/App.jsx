import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import { AuthProvider } from './contexts/AuthContext'
import RotaPrivada from './routes/RotaPrivada'
import RotaAdmin from './routes/RotaAdmin'
import Layout from './components/Layout'
import Login from './pages/Login'
import Cadastro from './pages/Cadastro'
import Filmes from './pages/Filmes'
import FilmeDetalhe from './pages/FilmeDetalhe'
import Favoritos from './pages/Favoritos'
import AdminGeneros from './pages/AdminGeneros'
import AdminFilmes from './pages/AdminFilmes'
import AdminFilmeForm from './pages/AdminFilmeForm'
import AdminAvaliacoes from './pages/AdminAvaliacoes'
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
              <Route path="/filmes/:id" element={<FilmeDetalhe />} />
              <Route path="/favoritos" element={<Favoritos />} />

              {/* Só admin: mais uma guarda por dentro da anterior */}
              <Route element={<RotaAdmin />}>
                <Route path="/admin/generos" element={<AdminGeneros />} />
                <Route path="/admin/filmes" element={<AdminFilmes />} />
                <Route path="/admin/filmes/novo" element={<AdminFilmeForm />} />
                <Route path="/admin/filmes/:id/editar" element={<AdminFilmeForm />} />
                <Route path="/admin/avaliacoes" element={<AdminAvaliacoes />} />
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

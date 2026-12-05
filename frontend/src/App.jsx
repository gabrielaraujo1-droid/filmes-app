import { Navigate, Route, Routes } from 'react-router-dom'
import Layout from './components/Layout'
import RotaPrivada from './routes/RotaPrivada'
import RotaAdmin from './routes/RotaAdmin'
import Login from './pages/Login'
import Cadastro from './pages/Cadastro'
import Filmes from './pages/Filmes'
import FilmeDetalhe from './pages/FilmeDetalhe'
import Favoritos from './pages/Favoritos'
import AdminGeneros from './pages/AdminGeneros'
import AdminFilmes from './pages/AdminFilmes'
import AdminFilmeForm from './pages/AdminFilmeForm'
import AdminAvaliacoes from './pages/AdminAvaliacoes'
import NotFound from './pages/NotFound'

export default function App() {
  return (
    <Routes>
      {/* Públicas */}
      <Route path="/login" element={<Login />} />
      <Route path="/cadastro" element={<Cadastro />} />

      {/* Exigem login */}
      <Route element={<RotaPrivada />}>
        <Route element={<Layout />}>
          <Route path="/" element={<Navigate to="/filmes" replace />} />
          <Route path="/filmes" element={<Filmes />} />
          <Route path="/filmes/:id" element={<FilmeDetalhe />} />
          <Route path="/favoritos" element={<Favoritos />} />

          {/* Exigem perfil admin */}
          <Route element={<RotaAdmin />}>
            <Route path="/admin/generos" element={<AdminGeneros />} />
            <Route path="/admin/filmes" element={<AdminFilmes />} />
            <Route path="/admin/filmes/novo" element={<AdminFilmeForm />} />
            <Route path="/admin/filmes/:id/editar" element={<AdminFilmeForm />} />
            <Route path="/admin/avaliacoes" element={<AdminAvaliacoes />} />
          </Route>
        </Route>
      </Route>

      <Route path="*" element={<NotFound />} />
    </Routes>
  )
}

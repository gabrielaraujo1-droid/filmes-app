import { NavLink, Outlet } from 'react-router-dom'
import { useAuth } from '../contexts/AuthContext'

// NavLink nos dá "isActive": usamos para destacar o link da página atual.
const linkClass = ({ isActive }) =>
  `rounded px-3 py-1 text-sm font-medium ${
    isActive ? 'bg-indigo-600 text-white' : 'text-slate-700 hover:bg-slate-100'
  }`

// Layout: o "esqueleto" repetido em todas as telas logadas (cabeçalho + conteúdo).
// O <Outlet /> é o buraco onde entra a página da rota filha.
export default function Layout() {
  const { profile, isAdmin, sair } = useAuth()

  // Não precisamos navegar depois do sair(): a sessão some do Context e
  // a RotaPrivada redireciona sozinha para /login.
  async function handleSair() {
    await sair()
  }

  return (
    <div className="min-h-screen bg-slate-50">
      <header className="border-b border-slate-200 bg-white">
        <div className="mx-auto flex max-w-5xl flex-wrap items-center justify-between gap-3 px-4 py-3">
          <div className="flex flex-wrap items-center gap-4">
            <span className="text-lg font-bold text-indigo-600">Filmes App</span>
            <nav aria-label="Principal" className="flex flex-wrap gap-1">
              <NavLink to="/filmes" end className={linkClass}>
                Filmes
              </NavLink>
              <NavLink to="/favoritos" className={linkClass}>
                Favoritos
              </NavLink>
              {/* Renderização condicional: só o admin enxerga estes links.
                  Isso é conforto visual, NÃO segurança (quem protege é o RLS). */}
              {isAdmin && (
                <>
                  <NavLink to="/admin/generos" className={linkClass}>
                    Gêneros
                  </NavLink>
                  <NavLink to="/admin/filmes" className={linkClass}>
                    Gerenciar filmes
                  </NavLink>
                  <NavLink to="/admin/avaliacoes" className={linkClass}>
                    Moderação
                  </NavLink>
                </>
              )}
            </nav>
          </div>

          <div className="flex items-center gap-3 text-sm">
            <span className="text-slate-600">
              {profile?.nome}
              {isAdmin && ' (admin)'}
            </span>
            <button
              onClick={handleSair}
              className="rounded bg-slate-700 px-3 py-1 text-white hover:bg-slate-800"
            >
              Sair
            </button>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-5xl px-4 py-6">
        <Outlet />
      </main>
    </div>
  )
}

import { Link, NavLink, Outlet, useNavigate } from 'react-router-dom'
import { useAuth } from '../contexts/AuthContext'

// Link com sublinhado dourado que cresce ao passar o mouse
const classeLink = ({ isActive }) =>
  `relative py-1 text-sm transition-colors after:absolute after:-bottom-0.5 after:left-0 after:h-0.5 after:bg-ouro-400 after:transition-all after:duration-300 ${
    isActive ? 'text-ouro-300 after:w-full' : 'text-papel/80 after:w-0 hover:text-papel hover:after:w-full'
  }`

export default function Layout() {
  const { profile, isAdmin, sair } = useAuth()
  const navigate = useNavigate()

  async function handleSair() {
    await sair()
    navigate('/login')
  }

  return (
    <div className="min-h-screen">
      <header className="sticky top-0 z-10 border-b border-ouro-400/30 bg-veludo-950/90 backdrop-blur">
        <div className="mx-auto flex max-w-5xl flex-wrap items-center gap-x-6 gap-y-2 px-4 py-3">
          <Link to="/filmes" className="font-display text-xl font-extrabold text-ouro-400">
            <span className="text-ouro-300">★</span> Filmes App
          </Link>
          <nav className="flex flex-1 flex-wrap items-center gap-x-5 gap-y-1" aria-label="Principal">
            <NavLink to="/filmes" className={classeLink}>Filmes</NavLink>
            <NavLink to="/favoritos" className={classeLink}>Favoritos</NavLink>
            {isAdmin && (
              <>
                <NavLink to="/admin/generos" className={classeLink}>Gêneros</NavLink>
                <NavLink to="/admin/filmes" className={classeLink}>Gerenciar filmes</NavLink>
                <NavLink to="/admin/avaliacoes" className={classeLink}>Moderação</NavLink>
              </>
            )}
          </nav>
          <span className="rounded-full border border-veludo-700 bg-veludo-800 px-3 py-1 text-sm text-papel/80">{profile?.nome}{isAdmin && ' (admin)'}</span>
          <button onClick={handleSair} className="btn btn-contorno">Sair</button>
        </div>
      </header>
      <main className="entrada mx-auto max-w-5xl px-4 py-8">
        <Outlet />
      </main>
    </div>
  )
}

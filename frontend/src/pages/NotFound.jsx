import { Link } from 'react-router-dom'

export default function NotFound() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center gap-4 px-4 text-center">
      <h1 className="text-6xl font-extrabold text-ouro-400">404</h1>
      <p className="text-papel/70">Essa sessão não existe. Verifique o endereço.</p>
      <Link to="/filmes" className="btn btn-ouro">Voltar ao catálogo</Link>
    </div>
  )
}

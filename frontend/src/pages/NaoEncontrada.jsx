import { Link } from 'react-router-dom'

export default function NaoEncontrada() {
  return (
    <main className="mx-auto mt-24 max-w-sm text-center">
      <h1 className="text-4xl font-bold text-indigo-600">404</h1>
      <p className="mt-2 text-slate-600">Página não encontrada.</p>
      <Link to="/filmes" className="mt-4 inline-block text-indigo-600 underline">
        Voltar para o início
      </Link>
    </main>
  )
}

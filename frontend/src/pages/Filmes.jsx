import { useAuth } from '../contexts/AuthContext'

export default function Filmes() {
  const { profile } = useAuth()

  return (
    <section>
      <h1 className="text-2xl font-bold text-slate-900">Filmes</h1>
      <p className="mt-2 text-slate-600">
        Olá, {profile?.nome}! O catálogo chega na próxima etapa.
      </p>
      <p className="mt-1 text-sm text-slate-500">
        Seu perfil: {profile?.role ?? 'não carregado'}
      </p>
    </section>
  )
}

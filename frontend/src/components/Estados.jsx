// Os 3 estados que toda tela com dados precisa ter: Carregando, Erro e Vazio
export function Carregando({ texto = 'Carregando...' }) {
  return <p role="status" className="animate-pulse py-12 text-center text-papel/60">{texto}</p>
}

export function Erro({ error, onRetry }) {
  return (
    <div role="alert" className="rounded-xl border border-red-400/40 bg-red-950/40 p-4">
      <p className="text-red-200">Não foi possível carregar: {error?.message ?? 'erro desconhecido'}</p>
      {onRetry && <button onClick={onRetry} className="btn btn-ouro mt-3">Tentar novamente</button>}
    </div>
  )
}

export function Vazio({ children }) {
  return <p className="rounded-xl border border-dashed border-veludo-700 py-12 text-center text-papel/60">{children}</p>
}

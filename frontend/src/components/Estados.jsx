import { mensagemErro } from '../services/erros'

// Os 4 estados de toda tela com dados: Loading, Erro, Vazio e Sucesso.

// 1) Loading
export function Carregando({ texto = 'Carregando...' }) {
  return (
    <p role="status" className="py-8 text-center text-slate-500">
      {texto}
    </p>
  )
}

// 2) Erro, com "Tentar novamente" (onRetry costuma ser o refetch do useQuery)
export function ErroMsg({ error, onRetry }) {
  return (
    <div role="alert" className="rounded border border-red-200 bg-red-50 p-4">
      <p className="text-red-700">{mensagemErro(error)}</p>
      {onRetry && (
        <button
          type="button"
          onClick={() => onRetry()}
          className="mt-2 rounded bg-red-600 px-3 py-1.5 text-sm font-medium text-white hover:bg-red-700"
        >
          Tentar novamente
        </button>
      )}
    </div>
  )
}

// 3) Vazio: explica e, se quiser, convida a agir (children)
export function Vazio({ titulo, children }) {
  return (
    <div className="rounded border border-dashed border-slate-300 p-8 text-center">
      <p className="font-medium text-slate-700">{titulo}</p>
      {children && <div className="mt-2 text-sm text-slate-500">{children}</div>}
    </div>
  )
}

// 4) Sucesso (ou erro de uma ação, como salvar ou excluir)
export function Mensagem({ tipo = 'sucesso', children }) {
  if (!children) return null
  const ehErro = tipo === 'erro'
  return (
    <p
      role={ehErro ? 'alert' : 'status'}
      className={`rounded border px-3 py-2 text-sm ${
        ehErro
          ? 'border-red-200 bg-red-50 text-red-700'
          : 'border-green-200 bg-green-50 text-green-800'
      }`}
    >
      {children}
    </p>
  )
}

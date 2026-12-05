// Mensagem de Sucesso ou Erro. Props: tipo ('sucesso' | 'erro'), children (o texto) e onFechar (opcional)
const ESTILOS = {
  sucesso: 'border-emerald-400/40 bg-emerald-950/40 text-emerald-200',
  erro: 'border-red-400/40 bg-red-950/40 text-red-200',
}

export default function Aviso({ tipo = 'sucesso', children, onFechar }) {
  if (!children) return null // renderização condicional: sem texto, não mostra nada
  return (
    <div role={tipo === 'erro' ? 'alert' : 'status'} className={`mb-4 flex items-start justify-between gap-3 rounded-lg border px-4 py-3 text-sm ${ESTILOS[tipo]}`}>
      <p>{children}</p>
      {onFechar && <button onClick={onFechar} aria-label="Fechar aviso" className="cursor-pointer font-bold transition-opacity hover:opacity-70">×</button>}
    </div>
  )
}

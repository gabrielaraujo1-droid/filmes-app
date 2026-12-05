import { useEffect } from 'react'

// Toast de confirmação: fica fixo no canto inferior direito,
// não empurra o conteúdo e some sozinho depois de 4 segundos.
// Props: mensagem (texto; sem texto, não mostra nada),
// tipo ('sucesso' | 'erro') e onFechar (opcional).
const ESTILOS = {
  sucesso: 'border-emerald-400/40 bg-emerald-950 text-emerald-200',
  erro: 'border-red-400/40 bg-red-950 text-red-200',
}

export default function Toast({ mensagem, tipo = 'sucesso', onFechar }) {
  useEffect(() => {
    if (!mensagem || !onFechar) return undefined
    const timer = setTimeout(onFechar, 4000)
    return () => clearTimeout(timer)
  }, [mensagem, onFechar])

  if (!mensagem) return null
  return (
    <div
      role={tipo === 'erro' ? 'alert' : 'status'}
      className={`fixed bottom-4 right-4 z-50 flex max-w-sm items-start gap-3 rounded-lg border px-4 py-3 text-sm shadow-2xl shadow-black/60 ${ESTILOS[tipo]}`}
    >
      <span aria-hidden="true" className="font-bold">{tipo === 'erro' ? '!' : '✓'}</span>
      <p className="flex-1">{mensagem}</p>
      {onFechar && (
        <button onClick={onFechar} aria-label="Fechar aviso" className="cursor-pointer font-bold transition-opacity hover:opacity-70">
          ×
        </button>
      )}
    </div>
  )
}

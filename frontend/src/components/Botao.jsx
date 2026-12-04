const VARIANTES = {
  primario: 'bg-indigo-600 text-white hover:bg-indigo-700',
  secundario: 'border border-slate-300 bg-white text-slate-700 hover:bg-slate-50',
  perigo: 'bg-red-600 text-white hover:bg-red-700',
}

// Botão reutilizável: a "variante" muda a cor, o resto vem por props.
// Todos os botões do app usam este componente: o visual fica em um lugar só.
export default function Botao({ variante = 'primario', className = '', type = 'button', ...props }) {
  return (
    <button
      type={type}
      {...props}
      className={`rounded px-3 py-1.5 text-sm font-medium focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600 disabled:opacity-50 ${VARIANTES[variante]} ${className}`}
    />
  )
}

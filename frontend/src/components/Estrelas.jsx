export default function Estrelas({ nota }) {
  const cheias = Math.round(nota)
  return (
    <span aria-label={`Nota ${nota} de 5`} className="text-ouro-400">
      {'★'.repeat(cheias)}<span className="text-veludo-700">{'★'.repeat(5 - cheias)}</span>
    </span>
  )
}

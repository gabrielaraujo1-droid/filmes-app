// Mostra uma nota de 1 a 5 como estrelas. O aria-label lê a nota para leitores de tela.
export default function Estrelas({ nota }) {
  return (
    <span role="img" aria-label={`Nota ${nota} de 5`} className="text-amber-600">
      {'★'.repeat(nota)}
      {'☆'.repeat(5 - nota)}
    </span>
  )
}

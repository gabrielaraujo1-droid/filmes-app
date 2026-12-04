// Calcula e mostra a média das notas. A média NÃO é gravada no banco:
// é calculada aqui, sempre a partir das avaliações visíveis (props: reviews).
export default function NotaMedia({ reviews }) {
  const visiveis = reviews.filter((r) => r.status === 'visivel')

  if (visiveis.length === 0) {
    return <p className="text-sm text-slate-500">Sem avaliações ainda</p>
  }

  const soma = visiveis.reduce((total, r) => total + r.nota, 0)
  const media = (soma / visiveis.length).toFixed(1).replace('.', ',')
  const plural = visiveis.length === 1 ? 'avaliação' : 'avaliações'

  return (
    <p className="text-sm text-slate-700">
      <span aria-hidden="true" className="text-amber-600">
        ★
      </span>{' '}
      <span className="sr-only">Média </span>
      <strong>{media}</strong>{' '}
      <span className="text-slate-500">
        ({visiveis.length} {plural})
      </span>
    </p>
  )
}

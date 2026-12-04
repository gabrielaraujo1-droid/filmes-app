import { useState } from 'react'

// Pôster do filme. Se não houver link, ou a imagem falhar ao carregar,
// mostra um quadro cinza (state "falhou" + onError).
export default function Poster({ url, titulo }) {
  const [falhou, setFalhou] = useState(false)

  if (!url || falhou) {
    return (
      <div className="flex aspect-[2/3] w-full items-center justify-center bg-slate-200 p-2 text-center text-sm text-slate-500">
        Sem pôster
      </div>
    )
  }

  return (
    <img
      src={url}
      alt={`Pôster de ${titulo}`}
      loading="lazy"
      onError={() => setFalhou(true)}
      className="aspect-[2/3] w-full object-cover"
    />
  )
}

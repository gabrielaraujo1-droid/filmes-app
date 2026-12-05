import { useState } from 'react'
import Campo from './Campo'
import Botao from './Botao'
import Aviso from './Aviso'

// Formulário controlado: o State (nota, comentario) mora aqui; quem usa só recebe o resultado em onSalvar.
// Props: notaInicial, comentarioInicial, onSalvar(dados), salvando, erro, onCancelar (opcional)
export default function FormularioAvaliacao({ notaInicial = 5, comentarioInicial = '', onSalvar, salvando, erro, onCancelar }) {
  const [nota, setNota] = useState(notaInicial)
  const [comentario, setComentario] = useState(comentarioInicial)

  function handleSubmit(e) {
    e.preventDefault() // evita recarregar a página
    onSalvar({ nota, comentario: comentario.trim() })
  }

  return (
    <form onSubmit={handleSubmit} className="painel space-y-3">
      <Campo id="nota" rotulo="Nota" as="select" className="max-w-40" value={nota} onChange={(e) => setNota(Number(e.target.value))}>
        {[5, 4, 3, 2, 1].map((n) => <option key={n} value={n}>{n} {n === 1 ? 'estrela' : 'estrelas'}</option>)}
      </Campo>
      <Campo id="comentario" rotulo="Comentário" as="textarea" rows={3} value={comentario} onChange={(e) => setComentario(e.target.value)} />
      <Aviso tipo="erro">{erro}</Aviso>
      <div className="flex gap-2">
        <Botao type="submit" carregando={salvando}>Salvar avaliação</Botao>
        {onCancelar && <Botao type="button" variante="contorno" onClick={onCancelar}>Cancelar</Botao>}
      </div>
    </form>
  )
}

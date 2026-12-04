import { useState } from 'react'
import { useMutation, useQueryClient } from '@tanstack/react-query'
import { useAuth } from '../contexts/AuthContext'
import { createReview, updateReview, deleteReview } from '../services/reviews'
import { mensagemErro } from '../services/erros'
import CampoSelect from './CampoSelect'
import CampoTextarea from './CampoTextarea'
import Botao from './Botao'
import { Mensagem } from './Estados'

// UM formulário serve para criar e para editar:
// se existe "minha" avaliação, ele vem preenchido e salva com update;
// se não existe, vem vazio e salva com insert.
export default function AvaliacaoForm({ filmeId, minha }) {
  const { user } = useAuth()
  const queryClient = useQueryClient()

  // Formulário controlado
  const [nota, setNota] = useState(minha ? String(minha.nota) : '')
  const [comentario, setComentario] = useState(minha?.comentario ?? '')
  const [mensagem, setMensagem] = useState(null)

  // Depois de gravar, invalidamos tudo que mostra avaliações ou médias
  function atualizarListas() {
    queryClient.invalidateQueries({ queryKey: ['reviews', filmeId] })
    queryClient.invalidateQueries({ queryKey: ['movies'] })
    queryClient.invalidateQueries({ queryKey: ['favorites'] })
    queryClient.invalidateQueries({ queryKey: ['admin-reviews'] })
  }

  const salvar = useMutation({
    mutationFn: () => {
      const dados = { nota: Number(nota), comentario: comentario.trim() || null }
      return minha
        ? updateReview(minha.id, dados)
        : createReview({ ...dados, movie_id: filmeId, user_id: user.id })
    },
    onSuccess: () => {
      setMensagem({ tipo: 'sucesso', texto: minha ? 'Avaliação atualizada.' : 'Avaliação enviada.' })
      atualizarListas()
    },
    onError: (e) => {
      const texto = e.code === '23505' ? 'Você já avaliou este filme.' : mensagemErro(e)
      setMensagem({ tipo: 'erro', texto })
    },
  })

  const excluir = useMutation({
    mutationFn: () => deleteReview(minha.id),
    onSuccess: () => {
      setNota('')
      setComentario('')
      setMensagem({ tipo: 'sucesso', texto: 'Avaliação excluída.' })
      atualizarListas()
    },
    onError: (e) => setMensagem({ tipo: 'erro', texto: mensagemErro(e) }),
  })

  function handleSubmit(e) {
    e.preventDefault()
    setMensagem(null)
    salvar.mutate()
  }

  function handleExcluir() {
    if (!window.confirm('Excluir a sua avaliação?')) return
    setMensagem(null)
    excluir.mutate()
  }

  const ocupado = salvar.isPending || excluir.isPending

  // Avaliação ocultada pelo admin: a RLS não deixa o autor editar, só excluir
  if (minha?.status === 'oculta') {
    return (
      <div className="space-y-3 rounded border border-amber-200 bg-amber-50 p-4">
        <p className="text-sm text-amber-900">
          Sua avaliação foi ocultada pela moderação e só você a vê. Você pode excluí-la.
        </p>
        <Botao variante="perigo" onClick={handleExcluir} disabled={ocupado}>
          {excluir.isPending ? 'Excluindo...' : 'Excluir minha avaliação'}
        </Botao>
        {mensagem && <Mensagem tipo={mensagem.tipo}>{mensagem.texto}</Mensagem>}
      </div>
    )
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4 rounded border border-slate-200 bg-white p-4">
      <h3 className="font-semibold text-slate-900">
        {minha ? 'Editar minha avaliação' : 'Avaliar este filme'}
      </h3>

      <CampoSelect
        label="Sua nota"
        id="nota"
        required
        value={nota}
        onChange={(e) => setNota(e.target.value)}
      >
        <option value="">Escolha uma nota...</option>
        {[5, 4, 3, 2, 1].map((n) => (
          <option key={n} value={n}>
            {n} de 5
          </option>
        ))}
      </CampoSelect>

      <CampoTextarea
        label="Comentário (opcional)"
        id="comentario"
        value={comentario}
        onChange={(e) => setComentario(e.target.value)}
      />

      {mensagem && <Mensagem tipo={mensagem.tipo}>{mensagem.texto}</Mensagem>}

      <div className="flex flex-wrap gap-2">
        <Botao type="submit" disabled={ocupado}>
          {salvar.isPending ? 'Salvando...' : minha ? 'Salvar alterações' : 'Enviar avaliação'}
        </Botao>
        {minha && (
          <Botao variante="perigo" onClick={handleExcluir} disabled={ocupado}>
            {excluir.isPending ? 'Excluindo...' : 'Excluir'}
          </Botao>
        )}
      </div>
    </form>
  )
}

import { useState } from 'react'
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { deleteReview, listAllReviews } from '../services/reviews'
import { mensagemErro } from '../services/erros'
import { Carregando, Erro, Vazio } from '../components/Estados'
import Aviso from '../components/Aviso'
import Botao from '../components/Botao'
import CartaoAvaliacao from '../components/CartaoAvaliacao'

// Moderação = excluir a avaliação inadequada (a RLS só permite ao admin apagar as de outros)
export default function AdminAvaliacoes() {
  const qc = useQueryClient()
  const [sucesso, setSucesso] = useState('')
  const { data, isLoading, error, refetch } = useQuery({ queryKey: ['reviews', 'todas'], queryFn: listAllReviews })
  const excluir = useMutation({
    mutationFn: deleteReview,
    onSuccess: () => qc.invalidateQueries({ queryKey: ['reviews'] }),
  })

  function handleExcluir(a) {
    if (!window.confirm(`Excluir a avaliação de ${a.perfis?.nome ?? 'usuário'}? Esta ação não pode ser desfeita.`)) return
    setSucesso('')
    excluir.mutate(a.id_avaliacao, { onSuccess: () => setSucesso('Avaliação excluída.') })
  }

  return (
    <section>
      <h1 className="mb-6 text-3xl font-extrabold">Moderação de avaliações</h1>
      <Aviso onFechar={() => setSucesso('')}>{sucesso}</Aviso>
      <Aviso tipo="erro">{excluir.error && mensagemErro(excluir.error)}</Aviso>
      {isLoading && <Carregando />}
      {error && <Erro error={error} onRetry={refetch} />}
      {data?.length === 0 && <Vazio>Nenhuma avaliação para moderar.</Vazio>}
      <ul className="space-y-3">
        {data?.map((a) => (
          <li key={a.id_avaliacao}>
            <CartaoAvaliacao avaliacao={a} mostrarFilme>
              <Botao variante="perigo" onClick={() => handleExcluir(a)} carregando={excluir.isPending} textoCarregando="Excluindo...">Excluir avaliação</Botao>
            </CartaoAvaliacao>
          </li>
        ))}
      </ul>
    </section>
  )
}

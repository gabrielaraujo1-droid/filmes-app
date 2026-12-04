import { useState } from 'react'
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { useAuth } from '../contexts/AuthContext'
import { addFavorite, isFavorite, removeFavorite } from '../services/favorites'
import { mensagemErro } from '../services/erros'
import Botao from './Botao'
import { Mensagem } from './Estados'

// Botão que alterna favoritar / remover. useQuery lê o estado atual
// e useMutation grava a mudança; depois invalidamos as consultas afetadas.
export default function BotaoFavorito({ filmeId }) {
  const { user } = useAuth()
  const queryClient = useQueryClient()
  const [erro, setErro] = useState('')

  const consulta = useQuery({
    queryKey: ['favorite', filmeId],
    queryFn: () => isFavorite(user.id, filmeId),
  })
  const favorito = consulta.data === true

  const alternar = useMutation({
    mutationFn: () =>
      favorito ? removeFavorite(user.id, filmeId) : addFavorite(user.id, filmeId),
    onSuccess: () => {
      setErro('')
      queryClient.invalidateQueries({ queryKey: ['favorite', filmeId] })
      queryClient.invalidateQueries({ queryKey: ['favorites'] })
    },
    onError: (e) => setErro(mensagemErro(e)),
  })

  return (
    <div className="space-y-2">
      <Botao
        variante={favorito ? 'secundario' : 'primario'}
        onClick={() => alternar.mutate()}
        disabled={consulta.isLoading || alternar.isPending}
        aria-pressed={favorito}
      >
        {favorito ? '★ Remover dos favoritos' : '☆ Adicionar aos favoritos'}
      </Botao>
      <Mensagem tipo="erro">{erro || (consulta.error ? mensagemErro(consulta.error) : '')}</Mensagem>
    </div>
  )
}

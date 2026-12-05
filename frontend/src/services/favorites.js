import { supabase } from './supabase'

// filmes(*, generos(nome), avaliacoes(nota)): o cartão precisa das notas
// para mostrar estrelas + média também na lista de favoritos
export async function listFavorites(userId) {
  const { data, error } = await supabase
    .from('favoritos').select('*, filmes(*, generos(nome), avaliacoes(nota))').eq('user_id', userId).order('created_at', { ascending: false })
  if (error) throw error
  return data
}
// upsert + ignoreDuplicates: favoritar duas vezes não gera erro nem duplicata
export async function addFavorite(userId, idFilme) {
  const { error } = await supabase
    .from('favoritos').upsert({ user_id: userId, id_filme: idFilme }, { onConflict: 'user_id,id_filme', ignoreDuplicates: true })
  if (error) throw error
}
export async function removeFavorite(userId, idFilme) {
  const { error } = await supabase.from('favoritos').delete().eq('user_id', userId).eq('id_filme', idFilme)
  if (error) throw error
}

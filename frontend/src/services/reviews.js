import { supabase } from './supabase'

// perfis(nome) = nome do autor da avaliação
export async function listReviewsByMovie(idFilme) {
  const { data, error } = await supabase
    .from('avaliacoes').select('*, perfis(nome)').eq('id_filme', idFilme).order('created_at', { ascending: false })
  if (error) throw error
  return data
}
export async function listAllReviews() {
  const { data, error } = await supabase
    .from('avaliacoes').select('*, perfis(nome), filmes(titulo)').order('created_at', { ascending: false })
  if (error) throw error
  return data
}
export async function createReview(avaliacao) {
  const { error } = await supabase.from('avaliacoes').insert(avaliacao)
  if (error) throw error
}
export async function updateReview(id, campos) {
  const { error } = await supabase.from('avaliacoes').update(campos).eq('id_avaliacao', id)
  if (error) throw error
}
// Usuário exclui a sua; admin exclui qualquer uma (moderação). Quem decide é a RLS.
export async function deleteReview(id) {
  const { error } = await supabase.from('avaliacoes').delete().eq('id_avaliacao', id)
  if (error) throw error
}

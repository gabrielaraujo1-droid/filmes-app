import { supabase } from './supabase'

// Avaliações de um filme, com o nome de quem escreveu (profiles).
// A RLS decide o que volta: visíveis + as minhas (+ todas, se admin).
export async function listReviewsByMovie(movieId) {
  const { data, error } = await supabase
    .from('reviews')
    .select('*, profiles(nome)')
    .eq('movie_id', movieId)
    .order('created_at', { ascending: false })
  if (error) throw error
  return data
}

// Moderação (admin): todas as avaliações, com autor e título do filme
export async function listAllReviews() {
  const { data, error } = await supabase
    .from('reviews')
    .select('*, profiles(nome), movies(titulo)')
    .order('created_at', { ascending: false })
  if (error) throw error
  return data
}

export async function createReview({ movie_id, user_id, nota, comentario }) {
  const { error } = await supabase.from('reviews').insert({ movie_id, user_id, nota, comentario })
  if (error) throw error
}

export async function updateReview(id, { nota, comentario }) {
  const { error } = await supabase
    .from('reviews')
    .update({ nota, comentario })
    .eq('id', id)
    .select()
    .single()
  if (error) throw error
}

export async function deleteReview(id) {
  const { error } = await supabase.from('reviews').delete().eq('id', id)
  if (error) throw error
}

// Moderar = trocar o status entre 'visivel' e 'oculta' (nunca apagar)
export async function setReviewStatus(id, status) {
  const { error } = await supabase.from('reviews').update({ status }).eq('id', id).select().single()
  if (error) throw error
}

import { supabase } from './supabase'

// Filmes favoritos do usuário (já com gênero e notas, para mostrar nos cards)
export async function listFavorites(userId) {
  const { data, error } = await supabase
    .from('favorites')
    .select('created_at, movies(*, genres(nome), reviews(nota, status))')
    .eq('user_id', userId)
    .order('created_at', { ascending: false })
  if (error) throw error
  return data
}

export async function isFavorite(userId, movieId) {
  const { data, error } = await supabase
    .from('favorites')
    .select('movie_id')
    .eq('user_id', userId)
    .eq('movie_id', movieId)
    .maybeSingle()
  if (error) throw error
  return data !== null
}

export async function addFavorite(userId, movieId) {
  const { error } = await supabase.from('favorites').insert({ user_id: userId, movie_id: movieId })
  // 23505 = já era favorito (chave primária repetida): não é um problema de verdade
  if (error && error.code !== '23505') throw error
}

export async function removeFavorite(userId, movieId) {
  const { error } = await supabase
    .from('favorites')
    .delete()
    .eq('user_id', userId)
    .eq('movie_id', movieId)
  if (error) throw error
}

import { supabase } from './supabase'

// generos(nome) traz o nome do gênero junto (join pela chave estrangeira).
// avaliacoes(nota) traz as notas para calcular a média já no catálogo
// (o cartão mostra estrelas + média sem buscar filme por filme).
export async function listMovies(idGenero) {
  let q = supabase.from('filmes').select('*, generos(nome), avaliacoes(nota)').order('titulo')
  if (idGenero) q = q.eq('id_genero', idGenero)
  const { data, error } = await q
  if (error) throw error
  return data
}
export async function getMovie(id) {
  const { data, error } = await supabase.from('filmes').select('*, generos(nome)').eq('id_filme', id).single()
  if (error) throw error
  return data
}
export async function createMovie(filme) {
  const { error } = await supabase.from('filmes').insert(filme)
  if (error) throw error
}
export async function updateMovie(id, filme) {
  const { error } = await supabase.from('filmes').update(filme).eq('id_filme', id)
  if (error) throw error
}
export async function deleteMovie(id) {
  const { error } = await supabase.from('filmes').delete().eq('id_filme', id)
  if (error) throw error
}

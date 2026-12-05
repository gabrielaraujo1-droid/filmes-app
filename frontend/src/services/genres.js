import { supabase } from './supabase'

export async function listGenres({ apenasAtivos = false } = {}) {
  let q = supabase.from('generos').select('*').order('nome')
  if (apenasAtivos) q = q.eq('ativo', true)
  const { data, error } = await q
  if (error) throw error
  return data
}
export async function createGenre(genero) {
  const { error } = await supabase.from('generos').insert(genero)
  if (error) throw error
}
export async function updateGenre(id, genero) {
  const { error } = await supabase.from('generos').update(genero).eq('id_genero', id)
  if (error) throw error
}
export async function deleteGenre(id) {
  const { error } = await supabase.from('generos').delete().eq('id_genero', id)
  if (error) throw error
}

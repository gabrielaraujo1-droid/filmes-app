import { supabase } from './supabase'

export async function listGenres() {
  const { data, error } = await supabase.from('genres').select('*').order('nome')
  if (error) throw error
  return data
}

export async function createGenre(nome) {
  const { error } = await supabase.from('genres').insert({ nome })
  if (error) throw error
}

// .select().single() faz o erro aparecer se o banco (RLS) não deixar alterar a linha
export async function updateGenre(id, nome) {
  const { error } = await supabase.from('genres').update({ nome }).eq('id', id).select().single()
  if (error) throw error
}

export async function deleteGenre(id) {
  const { error } = await supabase.from('genres').delete().eq('id', id)
  if (error) throw error
}

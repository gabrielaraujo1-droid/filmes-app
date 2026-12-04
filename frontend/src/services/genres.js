import { supabase } from './supabase'

export async function listGenres() {
  const { data, error } = await supabase.from('genres').select('*').order('nome')
  if (error) throw error
  return data
}
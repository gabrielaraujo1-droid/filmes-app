import { supabase } from './supabase'

// Busca a linha de profiles do usuário logado (nome e role)
export async function getProfile(userId) {
  const { data, error } = await supabase
    .from('profiles')
    .select('*')
    .eq('id', userId)
    .single()
  if (error) throw error
  return data
}

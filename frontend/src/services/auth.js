import { supabase } from './supabase'

export async function signIn(email, password) {
  const { data, error } = await supabase.auth.signInWithPassword({ email, password })
  if (error) throw error
  return data
}

// O nome vai em options.data: o trigger do banco lê e cria a linha em perfis
export async function signUp(nome, email, password) {
  const { data, error } = await supabase.auth.signUp({ email, password, options: { data: { nome } } })
  if (error) throw error
  return data
}

export async function signOut() {
  const { error } = await supabase.auth.signOut()
  if (error) throw error
}

export async function getProfile(userId) {
  const { data, error } = await supabase.from('perfis').select('*').eq('user_id', userId).single()
  if (error) throw error
  return data
}

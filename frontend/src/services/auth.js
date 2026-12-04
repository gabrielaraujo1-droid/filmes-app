import { supabase } from './supabase'

// Cadastro. O nome vai em "options.data": o trigger do banco lê esse campo
// e cria a linha em profiles automaticamente.
export async function signUp({ nome, email, password }) {
  const { data, error } = await supabase.auth.signUp({
    email,
    password,
    options: { data: { nome } },
  })
  if (error) throw error
  return data
}

export async function signIn({ email, password }) {
  const { data, error } = await supabase.auth.signInWithPassword({ email, password })
  if (error) throw error
  return data
}

export async function signOut() {
  const { error } = await supabase.auth.signOut()
  if (error) throw error
}

// Avisa o app sempre que a sessão muda (entrou, saiu, renovou).
// Devolve uma função que cancela a "assinatura" (o cleanup do useEffect).
export function onAuthChange(callback) {
  const { data } = supabase.auth.onAuthStateChange((_evento, sessao) => {
    callback(sessao)
  })
  return () => data.subscription.unsubscribe()
}

// Traduz as mensagens do Supabase (em inglês) para o usuário
export function traduzirErroAuth(error) {
  const msg = error?.message ?? ''
  if (msg.includes('Invalid login credentials')) return 'E-mail ou senha incorretos.'
  if (msg.includes('already registered')) return 'Este e-mail já está cadastrado.'
  if (msg.includes('at least 6 characters')) return 'A senha precisa ter pelo menos 6 caracteres.'
  if (msg.includes('Email not confirmed')) return 'Confirme seu e-mail antes de entrar.'
  if (msg.includes('rate limit')) return 'Muitas tentativas. Aguarde um pouco e tente de novo.'
  if (msg.includes('Failed to fetch')) return 'Sem conexão com o servidor. Verifique sua internet.'
  return msg || 'Ocorreu um erro. Tente novamente.'
}

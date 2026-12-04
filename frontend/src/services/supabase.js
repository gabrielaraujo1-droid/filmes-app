import { createClient } from '@supabase/supabase-js'

const url = import.meta.env.VITE_SUPABASE_URL
const key = import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY

// Falha cedo e com mensagem clara se o .env estiver incompleto
if (!url || !key) {
  throw new Error('Faltam VITE_SUPABASE_URL ou VITE_SUPABASE_PUBLISHABLE_KEY no .env')
}

// Só a chave PÚBLICA vai no front-end. Nunca use a service_role aqui.
export const supabase = createClient(url, key)
import { createContext, useContext, useEffect, useState } from 'react'
import { supabase } from '../services/supabase'
import * as auth from '../services/auth'

// Context = "variável global" da árvore de componentes: evita passar props de pai para filho várias vezes
const AuthContext = createContext(null)

export function AuthProvider({ children }) {
  const [session, setSession] = useState(null)
  const [profile, setProfile] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    // Avisa sempre que alguém entra ou sai (e também ao abrir a página, com a sessão salva)
    const { data } = supabase.auth.onAuthStateChange((_evento, novaSessao) => {
      setSession(novaSessao)
      if (!novaSessao) {
        setProfile(null)
        setLoading(false)
        return
      }
      // setTimeout: não fazer outra chamada ao Supabase "dentro" do callback evita travamentos
      setTimeout(() => {
        auth.getProfile(novaSessao.user.id)
          .then(setProfile)
          .catch(() => setProfile(null))
          .finally(() => setLoading(false))
      }, 0)
    })
    return () => data.subscription.unsubscribe() // cleanup do useEffect
  }, [])

  const value = {
    session,
    user: session?.user ?? null,
    profile,
    isAdmin: profile?.perfil === 'admin',
    loading,
    entrar: auth.signIn,
    cadastrar: auth.signUp,
    sair: auth.signOut,
  }
  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}

export function useAuth() {
  return useContext(AuthContext)
}

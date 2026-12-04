import { createContext, useContext, useEffect, useState } from 'react'
import { signIn, signUp, signOut, onAuthChange } from '../services/auth'
import { getProfile } from '../services/profiles'

// Context: um "canal" para qualquer componente ler a sessão e o perfil
// sem precisar passar props de pai para filho (prop drilling).
const AuthContext = createContext(null)

export function AuthProvider({ children }) {
  const [session, setSession] = useState(null)
  const [sessionReady, setSessionReady] = useState(false) // já descobrimos se há sessão?
  const [profile, setProfile] = useState(null)
  const [profileError, setProfileError] = useState(false)

  // 1) Assina as mudanças de sessão. O return é o CLEANUP: ao desmontar,
  //    o useEffect cancela a assinatura (evita vazamento de memória).
  useEffect(() => {
    return onAuthChange((novaSessao) => {
      setSession(novaSessao)
      setSessionReady(true)
      if (!novaSessao) {
        setProfile(null)
        setProfileError(false)
      }
    })
  }, [])

  // 2) Quando sabemos QUEM está logado, buscamos o perfil dele (nome e role).
  //    A dependência é o id: renovar o token não busca o perfil de novo.
  const userId = session?.user?.id
  useEffect(() => {
    if (!userId) return
    let cancelado = false // evita atualizar state depois que o efeito foi cancelado
    getProfile(userId)
      .then((p) => {
        if (!cancelado) setProfile(p)
      })
      .catch(() => {
        if (!cancelado) setProfileError(true)
      })
    return () => {
      cancelado = true
    }
  }, [userId])

  // "loading" é CALCULADO a partir dos states, não precisa de state próprio:
  // carregando = ainda não sei se há sessão, OU há sessão mas o perfil não chegou.
  const loading = !sessionReady || (!!session && !profile && !profileError)

  const value = {
    session,
    user: session?.user ?? null,
    profile,
    loading,
    isAdmin: profile?.role === 'admin',
    entrar: signIn,
    cadastrar: signUp,
    sair: signOut,
  }

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}

// Hook para usar o contexto: const { profile, sair } = useAuth()
// eslint-disable-next-line react-refresh/only-export-components
export function useAuth() {
  const ctx = useContext(AuthContext)
  if (!ctx) throw new Error('useAuth precisa estar dentro do AuthProvider')
  return ctx
}

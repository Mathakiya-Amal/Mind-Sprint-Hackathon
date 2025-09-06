
import React, { createContext, useContext, useEffect, useState } from 'react'
import { supabase } from './client'

type SessionState = {
  user: any | null
  isLoading: boolean
  signInWithGoogle: () => Promise<void>
  signOut: () => Promise<void>
}

const Ctx = createContext<SessionState>({
  user: null,
  isLoading: true,
  signInWithGoogle: async () => {},
  signOut: async () => {},
})

export const SessionProvider: React.FC<{children: React.ReactNode}> = ({children}) => {
  const [user, setUser] = useState<any | null>(null)
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    supabase.auth.getUser().then(({ data }) => {
      setUser(data.user)
      setIsLoading(false)
    })
    const { data: sub } = supabase.auth.onAuthStateChange((_e, session) => {
      setUser(session?.user ?? null)
    })
    return () => { sub.subscription.unsubscribe() }
  }, [])

  const signInWithGoogle = async () => {
    await supabase.auth.signInWithOAuth({ provider: 'google', options: { redirectTo: window.location.origin } })
  }
  const signOut = async () => { await supabase.auth.signOut() }

  return <Ctx.Provider value={{ user, isLoading, signInWithGoogle, signOut }}>{children}</Ctx.Provider>
}

export const useSession = () => useContext(Ctx)

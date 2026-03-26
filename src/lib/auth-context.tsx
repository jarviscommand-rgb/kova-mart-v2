'use client'

import React, { createContext, useContext, useState, useCallback, useEffect } from 'react'
import { createBrowserClient } from '@/lib/supabase'
import { toast } from 'sonner'
import type { User } from '@/lib/types'

interface AuthContextType {
  user: User | null
  isAuthenticated: boolean
  isAdmin: boolean
  loading: boolean
  login: (email: string, password: string) => Promise<{ success: boolean; error?: string }>
  logout: () => Promise<void>
  register: (data: Partial<User> & { password?: string }) => Promise<{ success: boolean; error?: string }>
}

const AuthContext = createContext<AuthContextType | null>(null)

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const supabase = createBrowserClient()

    async function initAuth() {
      try {
        const { data: { session } } = await supabase.auth.getSession()
        if (session?.user) {
          const { data: profile } = await supabase
            .from('users')
            .select('*')
            .eq('id', session.user.id)
            .single()
          if (profile) setUser(profile as unknown as User)
        }
      } catch (err) {
        console.error('Session check failed:', err)
      } finally {
        setLoading(false)
      }
    }

    initAuth()

    const { data: { subscription } } = supabase.auth.onAuthStateChange(async (event, session) => {
      if (event === 'SIGNED_OUT' || !session) {
        setUser(null)
      } else if (session?.user && (event === 'SIGNED_IN' || event === 'TOKEN_REFRESHED')) {
        const { data: profile } = await supabase
          .from('users')
          .select('*')
          .eq('id', session.user.id)
          .single()
        if (profile) setUser(profile as unknown as User)
      }
    })

    return () => subscription.unsubscribe()
  }, [])

  const login = useCallback(async (email: string, password: string): Promise<{ success: boolean; error?: string }> => {
    try {
      const res = await fetch('/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password }),
      })
      const data = await res.json()
      if (data.user) {
        setUser(data.user)
        if (data.session?.access_token) {
          const supabase = createBrowserClient()
          await supabase.auth.setSession({
            access_token: data.session.access_token,
            refresh_token: data.session.refresh_token,
          })
        }
        toast.success('Berhasil masuk')
        return { success: true }
      }
      const errorMsg = data.message || 'Login gagal'
      toast.error(errorMsg)
      return { success: false, error: errorMsg }
    } catch {
      const errorMsg = 'Terjadi kesalahan jaringan'
      toast.error(errorMsg)
      return { success: false, error: errorMsg }
    }
  }, [])

  const logout = useCallback(async () => {
    const supabase = createBrowserClient()
    await supabase.auth.signOut()
    setUser(null)
    toast.success('Berhasil keluar')
  }, [])

  const register = useCallback(async (data: Partial<User> & { password?: string }): Promise<{ success: boolean; error?: string }> => {
    try {
      const res = await fetch('/api/auth/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      })
      const result = await res.json()
      if (result.user) {
        setUser(result.user)
        if (result.session?.access_token) {
          const supabase = createBrowserClient()
          await supabase.auth.setSession({
            access_token: result.session.access_token,
            refresh_token: result.session.refresh_token,
          })
        }
        toast.success('Akun berhasil dibuat')
        return { success: true }
      }
      const errorMsg = result.message || 'Registrasi gagal'
      toast.error(errorMsg)
      return { success: false, error: errorMsg }
    } catch {
      const errorMsg = 'Terjadi kesalahan jaringan'
      toast.error(errorMsg)
      return { success: false, error: errorMsg }
    }
  }, [])

  const isAuthenticated = !!user
  const isAdmin = user?.role === 'ADMIN' || user?.role === 'SUPER_ADMIN'

  return (
    <AuthContext.Provider value={{ user, isAuthenticated, isAdmin, loading, login, logout, register }}>
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  const context = useContext(AuthContext)
  if (!context) throw new Error('useAuth must be used within AuthProvider')
  return context
}

'use client'

import React, { createContext, useContext, useState, useCallback, useEffect } from 'react'
import type { User } from '@/lib/types'

interface AuthContextType {
  user: User | null
  isAuthenticated: boolean
  isAdmin: boolean
  loading: boolean
  login: (email: string, password: string) => Promise<{ success: boolean; error?: string }>
  logout: () => void
  register: (data: Partial<User> & { password?: string }) => Promise<{ success: boolean; error?: string }>
}

const AuthContext = createContext<AuthContextType | null>(null)

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    try {
      const saved = localStorage.getItem('kovamart-user')
      if (saved) setUser(JSON.parse(saved))
    } catch {}
    setLoading(false)
  }, [])

  const login = useCallback(async (email: string, _password: string): Promise<{ success: boolean; error?: string }> => {
    try {
      const res = await fetch('/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password: _password }),
      })
      const data = await res.json()
      if (data.user) {
        setUser(data.user)
        localStorage.setItem('kovamart-user', JSON.stringify(data.user))
        return { success: true }
      }
      return { success: false, error: data.message || 'Login gagal' }
    } catch {
      return { success: false, error: 'Terjadi kesalahan jaringan' }
    }
  }, [])

  const logout = useCallback(() => {
    setUser(null)
    localStorage.removeItem('kovamart-user')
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
        localStorage.setItem('kovamart-user', JSON.stringify(result.user))
        return { success: true }
      }
      return { success: false, error: result.message || 'Registrasi gagal' }
    } catch {
      return { success: false, error: 'Terjadi kesalahan jaringan' }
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

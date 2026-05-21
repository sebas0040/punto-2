import { createContext, useContext, useMemo, useState } from 'react'
import type { ReactNode } from 'react'
import { login as loginApi } from '../api/auth'

const TOKEN_KEY = 'tickets_token'
const USER_KEY = 'tickets_user'

interface AuthContextValue {
  token: string | null
  user: string | null
  isAuthenticated: boolean
  login: (username: string, password: string) => Promise<void>
  logout: () => void
}

const AuthContext = createContext<AuthContextValue | undefined>(undefined)

function getInitialAuthState() {
  const token = localStorage.getItem(TOKEN_KEY)
  const user = localStorage.getItem(USER_KEY)
  return { token, user }
}

export function AuthProvider({ children }: { children: ReactNode }) {
  const [token, setToken] = useState<string | null>(() => getInitialAuthState().token)
  const [user, setUser] = useState<string | null>(() => getInitialAuthState().user)

  const isAuthenticated = Boolean(token)

  const login = async (username: string, password: string) => {
    const payload = await loginApi({ username, password })
    localStorage.setItem(TOKEN_KEY, payload.token)
    localStorage.setItem(USER_KEY, username)
    setToken(payload.token)
    setUser(username)
  }

  const logout = () => {
    localStorage.removeItem(TOKEN_KEY)
    localStorage.removeItem(USER_KEY)
    setToken(null)
    setUser(null)
  }

  const value = useMemo(
    () => ({ token, user, isAuthenticated, login, logout }),
    [token, user, isAuthenticated],
  )

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}

export function useAuth() {
  const context = useContext(AuthContext)
  if (!context) {
    throw new Error('useAuth debe usarse dentro de AuthProvider')
  }
  return context
}

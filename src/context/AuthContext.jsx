import { useCallback, useEffect, useMemo, useState } from 'react'
import { authApi } from '../services/authApi'
import { TOKEN_KEY } from '../services/api'
import { decodeToken } from '../utils/errors'
import { AuthContext } from './AuthContext'

function getSession() {
  const token = window.sessionStorage.getItem(TOKEN_KEY)
  if (!token) return null

  const claims = decodeToken(token)
  if (!claims || (claims.exp && claims.exp * 1000 <= Date.now())) {
    window.sessionStorage.removeItem(TOKEN_KEY)
    return null
  }
  return { token, user: claims }
}

export function AuthProvider({ children }) {
  const [session, setSession] = useState(getSession)

  const logout = useCallback(() => {
    window.sessionStorage.removeItem(TOKEN_KEY)
    setSession(null)
  }, [])

  useEffect(() => {
    window.addEventListener('auth:unauthorized', logout)
    return () => window.removeEventListener('auth:unauthorized', logout)
  }, [logout])

  const login = useCallback(async (credentials) => {
    const { token } = await authApi.login(credentials)
    const claims = decodeToken(token)
    if (!claims || (claims.exp && claims.exp * 1000 <= Date.now())) {
      throw new Error('The server returned an invalid or expired sign-in token.')
    }
    window.sessionStorage.setItem(TOKEN_KEY, token)
    setSession({ token, user: claims })
    return claims
  }, [])

  const register = useCallback((details) => authApi.register(details), [])

  const value = useMemo(() => ({
    token: session?.token || null,
    user: session?.user || null,
    isAuthenticated: Boolean(session?.token),
    login,
    logout,
    register,
  }), [session, login, logout, register])

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}

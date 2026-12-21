import { createContext, useContext, useEffect, useState, useCallback } from 'react'
import { developerApi } from '../api/developer.api.js'
import { errorMessage } from '../api/client.js'
import { api } from '../api/client.js'
const AuthContext = createContext(null)

export function AuthProvider({ children }) {
  const [developer, setDeveloper] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const refresh = useCallback(async () => {
    setLoading(true); setError('')
    try { setDeveloper(await developerApi.me()) }
    catch (err) { setDeveloper(null); if (![401,403].includes(err?.response?.status)) setError(errorMessage(err)) }
    finally { setLoading(false) }
  }, [])
  useEffect(() => { refresh() }, [refresh])
  useEffect(() => {
    const interceptor = api.interceptors.response.use(response => response, error => {
      // Login failures should not reset an existing session; protected 401s should.
      if (error?.response?.status === 401 && !/\/developer\/(login|register)$/.test(error.config?.url || '')) setDeveloper(null)
      return Promise.reject(error)
    })
    return () => api.interceptors.response.eject(interceptor)
  }, [])
  async function login(body) {
    await developerApi.login(body)
    // The HttpOnly cookie, not a stored bearer token, is the source of authentication.
    const profile = await developerApi.me()
    setDeveloper(profile); setError('')
  }
  async function logout() { await developerApi.logout(); setDeveloper(null) }
  async function removeAccount() { await developerApi.remove(); setDeveloper(null) }
  return <AuthContext.Provider value={{ developer, loading, error, refresh, login, logout, removeAccount }}>{children}</AuthContext.Provider>
}
export const useAuth = () => useContext(AuthContext)

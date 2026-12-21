import { createContext, useContext, useEffect, useState } from 'react'
const ThemeContext = createContext(null)
const valid = ['light', 'dark', 'system']
export function ThemeProvider({ children }) {
  const [theme, setTheme] = useState(() => {
    try { const value = localStorage.getItem('auth-console.theme'); return valid.includes(value) ? value : 'system' } catch { return 'system' }
  })
  const [systemDark, setSystemDark] = useState(() => window.matchMedia('(prefers-color-scheme: dark)').matches)
  const resolved = theme === 'system' ? (systemDark ? 'dark' : 'light') : theme
  useEffect(() => {
    const media = window.matchMedia('(prefers-color-scheme: dark)')
    const change = e => setSystemDark(e.matches)
    media.addEventListener('change', change)
    return () => media.removeEventListener('change', change)
  }, [])
  useEffect(() => {
    document.documentElement.dataset.theme = resolved
    document.documentElement.style.colorScheme = resolved
    try { localStorage.setItem('auth-console.theme', theme) } catch {}
  }, [theme, resolved])
  return <ThemeContext.Provider value={{ theme, setTheme, resolved }}>{children}</ThemeContext.Provider>
}
export const useTheme = () => useContext(ThemeContext)

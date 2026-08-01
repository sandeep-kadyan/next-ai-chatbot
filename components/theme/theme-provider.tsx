"use client"

import * as React from "react"

type Theme = "natural" | "zinc"

const ThemeKey = "paraogle-theme-v1"

type ThemeContextValue = {
  theme: Theme
  setTheme: (t: Theme) => void
}

const ThemeContext = React.createContext<ThemeContextValue | null>(null)

function applyTheme(t: Theme) {
  if (typeof document === "undefined") return
  document.documentElement.dataset.theme = t
}

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const [theme, setThemeState] = React.useState<Theme>("natural")

  React.useEffect(() => {
    try {
      const raw = localStorage.getItem(ThemeKey)
      const next = raw === "zinc" ? "zinc" : "natural"
      setThemeState(next)
      applyTheme(next)
    } catch {
      applyTheme("natural")
    }
  }, [])

  const setTheme = React.useCallback((t: Theme) => {
    setThemeState(t)
    applyTheme(t)
    try {
      localStorage.setItem(ThemeKey, t)
    } catch {
      // ignore
    }
  }, [])

  const value = React.useMemo(
    () => ({
      theme,
      setTheme,
    }),
    [theme, setTheme]
  )

  return (
    <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>
  )
}

export function useThemeMode() {
  const ctx = React.useContext(ThemeContext)
  if (!ctx) throw new Error("useThemeMode must be used within ThemeProvider")
  return ctx
}


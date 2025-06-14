"use client"

import { useTheme } from "next-themes"
import { useEffect, useState } from "react"

export function useThemeStable() {
  const { theme, setTheme, systemTheme } = useTheme()
  const [mounted, setMounted] = useState(false)
  const [currentTheme, setCurrentTheme] = useState<string>("dark")

  useEffect(() => {
    setMounted(true)
  }, [])

  useEffect(() => {
    if (mounted) {
      const resolvedTheme = theme === "system" ? systemTheme : theme
      setCurrentTheme(resolvedTheme || "dark")
    }
  }, [theme, systemTheme, mounted])

  return {
    theme: currentTheme,
    setTheme,
    mounted,
  }
}

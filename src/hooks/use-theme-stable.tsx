'use client'

import { useTheme } from 'next-themes'
import { useEffect, useState } from 'react'

export function useThemeStable() {
  const { theme, setTheme, systemTheme } = useTheme()
  const [mounted, setMounted] = useState(false)
  const current = theme === 'system' ? systemTheme : theme
  useEffect(() => {
    setMounted(true)
  }, [])

  return {
    theme: mounted ? current ?? 'light' : null,
    setTheme,
    mounted,
  }
}
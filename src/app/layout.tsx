import type { Metadata } from 'next'
import type React from 'react'

import { Inter } from 'next/font/google'

import { ThemeProvider } from '@/components/providers/theme-provider'
import { Toaster } from '@/components/ui/sonner'
import DualThemeSelector from '@/components/ui/toggle-theme'
import SessionProviderWrapper from '@/components/providers/session-provider'
import './globals.css'


export const availableThemes = [
  'default-light',
  'default-dark',
]

const inter = Inter({ weight: '400', subsets: ['latin']  })

export const metadata: Metadata = {
  title: 'PelisApp - Comparte tus películas favoritas',
  description: 'Una plataforma para compartir y descubrir películas con amigos',
}

export default function  RootLayout( {
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="es" suppressHydrationWarning>
      <body className={`${inter.className} min-h-screen bg-background`}>
        <SessionProviderWrapper>
          <ThemeProvider
            attribute="class"
            themes={availableThemes}
            defaultTheme="default-light"
          >
            {children}
            <DualThemeSelector/>
          </ThemeProvider>
        </SessionProviderWrapper>
        <Toaster/>
      </body>
    </html>
  )
}
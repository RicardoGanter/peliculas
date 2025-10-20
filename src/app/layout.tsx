import type { Metadata } from 'next'
import type React from 'react'
import { FontInter } from '@/fonts/fonts'
import { ThemeProvider } from '@/components/providers/theme-provider'
import { Toaster } from '@/components/ui/sonner'
import './globals.css'

export const availableThemes = [
  'default-light',
  'default-dark',
]

export const metadata: Metadata = {
  title: 'PelisApp',
  description: 'Explora, comparte y comenta películas con amigos. Descubre nuevas recomendaciones y crea tu lista personal en PelisApp.',
  robots: {
    index: true,
    follow: true,
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="es" suppressHydrationWarning>
      <body className={`${FontInter.className} min-h-screen bg-background `}>
        <ThemeProvider
          attribute="class"
          themes={availableThemes}
          defaultTheme="default-dark"
        >
          {children}
        </ThemeProvider>
        <Toaster />
      </body>
    </html>
  )
}
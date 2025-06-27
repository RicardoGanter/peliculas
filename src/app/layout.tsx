import type React from "react"
import type { Metadata } from "next" 
import { ThemeProvider } from "@/components/providers/theme-provider"
import "./globals.css"
import { AnimatedBackground } from "@/components/ui/animate-background"
import DualThemeSelector from "@/components/ui/toggle-theme"
import { GradientBackground } from "@/components/ui/gradient-background" 
import {  Roboto ,Geist ,Playfair_Display, Architects_Daughter, Fira_Code, JetBrains_Mono, Inter, Playfair_Display_SC ,IBM_Plex_Mono, Outfit } from 'next/font/google'

const roboto = Roboto( { weight: '400', subsets: ['latin']})
const geist = Geist({ weight: '400', subsets: ['latin'] })
const Outfitt = Outfit({ weight: '400', subsets: ['latin']  })
const ibm = IBM_Plex_Mono({ weight: '400', subsets: ['latin']  })
const asd = JetBrains_Mono({ weight: '400', subsets: ['latin']  })
const bla = Playfair_Display_SC({ weight: '400', subsets: ['latin']  })
const inter = Inter({ weight: '400', subsets: ['latin']  })
const playfair = Playfair_Display({ weight: '400', subsets: ['latin']  })
const architects = Architects_Daughter({ weight: '400', subsets: ['latin']  })
const firaCode = Fira_Code({ weight: '400', subsets: ['latin']  })

export const metadata: Metadata = {
  title: "MoviePlatform - Comparte tus películas favoritas",
  description: "Una plataforma para compartir y descubrir películas con amigos",
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="es" suppressHydrationWarning>
      <body className={` min-h-screen bg-background`}>
        <ThemeProvider 
          attribute="class" 
          themes={[
            'light', 'dark', 
            'pastel-light', 'pastel-dark', 
            'gradient-light', 'gradient-dark',
            'vintage-light', 'vintage-dark',
            'notebook-light', 'notebook-dark',
            'movie-light', 'movie-dark',
            'neon-light', 'neon-dark',
          ]}
          defaultTheme="light"
          >
          <DualThemeSelector/>
          <GradientBackground/> {/* Este solo se activa si el tema es gradient.light o gradient.dark */}
          <AnimatedBackground/> {/* Este solo se activa si el tema es neutal.black */}
          {children}
        </ThemeProvider>
      </body>
    </html>
  )
}

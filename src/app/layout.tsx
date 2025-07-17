import type React from "react"
import type { Metadata } from "next" 
import { ThemeProvider } from "@/components/providers/theme-provider"
import "./globals.css" 
import DualThemeSelector from "@/components/ui/toggle-theme"
import {  Roboto ,Geist , Playfair_Display, Architects_Daughter, Fira_Code, JetBrains_Mono, Inter, Playfair_Display_SC ,IBM_Plex_Mono, Outfit } from 'next/font/google'
import { UserProvider } from "./user-context"
import { auth } from "@/lib/auth"
import { Toaster } from "@/components/ui/sonner"

export const availableThemes = [
  'neutral-light', 'neutral-dark',
  'vintage-light', 'vintage-dark',
  'notebook-light', 'notebook-dark',
  'movie-light', 'movie-dark',
  'neon-light','neon-dark'
] 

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

export default async function  RootLayout( {
  children,
}: {
  children: React.ReactNode
}) {
  const session = await auth()
  const userData = { 
    id: session?.user?.id,
    name: session?.user?.name,
    hasGroup: session?.user?.hasGroup,
    email: session?.user.email,
    image: session?.user?.image,
  }
  return (
    <html lang="es" suppressHydrationWarning>
      <body className={`min-h-screen bg-background`}>
        <UserProvider user={userData}>
          <ThemeProvider
            attribute="class"
            themes={availableThemes}
            defaultTheme="light"
            >
            {children}
            <DualThemeSelector/> 
          </ThemeProvider>
        <Toaster />
        </UserProvider>
      </body>
    </html>
  )
}
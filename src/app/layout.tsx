import type React from "react"
import type { Metadata } from "next"
import { Inter } from "next/font/google"
import { ThemeProvider } from "@/components/providers/theme-provider"
import "./globals.css"
import { AnimatedBackground } from "@/components/ui/animate-background"
import DualThemeSelector from "@/components/ui/toggle-theme"
import { GradientBackground } from "@/components/ui/gradient-background"

const inter = Inter({ subsets: ["latin"] })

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
      <body className={`${inter.className} h-screen flex flex-col items-center justify-center bg-background`}>
        <ThemeProvider 
          attribute="class" 
          themes={[
            'light', 'dark', 
            'pastel-light', 'pastel-dark', 
            'gradient-light', 'gradient-dark'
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

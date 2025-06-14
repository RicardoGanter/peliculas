import type React from "react"
import type { Metadata } from "next"
import { Inter } from "next/font/google"
import { ThemeProvider } from "@/components/providers/theme-provider"
import "./globals.css"
import { AnimatedBackground } from "@/components/ui/animate-background"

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
      <body className={inter.className}>
        <ThemeProvider 
          attribute="class" 
          defaultTheme="system"
          enableSystem
          disableTransitionOnChange
          >

          <AnimatedBackground />
          {children}
        </ThemeProvider>
      </body>
    </html>
  )
}

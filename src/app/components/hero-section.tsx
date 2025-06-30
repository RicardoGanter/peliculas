"use client"

import { motion } from "framer-motion"
import { Sparkles } from "lucide-react"

export const HeroSection = () => {
  return (
    <div className="text-center space-y-12 max-w-4xl mx-auto">
      {/* Logo/Brand */}
      {/* <motion.div
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.8, delay: 0.2 }}
        className="flex items-center justify-center gap-3 mb-8"
      >
        <motion.div
          className="w-12 h-12 rounded-xl bg-gradient-to-br from-primary to-primary/70 flex items-center justify-center"
          animate={{ rotate: [0, 5, -5, 0] }}
          transition={{ duration: 4, repeat: Number.POSITIVE_INFINITY, ease: "easeInOut" }}
        >
          <Sparkles className="w-6 h-6 text-background" />
        </motion.div>
        <h2 className="text-2xl font-bold text-primary">MoviePlatform</h2>
      </motion.div> */}
      <div className="flex justify-center items-center gap-3">
        <Sparkles className="w-12 h-12 rounded-xl bg-gradient-to-br from-primary to-primary/70 text-background p-3"/>
        <h2 className="text-2xl font-bold text-primary">MoviePlatform</h2>
      </div>
      {/* Main Title */}
      {/* <motion.div
        initial={{ opacity: 0, y: -30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.4 }}
        className="space-y-6"
        >
        <h1 className="text-6xl md:text-8xl font-bold tracking-tight leading-none">
          <span className="block bg-gradient-to-br from-[var(--primary)] to-[var(--secondary)] bg-clip-text text-transparent">Comparte</span>
          <span className="text-foreground/90 block">tus películas</span>
          <span className="block bg-gradient-to-br from-[var(--primary)] to-[var(--secondary)] bg-clip-text text-transparent">
            favoritas
          </span>
        </h1>
      </motion.div> */}
        <h1 className="text-6xl md:text-8xl font-bold tracking-tight leading-none">
          <span className="block bg-gradient-to-br from-[var(--primary)] to-[var(--secondary)] bg-clip-text text-transparent">Comparte</span>
          <span className="text-foreground/90 block">tus películas</span>
          <span className="block bg-gradient-to-br from-[var(--primary)] to-[var(--secondary)] bg-clip-text text-transparent">
            favoritas
          </span>
        </h1>
      {/* Subtitle */}

      <div className="text-xl md:text-2xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
        Únete a comunidades, descubre nuevas películas y comparte tus reseñas con amigos.
        <br />
        <span className="gradient-text font-semibold">Una experiencia cinematográfica única.</span>
      </div>

      {/* <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.6 }}
        className="text-xl md:text-2xl text-muted-foreground max-w-3xl mx-auto leading-relaxed"
      >
        Únete a comunidades, descubre nuevas películas y comparte tus reseñas con amigos.
        <br />
        <span className="gradient-text font-semibold">Una experiencia cinematográfica única.</span>
      </motion.div> */}
    </div>
  )
}

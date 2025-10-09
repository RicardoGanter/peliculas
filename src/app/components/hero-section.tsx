'use client'

import { motion } from 'framer-motion'

import { RedirectButton } from './redirectButton'

export const HeroSection = () => {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Floating elements */}
      <div className="relative z-10 flex items-center gap-12 px-6 md:px-16 max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          className="flex-1 text-center md:text-left"
        >
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-5xl md:text-7xl font-extrabold leading-tight text-secondary "
          >
            Comparte Tus
            <br/>
            <span className="text-5xl md:text-7xl font-extrabold leading-tight text-primary">
              Películas Favoritas
            </span>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="text-xl md:text-2xl font-medium mb-8 text-secondary-foreground/80 max-w-2xl"
          >
            Sube de nivel tu experiencia cinematográfica con misiones, logros y recompensas exclusivas.
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
          >
            <RedirectButton/>
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}
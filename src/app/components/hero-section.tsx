"use client"

import { motion } from "framer-motion"
import { RedirectButton } from "./redirectButton"
import { FontInriaSerif, FontPoppins } from "@/fonts/fonts"
import { slideBottomToTop, slideLeftToRight } from "@/components/frame-motion-animation/slide"

export const HeroSection = ({ id }: { id?: string }) => (
  <section id={id} className="min-h-screen flex flex-col items-start justify-center mx-2 lg:ml-32">
    <div className="text-center md:text-left">
      <motion.h1 {...slideLeftToRight(0.2)} viewport={{ once: true, amount: 0.5 }} className={`${FontPoppins.className} text-5xl md:text-6xl font-bold text-primary mb-8`}>
        Comparte Tus<br />Películas Favoritas
      </motion.h1>

      <motion.p {...slideBottomToTop(0.3)} viewport={{ once: true, amount: 0.5 }} className={`${FontInriaSerif.className} text-xl md:text-3xl mb-8 text-secondary-foreground/80 max-w-2xl`}>
        Descubre películas con amigos, comparte recomendaciones personalizadas por IA, y vive experiencias cinematográficas en comunidad.
      </motion.p>

      <motion.div {...slideBottomToTop(0.4)} viewport={{ once: true, amount: 0.5 }} >
        <RedirectButton className="py-2" />
      </motion.div>
    </div>
  </section>
)
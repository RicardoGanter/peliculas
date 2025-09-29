'use client'

import { motion } from 'framer-motion'
import { Github, Linkedin } from 'lucide-react'
import Link from 'next/link'

import { Button } from '@/components/ui/button'

export const Footer = () => {
  return (
    <motion.footer
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      viewport={{ once: true }}
      className="relative z-10 bg-gradient-to-t from-background/80 to-background/60 backdrop-blur-lg border-t border-border/50 mt-24 mx-12"
    >
      <div className="max-w-7xl mx-auto px-6 md:px-16 py-12">
        <div className="grid md:grid-cols-4 gap-8 mb-8">
          <div className="md:col-span-2">
            <h3 className="text-2xl font-bold bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent mb-4">
              FilmQuest
            </h3>
            <p className="text-muted-foreground max-w-md">
              La plataforma definitiva para cinéfilos que buscan compartir, descubrir y competir con sus películas favoritas.
            </p>
          </div>
        </div>
        <div className="border-t border-border/50 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            <p className="text-muted-foreground text-sm">
              © 2025 FilmQuest - Proyecto Portfolio de Desarrollo Full-Stack
            </p>
            <div className="flex items-center space-x-4">
              <Button variant="ghost" size="sm" asChild>
                <Link
                  href="https://github.com/RicardoGanter"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center space-x-2 text-muted-foreground hover:text-primary transition-colors"
                >
                  <Github className="w-4 h-4" />
                  <span>GitHub</span>
                </Link>
              </Button>
              <Button variant="ghost" size="sm" asChild>
                <Link
                  href="https://www.linkedin.com/in/ricardo-adolfo-rosales-ganter-03362b242/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center space-x-2 text-muted-foreground hover:text-primary transition-colors"
                >
                  <Linkedin className="w-4 h-4" />
                  <span>LinkedIn</span>
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </div>
    </motion.footer>
  )
}
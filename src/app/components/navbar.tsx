'use client'

import { motion } from 'framer-motion'
import { useEffect, useState } from 'react'

import { RedirectButton } from './redirectButton'

export const Navbar = () => {
  const [headerVisible, setHeaderVisible] = useState(true)
  const [lastScrollY, setLastScrollY] = useState(0)
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setHeaderVisible(window.scrollY < lastScrollY || window.scrollY < 100)
      setLastScrollY(window.scrollY)
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [lastScrollY])

  const navItems = ['Inicio', 'Explorar', 'Desafíos', 'Clasificación']

  return (
    <motion.header
      animate={{ y: headerVisible ? 0 : '-100%' }}
      transition={{ duration: 0.3, ease: 'easeInOut' }}
      className="sticky top-0 left-0 right-0 z-50 bg-background/80 backdrop-blur-xl border-b border-border/50 shadow-lg"
    >
      <div className="max-w-7xl mx-auto px-6 md:px-16">
        <div className="flex items-center justify-between py-3">
          {/* Logo */}
          <motion.div
            whileHover={{ scale: 1.05 }}
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            className="font-bold text-2xl text-foreground tracking-wider cursor-pointer"
          >
            <span className="text-primary">
              FILMQUEST
            </span>
          </motion.div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-8">
            {navItems.map((item, index) => (
              <motion.a
                key={item}
                href={item === 'Inicio' ? '#' : `#${item.toLowerCase()}`}
                onClick={(e) => {
                  if (item === 'Inicio') {
                    e.preventDefault()
                    window.scrollTo({ top: 0, behavior: 'smooth' })
                  } else {
                    e.preventDefault()
                    const sectionId = item.toLowerCase()
                    const element = document.getElementById(sectionId)
                    if (element) {
                      element.scrollIntoView({ behavior: 'smooth' })
                    }
                  }
                }}
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                className="text-foreground hover:text-primary transition-colors duration-200 font-medium relative group cursor-pointer"
              >
                {item}
                <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-primary group-hover:w-full transition-all duration-200" />
              </motion.a>
            ))}
          </nav>

          {/* Desktop CTA */}
          <div className="hidden md:block">
            <RedirectButton />
          </div>

          {/* Mobile Menu Button */}
          <motion.button
            whileTap={{ scale: 0.95 }}
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden p-2 rounded-lg bg-card/50 hover:bg-card/70 transition-colors"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d={mobileMenuOpen ? 'M6 18L18 6M6 6l12 12' : 'M4 6h16M4 12h16M4 18h16'} />
            </svg>
          </motion.button>
        </div>

        {/* Mobile Menu */}
        <motion.div
          initial={false}
          animate={{ height: mobileMenuOpen ? 'auto' : 0, opacity: mobileMenuOpen ? 1 : 0 }}
          transition={{ duration: 0.3 }}
          className="md:hidden overflow-hidden"
        >
          <div className="py-4 space-y-4">
            {navItems.map((item) => (
              <a
                key={item}
                href="#"
                className="block text-foreground hover:text-primary transition-colors duration-200 font-medium py-2"
              >
                {item}
              </a>
            ))}
            <div className="pt-4 border-t border-border/50">
              <RedirectButton />
            </div>
          </div>
        </motion.div>
      </div>
    </motion.header>
  )
}
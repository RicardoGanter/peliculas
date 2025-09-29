'use client'
import type { LucideIcon } from 'lucide-react'

import React, { useState, useLayoutEffect, useMemo } from 'react'
import { useTheme } from 'next-themes'
import { Palette, Sun, Moon } from 'lucide-react'
import { motion, AnimatePresence } from 'framer-motion'

import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover'

import { Button } from './button'

// Clase super simple para temas
class Theme {
  public light: {
    id: string;
    name: string;
    bgClass: string;
    icon: LucideIcon;
  }
  
  public dark: {
    id: string;
    name: string;
    bgClass: string;
    icon: LucideIcon;
  }

  constructor(
    public name: string,
    public lightColor: string,
    public darkColor: string,
    public lightIcon: LucideIcon = Sun,
    public darkIcon: LucideIcon = Moon
  ) {
    const capitalizedName = name.charAt(0).toUpperCase() + name.slice(1)
    
    this.light = {
      id: `${name}-light`,
      name: `${capitalizedName} Claro`,
      bgClass: lightColor,
      icon: lightIcon
    }
    
    this.dark = {
      id: `${name}-dark`, 
      name: `${capitalizedName} Oscuro`,
      bgClass: darkColor,
      icon: darkIcon
    }
  }

  hasTheme(themeId: string): boolean {
    return this.light.id === themeId || this.dark.id === themeId
  }

  getCurrentVariant(themeId: string) {
    if (this.light.id === themeId) {return { type: 'light' as const, variant: this.light }}
    if (this.dark.id === themeId) {return { type: 'dark' as const, variant: this.dark }}
    return null
  }

  getOpposite(themeId: string) {
    if (this.light.id === themeId) {return this.dark}
    if (this.dark.id === themeId) {return this.light}
    return null
  }
}

// Factory súper simple - solo agrega temas aquí
const createThemes = (): Theme[] => [
  new Theme('default', 'bg-yellow-100 border-yellow-200', 'bg-black border-gray-700'),
]

// Hook simple
const useThemeManager = (themes: Theme[]) => {
  const { setTheme, theme } = useTheme()
  
  const getCurrentInfo = () => {
    for (const themeObj of themes) {
      const result = themeObj.getCurrentVariant(theme || 'pelisTheme-light')
      if (result) {
        return { theme: themeObj, ...result }
      }
    }
    // Fallback
    const fallback = themes[0]
    return { theme: fallback, type: 'light' as const, variant: fallback.light }
  }

  const toggleVariant = () => {
    const { theme: currentTheme } = getCurrentInfo()
    const opposite = currentTheme.getOpposite(theme || '')
    if (opposite) {
      setTheme(opposite.id)
    }
  }

  return { getCurrentInfo, toggleVariant, setTheme }
}

export const DualThemeSelector = () => {
  const [mounted, setMounted] = useState(false)
  const [isOpen, setIsOpen] = useState(false)
  const [hoveredVariant, setHoveredVariant] = useState<string | null>(null)
  const [isAnimating, setIsAnimating] = useState(false)
  
  const themes = useMemo(()=> createThemes(), [])
  const { getCurrentInfo, toggleVariant, setTheme } = useThemeManager(themes)

  useLayoutEffect(() => {
    setMounted(true)
  }, [])

  if (!mounted) {
    return (
      <div className="fixed bottom-6 right-6 z-50">
        <div className="w-12 h-12 rounded-full bg-muted animate-pulse" />
      </div>
    )
  }

  const { theme: currentTheme, type: currentType, variant: currentVariant } = getCurrentInfo()
  const oppositeVariant = currentTheme.getOpposite(currentVariant.id)

  return (
    <div className="fixed bottom-0 left-1/2 -translate-x-1/2 md:bottom-6 md:left-auto md:right-0 md:translate-x-0 z-50">
      <Popover open={isOpen} onOpenChange={setIsOpen}>
        <PopoverTrigger asChild>
          <div className="relative flex items-center border-t-2 border-l-2 rounded-b-none border-r-2 md:border-b-2 md:rounded-l-xl border-secondary-foreground rounded-xl overflow-hidden shadow-lg md:rounded-r-none md:border-r-0">
            {/* Mini toggle - más sutil */}
            {oppositeVariant && (
              <motion.button
                onClick={(e) => {
                  e.stopPropagation()
                  toggleVariant()
                }}
                className={`
                  w-8 h-8 md:w-10 md:h-10 cursor-pointer flex items-center justify-center
                  ${oppositeVariant.bgClass}
                `}
              >
                <AnimatePresence mode="sync">
                  <motion.div
                    key={oppositeVariant.id}
                    initial={{ y: oppositeVariant.icon === Sun ? 40 : -40, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    exit={{ y: oppositeVariant.icon === Sun ? 40 : -40, opacity: 0 }}
                    transition={{ duration: 0.8 }}
                    style={{ position: 'absolute' }}
                  >
                    <oppositeVariant.icon className="w-3 h-3 md:w-4 md:h-4 text-secondary" />
                  </motion.div>
                </AnimatePresence>
              </motion.button>
            )}

            {/* Separador sutil */}
            <div className="w-px h-4 md:h-6 bg-primary-foreground/30" />

            {/* Botón principal - predominante */}
            <Button className="relative w-12 h-8 md:w-14 md:h-10 bg-background/95 backdrop-blur-sm rounded-none">
              <Palette className="h-4 w-4 text-foreground/80 hover:text-foreground transition-colors duration-200" />
            </Button>
          </div>
        </PopoverTrigger>

        <PopoverContent
          side="top"
          align="end"
          className="w-full max-w-64 md:w-64 p-0 border-none shadow-none overflow-hidden"
          sideOffset={8}
        >
          <div className={`
            backdrop-blur-lg bg-background/80 rounded-xl p-4 shadow-xl border border-border/50
            transform transition-all duration-300 ease-out
            ${isOpen ? 'scale-100 opacity-100' : 'scale-95 opacity-0'}
          `}>
            <div className="text-sm font-semibold text-foreground mb-3 px-1">
              Seleccionar Tema
            </div>
            
            <div className="flex flex-col gap-3">
              {themes.map((themeObj, index) => (
                <div
                  key={themeObj.name}
                  className={`
                    space-y-2 transform transition-all duration-200 ease-out
                    ${isOpen ? 'translate-x-0 opacity-100' : 'translate-x-4 opacity-0'}
                  `}
                  style={{ transitionDelay: `${index * 30}ms` }}
                >
                  <div className="text-xs font-medium text-muted-foreground px-1 capitalize">
                    {themeObj.name}
                  </div>
                  
                  {/* Selector dual */}
                  <div className="relative bg-accent/30 rounded-lg p-1 flex">
                    {/* Indicador deslizante */}
                    {themeObj.hasTheme(currentVariant.id) && (
                      <div
                        className={`
                          absolute top-1 bottom-1 bg-accent rounded-md shadow-sm
                          transition-all duration-300 ease-out
                          ${currentType === 'light' ? 'left-1 right-1/2' : 'left-1/2 right-1'}
                        `}
                      />
                    )}

                    {[themeObj.light, themeObj.dark].map((variant) => {
                      const isActive = variant.id === currentVariant.id
                      const isHovered = hoveredVariant === variant.id
                      const isLight = variant === themeObj.light
                      
                      return (
                        <button
                          key={variant.id}
                          onClick={() => {
                            setTheme(variant.id)
                            setIsOpen(false)
                          }}
                          onMouseEnter={() => setHoveredVariant(variant.id)}
                          onMouseLeave={() => setHoveredVariant(null)}
                          className={`
                            relative flex-1 flex items-center gap-2 px-2 py-2 rounded-md z-10
                            transition-all duration-200 ease-out
                            ${isHovered ? 'scale-105' : ''}
                            active:scale-95
                          `}
                        >
                          <div className={`
                            relative w-4 h-4 rounded-full border flex-shrink-0 shadow-sm
                            ${variant.bgClass}
                            transition-all duration-200
                            ${isHovered ? 'scale-110 shadow-md' : ''}
                          `} />
                          
                          <div className="flex items-center gap-1 flex-grow">
                            <variant.icon className={`
                              w-3 h-3 text-current transition-opacity duration-200
                              ${isHovered ? 'opacity-100' : 'opacity-60'}
                            `} />
                            <span className={`
                              text-xs font-medium transition-colors duration-200
                              ${isActive ? 'text-foreground' : 'text-muted-foreground'}
                              ${isHovered ? 'text-foreground' : ''}
                            `}>
                              {isLight ? 'Light' : 'Dark'}
                            </span>
                          </div>

                          {/* Indicador activo */}
                          <div className={`
                            w-1.5 h-1.5 bg-primary rounded-full shadow-sm
                            transform transition-all duration-300 ease-out
                            ${isActive ? 'scale-100 opacity-100' : 'scale-0 opacity-0'}
                          `} />
                        </button>
                      )
                    })}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </PopoverContent>
      </Popover>
    </div>
  )
}

export default DualThemeSelector
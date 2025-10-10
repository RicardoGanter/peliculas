'use client'
import React, { useState, useLayoutEffect } from 'react'
import { useTheme } from 'next-themes'
import { Palette, Sun, Moon } from 'lucide-react'
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover'
import { Button } from './button'

// Configuración directa
const THEME_CONFIG = {
  light: {
    id: 'default-light',
    name: 'Default Claro',
    bgClass: 'bg-yellow-100 border-yellow-200',
    icon: Sun
  },
  dark: {
    id: 'default-dark',
    name: 'Default Oscuro', 
    bgClass: 'bg-black border-gray-700',
    icon: Moon
  }
} as const

export const DualThemeSelector = () => {
  const [mounted, setMounted] = useState(false)
  const [isOpen, setIsOpen] = useState(false)

  
  const { setTheme, theme } = useTheme()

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

  // Lógica simplificada
  const isDark = theme === 'default-dark'
  const currentVariant = isDark ? THEME_CONFIG.dark : THEME_CONFIG.light
  const oppositeVariant = isDark ? THEME_CONFIG.light : THEME_CONFIG.dark

  const toggleTheme = () => {
    setTheme(oppositeVariant.id)
  }

  return (
    <div className="fixed bottom-0 left-1/2 -translate-x-1/2 md:bottom-6 md:left-auto md:right-0 md:translate-x-0 z-50">
      <Popover open={isOpen} onOpenChange={setIsOpen}>
        <PopoverTrigger asChild>
          <div className="relative flex items-center border-t-2 border-l-2 rounded-b-none border-r-2 md:border-b-2 md:rounded-l-xl border-secondary-foreground rounded-xl overflow-hidden shadow-lg md:rounded-r-none md:border-r-0">
            {/* Mini toggle - animación CSS pura */}
            <button
              onClick={(e) => {
                e.stopPropagation()
                toggleTheme()
              }}
              className={`w-8 h-8 md:w-10 md:h-10 cursor-pointer flex items-center justify-center ${oppositeVariant.bgClass} transition-colors duration-300`}
            >
              <oppositeVariant.icon className="w-3 h-3 md:w-4 md:h-4 text-secondary animate-in fade-in zoom-in-50 duration-500" />
            </button>

            {/* Separador */}
            <div className="w-px h-4 md:h-6 bg-primary-foreground/30" />

            {/* Botón principal */}
            <Button variant={'ghost'} className="relative w-12 h-8 md:w-14 md:h-10 bg-background/95 backdrop-blur-sm rounded-none">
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
          <div className={`backdrop-blur-lg bg-background/80 rounded-xl p-4 shadow-xl border border-border/50 transform transition-all duration-300 ease-out ${isOpen ? 'scale-100 opacity-100' : 'scale-95 opacity-0'}`}>
            <div className="text-sm font-semibold text-foreground mb-3 px-1">
              Seleccionar Tema
            </div>
            
            <div className="flex flex-col gap-3">
              <div className={`space-y-2 transform transition-all duration-200 ease-out ${isOpen ? 'translate-x-0 opacity-100' : 'translate-x-4 opacity-0'}`}>
                <div className="text-xs font-medium text-muted-foreground px-1 capitalize">
                  Default
                </div>
                
                {/* Selector dual */}
                <div className="relative bg-accent/30 rounded-lg p-1 flex">
                  {/* Indicador deslizante */}
                  <div className={`absolute top-1 bottom-1 bg-accent rounded-md shadow-sm transition-all duration-300 ease-out ${isDark ? 'left-1/2 right-1' : 'left-1 right-1/2'}`} />

                  {(['light', 'dark'] as const).map((mode) => {
                    const variant = THEME_CONFIG[mode]
                    const isActive = currentVariant.id === variant.id
                    
                    return (
                      <button
                        key={variant.id}
                        onClick={() => {
                          setTheme(variant.id)
                          setIsOpen(false)
                        }}
                        className="group relative flex-1 flex items-center gap-2 px-2 py-2 rounded-md z-10 transition-all duration-200 ease-out hover:scale-105 active:scale-95"
                      >
                        <div className={`relative w-4 h-4 rounded-full border flex-shrink-0 shadow-sm ${variant.bgClass} transition-all duration-200 group-hover:scale-110 group-hover:shadow-md`} />
                        
                        <div className="flex items-center gap-1 flex-grow">
                          <variant.icon className="w-3 h-3 text-current transition-opacity duration-200 opacity-60 group-hover:opacity-100" />
                          <span className={`text-xs font-medium transition-colors duration-200 ${isActive ? 'text-foreground' : 'text-muted-foreground group-hover:text-foreground'}`}>
                            {mode === 'light' ? 'Light' : 'Dark'}
                          </span>
                        </div>

                        {/* Indicador activo */}
                        <div className={`w-1.5 h-1.5 bg-primary rounded-full shadow-sm transform transition-all duration-300 ease-out ${isActive ? 'scale-100 opacity-100' : 'scale-0 opacity-0'}`} />
                      </button>
                    )
                  })}
                </div>
              </div>
            </div>
          </div>
        </PopoverContent>
      </Popover>
    </div>
  )
}

export default DualThemeSelector
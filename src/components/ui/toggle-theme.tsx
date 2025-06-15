"use client"
import React, { useState, useLayoutEffect } from 'react';
import { useTheme } from "next-themes";
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import { motion, AnimatePresence } from 'framer-motion';
import { Palette, Sparkles, Sun, Moon } from "lucide-react";
import type { Variants } from "framer-motion";


export const DualThemeSelector = () => {
  const { setTheme, theme } = useTheme();
  const [mounted, setMounted] = useState(false);
  const [isOpen, setIsOpen] = useState(false);
  const [hoveredVariant, setHoveredVariant] = useState <string | null>(null)

  // Definir temas con variantes
  const themeGroups = [
    { 
      base: 'neutral',
      name: 'Neutral',
      variants: {
        light: {
          id: 'light',
          name: 'Claro',
          color: 'bg-white border-gray-300',
          preview: 'bg-gradient-to-br from-gray-50 to-gray-100',
          icon: Sun
        },
        dark: {
          id: 'dark',
          name: 'Oscuro', 
          color: 'bg-gray-800 border-gray-600',
          preview: 'bg-gradient-to-br from-gray-800 to-gray-900',
          icon: Moon
        }
      }
    },
    {
      base: 'pastel',
      name: 'Pastel',
      variants: {
        light: {
          id: 'pastel-light',
          name: 'Pastel Claro',
          color: 'bg-gradient-to-br from-pink-100 to-blue-100 border-pink-200',
          preview: 'bg-gradient-to-br from-pink-100 via-purple-100 to-blue-100',
          icon: Sun
        },
        dark: {
          id: 'pastel-dark', 
          name: 'Pastel Oscuro',
          color: 'bg-gradient-to-br from-pink-900 to-blue-900 border-pink-700',
          preview: 'bg-gradient-to-br from-pink-900 via-purple-900 to-blue-900',
          icon: Moon
        }
      }
    },
    {
      base: 'gradient',
      name: 'Gradiente',
      variants: {
        light: {
          id: 'gradient-light',
          name: 'Gradiente Claro',
          color: 'bg-gradient-to-br from-orange-200 to-purple-200 border-orange-300',
          preview: 'bg-gradient-to-br from-orange-200 via-pink-200 to-purple-200',
          icon: Sun
        },
        dark: {
          id: 'gradient-dark',
          name: 'Gradiente Oscuro', 
          color: 'bg-gradient-to-br from-orange-800 to-purple-800 border-orange-700',
          preview: 'bg-gradient-to-br from-orange-800 via-pink-800 to-purple-800',
          icon: Moon
        }
      }
    }
  ];

  useLayoutEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) {
    return (
      <div className="fixed bottom-6 right-6 z-50">
        <div className="w-12 h-12 rounded-full bg-muted animate-pulse" />
      </div>
    );
  }

  // Encontrar tema actual y su grupo
  const getCurrentThemeInfo = () => {
    for (const group of themeGroups) {
      for (const [variant, themeData] of Object.entries(group.variants)) {
        if (themeData.id === theme) {
          return { group, variant, themeData };
        }
      }
    }
    return { 
      group: themeGroups[0], 
      variant: 'light', 
      themeData: themeGroups[0].variants.light 
    };
  };

  const { group: currentGroup, variant: currentVariant, themeData: currentTheme } = getCurrentThemeInfo();

  // Toggle entre variantes del mismo grupo
  const toggleVariant = () => {
    const oppositeVariant = currentVariant === 'light' ? 'dark' : 'light';
    const newTheme = currentGroup.variants[oppositeVariant];
    setTheme(newTheme.id);
  };

  const buttonVariants = {
    initial: { opacity: 0, scale: 0.8 },
    animate: { opacity: 1, scale: 1 },
    hover: { scale: 1.05 },
    tap: { scale: 0.95 }
  };

  const popoverVariants: Variants = {
  initial: { opacity: 0, y: 10, scale: 0.95 },
  animate: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: {
      type: "spring" as const,
      damping: 20,
      stiffness: 300,
      staggerChildren: 0.05,
    },
  },
  exit: {
    opacity: 0,
    y: 10,
    scale: 0.95,
    transition: { duration: 0.2 },
  },
};


 const itemVariants = {
  initial: { opacity: 0, x: 20 },
  animate: { 
    opacity: 1,
    x: 0,
    transition: {
      type: "spring" as const,
      damping: 20,
      stiffness: 400,
    },
  },
};


  return (
    <div className="fixed bottom-6 right-6 z-50">
      <Popover open={isOpen} onOpenChange={setIsOpen}>
        <PopoverTrigger asChild>
          <motion.div className="relative">
            {/* Botón principal */}
            <motion.button
              variants={buttonVariants}
              initial="initial"
              animate="animate"
              whileHover="hover"
              whileTap="tap"
              transition={{ duration: 0.2 }}
              className={`
                relative w-12 h-12 rounded-full border-2 shadow-lg overflow-hidden
                ${currentTheme.color}
                hover:shadow-xl focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2
                will-change-transform
              `}
            >
              <motion.div
                animate={{ rotate: isOpen ? 180 : 0 }}
                transition={{ duration: 0.3, ease: "easeInOut" }}
                className="absolute inset-0 flex items-center justify-center"
              >
                <Palette className="h-5 w-5 text-current opacity-70 group-hover:opacity-100 transition-opacity duration-200" />
              </motion.div>
              
              <motion.div 
                className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full"
                animate={{ x: [-100, 100] }}
                transition={{ 
                  duration: 2, 
                  repeat: Infinity, 
                  repeatDelay: 3,
                  ease: "easeInOut"
                }}
              />
            </motion.button>

            {/* Mini toggle para variante opuesta */}
            <motion.button
              onClick={(e) => {
                e.stopPropagation();
                toggleVariant();
              }}
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              className={`
                absolute -top-1 -right-1 w-6 h-6 rounded-full border shadow-md
                ${currentGroup.variants[currentVariant === 'light' ? 'dark' : 'light'].color}
                hover:shadow-lg transition-shadow duration-200
              `}
            >
              {React.createElement(
                currentGroup.variants[currentVariant === 'light' ? 'dark' : 'light'].icon,
                { className: "w-3 h-3 text-current opacity-80" }
              )}
            </motion.button>
          </motion.div>
        </PopoverTrigger>
        
        <PopoverContent 
          side="top" 
          align="end"
          className="w-64 p-0 bg-transparent border-none shadow-none overflow-hidden"
          sideOffset={8}
        >
          <AnimatePresence mode="wait">
            {isOpen && (
              <motion.div
                key="popover-content"
                variants={popoverVariants}
                initial="initial"
                animate="animate"
                exit="exit"
                className="glass-effect rounded-xl p-4 shadow-xl border border-border/50"
              >
                <motion.div 
                  variants={itemVariants}
                  className="flex items-center gap-2 text-sm font-semibold text-foreground mb-3 px-1"
                >
                  <motion.div
                    animate={{ rotate: [0, 360] }}
                    transition={{ 
                      duration: 3, 
                      repeat: Infinity, 
                      ease: "linear" 
                    }}
                  >
                    <Sparkles className="w-4 h-4 text-primary" />
                  </motion.div>
                  Temas
                </motion.div>
                
                <motion.div 
                  className="flex flex-col gap-3"
                  variants={popoverVariants}
                >
                  {themeGroups.map((group, groupIndex) => (
                    <motion.div
                      key={group.base}
                      variants={itemVariants}
                      custom={groupIndex}
                      className="space-y-2"
                    >
                      <div className="text-xs font-medium text-muted-foreground px-1">
                        {group.name}
                      </div>
                      
                      {/* Selector dual horizontal */}
                      <div className="relative bg-accent/30 rounded-lg p-1 flex">
                        {/* Indicador deslizante */}
                        <AnimatePresence>
                          {Object.entries(group.variants).some(([variant, themeData]) => themeData.id === theme) && (
                            <motion.div
                              layoutId={`indicator-${group.base}`}
                              className="absolute top-1 bottom-1 bg-accent rounded-md shadow-sm"
                              initial={false}
                              animate={{
                                left: currentVariant === 'light' ? '4px' : '50%',
                                right: currentVariant === 'light' ? '50%' : '4px',
                              }}
                              transition={{ type: "spring", damping: 20, stiffness: 300 }}
                            />
                          )}
                        </AnimatePresence>

                        {Object.entries(group.variants).map(([variant, themeData]) => {
                          const isActive = themeData.id === theme;
                          const isHovered = hoveredVariant === themeData.id;
                          
                          return (
                            <motion.button
                              key={themeData.id}
                              onClick={() => {
                                setTheme(themeData.id);
                                setIsOpen(false);
                              }}
                              onHoverStart={() => setHoveredVariant(themeData.id)}
                              onHoverEnd={() => setHoveredVariant(null)}
                              whileHover={{ scale: 1.02 }}
                              whileTap={{ scale: 0.98 }}
                              className="relative flex-1 flex items-center gap-2 px-2 py-2 rounded-md transition-colors duration-200 z-10"
                            >
                              <div className={`
                                relative w-4 h-4 rounded-full border flex-shrink-0 shadow-sm overflow-hidden
                                ${themeData.color} transition-all duration-200
                                ${isHovered ? 'scale-110 shadow-md' : ''}
                              `}>
                                <div className={`absolute inset-0 ${themeData.preview} opacity-80`} />
                              </div>
                              
                              <div className="flex items-center gap-1 flex-grow">
                                {React.createElement(themeData.icon, { 
                                  className: `w-3 h-3 text-current opacity-60 transition-opacity duration-200 ${isHovered ? 'opacity-100' : ''}` 
                                })}
                                <span className={`text-xs font-medium transition-colors duration-200 ${
                                  isActive ? 'text-foreground' : 'text-muted-foreground'
                                } ${isHovered ? 'text-foreground' : ''}`}>
                                  {variant === 'light' ? 'Light' : 'Dark'}
                                </span>
                              </div>

                              <AnimatePresence>
                                {isActive && (
                                  <motion.div
                                    initial={{ scale: 0, rotate: -180 }}
                                    animate={{ scale: 1, rotate: 0 }}
                                    exit={{ scale: 0, rotate: 180 }}
                                    transition={{ 
                                      type: "spring", 
                                      damping: 15, 
                                      stiffness: 500 
                                    }}
                                    className="w-1.5 h-1.5 bg-primary rounded-full shadow-sm" 
                                  />
                                )}
                              </AnimatePresence>
                            </motion.button>
                          );
                        })}
                      </div>
                    </motion.div>
                  ))}
                </motion.div>
              </motion.div>
            )}
          </AnimatePresence>
        </PopoverContent>
      </Popover>
    </div>
  );
};

export default DualThemeSelector;
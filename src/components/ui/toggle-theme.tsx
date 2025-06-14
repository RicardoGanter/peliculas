"use client"

import { Moon, Sun } from "lucide-react"
import { useTheme } from "next-themes"
import { Button } from "@/components/ui/button"
import { useEffect, useState } from "react"
import { motion, AnimatePresence } from "framer-motion"

export const ThemeToggle = () => {
    const { setTheme, theme } = useTheme()
    const [mounted, setMounted] = useState(false)
    useEffect(() => {
        setMounted(true)
    }, [])

    if (!mounted) {
        return (
            <Button variant="ghost" size="icon" className="w-10 h-10 opacity-0">
                <span className="sr-only">Cargando tema...</span>
            </Button>
        )
    }

    const handleThemeChange = () => {
        setTheme(theme === "light" ? "dark" : "light")
    }

    return (
        <motion.div initial={{ opacity: 0, scale: 0.8 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.3 }}>
            <Button
                variant="ghost"
                size="icon"
                onClick={handleThemeChange}
                className="w-10 h-10 rounded-full hover:bg-accent/50 transition-colors duration-200 flex items-center justify-center cursor-pointer"
            >
                <AnimatePresence mode="wait" initial={false}>
                    <motion.div
                        key={theme}
                        initial={{ y: -20, opacity: 0, rotate: -90, scale: 0.8 }}
                        animate={{ y: 0, opacity: 1, rotate: 0, scale: 1 }}
                        exit={{ y: 20, opacity: 0, rotate: 90, scale: 0.8 }}
                        transition={{ duration: 0.3, ease: "easeInOut" }}
                    >
                        {theme === "dark" ? (
                            <motion.div
                                animate={{ rotate: [0, 360] }}
                                transition={{ duration: 20, repeat: Number.POSITIVE_INFINITY, ease: "linear" }}
                            >
                                <Sun className="h-4 w-4 text-yellow-500 drop-shadow-sm" />
                            </motion.div>
                        ) : (
                            <motion.div
                                animate={{ rotate: [0, -360] }}
                                transition={{ duration: 25, repeat: Number.POSITIVE_INFINITY, ease: "linear" }}
                            >
                                <Moon className="h-4 w-4 text-primary drop-shadow-sm" />
                            </motion.div>
                        )}
                    </motion.div>
                </AnimatePresence>
                <span className="sr-only">Cambiar tema</span>
            </Button>
        </motion.div>
    )
}
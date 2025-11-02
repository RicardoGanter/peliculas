"use client"
import React, { useState, useLayoutEffect } from "react"
import { useTheme } from "next-themes"
import { Sun, Moon } from "lucide-react"

export const DualThemeSelector = () => {
  const [mounted, setMounted] = useState(false)
  const { setTheme, theme } = useTheme()

  useLayoutEffect(() => {
    console.log("DualThemeSelector: mounted")
    setMounted(true)
  }, [])

  if (!mounted) {
    console.log("DualThemeSelector: rendering skeleton")
    return (
      <div className="w-full h-9 bg-muted/50 rounded-lg" />
    )
  }

  const isDark = theme === "default-dark"
  console.log("DualThemeSelector: rendering button, isDark:", isDark, "theme:", theme)
  const toggleTheme = () => {
    console.log("DualThemeSelector: toggleTheme called, current theme:", theme)
    setTheme(isDark ? "default-light" : "default-dark")
  }

  return (
    <div className="flex items-center justify-start px-2 py-1 group-data-[collapsible=icon]:justify-center group-data-[collapsible=icon]:px-0 group-data-[collapsible=icon]:py-1 group-data-[collapsible=icon]:w-full">
      <button
        onClick={toggleTheme}
        className={`relative transition-all duration-700 shadow-lg hover:scale-105 hover:shadow-xl cursor-pointer border border-primary/20 group-data-[collapsible=icon]:w-8 group-data-[collapsible=icon]:h-8 group-data-[collapsible=icon]:rounded-lg group-data-[collapsible=icon]:bg-transparent group-data-[collapsible=icon]:shadow-none ${
          isDark
            ? "w-16 h-8 rounded-full p-1 bg-primary/80 shadow-primary/50 group-data-[collapsible=icon]:p-2"
            : "w-16 h-8 rounded-full p-1 bg-secondary shadow-accent/60 group-data-[collapsible=icon]:p-2"
        }`}
      >
        {/* Slider con icono */}
        <div
          className={`absolute flex items-center justify-center transition-all duration-700 border border-primary/30 ${
            isDark
              ? "top-1 left-1 w-6 h-6 rounded-full translate-x-8 bg-primary shadow-lg shadow-primary/30 group-data-[collapsible=icon]:translate-x-0 group-data-[collapsible=icon]:w-6 group-data-[collapsible=icon]:h-6 group-data-[collapsible=icon]:top-1 group-data-[collapsible=icon]:left-1"
              : "top-1 left-1 w-6 h-6 rounded-full translate-x-0 bg-gradient-to-br from-yellow-200 to-amber-400 shadow-lg shadow-amber-400/70 group-data-[collapsible=icon]:w-6 group-data-[collapsible=icon]:h-6 group-data-[collapsible=icon]:top-1 group-data-[collapsible=icon]:left-1"
          }`}
        >
          {/* Sol */}
          <div className={`absolute transition-all duration-700 ${
            isDark ? "scale-0 rotate-180 opacity-0" : "scale-100 rotate-0 opacity-100"
          }`}>
            <Sun className="w-4 h-4 text-amber-600 group-data-[collapsible=icon]:w-5 group-data-[collapsible=icon]:h-5" strokeWidth={2.5} />
          </div>

          {/* Luna */}
          <div className={`absolute transition-all duration-700 ${
            isDark ? "scale-100 rotate-0 opacity-100" : "scale-0 -rotate-180 opacity-0"
          }`}>
            <Moon className="w-4 h-4 text-primary-foreground group-data-[collapsible=icon]:w-5 group-data-[collapsible=icon]:h-5" strokeWidth={2} fill="currentColor" />
          </div>
        </div>

        {/* Resplandor animado */}
        <div className={`absolute inset-0 rounded-full transition-opacity duration-700 group-data-[collapsible=icon]:hidden ${
          isDark ? "opacity-0" : "opacity-100"
        }`}>
          <div className="absolute inset-0 rounded-full bg-yellow-300/20 blur-xl animate-pulse" />
        </div>
      </button>
    </div>
  )
}

export default DualThemeSelector
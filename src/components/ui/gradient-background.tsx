"use client"

import { useThemeStable } from "@/hooks/use-theme-stable"

export const GradientBackground = () => {
    const { theme, mounted } = useThemeStable()
    if (!mounted || theme != "gradient-light" && theme != "gradient-dark") {
    return null
    }
    return ( 
        <div className="absolute inset-0 overflow-hidden">
            <div className="absolute inset-0 w-full h-full bg-gradient-to-br from-primary via-purple-500 to-pink-500 opacity-30 pointer-events-none"></div>
            {/* Sutiles destellos en forma de suaves manchas irregulares */}
            <div className="absolute inset-0 pointer-events-none">
                {/* Mancha suave superior izquierda */}
                <div className="absolute top-12 left-10 w-80 h-40 bg-white/10 rounded-3xl blur-3xl opacity-25 rotate-[-8deg]"></div>
                {/* Mancha suave inferior derecha */}
                <div className="absolute bottom-16 right-12 w-64 h-32 bg-primary/15 rounded-2xl blur-2xl opacity-20 rotate-12"></div>
                {/* Mancha suave superior derecha */}
                <div className="absolute top-20 right-24 w-40 h-20 bg-pink-400/15 rounded-xl blur-xl opacity-15 rotate-6"></div>
            </div>
            </div> 
    )
}

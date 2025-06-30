// "use client"

// import { useThemeStable } from "./use-theme-stable"
// import { useEffect, useState } from "react"

// export function useThemeAnimation() {
//   const { theme, mounted } = useThemeStable()
//   const [isThemeChanging, setIsThemeChanging] = useState(false)
//   const [previousTheme, setPreviousTheme] = useState(theme)

//   useEffect(() => {
//     if (mounted && theme !== previousTheme) {
//       setIsThemeChanging(true)
//       setPreviousTheme(theme)

//       // Reset después de la animación
//       const timer = setTimeout(() => {
//         setIsThemeChanging(false)
//       }, 800)

//       return () => clearTimeout(timer)
//     }
//   }, [theme, previousTheme, mounted])

//   return {
//     theme,
//     isThemeChanging,
//     mounted,
//   }
// }

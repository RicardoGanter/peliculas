// "use client"

// import { motion } from "framer-motion"
// import { useThemeStable } from "@/hooks/use-theme-stable"

// export const AnimatedBackground = () => {
//   const { theme, mounted } = useThemeStable()

//   if (!mounted || theme != "dark") {
//     return null
//   }

//   // Configuración de elementos flotantes - simplificada
//   const floatingElements = [
//     {
//       size: "w-64 h-64",
//       position: { left: "10%", top: "20%" },
//       blur: "blur-3xl",
//       opacity: theme === "dark" ? "opacity-15" : "opacity-6",
//       animation: {
//         x: [0, 80, -40, 0],
//         y: [0, -60, 40, 0],
//         scale: [1, 1.2, 0.9, 1],
//         duration: 18,
//       },
//     },
//     {
//       size: "w-48 h-48",
//       position: { right: "15%", top: "60%" },
//       blur: "blur-2xl",
//       opacity: theme === "dark" ? "opacity-12" : "opacity-5",
//       animation: {
//         x: [0, -60, 80, 0],
//         y: [0, 80, -30, 0],
//         scale: [1, 0.8, 1.3, 1],
//         duration: 22,
//       },
//     },
//     {
//       size: "w-32 h-32",
//       position: { left: "70%", top: "15%" },
//       blur: "blur-xl",
//       opacity: theme === "dark" ? "opacity-20" : "opacity-8",
//       animation: {
//         x: [0, -50, 30, 0],
//         y: [0, 50, -70, 0],
//         scale: [1, 1.4, 0.7, 1],
//         duration: 16,
//       },
//     },
//     {
//       size: "w-40 h-40",
//       position: { left: "25%", bottom: "25%" },
//       blur: "blur-2xl",
//       opacity: theme === "dark" ? "opacity-10" : "opacity-4",
//       animation: {
//         x: [0, 70, -20, 0],
//         y: [0, -40, 60, 0],
//         scale: [1, 0.9, 1.2, 1],
//         duration: 20,
//       },
//     },
//     {
//       size: "w-20 h-20",
//       position: { right: "25%", bottom: "40%" },
//       blur: "blur-lg",
//       opacity: theme === "dark" ? "opacity-25" : "opacity-10",
//       animation: {
//         x: [0, -30, 50, 0],
//         y: [0, 60, -20, 0],
//         scale: [1, 1.5, 0.8, 1],
//         duration: 14,
//       },
//     },
//     {
//       size: "w-24 h-24",
//       position: { left: "60%", bottom: "20%" },
//       blur: "blur-xl",
//       opacity: theme === "dark" ? "opacity-18" : "opacity-7",
//       animation: {
//         x: [0, 40, -60, 0],
//         y: [0, -50, 30, 0],
//         scale: [1, 0.6, 1.3, 1],
//         duration: 19,
//       },
//     },
//   ]

//   // Partículas pequeñas - simplificadas
//   const particles = Array.from({ length: 8 }).map((_, i) => ({
//     size: "w-1 h-1",
//     position: {
//       left: `${20 + ((i * 10) % 60)}%`,
//       top: `${25 + ((i * 12) % 50)}%`,
//     },
//     opacity: theme === "dark" ? "opacity-20" : "opacity-10",
//     animation: {
//       y: [0, -40, 0],
//       x: [0, (Math.random() - 0.5) * 30, 0],
//       opacity: theme === "dark" ? [0.2, 0.6, 0.2] : [0.1, 0.3, 0.1],
//       scale: [1, 1.2, 1],
//       duration: 8 + Math.random() * 4,
//       delay: Math.random() * 2,
//     },
//   }))

//   return (
//     <div className="fixed inset-0 -z-10 bg-background transition-colors duration-300 overflow-hidden">
//       {/* Gradiente de fondo principal */}
//       <div
//         className="absolute inset-0 transition-opacity duration-500"
//         style={{
//           background:
//             theme === "dark"
//               ? "radial-gradient(ellipse at center, hsl(262 83% 12% / 0.15) 0%, hsl(240 15% 6%) 60%)"
//               : "radial-gradient(ellipse at center, hsl(262 30% 96% / 0.6) 0%, hsl(240 15% 98%) 60%)",
//         }}
//       />

//       {/* Elementos flotantes - sin transiciones complejas */}
//       {floatingElements.map((element, index) => (
//         <motion.div
//           key={`floating-${index}`}
//           className={`absolute ${element.size} rounded-full ${element.blur} ${element.opacity} transition-opacity duration-500`}
//           style={{
//             ...element.position,
//             background:
//               theme === "dark"
//                 ? index % 3 === 0
//                   ? "radial-gradient(circle, hsl(262 83% 65%) 0%, transparent 70%)"
//                   : index % 3 === 1
//                     ? "radial-gradient(circle, hsl(252 95% 75%) 0%, transparent 70%)"
//                     : "radial-gradient(circle, hsl(280 70% 70%) 0%, transparent 70%)"
//                 : index % 3 === 0
//                   ? "radial-gradient(circle, hsl(262 50% 75%) 0%, transparent 70%)"
//                   : index % 3 === 1
//                     ? "radial-gradient(circle, hsl(252 60% 80%) 0%, transparent 70%)"
//                     : "radial-gradient(circle, hsl(280 40% 80%) 0%, transparent 70%)",
//           }}
//           animate={element.animation}
//           transition={{
//             duration: element.animation.duration,
//             repeat: Number.POSITIVE_INFINITY,
//             ease: "easeInOut",
//           }}
//         />
//       ))}

//       {/* Partículas pequeñas - simplificadas */}
//       {particles.map((particle, i) => (
//         <motion.div
//           key={`particle-${i}`}
//           className={`absolute ${particle.size} rounded-full ${particle.opacity} transition-colors duration-500`}
//           style={{
//             ...particle.position,
//             background: theme === "dark" ? "hsl(262 83% 65%)" : "hsl(262 40% 70%)",
//           }}
//           animate={particle.animation}
//           transition={{
//             duration: particle.animation.duration,
//             repeat: Number.POSITIVE_INFINITY,
//             ease: "easeInOut",
//             delay: particle.animation.delay,
//           }}
//         />
//       ))}

//       {/* Líneas sutiles */}
//       <motion.div
//         className={`absolute inset-0 ${theme === "dark" ? "opacity-5" : "opacity-1"} transition-opacity duration-500`}
//         style={{
//           backgroundImage:
//             theme === "dark"
//               ? "linear-gradient(45deg, transparent 48%, hsl(262 83% 65%) 49%, hsl(262 83% 65%) 51%, transparent 52%)"
//               : "linear-gradient(45deg, transparent 49.5%, hsl(262 15% 88%) 49.8%, hsl(262 15% 88%) 50.2%, transparent 50.5%)",
//           backgroundSize: "150px 150px",
//           backgroundRepeat: "repeat",
//         }}
//         animate={{
//           backgroundPosition: ["0% 0%", "100% 100%"],
//         }}
//         transition={{
//           duration: theme === "dark" ? 30 : 200,
//           repeat: Number.POSITIVE_INFINITY,
//           ease: "linear",
//         }}
//       />
//     </div>
//   )
// }

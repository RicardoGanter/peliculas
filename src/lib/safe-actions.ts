// lib/safe-actions.ts
import { createSafeActionClient } from "next-safe-action"
import { getServerSession } from "next-auth/next"
import { authOptions } from "@/lib/auth"
import { prisma } from "@/lib/prisma"

// Cliente base para acciones públicas
export const actionClient = createSafeActionClient()

// Cliente para acciones que requieren autenticación
export const privateActionClient = createSafeActionClient({
  // Middleware que se ejecuta antes de la acción
  middleware: async () => {
    // Obtenemos la sesión del servidor
    const session = await getServerSession(authOptions)
    
    if (!session?.user?.email) {
      throw new Error("No autorizado: No se encontró sesión activa")
    }

    // Buscamos el usuario en la base de datos
    const user = await prisma.user.findUnique({
      where: { email: session.user.email },
      select: { id: true, email: true, name: true, role: true }
    })

    if (!user) {
      throw new Error("Usuario no encontrado o sesión expirada")
    }

    // Retornamos el contexto que estará disponible en la acción
    return { user }
  },
  // Manejador de errores personalizado
  handleReturnedServerError: (error: Error) => {
    return {
      success: false,
      error: error.message || 'Error en el servidor',
      timestamp: new Date().toISOString()
    }
  }
})

// Función de ayuda para obtener el usuario autenticado en el servidor
export async function getAuthenticatedUser() {
  const session = await getServerSession(authOptions)
  
  if (!session?.user?.email) {
    return null
  }

  return prisma.user.findUnique({
    where: { email: session.user.email },
    select: { id: true, email: true, name: true, role: true }
  })
}
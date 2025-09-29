// lib/safe-actions.ts
import { createSafeActionClient } from 'next-safe-action'
 
import { prisma } from '@/lib/prisma'

import { auth } from './auth'

//medium, hacer funcional privateActionClient

// Cliente base para acciones públicas
export const actionClient = createSafeActionClient()

// Cliente para acciones que requieren autenticación
export const privateActionClient = createSafeActionClient()
  .use(async () => {
    // Obtenemos la sesión del servidor
    const session = await auth()
   
    if (!session?.user?.email) {
      throw new Error('No autorizado: No se encontró sesión activa')
    }

    // Buscamos el usuario en la base de datos
    const user = await prisma.user.findUnique({
      where: { email: session.user.email },
      select: { id: true, email: true, name: true, role: true }
    })

    if (!user) {
      throw new Error('Usuario no encontrado o sesión expirada')
    }

    // Retornamos con la estructura correcta
    return {
      success: true,
      data: { user }
    }
  })

// Función de ayuda para obtener el usuario autenticado en el servidor
export async function getAuthenticatedUser() {
  const session = await auth()
 
  if (!session?.user?.email) {
    return null
  }

  return prisma.user.findUnique({
    where: { email: session.user.email },
    select: { id: true, email: true, name: true, role: true }
  })
}
import { prisma } from "@/lib/prisma"

// GET - Obtener preferencias de IA del usuario
export async function getUserPreferences(userId: string) {
  try {
    return await prisma.aIUserPreferences.findUnique({
      where: { userId },
    })
  } catch (error) {
    console.error("Error getting user AI preferences:", error)
    return null
  }
}
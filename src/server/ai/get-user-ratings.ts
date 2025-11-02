import { prisma } from "@/lib/prisma"

// GET - Obtener calificaciones de películas del usuario para IA
export async function getUserRatings(userId: string) {
  try {
    return await prisma.aIMovieRating.findMany({
      where: { userId },
      orderBy: { createdAt: "desc" },
    })
  } catch (error) {
    console.error("Error getting user AI ratings:", error)
    return []
  }
}
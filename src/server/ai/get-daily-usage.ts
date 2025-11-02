import { prisma } from "@/lib/prisma"

// GET - Obtener uso diario de IA del usuario
export async function getDailyUsage(userId: string) {
  try {
    const today = new Date().toISOString().split("T")[0]
    return await prisma.aIDailyUsage.findUnique({
      where: {
        userId_date: {
          userId,
          date: today,
        },
      },
    })
  } catch (error) {
    console.error("Error getting AI daily usage:", error)
    return null
  }
}
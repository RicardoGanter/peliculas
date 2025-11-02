import { prisma } from "@/lib/prisma"

// PUT - Actualizar uso diario de IA del usuario
export async function updateDailyUsage(userId: string) {
  try {
    const today = new Date().toISOString().split("T")[0]
    return await prisma.aIDailyUsage.upsert({
      where: {
        userId_date: {
          userId,
          date: today,
        },
      },
      update: {
        requests: { increment: 1 },
        updatedAt: new Date(),
      },
      create: {
        userId,
        date: today,
        requests: 1,
      },
    })
  } catch (error) {
    console.error("Error updating AI daily usage:", error)
    throw error
  }
}
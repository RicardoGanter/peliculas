"use server"

import { prisma } from "@/lib/prisma"
import { actionClient } from "@/lib/safe-actions"
import { revalidatePath } from "next/cache"
import { z } from "zod"

// Schemas
const rateAIMovieSchema = z.object({
  userId: z.string(),
  movieTitle: z.string().min(1, "Título requerido"),
  movieYear: z.number().optional(),
  moviePoster: z.string().optional(),
  rating: z.enum(["LIKE", "DISLIKE", "NOT_INTERESTED", "INTERESTED"]),
})

// Server Actions
export const rateAIMovie = actionClient
  .inputSchema(rateAIMovieSchema)
  .action(async ({ parsedInput }) => {
    const { userId, movieTitle, movieYear, moviePoster, rating } = parsedInput

    const movieRating = await prisma.aIMovieRating.upsert({
      where: {
        userId_movieTitle: {
          userId,
          movieTitle,
        },
      },
      update: {
        rating,
        movieYear,
        moviePoster,
      },
      create: {
        userId,
        movieTitle,
        movieYear,
        moviePoster,
        rating,
      },
    })

    // Revalidate the recommendations page to reflect the updated rating
    revalidatePath("/aplicacion/recomendaciones-ia")

    return { success: true, movieRating }
  })

// Helper functions
export async function getAIMovieRatings(userId: string) {
  try {
    return await prisma.aIMovieRating.findMany({
      where: { userId },
      orderBy: { createdAt: "desc" },
    })
  } catch (error) {
    console.error("Error getting AI movie ratings:", error)
    return []
  }
}
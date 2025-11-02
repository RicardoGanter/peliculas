import { prisma } from "@/lib/prisma"

// POST - Guardar recomendaciones en la base de datos
export async function saveRecommendations(
  userId: string,
  finalRecommendations: Array<{title: string, year: number, poster: string | null, description?: string}>
) {
  const savedRecommendations = []
  for (const rec of finalRecommendations) {
    try {
      const savedRec = await prisma.aIMovieRating.upsert({
        where: {
          userId_movieTitle: {
            userId,
            movieTitle: rec.title,
          },
        },
        update: {
          movieYear: rec.year,
          moviePoster: rec.poster,
          description: rec.description,
          // Don"t update rating if it already exists
        },
        create: {
          userId,
          movieTitle: rec.title,
          movieYear: rec.year,
          moviePoster: rec.poster,
          description: rec.description,
          rating: "INTERESTED", // Default rating for AI recommendations
        },
      })
      savedRecommendations.push(savedRec)
    } catch (error) {
      console.error("Error saving recommendation:", rec.title, error)
    }
  }

  console.log("🎯 Final recommendations to save:", savedRecommendations.length)
  return savedRecommendations
}
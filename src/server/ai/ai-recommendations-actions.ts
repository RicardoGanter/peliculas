"use server"

import { prisma } from "@/lib/prisma"
import { actionClient } from "@/lib/safe-actions"
import { revalidatePath } from "next/cache"
import { z } from "zod"
import { createAICompletion } from "./completions"

// Schemas
const getNewRecommendationsSchema = z.object({
  userId: z.string(),
  count: z.number().min(1).max(5).default(1),
  excludedTitles: z.array(z.string()).optional(),
})

// Server Actions
export const getNewRecommendations = actionClient
  .inputSchema(getNewRecommendationsSchema)
  .action(async ({ parsedInput }) => {
    console.log("🎯 Action called with parsedInput:", parsedInput)
    const { userId, count, excludedTitles = [] } = parsedInput

    console.log("🎯 Server: Getting", count, "recommendations for user", userId)
    console.log("🚫 Server: Excluded titles:", excludedTitles)

    try {
      // Check daily limit
      const today = new Date().toISOString().split("T")[0]
      const dailyUsage = await prisma.aIDailyUsage.findUnique({
        where: {
          userId_date: {
            userId,
            date: today,
          },
        },
      })

      if (dailyUsage && dailyUsage.requests >= 5) {
        throw new Error("Has alcanzado el límite diario de 5 recomendaciones")
      }

      // Get user preferences
      const preferences = await prisma.aIUserPreferences.findUnique({
        where: { userId },
      })

      if (!preferences) {
        throw new Error("Configura tus preferencias de IA primero")
      }

      // Generate AI descriptions based on personality or custom prompt
      const generateDescription = (title: string, personality: string, customPrompt?: string | null): string => {
      // If custom prompt exists, use it to generate personalized descriptions
        if (customPrompt && customPrompt.trim()) {
        // Use the custom prompt as the base for how the AI expresses itself
          return `${customPrompt.trim()}. ${title} es una película que definitivamente deberías ver.`
        }

        // Otherwise, use predefined personality descriptions
        const baseDescriptions = {
          CINEPHILE: [
            `Como verdadero cinéfilo que soy, debo decirte que ${title} es una obra maestra del séptimo arte. La dirección magistral, la cinematografía impecable y los sutiles toques de simbolismo te transportarán a otra dimensión cinematográfica.`,
            `¡Oh, ${title}! Esta joya cinematográfica merece un análisis profundo. La narrativa no lineal, los planos secuencia virtuosos y la banda sonora que te eriza la piel hacen de esta una experiencia inolvidable.`,
            `Desde mi perspectiva de experto en cine, ${title} representa la evolución del lenguaje cinematográfico. Cada fotograma está cuidadosamente compuesto, cada diálogo tiene múltiples capas de significado.`,
            `Como cinéfilo apasionado, te recomiendo ${title} por su audaz experimentación formal. La manera en que juega con el tiempo, el espacio y la percepción redefine los límites del medio.`
          ],
          FUNNY: [
            `Ja ja ja, ${title}... otra "obra maestra" que probablemente te haga bostezar. Pero bueno, si te gusta perder el tiempo viendo películas pretenciosas, adelante. Al menos el café estará rico mientras tanto.`,
            `¡Oh, ${title}! Porque nada dice "buena película" como dos horas de gente sufriendo en pantalla. Pero hey, al menos podrás decir que la viste cuando tus amigos pretenciosos hablen de "cine de autor".`,
            `¿${title}? Esa película que todo el mundo dice que es genial pero en realidad es solo gente hablando de sus sentimientos. Pero bueno, al menos podrás fingir que entendiste el "mensaje profundo".`,
            `¡${title}! La película perfecta para cuando quieres impresionar a alguien diciendo que viste "cine independiente". Spoiler: es solo gente normal haciendo cosas normales pero con música triste de fondo.`
          ],
          CONCISE: [
            `${title} es una película sólida con buena actuación y dirección. Merece la pena verla.`,
            "Buena película. Actores convincentes, historia interesante. Recomendada.",
            `${title} cumple con lo que promete. Entretenimiento de calidad.`,
            "Película bien hecha. Dirección competente, actuaciones sólidas."
          ],
          THRILLING: [
            `${title}... ¿Qué secretos esconde esta película? Cada escena parece susurrarte que hay más de lo que se ve en la superficie. ¿Podrás descubrir la verdad antes del final?`,
            `Hay algo en ${title} que no te deja dormir... Una escena misteriosa, un diálogo que parece esconder un secreto, un personaje que sabes que volverá. ¿Estás listo para la revelación?`,
            `¿Por qué ${title} te persigue incluso después de terminarla? Hay pistas que no encajan, conexiones que no has visto, giros que cambiarán todo lo que creías saber. ¿Volverás a verla?`,
            `${title} deja más preguntas que respuestas. ¿Quién miente? ¿Qué se esconde en las sombras? ¿Cuál es el verdadero significado de esa escena final? Una película que te mantendrá pensando días después.`
          ]
        }

        const personalityDescriptions = baseDescriptions[personality as keyof typeof baseDescriptions]
        if (personalityDescriptions) {
        // Return a random description for this personality
          return personalityDescriptions[Math.floor(Math.random() * personalityDescriptions.length)]
        }

        return `${title} es una excelente película que combina entretenimiento de calidad con momentos memorables.`
      }

      // Get all user ratings to understand preferences better
      const allRatings = await prisma.aIMovieRating.findMany({
        where: { userId },
        orderBy: { createdAt: "desc" },
      })

      // Analyze user preferences from ratings
      const likedMovies = allRatings.filter((r) => r.rating === "LIKE").map((r) => r.movieTitle)
      const dislikedMovies = allRatings.filter((r) => r.rating === "DISLIKE").map((r) => r.movieTitle)
      const interestedMovies = allRatings.filter((r) => r.rating === "INTERESTED").map((r) => r.movieTitle)
      const notInterestedMovies = allRatings.filter((r) => r.rating === "NOT_INTERESTED").map((r) => r.movieTitle)

      console.log("🎯 User preferences analysis:")
      console.log("❤️ Liked:", likedMovies.length, "movies")
      console.log("👎 Disliked:", dislikedMovies.length, "movies")
      console.log("⭐ Interested:", interestedMovies.length, "movies")
      console.log("🚫 Not interested:", notInterestedMovies.length, "movies")

      // Check if user has enough data for AI recommendations
      if (likedMovies.length === 0 && interestedMovies.length === 0) {
        console.log("⚠️ User has no liked or interested movies, using fallback recommendations")
        // Return some default recommendations based on genres
        const genreBasedRecommendations = getGenreBasedRecommendations(preferences.favoriteGenres, excludedTitles, count)
        if (genreBasedRecommendations.length > 0) {
        // Save and return genre-based recommendations
          const savedRecommendations = []
          for (const rec of genreBasedRecommendations) {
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
                },
                create: {
                  userId,
                  movieTitle: rec.title,
                  movieYear: rec.year,
                  moviePoster: rec.poster,
                  description: rec.description,
                  rating: "INTERESTED",
                },
              })
              savedRecommendations.push(savedRec)
            } catch (error) {
              console.error("Error saving fallback recommendation:", rec.title, error)
            }
          }

          // Update daily usage
          await prisma.aIDailyUsage.upsert({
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

          revalidatePath("/aplicacion/recomendaciones-ia")

          const clientRecommendations = savedRecommendations.map((rec) => ({
            title: rec.movieTitle,
            year: rec.movieYear || 2023,
            poster: rec.moviePoster,
            description: generateDescription(rec.movieTitle, preferences.personality, preferences.customPrompt)
          }))

          console.log("🎉 Returning fallback recommendations:", clientRecommendations.length)
          return { success: true, recommendations: clientRecommendations }
        }
      }

      // Generate movie recommendations based on comprehensive user data
      const recommendations: Array<{title: string, year: number, poster: string | null, trailerUrl?: string | null, description?: string}> = []

      // Generate new AI recommendations using Groq
      console.log("🤖 Generating new AI recommendations...")
      console.log("❤️ User liked movies:", likedMovies)

      // Use Google AI to generate personalized recommendations
      // Ask for more recommendations than needed to account for filtering
      const RECOMMENDATION_MULTIPLIER = 3 // How many times more recommendations to ask for
      const MAX_AI_REQUESTS = 10 // Maximum recommendations to ask AI for

      const aiRecommendations = await generateAIRecommendations({
        userId,
        preferences,
        likedMovies,
        dislikedMovies,
        interestedMovies,
        notInterestedMovies,
        excludedTitles,
        count: Math.min(count * RECOMMENDATION_MULTIPLIER, MAX_AI_REQUESTS)
      })

      if (aiRecommendations.length === 0) {
        console.log("❌ No AI recommendations generated")
        throw new Error("No se pudieron generar recomendaciones con IA")
      }

      // Fetch movie data from IMDB and save to database
      const movieRecommendations: Array<{title: string, year: number, poster: string | null, trailerUrl?: string | null, description?: string}> = []

      for (const rec of aiRecommendations) {
        try {
          const response = await fetch(`https://imdb.iamidiotareyoutoo.com/search?q=${encodeURIComponent(rec.title)}`)
          if (response.ok) {
            const data = await response.json()
            const movie = data.description?.[0]
            if (movie) {
              const yearMatch = movie["#AKA"].match(/\(([^)]+)\)/)
              const year = yearMatch ? parseInt(yearMatch[1]) : movie["#YEAR"]

              movieRecommendations.push({
                title: movie["#TITLE"],
                year: year,
                poster: movie["#IMG_POSTER"] || null,
                trailerUrl: movie["#IMDB_URL"] || null,
                description: rec.description // Ya viene con el estilo personalizado aplicado por Groq
              })
            }
          }
        } catch (error) {
          console.error("Error fetching movie from IMDB:", rec.title, error)
          // Use the AI data as fallback
          movieRecommendations.push(rec)
        }
      }

      console.log("✅ Final recommendations with IMDB data:", movieRecommendations.length)

      // Take only the requested count
      const finalRecommendations = movieRecommendations.slice(0, count)
      console.log("🎯 Final recommendations to save:", finalRecommendations.length)

      // Log trailer URLs for debugging
      finalRecommendations.forEach((rec, index) => {
        if (rec.trailerUrl) {
          console.log(`🎬 Movie ${index + 1} (${rec.title}): Trailer URL available`)
        }
      })

      if (finalRecommendations.length === 0) {
        throw new Error("La IA no pudo generar recomendaciones basadas en tus preferencias. Intenta calificar más películas.")
      }

      // Save recommendations to database (as unrated movies with description)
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
              movieTrailerUrl: rec.trailerUrl,
              description: rec.description,
            // Don"t update rating if it already exists
            },
            create: {
              userId,
              movieTitle: rec.title,
              movieYear: rec.year,
              moviePoster: rec.poster,
              movieTrailerUrl: rec.trailerUrl,
              description: rec.description,
              rating: "INTERESTED", // Default rating for AI recommendations
            },
          })
          savedRecommendations.push(savedRec)
        } catch (error) {
          console.error("Error saving recommendation:", rec.title, error)
        }
      }

      // Update daily usage
      await prisma.aIDailyUsage.upsert({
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

      // Revalidate the recommendations page to show new recommendations
      revalidatePath("/aplicacion/recomendaciones-ia")

      // Return in the expected format for the client
      const clientRecommendations = savedRecommendations.map((rec) => ({
        title: rec.movieTitle,
        year: rec.movieYear || 2023, // Default year if null
        poster: rec.moviePoster,
        description: rec.description || undefined
      }))

      console.log("🎉 Action returning recommendations:", clientRecommendations.length)
      return { success: true, recommendations: clientRecommendations }
    } catch (error) {
      console.error("Error in getNewRecommendations:", error)
      throw error
    }
  })

// Helper functions
export async function getAIDailyUsage(userId: string) {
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

export async function saveSurveyMovies(userId: string, step: string, movies: any[]) {
  try {
    console.log("Saving survey movies for user", userId, "step", step)
    await (prisma as any).aISurveyMovies.upsert({
      where: {
        userId_step: {
          userId,
          step,
        },
      },
      update: {
        movies,
        updatedAt: new Date(),
      },
      create: {
        userId,
        step,
        movies,
      },
    })
    console.log("Survey movies saved successfully")
  } catch (error) {
    console.error("Error saving survey movies:", error)
    throw error
  }
}

export async function getSurveyMovies(userId: string, step: string) {
  try {
    console.log("Getting survey movies for user", userId, "step", step)
    const surveyMovies = await (prisma as any).aISurveyMovies.findUnique({
      where: {
        userId_step: {
          userId,
          step,
        },
      },
    })
    console.log("Found survey movies:", surveyMovies ? "yes" : "no")
    return surveyMovies?.movies as any[] || null
  } catch (error) {
    console.error("Error getting survey movies:", error)
    return null
  }
}

// Helper function to extract clean movie title from AI responses
function extractCleanMovieTitle(rawTitle: string): string | null {
  // Remove common explanatory text patterns
  let cleanTitle = rawTitle
    .replace(/^(.*?\.\.\.)\s*entonces te recomiendo:\s*/i, "") // "Misery (no, espera... ya la vio) ... Entonces te recomiendo: "
    .replace(/^(.*?)\s*\.\.\.\s*entonces\s+/i, "") // "Misery ... entonces "
    .replace(/^(.*?)\s*\(no,?\s*espera.*?\)\s*/i, "") // "(no, espera... ya la vio)"
    .replace(/^\s*te recomiendo:\s*/i, "") // "te recomiendo: "
    .trim()

  // Look for patterns like "Movie Title (Year)"
  const yearPattern = /(.+?)\s*\((\d{4})\)/
  const match = cleanTitle.match(yearPattern)
  if (match) {
    return `${match[1].trim()} (${match[2]})`
  }

  // If no year found, look for just the title (remove extra text)
  // Remove common filler words
  cleanTitle = cleanTitle
    .replace(/\s*\.\.\..*$/, "") // Remove everything after "..."
    .replace(/\s*etc\.?.*$/i, "") // Remove "etc."
    .replace(/\s*y otras películas?.*$/i, "") // Remove "y otras películas"
    .trim()

  // If the title is still too long or contains suspicious text, reject it
  if (cleanTitle.length > 100 || cleanTitle.includes("...") || cleanTitle.split(" ").length > 10) {
    return null
  }

  return cleanTitle.length > 0 ? cleanTitle : null
}

// Generate AI recommendations using separate services
async function generateAIRecommendations({
  userId,
  preferences,
  likedMovies,
  dislikedMovies,
  interestedMovies,
  notInterestedMovies,
  excludedTitles,
  count
}: {
  userId: string
  preferences: any
  likedMovies: string[]
  dislikedMovies: string[]
  interestedMovies: string[]
  notInterestedMovies: string[]
  excludedTitles: string[]
  count: number
}) {
  console.log("🤖 Generating AI recommendations with separate services...")

  try {
    // PASO 1: Seleccionar películas usando el servicio dedicado
    const { selectMoviesForUser } = await import("./services/movie-selection-service")
    const selectedMovies = await selectMoviesForUser({
      userId,
      preferences,
      likedMovies,
      dislikedMovies,
      interestedMovies,
      notInterestedMovies,
      excludedTitles,
      count: Math.min(count * 3, 10) // Pedir más para tener opciones
    })

    if (selectedMovies.length === 0) {
      console.log("❌ No movies selected by selection service")
      return []
    }

    // PASO 2: Generar descripciones usando el servicio dedicado
    const { generateMovieDescriptions } = await import("./services/movie-description-service")
    const movieTitles = selectedMovies.map((movie) => movie.title)
    const moviesWithDescriptions = await generateMovieDescriptions({
      movieTitles,
      personality: preferences.personality,
      customPrompt: preferences.customPrompt
    })

    // PASO 3: Combinar resultados
    const recommendations = selectedMovies
      .map((selectedMovie) => {
        const descriptionData = moviesWithDescriptions.find((desc) =>
          desc.title.toLowerCase().includes(selectedMovie.title.toLowerCase().split("(")[0].trim()) ||
          selectedMovie.title.toLowerCase().includes(desc.title.toLowerCase().split("(")[0].trim())
        )

        return {
          title: selectedMovie.title,
          year: selectedMovie.year,
          poster: null, // Se actualizará con datos de IMDB
          description: descriptionData?.description || "Descripción no disponible"
        }
      })
      .filter((rec) => rec.description !== "Descripción no disponible")
      .sort(() => Math.random() - 0.5) // Shuffle randomly
      .slice(0, count)

    console.log("✅ Generated", recommendations.length, "AI recommendations with separate services")
    return recommendations

  } catch (error) {
    console.error("Error generating AI recommendations with separate services:", error)
    return []
  }
}

// Fallback function for users with no liked movies
function getGenreBasedRecommendations(favoriteGenres: string[], excludedTitles: string[], count: number) {
  const genreMovieMap: Record<string, Array<{title: string, year: number, poster: string | null, description: string}>> = {
    "Acción": [
      { title: "John Wick: Chapter 4", year: 2023, poster: null, description: "Un exasesino a sueldo busca venganza en un mundo de crimen organizado." },
      { title: "Dune: Part Two", year: 2024, poster: null, description: "Paul Atreides continúa su viaje en el planeta desértico de Arrakis." },
      { title: "Furiosa", year: 2024, poster: null, description: "La historia de origen de Furiosa en el mundo post-apocalíptico de Mad Max." }
    ],
    "Comedia": [
      { title: "Barbie", year: 2023, poster: null, description: "Barbie y Ken experimentan la vida real en el mundo humano." },
      { title: "Poor Things", year: 2023, poster: null, description: "Una mujer resucitada vive aventuras extraordinarias." },
      { title: "Everything Everywhere All at Once", year: 2022, poster: null, description: "Una mujer china-estadounidense lucha contra fuerzas interdimensionales." }
    ],
    "Drama": [
      { title: "Oppenheimer", year: 2023, poster: null, description: "La historia del científico que creó la bomba atómica." },
      { title: "Killers of the Flower Moon", year: 2023, poster: null, description: "Una investigación sobre asesinatos en una reserva india." },
      { title: "Past Lives", year: 2023, poster: null, description: "Dos amigos de la infancia se reencuentran años después." }
    ],
    "Terror": [
      { title: "Talk to Me", year: 2023, poster: null, description: "Un grupo de amigos descubre una mano embrujada que invoca espíritus." },
      { title: "Evil Dead Rise", year: 2023, poster: null, description: "Una familia lucha contra demonios en un edificio abandonado." },
      { title: "The Menu", year: 2022, poster: null, description: "Comensales en un restaurante exclusivo enfrentan terrores culinarios." }
    ],
    "Misterio": [
      { title: "Anatomy of a Fall", year: 2023, poster: null, description: "Una escritora es acusada de matar a su esposo." },
      { title: "The Holdovers", year: 2023, poster: null, description: "Un profesor y estudiantes quedan varados durante Navidad." },
      { title: "Perfect Days", year: 2023, poster: null, description: "La vida cotidiana de un hombre que limpia baños públicos en Tokio." }
    ],
    "Romance": [
      { title: "Past Lives", year: 2023, poster: null, description: "Dos amigos de la infancia se reencuentran años después." },
      { title: "The Taste of Things", year: 2023, poster: null, description: "Una chef y su amante exploran el mundo de la gastronomía." },
      { title: "Love Actually", year: 2003, poster: null, description: "Varias historias de amor se entrelazan en Navidad." }
    ],
    "Suspenso": [
      { title: "Anatomy of a Fall", year: 2023, poster: null, description: "Una escritora es acusada de matar a su esposo." },
      { title: "The Holdovers", year: 2023, poster: null, description: "Un profesor y estudiantes quedan varados durante Navidad." },
      { title: "Perfect Days", year: 2023, poster: null, description: "La vida cotidiana de un hombre que limpia baños públicos en Tokio." }
    ],
    "Ciencia Ficción": [
      { title: "Dune: Part Two", year: 2024, poster: null, description: "Paul Atreides continúa su viaje en el planeta desértico de Arrakis." },
      { title: "Poor Things", year: 2023, poster: null, description: "Una mujer resucitada vive aventuras extraordinarias." },
      { title: "Everything Everywhere All at Once", year: 2022, poster: null, description: "Una mujer china-estadounidense lucha contra fuerzas interdimensionales." }
    ]
  }

  const recommendations: Array<{title: string, year: number, poster: string | null, description: string}> = []

  // Get movies from user"s favorite genres
  favoriteGenres.forEach((genre) => {
    const movies = genreMovieMap[genre] || []
    recommendations.push(...movies)
  })

  // If no favorite genres or not enough movies, add some defaults
  if (recommendations.length < count) {
    const defaultMovies = [
      { title: "Oppenheimer", year: 2023, poster: null, description: "La historia del científico que creó la bomba atómica." },
      { title: "Barbie", year: 2023, poster: null, description: "Barbie y Ken experimentan la vida real en el mundo humano." },
      { title: "Dune: Part Two", year: 2024, poster: null, description: "Paul Atreides continúa su viaje en el planeta desértico de Arrakis." }
    ]
    recommendations.push(...defaultMovies)
  }

  // Filter out excluded titles and take the requested count
  return recommendations
    .filter((rec) => !excludedTitles.some((excluded) =>
      rec.title.toLowerCase().includes(excluded.toLowerCase())
    ))
    .slice(0, count)
    .map((rec) => ({
      title: rec.title,
      year: rec.year,
      poster: null, // Will be fetched from IMDB later
      description: rec.description
    }))
}
import z from "zod"
import OpenAI from "openai"
import { PrismaClient } from "@/generated/prisma"
import { actionClient } from "@/lib/safe-actions"
import { auth } from "@/lib/auth"

const prisma = new PrismaClient()

const groq = new OpenAI({
  apiKey: process.env.GROQ_API_KEY,
  baseURL: "https://api.groq.com/openai/v1",
})

const MIN_INTERACTIONS = 2

// Utils -------------------------------
const getCurrentMonth = () => {
  const now = new Date()
  return `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, "0")}`
}

const normalize = (title: string) =>
  title
    .toLowerCase()
    .replace(/\(\d{4}\)/g, "")
    .replace(/^(.+),\s*(the|a|an|el|la|los|las)$/i, "$2 $1")
    .replace(/^(the|a|an|el|la|los|las|un|una|unos|unas)\s+/i, "")
    .replace(/[,.:;""!?]/g, "")
    .replace(/\s+/g, " ")
    .trim()

const uniqueTitles = (titles: string[]) => {
  const seen = new Set()
  return titles.filter((t) => {
    const n = normalize(t)
    if (seen.has(n)) {return false}
    seen.add(n)
    return true
  })
}

// Schema -------------------------------
export const generateRecommendationsSchema = z.object({
  userId: z.string().min(1),
  forceRefresh: z.boolean().optional(),
})

// Action -------------------------------
export const generateRecommendationsAction = actionClient
  .inputSchema(generateRecommendationsSchema)
  .action(async ({ parsedInput }) => {
    const session = await auth()
    if (!session?.user?.id || parsedInput.userId !== session.user.id) {
      throw new Error("No autorizado")
    }

    const { userId, forceRefresh = false } = parsedInput

    // Interacciones mínimas
    const { total } = await prisma.$transaction(async (tx) => {
      const [movies, comments, ratings] = await Promise.all([
        tx.movie.count({ where: { publisherId: userId } }),
        tx.comment.count({ where: { authorId: userId } }),
        tx.movieRating.count({ where: { userId } }),
      ])
      return { total: movies + comments + ratings }
    })
    
    if (total < MIN_INTERACTIONS) {
      return { recommendations: [] }
    }

    const month = getCurrentMonth()

    // Cache mensual
    if (!forceRefresh) {
      const existing = await prisma.userRecommendation.findUnique({
        where: { userId_month: { userId, month } },
      })
      if (existing) {
        return { recommendations: existing.recommendations }
      }
    } else {
      await prisma.userRecommendation.deleteMany({ where: { userId, month } })
    }

    // Datos base del usuario (optimizado)
    const { movieTitles, existingMovies, topRatings } =
      await prisma.$transaction(async (tx) => {
        const userMovies = await tx.movie.findMany({
          where: { publisherId: userId },
          select: { title: true },
          orderBy: { createdAt: "desc" },
          take: 15,
        })

        const allMovies = await tx.movie.findMany({
          where: {
            OR: [
              { publisherId: userId },
              { ratings: { some: { userId } } },
            ],
          },
          select: { title: true },
          take: 50,
        })

        const ratingsRaw = await tx.movieRating.findMany({
          where: { userId, rating: { gte: 4 } },
          include: { movie: { select: { title: true } } },
          orderBy: { rating: "desc" },
          take: 10,
        })

        return {
          movieTitles: userMovies.map((m) => m.title),
          existingMovies: uniqueTitles(allMovies.map((m) => m.title)),
          topRatings: ratingsRaw
            .filter((r) => r.movie)
            .map((r) => r.movie!.title),
        }
      })

    // Prompt optimizado con descripciones largas
    const prompt = `Analiza estos gustos cinematográficos y recomienda 5 películas similares.

PELÍCULAS FAVORITAS:
${topRatings.slice(0, 10).join(", ")}

PELÍCULAS QUE YA VIO (NO recomendar):
${existingMovies.slice(0, 30).join(", ")}

REGLAS:
1. Devuelve SOLO un array JSON, sin texto adicional
2. Cada película: título con año "Nombre (YYYY)"
3. Descripción DETALLADA (2-3 oraciones): explica el género, director si es relevante, por qué encaja con sus gustos, qué aspectos similares comparte con sus favoritas
4. NO repitas películas que ya vio
5. Películas reales y reconocidas

FORMATO EXACTO:
[
  {
    "title": "Inception (2010)",
    "description": "Ciencia ficción: Dirigida por Christopher Nolan, explora sueños dentro de sueños con efectos visuales impresionantes. Si disfrutó The Matrix, apreciará la complejidad narrativa y los giros mentales. Combina acción trepidante con reflexiones filosóficas sobre la realidad y la percepción humana."
  },
  {
    "title": "Interstellar (2014)", 
    "description": "Ciencia ficción épica: También de Nolan, combina viajes espaciales con drama emocional profundo sobre paternidad y supervivencia. Explora agujeros de gusano y relatividad mientras mantiene el corazón humano en el centro. Banda sonora emotiva de Hans Zimmer que eleva cada escena crucial."
  }
]`

    let completion
    try {
      completion = await groq.chat.completions.create({
        model: "llama-3.3-70b-versatile",
        messages: [
          {
            role: "system",
            content: "Eres un crítico de cine experto con conocimiento profundo del cine mundial. Das recomendaciones detalladas y fundamentadas. Responde ÚNICAMENTE con JSON válido, sin markdown ni explicaciones adicionales."
          },
          { role: "user", content: prompt }
        ],
        max_tokens: 800,
        temperature: 1,
      })

      const raw = completion.choices[0]?.message?.content
      
      if (!raw) {
        console.error("Groq devolvió respuesta vacía")
        return { recommendations: [] }
      }

      // Sanitizar respuesta
      const cleaned = raw.trim()
        .replace(/```json\n?/g, "")
        .replace(/```\n?/g, "")
        .replace(/^\*\*.*?\*\*\n?/gm, "")

      // Extraer solo el array JSON
      const jsonMatch = cleaned.match(/\[[\s\S]*\]/)
      
      if (!jsonMatch) {
        console.error("No se encontró JSON en respuesta:", raw)
        return { recommendations: [] }
      }

      const parsed = JSON.parse(jsonMatch[0])

      if (!Array.isArray(parsed)) {
        console.error("Respuesta no es array:", parsed)
        return { recommendations: [] }
      }

      // Validar y limpiar
      const validated = parsed
        .filter((rec) => 
          rec && 
          typeof rec.title === "string" && 
          typeof rec.description === "string" &&
          rec.title.length > 0 &&
          rec.description.length > 0
        )
        .slice(0, 5)
        .map((rec) => {
          let title = rec.title.trim()
          
          // Asegurar año en formato (YYYY)
          if (!title.match(/\(\d{4}\)/)) {
            title = `${title} (año desconocido)`
          }
          
          return {
            title,
            description: rec.description.trim()
          }
        })

      if (validated.length === 0) {
        console.error("Ninguna recomendación válida tras filtrado")
        return { recommendations: [] }
      }

      // Guardar en DB
      await prisma.userRecommendation.create({
        data: { 
          userId, 
          month, 
          recommendations: validated 
        },
      })

      return { recommendations: validated }

    } catch (err) {
      console.error("Error generando recomendaciones:", err)
      if (err instanceof SyntaxError) {
        console.error("Respuesta que causó error:", 
          completion?.choices[0]?.message?.content
        )
      }
      return { recommendations: [] }
    }
  })
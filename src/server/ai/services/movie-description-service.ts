// SERVICIO PARA GENERACIÓN DE DESCRIPCIONES PERSONALIZADAS
// Responsable únicamente de generar descripciones narrativas basadas en personalidad

import { createAICompletion } from "../completions"
import { MOVIE_DESCRIPTION_PROMPT } from "../prompts/movie-description"
import { SYSTEM_MESSAGES } from "../prompts/system-messages"

export interface MovieDescriptionParams {
  movieTitles: string[]
  personality: string
  customPrompt?: string | null
}

export interface MovieWithDescription {
  title: string
  description: string
}

export async function generateMovieDescriptions({
  movieTitles,
  personality,
  customPrompt
}: MovieDescriptionParams): Promise<MovieWithDescription[]> {

  // Preparar el prompt con los títulos de películas
  const prompt = MOVIE_DESCRIPTION_PROMPT
    .replace("{movieTitles}", movieTitles.map((title) => `- ${title}`).join("\n"))

  // Determinar el mensaje de sistema basado en personalidad
  let systemMessage: string
  if (customPrompt && customPrompt.trim()) {
    systemMessage = SYSTEM_MESSAGES.CUSTOM(customPrompt.trim())
  } else {
    systemMessage = SYSTEM_MESSAGES[personality as keyof typeof SYSTEM_MESSAGES] || SYSTEM_MESSAGES.CONCISE
  }

  try {
    const completion = await createAICompletion({
      systemMessage,
      userPrompt: prompt,
      maxTokens: 1200,
      temperature: 0.8, // Más creativo para descripciones
      model: "models/gemini-2.5-flash-lite"
    })

    const raw = completion

    // Parsear y validar respuesta
    const cleaned = raw.trim()
      .replace(/```json\n?/g, "")
      .replace(/```\n?/g, "")

    let parsed
    try {
      parsed = JSON.parse(cleaned)
    } catch (parseError) {
      console.error("❌ JSON parse error in description generation:", parseError)
      return []
    }

    if (!Array.isArray(parsed)) {
      console.error("Description generation response is not an array:", parsed)
      return []
    }

    // Validar y limpiar descripciones
    const moviesWithDescriptions = parsed
      .filter((movie: any) =>
        movie &&
        typeof movie.title === "string" &&
        typeof movie.description === "string" &&
        movie.title.length > 0 &&
        movie.description.length > 0
      )
      .map((movie: any) => ({
        title: movie.title.trim(),
        description: movie.description.trim()
      }))
    return moviesWithDescriptions

  } catch (error) {
    return []
  }
}
// SERVICIO PARA SELECCIÓN DE PELÍCULAS
// Responsable únicamente de seleccionar películas basadas en preferencias del usuario

import { createAICompletion } from "../completions"
import { MOVIE_SELECTION_PROMPT } from "../prompts/movie-selection"
import { SYSTEM_MESSAGES } from "../prompts/system-messages"

export interface MovieSelectionParams {
  userId: string
  preferences: any
  likedMovies: string[]
  dislikedMovies: string[]
  interestedMovies: string[]
  notInterestedMovies: string[]
  excludedTitles: string[]
  count: number
}

export interface SelectedMovie {
  title: string
  year: number
}

export async function selectMoviesForUser({
  userId,
  preferences,
  likedMovies,
  dislikedMovies,
  interestedMovies,
  notInterestedMovies,
  excludedTitles,
  count
}: MovieSelectionParams): Promise<SelectedMovie[]> {
  // Preparar el prompt con los datos del usuario
  const prompt = MOVIE_SELECTION_PROMPT
    .replace("{excludedTitles}", excludedTitles.join(", "))
    .replace("{likedMovies}", likedMovies.map((movie) => `- ${movie}`).join("\n"))
    .replace("{dislikedMovies}", dislikedMovies.length > 0 ? dislikedMovies.map((movie) => `- ${movie}`).join("\n") : "- Ninguna")
    .replace("{interestedMovies}", interestedMovies.map((movie) => `- ${movie}`).join("\n"))
    .replace("{notInterestedMovies}", notInterestedMovies.map((movie) => `- ${movie}`).join("\n"))
    .replace("{favoriteGenres}", preferences.favoriteGenres.join(", "))

  try {
    const completion = await createAICompletion({
      systemMessage: SYSTEM_MESSAGES.MOVIE_SELECTION,
      userPrompt: prompt,
      maxTokens: 800,
      temperature: 0.7,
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
      console.error("❌ JSON parse error in movie selection:", parseError)
      return []
    }

    if (!Array.isArray(parsed)) {
      console.error("Movie selection response is not an array:", parsed)
      return []
    }

    // Validar y limpiar títulos de películas
    const selectedMovies = parsed
      .filter((movie: any) => movie && typeof movie.title === "string" && movie.title.length > 0)
      .map((movie: any) => ({
        title: movie.title.trim(),
        year: 2023 // Default, se actualizará con datos de IMDB
      }))
      .slice(0, count)
    return selectedMovies

  } catch (error) {
    console.error("Error in movie selection service:", error)
    return []
  }
}
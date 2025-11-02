// POST - Obtener datos de películas desde IMDB
export async function fetchMovieData(aiRecommendations: Array<{title: string, year: number, poster: string | null, description?: string}>) {
  const movieRecommendations: Array<{title: string, year: number, poster: string | null, description?: string}> = []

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
  return movieRecommendations
}
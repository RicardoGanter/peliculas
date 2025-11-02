import { prisma } from "@/lib/prisma"
import { extractTrailerFromIMDB } from "./trailer-scraper"

/**
 * Background service for extracting and updating movie trailers
 */
export class TrailerExtractionService {
  /**
   * Extract trailer for a specific movie
   */
  static async extractTrailerForMovie(movieId: string): Promise<boolean> {
    try {
      console.log(`🎬 Starting trailer extraction for movie: ${movieId}`)

      // Get movie data
      const movie = await prisma.movie.findUnique({
        where: { id: movieId },
        select: {
          id: true,
          title: true,
          links: true,
          trailerUrl: true
        }
      })

      if (!movie) {
        console.log(`❌ Movie not found: ${movieId}`)
        return false
      }

      // Skip if trailer already exists
      if (movie.trailerUrl) {
        console.log(`⏭️ Trailer already exists for movie: ${movie.title}`)
        return true
      }

      // Find IMDB URL from links
      const imdbLink = movie.links.find((link: string) => link.includes("imdb.com/title/"))
      if (!imdbLink) {
        console.log(`❌ No IMDB link found for movie: ${movie.title}`)
        return false
      }

      // Use the full IMDB URL directly instead of extracting ID
      const imdbUrl = imdbLink
      console.log(`🎯 Extracting trailer for IMDB URL: ${imdbUrl}`)

      // Extract trailer using the full IMDB URL
      const result = await extractTrailerFromIMDB(imdbUrl)

      if (result.success && result.trailerUrl) {
        // Update movie with trailer URL
        await prisma.movie.update({
          where: { id: movieId },
          data: { trailerUrl: result.trailerUrl }
        })

        console.log(`✅ Successfully updated trailer for movie: ${movie.title}`)
        return true
      } else {
        console.log(`❌ Failed to extract trailer for movie: ${movie.title} - ${result.error}`)
        return false
      }

    } catch (error) {
      console.error(`❌ Error extracting trailer for movie ${movieId}:`, error)
      return false
    }
  }

  /**
   * Extract trailers for multiple movies (batch processing)
   */
  static async extractTrailersForMovies(movieIds: string[]): Promise<{ success: number; failed: number }> {
    let success = 0
    let failed = 0

    console.log(`🎬 Starting batch trailer extraction for ${movieIds.length} movies`)

    for (const movieId of movieIds) {
      const result = await this.extractTrailerForMovie(movieId)
      if (result) {
        success++
      } else {
        failed++
      }

      // Add delay between requests to avoid rate limiting
      await new Promise((resolve) => setTimeout(resolve, 2000))
    }

    console.log(`📊 Batch extraction completed: ${success} success, ${failed} failed`)
    return { success, failed }
  }

  /**
   * Extract trailers for movies that don"t have them yet
   */
  static async extractMissingTrailers(limit: number = 10): Promise<{ success: number; failed: number }> {
    try {
      console.log(`🎬 Finding movies without trailers (limit: ${limit})`)

      const moviesWithoutTrailers = await prisma.movie.findMany({
        where: {
          trailerUrl: null,
          links: {
            some: {
              contains: "imdb.com/title/"
            }
          }
        },
        select: { id: true },
        take: limit
      })

      const movieIds = moviesWithoutTrailers.map((movie) => movie.id)

      if (movieIds.length === 0) {
        console.log("ℹ️ No movies found that need trailer extraction")
        return { success: 0, failed: 0 }
      }

      console.log(`🎯 Found ${movieIds.length} movies to process`)
      return await this.extractTrailersForMovies(movieIds)

    } catch (error) {
      console.error("❌ Error in extractMissingTrailers:", error)
      return { success: 0, failed: 1 }
    }
  }

  /**
   * Queue trailer extraction for a newly created movie
   * This can be called asynchronously after movie creation
   */
  static async queueTrailerExtraction(movieId: string): Promise<boolean> {
    // For now, we"ll extract immediately
    // In production, you might want to use a job queue like Bull or similar
    console.log(`🎬 Starting trailer extraction for movie: ${movieId}`)
    const success = await this.extractTrailerForMovie(movieId)
    if (success) {
      console.log(`✅ Trailer extraction completed for movie: ${movieId}`)
    } else {
      console.log(`❌ Trailer extraction failed for movie: ${movieId}`)
    }
    return success
  }
}
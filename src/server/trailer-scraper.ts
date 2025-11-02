import axios from "axios"
import * as cheerio from "cheerio"

export interface TrailerResult {
  success: boolean
  trailerUrl?: string
  error?: string
}

/**
 * Extracts trailer video URL from IMDB movie page
 * @param imdbId - IMDB movie ID (e.g., "tt0111161")
 * @returns Promise<TrailerResult>
 */
export async function extractTrailerFromIMDB(imdbUrlOrId: string): Promise<TrailerResult> {
  try {
    // Step 1: Get the main movie page
    let movieUrl: string
    if (imdbUrlOrId.startsWith("http")) {
      // It"s already a full URL
      movieUrl = imdbUrlOrId
    } else {
      // It"s an IMDB ID
      movieUrl = `https://www.imdb.com/title/${imdbUrlOrId}/`
    }
    const movieResponse = await axios.get(movieUrl, {
      headers: {
        "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/91.0.4472.124 Safari/537.36"
      }
    })

    const $movie = cheerio.load(movieResponse.data)

    // Step 2: Find the trailer link
    // Look for the trailer/video gallery link
    let trailerPageUrl: string | null = null

    // Try multiple selectors for trailer links
    const trailerSelectors = [
      "a[href*='/video/']",
      "a[href*='/trailer']",
      ".ipc-lockup-overlay[href*='/video/']",
      ".hero-media__slate-overlay[href*='/video/']"
    ]

    for (const selector of trailerSelectors) {
      const link = $movie(selector).first()
      if (link.length > 0) {
        const href = link.attr("href")
        if (href) {
          if (href.startsWith("/")) {
            trailerPageUrl = `https://www.imdb.com${href}`
          } else if (href.startsWith("http")) {
            trailerPageUrl = href
          }
          break
        }
      }
    }

    if (!trailerPageUrl) {
      return { success: false, error: "No trailer link found" }
    }
    // Step 3: Get the trailer page
    const trailerResponse = await axios.get(trailerPageUrl, {
      headers: {
        "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/91.0.4472.124 Safari/537.36"
      }
    })

    const $trailer = cheerio.load(trailerResponse.data)

    // Step 4: Extract the video URL from the new IMDB structure
    let videoUrl: string | null = null

    // IMDB now uses a container with id="imdbnext-vp-container"
    // Look for video URLs in script tags or data attributes
    const scripts = $trailer("script").toArray()
    for (const script of scripts) {
      const scriptContent = $trailer(script).html() || ""
      // Look for video URLs in script content
      const videoUrlMatch = scriptContent.match(/"playbackUrl":"([^"]+)"/) ||
                           scriptContent.match(/"url":"([^"]+\.mp4[^"]*)"/) ||
                           scriptContent.match(/"src":"([^"]+\.mp4[^"]*)"/)
      if (videoUrlMatch && videoUrlMatch[1]) {
        videoUrl = videoUrlMatch[1].replace(/\\u0026/g, "&") // Decode HTML entities
        break
      }
    }

    // Also try to find video URLs in data attributes or meta tags
    if (!videoUrl) {
      const metaTags = $trailer("meta[property='og:video'], meta[property='og:video:url']").toArray()
      for (const meta of metaTags) {
        const content = $trailer(meta).attr("content")
        if (content && content.includes(".mp4")) {
          videoUrl = content
          break
        }
      }
    }

    // Try the old selectors as fallback
    if (!videoUrl) {
      const videoSelectors = [
        "video.jw-video source",
        "video source",
        ".jw-video source",
        "video[src]"
      ]

      for (const selector of videoSelectors) {
        const videoElement = $trailer(selector).first()
        if (videoElement.length > 0) {
          videoUrl = videoElement.attr("src") || null
          if (videoUrl) {
            break
          }
        }
      }
    }

    if (!videoUrl) {
      return { success: false, error: "No video URL found" }
    }

    // Validate the URL
    if (!videoUrl.startsWith("http")) {
      return { success: false, error: "Invalid video URL format" }
    }
    return { success: true, trailerUrl: videoUrl }

  } catch (error) {
    return {
      success: false,
      error: error instanceof Error ? error.message : "Unknown error occurred"
    }
  }
}

/**
 * Batch extract trailers for multiple IMDB IDs
 * @param imdbIds - Array of IMDB IDs
 * @returns Promise<TrailerResult[]>
 */
export async function extractMultipleTrailers(imdbIds: string[]): Promise<TrailerResult[]> {
  const results: TrailerResult[] = []

  for (const imdbId of imdbIds) {
    const result = await extractTrailerFromIMDB(imdbId)
    results.push(result)

    // Add delay to avoid rate limiting
    await new Promise((resolve) => setTimeout(resolve, 1000))
  }

  return results
}
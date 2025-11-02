import { selectMoviesWithFastAI, generateDescriptionWithRobustAI } from './completions'
import { MOVIE_SELECTION_PROMPT } from './prompts/movie-selection'
import { MOVIE_DESCRIPTION_PROMPT } from './prompts/movie-description'
import { SYSTEM_MESSAGES } from './prompts/system-messages'

// POST - Generar recomendaciones usando IA
export async function generateAIRecommendations({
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
}): Promise<Array<{title: string, year: number, poster: string | null, description: string}>> {
  console.log('🤖 Generating AI recommendations with two-step AI...')

  try {
    // Always ask for 8 movie titles from fast AI (fixed amount)
    const askForMore = 20

    // PASO 1: IA RÁPIDA - Seleccionar películas candidatas
const selectionPrompt = MOVIE_SELECTION_PROMPT
  .replace('{count}', askForMore.toString())
  .replace('{excludedTitles}', excludedTitles.join(', '))
  .replace('{likedMovies}', likedMovies.map((movie) => `- ${movie}`).join('\n'))
  .replace('{dislikedMovies}', dislikedMovies.length > 0 ? dislikedMovies.map((movie) => `- ${movie}`).join('\n') : '- Ninguna')
  .replace('{interestedMovies}', interestedMovies.map((movie) => `- ${movie}`).join('\n'))
  .replace('{notInterestedMovies}', notInterestedMovies.map((movie) => `- ${movie}`).join('\n'))
  .replace('{favoriteGenres}', preferences.favoriteGenres.join(', '))

const rawMovieTitles = await selectMoviesWithFastAI({
  userPrompt: selectionPrompt
})

// Parsear títulos de películas (volver al parsing manual mejorado)
let candidateTitles: string[] = []
try {
  console.log('🔍 Raw response from fast AI:', rawMovieTitles)

  // If response is empty or just whitespace, return empty array
  if (!rawMovieTitles || rawMovieTitles.trim().length === 0) {
    console.error('❌ Empty response from AI')
    return []
  }

  let cleaned = rawMovieTitles.trim().replace(/```json\n?/g, '').replace(/```\n?/g, '')

  // Remove any explanatory text that might break JSON parsing
  cleaned = cleaned.replace(/\s*\([^)]*similar[^)]*\)/g, '') // Remove "(similar to...)" comments
  cleaned = cleaned.replace(/\s*\([^)]*evitada[^)]*\)/g, '') // Remove "(evitada...)" comments

  console.log('🧹 Cleaned response:', cleaned)

  // Try parsing as JSON first (for when AI returns proper JSON)
  try {
    const parsed = JSON.parse(cleaned)
    if (Array.isArray(parsed)) {
      candidateTitles = parsed
    } else if (typeof parsed === 'object') {
      // Handle object format from JSON mode
      candidateTitles = Object.values(parsed)
    }
  } catch (jsonError) {
    // Fallback: extract array from text if JSON parsing fails
    const arrayMatch = cleaned.match(/\[[\s\S]*\]/)
    if (arrayMatch) {
      try {
        candidateTitles = JSON.parse(arrayMatch[0])
      } catch (fallbackError) {
        console.error('❌ Fallback parsing also failed:', fallbackError)
        // Last resort: try to extract individual movie titles from text
        const lines = cleaned.split('\n').filter(line => line.trim().length > 0)
        candidateTitles = lines
          .map(line => line.replace(/^[•\-\*\d\.\s]*/, '').trim()) // Remove bullets, numbers, etc.
          .filter(title => title.length > 0 && title.length < 100) // Filter reasonable title lengths
          .slice(0, askForMore) // Limit to requested amount
      }
    } else {
      console.error('❌ No array found in response, trying line-by-line extraction')
      // Last resort: try to extract individual movie titles from text
      const lines = cleaned.split('\n').filter(line => line.trim().length > 0)
      candidateTitles = lines
        .map(line => line.replace(/^[•\-\*\d\.\s]*/, '').trim()) // Remove bullets, numbers, etc.
        .filter(title => title.length > 0 && title.length < 100) // Filter reasonable title lengths
        .slice(0, askForMore) // Limit to requested amount
    }
  }

  console.log('✅ Parsed titles:', candidateTitles)
  if (!Array.isArray(candidateTitles)) candidateTitles = []
} catch (error) {
  console.error('❌ Error parsing movie titles from fast AI:', error)
  console.error('❌ Raw response that failed:', rawMovieTitles)
  return []
}

// Filtrar títulos ya vistos
console.log('🔍 Starting title filtering...')
console.log('📋 Candidate titles:', candidateTitles)
console.log('🚫 Excluded titles:', excludedTitles)

const filteredTitles = candidateTitles
  .filter(title => {
    // Handle both string titles and object titles with 'title' property
    let titleString: string
    if (typeof title === 'string') {
      titleString = title
    } else if (typeof title === 'object' && title && 'title' in title) {
      titleString = (title as any).title
    } else {
      console.log('❌ Filtering out invalid title format:', title)
      return false
    }

    if (!titleString || titleString.trim().length === 0) {
      console.log('❌ Filtering out empty title:', titleString)
      return false
    }

    // Normalize title for better comparison
    const normalizedTitle = titleString.trim().toLowerCase()
      .replace(/^(the|a|an)\s+/i, '') // Remove leading articles
      .replace(/\s*\([^)]*\)\s*$/, '') // Remove year in parentheses at end
      .replace(/[^\w\s]/g, '') // Remove punctuation
      .replace(/\s+/g, ' ') // Normalize spaces
      .trim()

    console.log(`🔄 Normalized "${titleString}" to "${normalizedTitle}"`)

    // Check if this title is in the excluded list with improved matching
    const isExcluded = excludedTitles.some(excluded => {
      const isMatch = areTitlesSimilar(titleString, excluded)
      if (isMatch) {
        console.log(`🚫 Excluding "${titleString}" (normalized: "${normalizedTitle}") - matches excluded title "${excluded}" (normalized: "${normalizeMovieTitle(excluded)}")`)
      }
      return isMatch
    })

    if (isExcluded) {
      return false
    }

    console.log(`✅ Keeping "${titleString}" (normalized: "${normalizedTitle}") - not in excluded list`)
    return true
  })
  .slice(0, count)

if (filteredTitles.length === 0) {
  console.log('❌ No valid movie titles found after filtering')
  return []
}

// PASO 2: Seleccionar películas aleatoriamente de las filtradas y obtener datos de IMDB
const recommendations: Array<{title: string, year: number, poster: string | null, description: string}> = []

// Seleccionar aleatoriamente las películas que necesitamos
const selectedTitles = filteredTitles
  .sort(() => Math.random() - 0.5) // Shuffle array
  .slice(0, count) // Take only what we need

for (const movieTitle of selectedTitles) {
  try {
    // Obtener datos de IMDB
    const response = await fetch(`https://imdb.iamidiotareyoutoo.com/search?q=${encodeURIComponent(movieTitle)}`)
    if (!response.ok) continue

    const data = await response.json()
    const movie = data.description?.[0]
    if (!movie) continue

    const yearMatch = movie['#AKA'].match(/\(([^)]+)\)/)
    const year = yearMatch ? parseInt(yearMatch[1]) : movie['#YEAR']
    const poster = movie['#IMG_POSTER'] || null

    // PASO 3: IA ROBUSTA - Generar descripción con personalidad
    const descriptionPrompt = MOVIE_DESCRIPTION_PROMPT
      .replace('{movieTitle}', movie['#TITLE'])
      .replace('{movieYear}', year.toString())

    const systemMessage = preferences.customPrompt
      ? SYSTEM_MESSAGES.CUSTOM(preferences.customPrompt)
      : (SYSTEM_MESSAGES[preferences.personality as keyof typeof SYSTEM_MESSAGES] as string) || SYSTEM_MESSAGES.CINEPHILE

    const rawDescription = await generateDescriptionWithRobustAI({
      systemMessage,
      userPrompt: descriptionPrompt
    })

    // Parsear respuesta de descripción
    let descriptionData
    try {
      let cleanedDesc = rawDescription.trim().replace(/```json\n?/g, '').replace(/```\n?/g, '')

      // Fix common JSON issues from AI responses
      // Remove trailing commas before closing braces/brackets
      cleanedDesc = cleanedDesc.replace(/,(\s*[}\]])/g, '$1')

      // If the response seems truncated (ends with incomplete text), try to complete it
      if (cleanedDesc.includes('"description": "') && !cleanedDesc.includes('"description": "')) {
        // Find the last complete property and close the JSON
        const lastCompleteQuote = cleanedDesc.lastIndexOf('",')
        if (lastCompleteQuote > 0) {
          cleanedDesc = cleanedDesc.substring(0, lastCompleteQuote + 2) + '}'
        }
      }

      descriptionData = JSON.parse(cleanedDesc)
    } catch (error) {
      console.error('Error parsing description for', movieTitle, error)
      console.error('Raw description response:', rawDescription)

      // Try to extract data manually if JSON parsing fails
      try {
        // More flexible regex to capture description content
        const descMatch = rawDescription.match(/"description"\s*:\s*"([^"]*(?:"[^"]*"[^"]*)*[^"]*)"/)

        if (descMatch && descMatch[1]) {
          descriptionData = {
            description: descMatch[1]
          }
          console.log('✅ Manually extracted description data for', movieTitle)
        } else {
          // Fallback: try to find any text that looks like a description
          const fallbackMatch = rawDescription.match(/(?:description|Description)\s*:\s*([^}]*)/)
          if (fallbackMatch && fallbackMatch[1]) {
            descriptionData = {
              description: fallbackMatch[1].trim()
            }
            console.log('✅ Fallback extracted description data for', movieTitle)
          } else {
            // Last resort: extract from the raw response if it contains description
            const descFallback = rawDescription.match(/"description"\s*:\s*"([^"]*)/)

            if (descFallback) {
              const desc = descFallback[1].replace(/[\s\n]*$/, '') // Remove trailing whitespace/newlines
              descriptionData = {
                description: desc
              }
              console.log('✅ Last resort extracted description data for', movieTitle)
            } else {
              console.error('❌ Could not extract description data manually')
              console.error('Raw response for debugging:', rawDescription)
              continue
            }
          }
        }
      } catch (manualError) {
        console.error('❌ Manual extraction also failed:', manualError)
        continue
      }
    }

    if (!descriptionData.description) {
      console.error('Invalid description data for', movieTitle, descriptionData)
      continue
    }

    // Usar la descripción tal cual viene de la IA (ya incluye el género)
    const combinedTitle = movie['#TITLE']
    const fullDescription = descriptionData.description

    recommendations.push({
      title: combinedTitle,
      year: year,
      poster: poster,
      description: fullDescription
    })

  } catch (error) {
    console.error('Error processing movie:', movieTitle, error)
    continue
  }
}

console.log('✅ Generated', recommendations.length, 'recommendations with two-step AI')
return recommendations
} catch (error) {
  console.error('Error generating AI recommendations:', error)
  return []
}

// Helper function to extract clean movie title from AI responses
function extractCleanMovieTitle(rawTitle: string): string | null {
  // Remove common explanatory text patterns
  let cleanTitle = rawTitle
    .replace(/^(.*?\.\.\.)\s*entonces te recomiendo:\s*/i, '') // "Misery (no, espera... ya la vio) ... Entonces te recomiendo: "
    .replace(/^(.*?)\s*\.\.\.\s*entonces\s+/i, '') // "Misery ... entonces "
    .replace(/^(.*?)\s*\(no,?\s*espera.*?\)\s*/i, '') // "(no, espera... ya la vio)"
    .replace(/^\s*te recomiendo:\s*/i, '') // "te recomiendo: "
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
    .replace(/\s*\.\.\..*$/, '') // Remove everything after "..."
    .replace(/\s*etc\.?.*$/i, '') // Remove "etc."
    .replace(/\s*y otras películas?.*$/i, '') // Remove "y otras películas"
    .trim()

  // If the title is still too long or contains suspicious text, reject it
  if (cleanTitle.length > 100 || cleanTitle.includes('...') || cleanTitle.split(' ').length > 10) {
    return null
  }

  return cleanTitle.length > 0 ? cleanTitle : null
}

// Helper function to normalize movie titles for comparison
function normalizeMovieTitle(title: string): string {
  return title.trim().toLowerCase()
    .replace(/^(the|a|an)\s+/i, '') // Remove leading articles
    .replace(/\s*\([^)]*\)\s*$/, '') // Remove year in parentheses at end
    .replace(/[^\w\s]/g, '') // Remove punctuation
    .replace(/\s+/g, ' ') // Normalize spaces
    .trim()
}

// Helper function to check if two movie titles are similar
function areTitlesSimilar(title1: string, title2: string): boolean {
  const normalized1 = normalizeMovieTitle(title1)
  const normalized2 = normalizeMovieTitle(title2)

  // Exact match after normalization
  if (normalized1 === normalized2) return true

  // For very short titles (1-2 words), require exact match to avoid false positives
  const words1 = normalized1.split(' ')
  const words2 = normalized2.split(' ')

  if (words1.length <= 2 && words2.length <= 2) {
    // Only allow exact match for short titles to prevent "mist" matching "misery"
    return normalized1 === normalized2
  }

  // For longer titles, allow more flexible matching
  // One contains the other (but both must be reasonably long)
  if (normalized1.length > 3 && normalized2.length > 3) {
    if (normalized1.includes(normalized2) || normalized2.includes(normalized1)) return true
  }

  // Simple fuzzy matching (Levenshtein distance approximation) - only for similar length titles
  const longer = normalized1.length > normalized2.length ? normalized1 : normalized2
  const shorter = normalized1.length > normalized2.length ? normalized2 : normalized1
  const lengthDiff = longer.length - shorter.length

  // Don't do fuzzy matching if titles are too different in length
  if (lengthDiff > Math.min(shorter.length * 0.3, 3)) return false

  let distance = 0
  for (let i = 0; i < shorter.length; i++) {
    if (shorter[i] !== longer[i]) distance++
  }

  // More restrictive fuzzy matching
  return distance <= Math.max(1, Math.floor(shorter.length * 0.2))
}
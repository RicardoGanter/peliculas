"use client"

import { useState, useEffect } from "react"
import Image from "next/image"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Progress } from "@/components/ui/progress"
import { Badge } from "@/components/ui/badge"
import { Skeleton } from "@/components/ui/skeleton"
import { Sparkles, Heart, X, ThumbsUp, ThumbsDown, Film, StarIcon, Ban } from "lucide-react"
import { toast } from "sonner"
import { saveAIPreferences } from "@/server/ai/ai-preferences-actions"
import { rateAIMovie } from "@/server/ai/ai-ratings-actions"
import { saveSurveyMovies, getSurveyMovies } from "@/server/ai/ai-recommendations-actions"
import { surveyMovies, genreMoviePool } from "@/data/ai-mockup"
import { useRouter } from "next/navigation"

interface AIUserPreferences {
  id: string
  personality: "CINEPHILE" | "FUNNY" | "CONCISE" | "THRILLING"
  favoriteGenres: string[]
  currentStep?: string | null
}

interface AIMovieRating {
  id: string
  userId: string
  movieTitle: string
  movieYear: number | null
  moviePoster: string | null
  rating: "LIKE" | "DISLIKE" | "NOT_INTERESTED" | "INTERESTED"
  createdAt: Date
}

interface MovieRecommendation {
  title: string
  year: number
  poster: string | null
  description?: string
}

interface AISetupClientProps {
  userId: string
  initialPreferences: AIUserPreferences | null
  initialRatings: AIMovieRating[]
}

type SurveyStep = "personality" | "genres" | "movies-1" | "movies-2" | "movies-3" | "completed"

const PERSONALITIES = [
  {
    id: "CINEPHILE" as const,
    name: "Cinéfilo Apasionado",
    description: "Te cuento todo sobre la película: dirección, cinematografía, simbolismo... ¡Soy un experto!",
    icon: "🎬"
  },
  {
    id: "FUNNY" as const,
    name: "Divertido y Ligero",
    description: "¡Hago recomendaciones con humor! Si te gusta reírte mientras ves películas, soy tu IA.",
    icon: "😂"
  },
  {
    id: "CONCISE" as const,
    name: "Directo al Grano",
    description: "Soy breve y preciso. Te digo lo esencial sin rodeos.",
    icon: "🎯"
  },
  {
    id: "THRILLING" as const,
    name: "Emocionante y Suspenso",
    description: "¡Te mantengo en vilo! Mis recomendaciones están llenas de emoción y misterio.",
    icon: "🎭"
  }
]

const GENRES = [
  "Acción", "Comedia", "Crimen", "Drama", "Terror", "Misterio", "Romance", "Suspenso", "Ciencia Ficción"
]

export const AISetupClient = ({
  userId,
  initialPreferences,
  initialRatings
}: AISetupClientProps) => {
  const router = useRouter()
  const [currentStep, setCurrentStep] = useState<SurveyStep>(
    initialPreferences?.currentStep as SurveyStep || "personality"
  )
  const [selectedPersonality, setSelectedPersonality] = useState<string>("")
  const [selectedGenres, setSelectedGenres] = useState<string[]>([])
  const [currentMovies, setCurrentMovies] = useState<MovieRecommendation[]>([])
  const [isLoading, setIsLoading] = useState(false)
  const [isLoadingMovies, setIsLoadingMovies] = useState(false)
  const [preferences, setPreferences] = useState<AIUserPreferences | null>(initialPreferences)
  const [ratings, setRatings] = useState<AIMovieRating[]>(initialRatings)
  const [pendingRatings, setPendingRatings] = useState<Record<string, "LIKE" | "DISLIKE" | "NOT_INTERESTED" | "INTERESTED">>({})

  // Load movies when step changes or component mounts
  useEffect(() => {
    const loadMoviesOrReset = async () => {
      console.log("loadMoviesOrReset called for step:", currentStep)
      if (["movies-1", "movies-2", "movies-3"].includes(currentStep) && preferences) {
        setIsLoadingMovies(true)
        try {
          const stepKey = currentStep
          const existingMovies = await getSurveyMovies(userId, stepKey)
          console.log("Found existing movies for", currentStep, ":", existingMovies ? "yes" : "no")
          if (existingMovies && existingMovies.length > 0) {
            // Movies exist, load them
            setCurrentMovies(existingMovies)
          } else {
            // No movies found for this step, reset to personality selection
            console.log("No movies found for step", currentStep, ", resetting survey")
            setCurrentStep("personality")
            // Optionally reset preferences to start fresh
            if (preferences) {
              await saveAIPreferences({
                userId,
                personality: preferences.personality,
                favoriteGenres: preferences.favoriteGenres,
                currentStep: "personality"
              })
            }
          }
        } catch (error) {
          console.error("Error loading movies:", error)
        } finally {
          setIsLoadingMovies(false)
        }
      }
    }

    loadMoviesOrReset()
  }, [currentStep, preferences, userId])

  // Simple description generator for survey - no descriptions during survey steps
  const generateSurveyDescription = (title: string, personality?: string): string => {
    // During survey steps, don"t show descriptions to keep it simple
    return ""
  }

  const getProgress = () => {
    switch (currentStep) {
    case "personality": return 20
    case "genres": return 40
    case "movies-1": return 60
    case "movies-2": return 80
    case "movies-3": return 100
    case "completed": return 100
    default: return 0
    }
  }

  const handlePersonalitySelect = async (personality: string) => {
    setSelectedPersonality(personality)
    setIsLoading(true)

    try {
      // Save personality and advance to genres
      const result = await saveAIPreferences({
        userId,
        personality: personality as "CINEPHILE" | "FUNNY" | "CONCISE" | "THRILLING",
        favoriteGenres: [], // Empty for now
        currentStep: "genres"
      })

      if (result?.data?.preferences) {
        setPreferences(result.data.preferences)
        setCurrentStep("genres")
      } else {
        throw new Error("Error guardando personalidad")
      }
    } catch (error) {
      console.error("Error saving personality:", error)
      toast.error("Error configurando personalidad")
    } finally {
      setIsLoading(false)
    }
  }

  const handleGenresSelect = async (genres: string[]) => {
    if (genres.length === 0) {
      toast.error("Selecciona al menos un género")
      return
    }

    setSelectedGenres(genres)
    setIsLoading(true)

    try {
      // Save preferences
      const result = await saveAIPreferences({
        userId,
        personality: selectedPersonality as "CINEPHILE" | "FUNNY" | "CONCISE" | "THRILLING",
        favoriteGenres: genres,
        currentStep: "movies-1"
      })

      if (result?.data?.preferences) {
        setPreferences(result.data.preferences)
        // Get first set of movies
        await loadMoviesForStep("movies-1")
        setCurrentStep("movies-1")
      } else {
        throw new Error("Error guardando preferencias")
      }
    } catch (error) {
      console.error("Error saving preferences:", error)
      toast.error("Error configurando preferencias")
    } finally {
      setIsLoading(false)
    }
  }

  const loadMoviesForStep = async (step: SurveyStep) => {
    console.log("🚀 loadMoviesForStep called with step:", step)
    try {
      console.log("🔍 Loading movies for step:", step)

      // Create step key
      const stepKey = step
      console.log("Step key:", stepKey)

      // First, try to load existing movies for this step from database
      // This handles persistence when user refreshes the page
      const existingMovies = await getSurveyMovies(userId, stepKey)
      if (existingMovies && existingMovies.length > 0) {
        console.log("✅ Found existing movies for step", step, ":", existingMovies.map((m) => m.title))
        setCurrentMovies(existingMovies)
        return
      }

      console.log("🆕 Generating new movies for step:", step)

      // If no existing movies, generate new ones based on previous ratings
      const ratedMovieTitles = ratings.map((r) => r.movieTitle)
      console.log("👎 Rated movies to exclude:", ratedMovieTitles)

      // Also get movies shown in ALL previous survey steps to avoid duplicates
      const allPreviousSteps: SurveyStep[] = []
      if (step === "movies-2") {allPreviousSteps.push("movies-1")}
      if (step === "movies-3") {allPreviousSteps.push("movies-1", "movies-2")}

      const allPreviousMoviesTitles: string[] = []
      for (const prevStep of allPreviousSteps) {
        const prevStepKey = prevStep
        const prevMovies = await getSurveyMovies(userId, prevStepKey)
        if (prevMovies && prevMovies.length > 0) {
          allPreviousMoviesTitles.push(...prevMovies.map((m) => m.title))
        }
      }

      console.log("📋 Previous step movies to exclude:", allPreviousMoviesTitles)

      // Combine all movies to exclude - rated movies + all previously shown movies
      const excludedTitles = [...new Set([...ratedMovieTitles, ...allPreviousMoviesTitles])]
      console.log("🚫 Total excluded titles:", excludedTitles)

      // Use the imported genre movie pool from mockup data
      const genreMovies = { ...genreMoviePool }

      // Deduplicate movies in each genre
      for (const genre in genreMovies) {
        genreMovies[genre] = [...new Set(genreMovies[genre] || [])]
      }

      // Get movies from user"s favorite genres - pick 1-3 random genres, then 1 movie from each
      let selectedMovies: string[] = []

      if (selectedGenres.length > 0) {
        console.log("🎯 Selected genres:", selectedGenres)
        console.log("📚 Available genres in database:", Object.keys(genreMovies))

        if (selectedGenres.length === 1) {
          // If only 1 genre selected, pick 3 movies from that genre
          const genre = selectedGenres[0]
          const genreMoviesList = genreMovies[genre] || []
          const availableInGenre = genreMoviesList.filter((movie) => !excludedTitles.includes(movie))
          console.log("Available movies in", genre, ":", availableInGenre.length)

          // Shuffle and take up to 3
          const shuffled = availableInGenre.sort(() => Math.random() - 0.5)
          selectedMovies = shuffled.slice(0, 3)
          console.log("Selected movies from", genre, ":", selectedMovies)
        } else {
          // Pick 1-3 random genres from selected
          const numGenresToPick = Math.min(3, selectedGenres.length)
          const genresToUse = [...selectedGenres].sort(() => Math.random() - 0.5).slice(0, numGenresToPick)
          console.log("🎲 Picked genres for this step:", genresToUse)

          // For each picked genre, pick 1 random movie
          genresToUse.forEach((genre) => {
            const genreMoviesList = genreMovies[genre] || []
            const availableInGenre = genreMoviesList.filter((movie) => !excludedTitles.includes(movie))
            console.log("Available movies in", genre, ":", availableInGenre.length)

            if (availableInGenre.length > 0) {
              const randomIndex = Math.floor(Math.random() * availableInGenre.length)
              const selectedMovie = availableInGenre[randomIndex]
              console.log("🎲 Selected movie from", genre, ":", selectedMovie)
              selectedMovies.push(selectedMovie)
            } else {
              console.log("❌ No available movies in genre", genre)
            }
          })

          console.log("Selected movies:", selectedMovies)
        }
      } else {
        // If no genres selected, pick randomly from all genres
        const allMovies: string[] = []
        Object.values(genreMovies).forEach((movies) => {
          allMovies.push(...movies)
        })

        const uniqueAllMovies = [...new Set(allMovies)]
        const availableMovies = uniqueAllMovies.filter((movie) => !excludedTitles.includes(movie))

        // Shuffle and take 3
        const shuffled = [...availableMovies].sort(() => Math.random() - 0.5)
        selectedMovies = shuffled.slice(0, 3)
      }

      // If still don"t have 3 movies, add defaults
      if (selectedMovies.length < 3) {
        const defaults = [
          "Oppenheimer", "Barbie", "Dune: Part Two", "Poor Things", "Killers of the Flower Moon",
          "The Holdovers", "Everything Everywhere All at Once", "Past Lives", "The Boy and the Heron",
          "Anatomy of a Fall", "Society of the Snow", "The Zone of Interest", "Perfect Days",
          "The Substance", "Anora", "Wicked", "Challengers", "Civil War", "Love Lies Bleeding"
        ].filter((movie) => !excludedTitles.includes(movie) && !selectedMovies.includes(movie))

        const additionalMovies = defaults.slice(0, 3 - selectedMovies.length)
        selectedMovies.push(...additionalMovies)
      }

      // Final deduplication
      selectedMovies = [...new Set(selectedMovies)]

      // Fetch movie data from IMDB
      const movieData: MovieRecommendation[] = []

      for (const title of selectedMovies) {
        try {
          const response = await fetch(`https://imdb.iamidiotareyoutoo.com/search?q=${encodeURIComponent(title)}`)
          if (response.ok) {
            const data = await response.json()
            const movie = data.description?.[0]
            if (movie) {
              const yearMatch = movie["#AKA"].match(/\(([^)]+)\)/)
              const year = yearMatch ? parseInt(yearMatch[1]) : movie["#YEAR"]

              movieData.push({
                title: movie["#TITLE"],
                year: year,
                poster: movie["#IMG_POSTER"] || null,
                description: generateSurveyDescription(movie["#TITLE"], preferences?.personality)
              })
            }
          }
        } catch (error) {
          console.error("Error fetching movie", title, ":", error)
        }
      }

      // Fallback if no movies found
      if (movieData.length === 0) {
        movieData.push(
          { title: "Oppenheimer", year: 2023, poster: null, description: generateSurveyDescription("Oppenheimer", preferences?.personality) },
          { title: "Barbie", year: 2023, poster: null, description: generateSurveyDescription("Barbie", preferences?.personality) },
          { title: "Dune: Part Two", year: 2024, poster: null, description: generateSurveyDescription("Dune: Part Two", preferences?.personality) }
        )
      }

      // Save movies to database for persistence
      await saveSurveyMovies(userId, stepKey, movieData)

      setCurrentMovies(movieData)
    } catch (error) {
      console.error("Error loading movies for step:", error)
      // Fallback movies
      setCurrentMovies([
        { title: "Oppenheimer", year: 2023, poster: null, description: generateSurveyDescription("Oppenheimer", preferences?.personality) },
        { title: "Barbie", year: 2023, poster: null, description: generateSurveyDescription("Barbie", preferences?.personality) },
        { title: "Dune: Part Two", year: 2024, poster: null, description: generateSurveyDescription("Dune: Part Two", preferences?.personality) }
      ])
    }
  }

  const handleMovieRating = (movie: MovieRecommendation, rating: "LIKE" | "DISLIKE" | "NOT_INTERESTED" | "INTERESTED") => {
    // Store rating locally only
    setPendingRatings((prev) => ({
      ...prev,
      [movie.title]: rating
    }))
  }

  const savePendingRatings = async () => {
    try {
      // Save all pending ratings at once
      const ratingPromises = Object.entries(pendingRatings).map(async ([movieTitle, rating]) => {
        const movie = currentMovies.find((m) => m.title === movieTitle)
        if (movie) {
          return await rateAIMovie({
            userId,
            movieTitle: movie.title,
            movieYear: movie.year,
            moviePoster: movie.poster || undefined,
            rating: rating as "LIKE" | "DISLIKE" | "NOT_INTERESTED" | "INTERESTED"
          })
        }
      })

      await Promise.all(ratingPromises)

      // Clear pending ratings and update saved ratings
      setPendingRatings({})
      // Refresh ratings from server - in a real app you"d refetch or update local state

      toast.success("Calificaciones guardadas")
    } catch (error) {
      console.error("Error saving ratings:", error)
      toast.error("Error guardando calificaciones")
    }
  }

  if (currentStep === "personality") {
    return (
      <Card className="w-full">
        <CardHeader>
          <div className="flex items-center gap-2 mb-4">
            <Sparkles className="w-6 h-6 text-primary" />
            <CardTitle>Configura tu IA de Recomendaciones</CardTitle>
          </div>
          <Progress value={getProgress()} className="w-full" />
          <p className="text-sm text-muted-foreground mt-2">
            Paso 1 de 5 - Elige cómo quieres que te hable tu IA
          </p>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {PERSONALITIES.map((personality) => (
              <Card
                key={personality.id}
                className={`cursor-pointer transition-all hover:shadow-md ${
                  selectedPersonality === personality.id ? "ring-2 ring-primary" : ""
                }`}
                onClick={() => handlePersonalitySelect(personality.id)}
              >
                <CardContent className="p-6">
                  <div className="text-center">
                    <div className="text-4xl mb-3">{personality.icon}</div>
                    <h3 className="font-semibold mb-2">{personality.name}</h3>
                    <p className="text-sm text-muted-foreground">{personality.description}</p>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </CardContent>
      </Card>
    )
  }

  if (currentStep === "genres") {
    return (
      <Card className="w-full">
        <CardHeader>
          <div className="flex items-center gap-2 mb-4">
            <Sparkles className="w-6 h-6 text-primary" />
            <CardTitle>¿Qué géneros te gustan?</CardTitle>
          </div>
          <Progress value={getProgress()} className="w-full" />
          <p className="text-sm text-muted-foreground mt-2">
            Paso 2 de 5 - Selecciona todos los géneros que te interesen
          </p>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-6">
            {GENRES.map((genre) => (
              <Button
                key={genre}
                variant={selectedGenres.includes(genre) ? "default" : "outline"}
                size="sm"
                onClick={() => {
                  setSelectedGenres((prev) =>
                    prev.includes(genre)
                      ? prev.filter((g) => g !== genre)
                      : [...prev, genre]
                  )
                }}
                className="h-auto py-2"
              >
                {genre}
              </Button>
            ))}
          </div>
          <div className="flex justify-between">
            <Button variant="outline" onClick={() => setCurrentStep("personality")}>
              ← Anterior
            </Button>
            <Button
              onClick={() => handleGenresSelect(selectedGenres)}
              disabled={selectedGenres.length === 0 || isLoading}
            >
              {isLoading ? "Configurando..." : "Continuar →"}
            </Button>
          </div>
        </CardContent>
      </Card>
    )
  }

  if (["movies-1", "movies-2", "movies-3"].includes(currentStep)) {
    const stepNumber = currentStep === "movies-1" ? 3 : currentStep === "movies-2" ? 4 : 5
    const ratedCount = Object.keys(pendingRatings).length
    const canContinue = currentMovies.length > 0 && ratedCount === currentMovies.length

    return (
      <div className="w-full">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h1 className="text-2xl font-bold text-secondary-foreground">Califica estas películas</h1>
            <p className="text-sm text-muted-foreground mt-1">
              Paso {stepNumber} de 5 - Tu opinión nos ayuda a mejorar las recomendaciones
            </p>
          </div>
          <Button
            onClick={async () => {
              // Save pending ratings first
              await savePendingRatings()

              // Update current step in database and advance
              let nextStep: SurveyStep = "completed"
              if (currentStep === "movies-1") {
                nextStep = "movies-2"
                console.log("About to generate movies for step:", nextStep)
                await loadMoviesForStep("movies-2")
                console.log("Movies generated for step:", nextStep)
              } else if (currentStep === "movies-2") {
                nextStep = "movies-3"
                console.log("About to generate movies for step:", nextStep)
                await loadMoviesForStep("movies-3")
                console.log("Movies generated for step:", nextStep)
              }

              // Update step in database
              if (preferences) {
                console.log("About to save preferences with currentStep:", nextStep)
                try {
                  await saveAIPreferences({
                    userId,
                    personality: preferences.personality,
                    favoriteGenres: preferences.favoriteGenres,
                    currentStep: nextStep
                  })
                  console.log("Preferences saved")
                } catch (error) {
                  console.error("Error saving preferences:", error)
                  toast.error("Error guardando progreso")
                  return
                }
              }

              setCurrentStep(nextStep)

              // If completed, redirect to main recommendations
              if (nextStep === "completed") {
                router.push("/aplicacion/recomendaciones-ia")
              }
            }}
            disabled={!canContinue}
          >
            {currentStep === "movies-3" ? "Finalizar" : "Siguiente"} →
          </Button>
        </div>

        <Progress value={getProgress()} className="w-full mb-6" />

        <div className="flex flex-wrap justify-center gap-6">
          {isLoadingMovies ? (
            // Loading skeletons
            Array.from({ length: 3 }).map((_, index) => (
              <Card key={`skeleton-${index}`} className="text-center w-64">
                <CardContent className="p-2">
                  <div className="w-40 h-60 mx-auto mb-3 bg-muted rounded-md">
                    <Skeleton className="w-full h-full rounded-md" />
                  </div>
                  <Skeleton className="h-3 w-3/4 mx-auto mb-1" />
                  <Skeleton className="h-3 w-1/2 mx-auto mb-2" />
                  <div className="flex gap-1 justify-center">
                    <Skeleton className="h-8 w-8 rounded" />
                    <Skeleton className="h-8 w-8 rounded" />
                    <Skeleton className="h-8 w-8 rounded" />
                    <Skeleton className="h-8 w-8 rounded" />
                  </div>
                </CardContent>
              </Card>
            ))
          ) : (
            currentMovies.map((movie, index) => {
              const pendingRating = pendingRatings[movie.title]

              return (
                <Card key={index} className="text-center w-48">
                  <CardContent className="p-2">
                    <div className="relative w-40 h-60 mx-auto mb-3 bg-muted rounded-md flex items-center justify-center overflow-hidden">
                      {movie.poster ? (
                        <Image
                          src={movie.poster}
                          alt={movie.title}
                          width={160}
                          height={240}
                          className="w-full h-full object-cover rounded-md"
                          onError={(e) => {
                            e.currentTarget.style.display = "none"
                            e.currentTarget.nextElementSibling?.classList.remove("hidden")
                          }}
                        />
                      ) : null}
                      <Film className="w-6 h-6 text-muted-foreground hidden" />
                      {pendingRating && (
                        <div className={`absolute top-1 right-1 text-xs px-2 py-1 rounded-md font-semibold shadow-sm ${
                          pendingRating === "LIKE" ? "bg-green-600 text-white" :
                            pendingRating === "DISLIKE" ? "bg-red-600 text-white" :
                              pendingRating === "INTERESTED" ? "bg-blue-600 text-white" : "bg-gray-600 text-white"
                        }`}>
                          {pendingRating === "LIKE" ? "Me gustó" :
                            pendingRating === "DISLIKE" ? "No me gustó" :
                              pendingRating === "INTERESTED" ? "Me interesa" : "No me interesa"}
                        </div>
                      )}
                    </div>
                    <h4 className="font-semibold text-xs mb-1 line-clamp-2">{movie.title}</h4>
                    <p className="text-xs text-muted-foreground mb-2">{movie.year}</p>

                    <div className="flex gap-1 justify-center">
                      <Button
                        size="sm"
                        variant={pendingRating === "LIKE" ? "default" : "outline"}
                        className="h-8 w-8 p-0"
                        onClick={() => handleMovieRating(movie, "LIKE")}
                      >
                        <ThumbsUp className="w-4 h-4" />
                      </Button>
                      <Button
                        size="sm"
                        variant={pendingRating === "DISLIKE" ? "default" : "outline"}
                        className="h-8 w-8 p-0"
                        onClick={() => handleMovieRating(movie, "DISLIKE")}
                      >
                        <ThumbsDown className="w-4 h-4" />
                      </Button>
                      <Button
                        size="sm"
                        variant={pendingRating === "INTERESTED" ? "default" : "outline"}
                        className="h-8 w-8 p-0"
                        onClick={() => handleMovieRating(movie, "INTERESTED")}
                      >
                        <StarIcon className="w-4 h-4" />
                      </Button>
                      <Button
                        size="sm"
                        variant={pendingRating === "NOT_INTERESTED" ? "default" : "outline"}
                        className="h-8 w-8 p-0"
                        onClick={() => handleMovieRating(movie, "NOT_INTERESTED")}
                      >
                        <X className="w-4 h-4" />
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              )
            })
          )}
        </div>
      </div>
    )
  }

  if (currentStep === "completed") {
    // Redirect after a short delay to show completion message
    setTimeout(() => {
      router.push("/aplicacion/recomendaciones-ia")
    }, 1000)

    return (
      <Card className="w-full">
        <CardContent className="p-6 text-center">
          <div className="flex flex-col items-center gap-4">
            <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center">
              <svg className="w-6 h-6 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
              </svg>
            </div>
            <div>
              <h3 className="text-lg font-semibold text-green-600">¡Configuración completada!</h3>
              <p className="text-muted-foreground">Redirigiendo a tus recomendaciones...</p>
            </div>
          </div>
        </CardContent>
      </Card>
    )
  }

  // This shouldn"t happen, but just in case
  return (
    <Card className="w-full">
      <CardContent className="p-6">
        <p>Configuración completada. Redirigiendo...</p>
      </CardContent>
    </Card>
  )
}
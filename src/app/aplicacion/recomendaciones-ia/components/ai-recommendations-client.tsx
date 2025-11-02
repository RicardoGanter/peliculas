"use client"

import { useState } from "react"
import Image from "next/image"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { SearchInput } from "@/components/ui/search-input"
import { Sparkles, X, ThumbsUp, ThumbsDown, StarIcon, Film, ChevronUp, Play } from "lucide-react"
import { TrailerDialog } from "@/components/ui/trailer-dialog"
import { toast } from "sonner"
import { useRouter } from "next/navigation"
import { rateAIMovie } from "@/server/ai/ai-ratings-actions"
import { getNewRecommendations } from "@/server/ai/get-new-recommendations"

interface AIMovieRating {
  id: string
  userId: string
  movieTitle: string
  movieYear: number | null
  moviePoster: string | null
  movieTrailerUrl?: string | null
  rating: "LIKE" | "DISLIKE" | "NOT_INTERESTED" | "INTERESTED"
  description?: string | null
  createdAt: Date
}

interface MovieRecommendation {
  title: string
  year: number
  poster: string | null
  trailerUrl?: string | null
  description?: string
}

interface AIDailyUsage {
  id: string
  requests: number
}

interface AIRecommendationsClientProps {
  userId: string
  hasCompletedSetup: boolean
  initialRatings: AIMovieRating[]
  initialDailyUsage: AIDailyUsage | null
  page: number
  count: number
  search?: string
  ratings?: string[]
}

export const AIRecommendationsClient = ({
  userId,
  initialRatings,
  initialDailyUsage,
  page,
  count,
  search = "",
  ratings: ratingFilters = []
}: AIRecommendationsClientProps) => {
  const router = useRouter()
  const [isLoading, setIsLoading] = useState(false)
  const [ratings, setRatings] = useState<AIMovieRating[]>(initialRatings)
  const [dailyUsage, setDailyUsage] = useState<AIDailyUsage | null>(initialDailyUsage)
  const [expandedMovies, setExpandedMovies] = useState<Set<string>>(new Set())

  const toggleExpanded = (movieId: string) => {
    setExpandedMovies((prev) => {
      const newSet = new Set(prev)
      if (newSet.has(movieId)) {
        newSet.delete(movieId)
      } else {
        newSet.add(movieId)
      }
      return newSet
    })
  }

  const getNewRecommendation = async () => {
    if (dailyUsage && dailyUsage.requests >= 5) {
      toast.error("Has alcanzado el límite diario de 5 recomendaciones")
      return
    }

    if (isLoading) {return} // Prevent double clicks

    setIsLoading(true)
    try {
      // Get all rated movies to exclude
      const ratedTitles = ratings.map((r) => r.movieTitle)
      console.log("CLIENT: Sending request with ratedTitles:", ratedTitles)

      const result = await getNewRecommendations({ userId, count: 1, excludedTitles: ratedTitles })
      console.log("CLIENT: Received result:", result)
      console.log("CLIENT: Result.data:", result?.data)
      console.log("CLIENT: Result.data.recommendations:", result?.data?.recommendations)

      if (result?.data?.recommendations && result.data.recommendations.length > 0) {
        // Add new recommendations to local state
        const newRecommendations = result.data.recommendations.map((rec) => ({
          id: `ai-${Date.now()}-${Math.random()}`, // Generate temporary ID
          userId,
          movieTitle: rec.title,
          movieYear: rec.year,
          moviePoster: rec.poster,
          movieTrailerUrl: rec.trailerUrl,
          rating: "INTERESTED" as const,
          description: rec.description,
          createdAt: new Date()
        }))
        setRatings((prev) => [...newRecommendations, ...prev])

        // Update daily usage count locally
        setDailyUsage((prev) => prev ? { ...prev, requests: prev.requests + 1 } : { id: "", requests: 1 })

        toast.success("Nueva recomendación generada")
      } else {
        console.error("No recommendations returned:", result)
        toast.error("No se pudo generar una recomendación")
      }
    } catch (error) {
      console.error("Error getting recommendation:", error)
      toast.error("Error obteniendo recomendación")
    } finally {
      setIsLoading(false)
    }
  }

  // All movies come from ratings table, sort by creation date
  const allMovies = [...ratings]
    .filter((movie) => {
      // Search filter
      if (search && !movie.movieTitle.toLowerCase().includes(search.toLowerCase())) {
        return false
      }

      // Rating filter
      if (ratingFilters.length > 0 && !ratingFilters.includes(movie.rating)) {
        return false
      }

      return true
    })
    .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime())

  // Calculate pagination
  const totalMovies = allMovies.length
  const totalPages = Math.ceil(totalMovies / count)
  const startIndex = (page - 1) * count
  const endIndex = startIndex + count
  const paginatedMovies = allMovies.slice(startIndex, endIndex)

  return (
    <div className="w-full">
      {/* Search and Filters */}
      <div className="mb-6 space-y-4">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold text-secondary-foreground">Tus películas calificadas</h1>
            <p className="text-sm text-muted-foreground">
              Página {page} de {totalPages} • {totalMovies} películas totales
            </p>
          </div>
          <div className="flex items-center gap-4">
            <span className="text-sm text-muted-foreground">
              {dailyUsage?.requests || 0}/5 recomendaciones usadas hoy
            </span>
            <Button
              onClick={getNewRecommendation}
              disabled={isLoading || (dailyUsage?.requests || 0) >= 5}
            >
              <Sparkles className="w-4 h-4 mr-2" />
              {isLoading ? "Generando..." : "Nueva Recomendación"}
            </Button>
          </div>
        </div>

        {/* Search and Rating Filters */}
        <div className="flex flex-col sm:flex-row gap-4">
          <div className="flex-1">
            <SearchInput
              placeholder="Buscar películas..."
              value={search}
              onChange={(value) => {
                const params = new URLSearchParams(window.location.search)
                if (value.trim()) {
                  params.set("search", value.trim())
                } else {
                  params.delete("search")
                }
                window.location.href = `?${params.toString()}`
              }}
            />
          </div>
          <div className="flex gap-2">
            {[
              { value: "LIKE", label: "Me gustó", color: "bg-green-600" },
              { value: "DISLIKE", label: "No me gustó", color: "bg-red-600" },
              { value: "INTERESTED", label: "Me interesa", color: "bg-blue-600" },
              { value: "NOT_INTERESTED", label: "No me interesa", color: "bg-gray-600" }
            ].map(({ value, label, color }) => {
              const isSelected = ratingFilters.includes(value)
              return (
                <Button
                  key={value}
                  variant={isSelected ? "default" : "outline"}
                  size="sm"
                  onClick={() => {
                    const params = new URLSearchParams(window.location.search)
                    const current = params.get("ratings")?.split(",") || []
                    let newRatings: string[]

                    if (isSelected) {
                      newRatings = current.filter((r) => r !== value)
                    } else {
                      newRatings = [...current, value]
                    }

                    if (newRatings.length > 0) {
                      params.set("ratings", newRatings.join(","))
                    } else {
                      params.delete("ratings")
                    }
                    window.location.href = `?${params.toString()}`
                  }}
                  className={isSelected ? color : ""}
                >
                  {label}
                </Button>
              )
            })}
          </div>
        </div>
      </div>


      <div className="flex flex-wrap justify-center gap-8 mb-8">
        {paginatedMovies.map((movie) => {
          const isExpanded = expandedMovies.has(movie.id)
          return (
            <div key={movie.id} className="relative w-full max-w-48">
              <Card className="overflow-hidden pt-0 gap-3 h-[340px] min-w-[192px] px-2 py-2">
                {/* HEADER - IMAGEN GRANDE */}
                <div
                  className={`relative w-full overflow-hidden rounded-t-lg transition-all duration-500 ease-in-out bg-black
                    ${isExpanded ? "h-12" : "h-64"}`}
                >
                  {movie.moviePoster ? (
                    <Image
                      src={movie.moviePoster}
                      alt={movie.movieTitle}
                      fill
                      sizes="192px"
                      className="object-cover"
                      priority
                      quality={70}
                    />
                  ) : (
                    <div className="w-full h-full bg-background flex items-center justify-center">
                      <Film className="w-12 h-12 text-primary" />
                    </div>
                  )}

                  {/* RATING BADGE */}
                  <div className={`absolute top-1 right-1 text-white text-xs px-1.5 py-0.5 rounded font-semibold w-20 text-center ${
                    movie.rating === "LIKE" ? "bg-green-600" :
                      movie.rating === "DISLIKE" ? "bg-red-600" :
                        movie.rating === "INTERESTED" ? "bg-blue-600" : "bg-gray-600"
                  }`}>
                    {movie.rating === "LIKE" ? "Me gustó" :
                      movie.rating === "DISLIKE" ? "No me gustó" :
                        movie.rating === "INTERESTED" ? "Me interesa" : "No me interesa"}
                  </div>

                  {/* TÍTULO + AÑO */}
                  <div className="absolute bottom-0 left-0 right-0 z-10">
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/50 to-transparent" />
                    <div className="relative z-10 p-2">
                      <h4 className="font-semibold text-sm text-white leading-tight line-clamp-2 mb-1">
                        {movie.movieTitle}
                      </h4>
                      <p className="text-xs text-gray-200">{movie.movieYear || "N/A"}</p>
                    </div>
                  </div>
                </div>

                {/* CHEVRON */}
                <div
                  className="absolute left-1/2 bottom-0 transform -translate-x-1/2 z-20 cursor-pointer transition-transform duration-300"
                  onClick={() => toggleExpanded(movie.id)}
                >
                  <ChevronUp
                    className={`w-5 h-5 text-primary transition-transform duration-300 ${
                      isExpanded ? "rotate-180" : "rotate-0"
                    }`}
                  />
                </div>

                <CardContent className={`flex-1 flex flex-col transition-all duration-500 ease-in-out p-3 ${isExpanded ? "pb-2" : "pb-2"}`}>
                  {/* RATING BUTTONS - se mueven hacia arriba cuando expande */}
                  <div className={`flex gap-2 justify-center mb-3 transition-all duration-500 ease-in-out ${
                    isExpanded ? "opacity-0 max-h-0 pointer-events-none" : "opacity-100 max-h-12"
                  }`}>
                    <Button
                      variant={movie.rating === "LIKE" ? "default" : "outline"}
                      className="h-9 w-9 p-0"
                      onClick={async () => {
                        try {
                          await rateAIMovie({
                            userId,
                            movieTitle: movie.movieTitle,
                            movieYear: movie.movieYear || undefined,
                            moviePoster: movie.moviePoster || undefined,
                            rating: "LIKE"
                          })
                          setRatings((prev) => prev.map((r) =>
                            r.movieTitle === movie.movieTitle ? { ...r, rating: "LIKE" } : r
                          ))
                          toast.success("Calificación actualizada")
                        } catch (error) {
                          console.error("Error updating rating:", error)
                          toast.error("Error actualizando calificación")
                        }
                      }}
                    >
                      <ThumbsUp className="w-4 h-4" />
                    </Button>
                    <Button
                      variant={movie.rating === "DISLIKE" ? "default" : "outline"}
                      className="h-9 w-9 p-0"
                      onClick={async () => {
                        try {
                          await rateAIMovie({
                            userId,
                            movieTitle: movie.movieTitle,
                            movieYear: movie.movieYear || undefined,
                            moviePoster: movie.moviePoster || undefined,
                            rating: "DISLIKE"
                          })
                          setRatings((prev) => prev.map((r) =>
                            r.movieTitle === movie.movieTitle ? { ...r, rating: "DISLIKE" } : r
                          ))
                          toast.success("Calificación actualizada")
                        } catch (error) {
                          console.error("Error updating rating:", error)
                          toast.error("Error actualizando calificación")
                        }
                      }}
                    >
                      <ThumbsDown className="w-4 h-4" />
                    </Button>
                    <Button
                      variant={movie.rating === "INTERESTED" ? "default" : "outline"}
                      className="h-9 w-9 p-0"
                      onClick={async () => {
                        try {
                          await rateAIMovie({
                            userId,
                            movieTitle: movie.movieTitle,
                            movieYear: movie.movieYear || undefined,
                            moviePoster: movie.moviePoster || undefined,
                            rating: "INTERESTED"
                          })
                          setRatings((prev) => prev.map((r) =>
                            r.movieTitle === movie.movieTitle ? { ...r, rating: "INTERESTED" } : r
                          ))
                          toast.success("Calificación actualizada")
                        } catch (error) {
                          console.error("Error updating rating:", error)
                          toast.error("Error actualizando calificación")
                        }
                      }}
                    >
                      <StarIcon className="w-4 h-4" />
                    </Button>
                    <Button
                      variant={movie.rating === "NOT_INTERESTED" ? "default" : "outline"}
                      className="h-9 w-9 p-0"
                      onClick={async () => {
                        try {
                          await rateAIMovie({
                            userId,
                            movieTitle: movie.movieTitle,
                            movieYear: movie.movieYear || undefined,
                            moviePoster: movie.moviePoster || undefined,
                            rating: "NOT_INTERESTED"
                          })
                          setRatings((prev) => prev.map((r) =>
                            r.movieTitle === movie.movieTitle ? { ...r, rating: "NOT_INTERESTED" } : r
                          ))
                          toast.success("Calificación actualizada")
                        } catch (error) {
                          console.error("Error updating rating:", error)
                          toast.error("Error actualizando calificación")
                        }
                      }}
                    >
                      <X className="w-4 h-4" />
                    </Button>
                  </div>

                  {/* EXPANDABLE DESCRIPTION */}
                  <div
                    className={`flex-1 overflow-hidden transition-all duration-500 ease-in-out ${
                      isExpanded
                        ? "max-h-[250px] opacity-100"
                        : "max-h-0 opacity-0"
                    }`}
                    style={{
                      transitionProperty: "max-height, opacity",
                      transitionDelay: isExpanded ? "0ms, 0ms" : "0ms, 0ms"
                    }}
                  >
                    <div className={`transition-opacity duration-500 ease-in-out ${
                      isExpanded ? "opacity-100" : "opacity-0"
                    }`}>
                      {movie.description && (
                        <div className="max-h-[230px] overflow-y-auto">
                          <p className="text-xs text-muted-foreground leading-relaxed">
                            {movie.description}
                          </p>
                          {movie.movieTrailerUrl && (
                            <div className="mt-3">
                              <TrailerDialog
                                trailerUrl={movie.movieTrailerUrl}
                                movieTitle={movie.movieTitle}
                              />
                            </div>
                          )}
                        </div>
                      )}
                    </div>
                  </div>

                </CardContent>
              </Card>
            </div>
          )
        })}
      </div>

      {/* Pagination Controls */}
      {totalPages > 1 && (
        <div className="flex items-center justify-center gap-2 mt-8">
          <Button
            variant="outline"
            size="sm"
            onClick={() => {
              const newPage = Math.max(1, page - 1)
              window.location.href = `?page=${newPage}&count=${count}`
            }}
            disabled={page <= 1}
          >
            ← Anterior
          </Button>

          {/* Page numbers */}
          {Array.from({ length: Math.min(5, totalPages) }, (_, i) => {
            const pageNum = Math.max(1, Math.min(totalPages - 4, page - 2)) + i
            if (pageNum > totalPages) {return null}
            return (
              <Button
                key={pageNum}
                variant={pageNum === page ? "default" : "outline"}
                size="sm"
                onClick={() => {
                  window.location.href = `?page=${pageNum}&count=${count}`
                }}
              >
                {pageNum}
              </Button>
            )
          })}

          <Button
            variant="outline"
            size="sm"
            onClick={() => {
              const newPage = Math.min(totalPages, page + 1)
              window.location.href = `?page=${newPage}&count=${count}`
            }}
            disabled={page >= totalPages}
          >
            Siguiente →
          </Button>
        </div>
      )}

      {/* Count selector */}
      <div className="flex items-center justify-center gap-2 mt-4">
        <span className="text-sm text-muted-foreground">Mostrar:</span>
        {[10, 20, 30].map((countOption) => (
          <Button
            key={countOption}
            variant={count === countOption ? "default" : "outline"}
            size="sm"
            onClick={() => {
              window.location.href = `?page=1&count=${countOption}`
            }}
          >
            {countOption}
          </Button>
        ))}
      </div>
    </div>
  )
}
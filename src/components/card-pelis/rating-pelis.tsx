"use client"

import { useState } from "react"
import { Star } from "lucide-react"

interface MovieRating {
  rating: number
}

interface MovieData {
  ratings: MovieRating[]
  _count?: {
    ratings: number
  }
}

interface RatingProps {
  movieData: MovieData
  onRate?: (rating: number) => void
}

export const Rating = ({ movieData, onRate }: RatingProps) => {
  const [userRating, setUserRating] = useState<number | null>(null)
  const [hoveredRating, setHoveredRating] = useState<number | null>(null)
  const [showRating, setShowRating] = useState(false)

  const currentRating = movieData.ratings && movieData.ratings.length > 0
    ? (movieData.ratings.reduce((sum: number, r: MovieRating) => sum + r.rating, 0) / movieData.ratings.length)
    : 0

  const handleRate = (rating: number) => {
    setUserRating(rating)
    setShowRating(false)
    onRate?.(rating)
  }

  const displayRating = userRating || currentRating

  return (
    <div className="space-y-2">
      <div className="flex items-center justify-between">
        <span className="text-sm font-medium">Calificación:</span>
        <div className="flex items-center gap-2">
          <div className="flex items-center gap-1">
            {[1, 2, 3, 4, 5].map((star) => (
              <button
                key={star}
                className="relative"
                onMouseEnter={() => setHoveredRating(star)}
                onMouseLeave={() => setHoveredRating(null)}
                onClick={() => handleRate(star)}
              >
                <Star
                  className={`w-5 h-5 transition-colors ${
                    star <= (hoveredRating || displayRating)
                      ? "fill-yellow-400 text-yellow-400"
                      : "text-gray-300 hover:text-yellow-400"
                  }`}
                />
              </button>
            ))}
          </div>
          <span className="text-sm font-medium">
            {displayRating > 0 ? displayRating.toFixed(1) : "Sin calificar"}
          </span>
        </div>
      </div>
      <div className="text-xs text-muted-foreground">
        {movieData._count?.ratings || 0} calificaciones
      </div>
    </div>
  )
}
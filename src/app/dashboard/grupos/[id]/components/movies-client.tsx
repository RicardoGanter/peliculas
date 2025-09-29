'use client'

import { useState, useMemo, useEffect } from 'react'
import { useSearchParams } from 'next/navigation'

import { MovieCard } from '@/components/card-pelis/card-pelis'

import { MovieFilters } from './movie-filters'

interface Movie {
  id: string;
  title: string;
  description?: string;
  year?: number;
  imageUrl?: string;
  ratings?: { rating: number }[];
  _count?: {
    comments: number;
    ratings: number;
    votes: number;
  };
  comments?: Comment[];
  createdAt?: string;
  votes?: { type: 'LIKE' | 'DISLIKE' }[];
  voteCounts?: { likes: number; dislikes: number };
}

interface MoviesClientProps {
  initialMovies: Movie[]
  groupId: string
  userId: string
}

export const MoviesClient = ({ initialMovies, groupId, userId }: MoviesClientProps) => {
  const [movies] = useState<Movie[]>(initialMovies || [])
  const searchParams = useSearchParams()

  // Get current filters from URL
  const currentFilters = useMemo(() => {
    const search = searchParams.get('search') || ''
    const ratingMin = searchParams.get('ratingMin')
    const ratingMax = searchParams.get('ratingMax')
    const sort = searchParams.get('sort') || 'createdAt'

    return {
      search,
      ratingRange: ratingMin && ratingMax ? {
        min: parseInt(ratingMin),
        max: parseInt(ratingMax)
      } : null,
      sortBy: sort
    }
  }, [searchParams])

  const filteredMovies = useMemo(() => {
    const filtered = movies.filter((movie) => {
      // Search filter
      if (currentFilters.search && !movie.title.toLowerCase().includes(currentFilters.search.toLowerCase())) {
        return false
      }

      // Rating filter
      if (currentFilters.ratingRange) {
        const avgRating = movie.ratings && movie.ratings.length > 0
          ? Math.round(movie.ratings.reduce((sum, r) => sum + r.rating, 0) / movie.ratings.length) // Round to nearest star
          : 0
        if (avgRating < currentFilters.ratingRange.min || avgRating > currentFilters.ratingRange.max) {
          return false
        }
      }

      return true
    })

    // Sort
    filtered.sort((a, b) => {
      switch (currentFilters.sortBy) {
      case 'createdAt':
        return new Date(b.createdAt || 0).getTime() - new Date(a.createdAt || 0).getTime()
      case 'createdAt_asc':
        return new Date(a.createdAt || 0).getTime() - new Date(b.createdAt || 0).getTime()
      case 'title':
        return a.title.localeCompare(b.title)
      case 'title_desc':
        return b.title.localeCompare(a.title)
      default:
        return 0
      }
    })

    return filtered
  }, [movies, currentFilters])

  const handleAddMovie = () => {
    // TODO: Implement add movie functionality
  }

  return (
    <div className="space-y-6">
      <MovieFilters onAddMovie={handleAddMovie} groupId={groupId} />

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 2xl:grid-cols-5 [@media(min-width:1920px)]:grid-cols-6 [@media(min-width:2560px)]:grid-cols-7 [@media(min-width:3200px)]:grid-cols-8 gap-6">
        {filteredMovies.map((movie) => (
          <MovieCard key={movie.id} movie={movie} groupId={groupId} userId={userId} />
        ))}
      </div>

      {filteredMovies.length === 0 && (
        <div className="text-center py-12">
          <p className="text-muted-foreground">
            {movies.length === 0
              ? 'No hay películas en este grupo aún.'
              : 'No se encontraron películas con los filtros aplicados.'
            }
          </p>
        </div>
      )}
    </div>
  )
}
'use client'

import { useState, useMemo, useEffect } from 'react'
import { useSearchParams } from 'next/navigation'

import { MovieCard } from '@/components/card-pelis/card-pelis'

import { MovieFilters } from './movie-filters'

interface Rating {
  rating: number;
  userId: string;
}

interface Comment {
  id: string;
  content: string;
  author: {
    id: string;
    name?: string;
  };
  createdAt: string;
}

interface Movie {
  id: string;
  title: string;
  description?: string;
  year?: number;
  imageUrl?: string;
  links?: string[];
  publisherId: string;
  publisher?: { name?: string | null };
  ratings?: Rating[];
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
    const likesMin = searchParams.get('likesMin')
    const likesMax = searchParams.get('likesMax')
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
      case 'likes_desc':
        return (b.voteCounts?.likes || 0) - (a.voteCounts?.likes || 0)
      case 'likes_asc':
        return (a.voteCounts?.likes || 0) - (b.voteCounts?.likes || 0)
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

      <div className="flex flex-wrap gap-4 justify-start">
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
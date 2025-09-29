'use client'

import { useEffect, useState } from 'react'
import { Check, X, Filter, Search, Plus, Star } from 'lucide-react'
import { useRouter, useSearchParams } from 'next/navigation'

import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Badge } from '@/components/ui/badge'
import { Progress } from '@/components/ui/progress'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
  DropdownMenuSeparator,
} from '@/components/ui/dropdown-menu'

interface MovieFiltersProps {
  onAddMovie: () => void
  groupId?: string
}

const genres = [
  'Action', 'Comedy', 'Drama', 'Horror', 'Sci-Fi',
  'Romance', 'Thriller', 'Animation', 'Documentary'
]

const ratingRanges = [
  { label: '⭐ 1 estrella', min: 1, max: 1 },
  { label: '⭐⭐ 2 estrellas', min: 2, max: 2 },
  { label: '⭐⭐⭐ 3 estrellas', min: 3, max: 3 },
  { label: '⭐⭐⭐⭐ 4 estrellas', min: 4, max: 4 },
  { label: '⭐⭐⭐⭐⭐ 5 estrellas', min: 5, max: 5 }
]

export const MovieFilters = ({ onAddMovie, groupId }: MovieFiltersProps) => {
  const [selectedGenres, setSelectedGenres] = useState<string[]>([])
  const [selectedRatingRange, setSelectedRatingRange] = useState<{ min: number; max: number } | null>(null)
  const [debouncedSearch, setDebouncedSearch] = useState<string>()
  const [searchTerm, setSearchTerm] = useState('')
  const [sortBy, setSortBy] = useState('createdAt')

  const router = useRouter()
  const searchParams = useSearchParams()

  // Initialize from URL params
  useEffect(() => {
    const genresFromUrl = searchParams.get('genres')?.split(',') || []
    const ratingMin = searchParams.get('ratingMin')
    const ratingMax = searchParams.get('ratingMax')
    const searchFromUrl = searchParams.get('search') || ''
    const sortFromUrl = searchParams.get('sort') || 'createdAt'

    setSelectedGenres(genresFromUrl)
    setSearchTerm(searchFromUrl)
    setSortBy(sortFromUrl)

    if (ratingMin && ratingMax) {
      setSelectedRatingRange({
        min: parseInt(ratingMin),
        max: parseInt(ratingMax)
      })
    }
  }, [])

  // Debounced search
  useEffect(() => {
    const handler = setTimeout(() => {
      setDebouncedSearch(searchTerm)
    }, 500) // 500ms debounce as requested
    return () => clearTimeout(handler)
  }, [searchTerm])

  // Update URL when filters change
  useEffect(() => {
    const params = new URLSearchParams()

    if (debouncedSearch) {params.set('search', debouncedSearch)}
    if (selectedGenres.length > 0) {params.set('genres', selectedGenres.join(','))}
    if (selectedRatingRange) {
      params.set('ratingMin', selectedRatingRange.min.toString())
      params.set('ratingMax', selectedRatingRange.max.toString())
    }
    if (sortBy !== 'createdAt') {params.set('sort', sortBy)}

    router.push(`?${params.toString()}`)
  }, [debouncedSearch, selectedGenres, selectedRatingRange, sortBy])

  const toggleGenre = (genre: string) => {
    setSelectedGenres((prev) =>
      prev.includes(genre)
        ? prev.filter((g) => g !== genre)
        : [...prev, genre]
    )
  }

  const removeGenre = (genre: string) => {
    setSelectedGenres((prev) => prev.filter((g) => g !== genre))
  }

  const selectRatingRange = (range: { min: number; max: number }) => {
    setSelectedRatingRange(range)
  }

  const clearRatingRange = () => {
    setSelectedRatingRange(null)
  }

  const clearAllFilters = () => {
    setSelectedGenres([])
    setSelectedRatingRange(null)
    setSearchTerm('')
    setSortBy('createdAt')
  }

  return (
    <div className="space-y-4">
      {/* Search bar and main filters */}
      <div className="flex flex-wrap gap-4 items-center">
        <div className="max-w-md w-full min-w-[200px]">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            <Input
              placeholder="Buscar películas..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10"
            />
          </div>
        </div>

        {/* Genre filter */}
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="outline" className="flex items-center gap-2">
              <Filter className="w-4 h-4" />
              Géneros {selectedGenres.length > 0 && `(${selectedGenres.length})`}
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent className="w-56">
            {genres.map((genre) => (
              <DropdownMenuItem
                key={genre}
                onClick={() => toggleGenre(genre)}
                className="flex items-center justify-between cursor-pointer"
              >
                <span>{genre}</span>
                {selectedGenres.includes(genre) && (
                  <Check className="h-4 w-4" />
                )}
              </DropdownMenuItem>
            ))}
          </DropdownMenuContent>
        </DropdownMenu>

        {/* Rating filter with progress bar */}
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="outline" className="flex items-center gap-2">
              <Star className="w-4 h-4" />
              Puntuación {selectedRatingRange && `(${selectedRatingRange.min} ⭐)`}
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent className="w-64">
            <div className="p-3 space-y-3">
              <div className="text-sm font-medium">Rango de puntuación</div>
              {ratingRanges.map((range) => (
                <div
                  key={range.label}
                  onClick={() => selectRatingRange(range)}
                  className="flex items-center justify-between cursor-pointer p-2 rounded hover:bg-accent"
                >
                  <span className="text-sm">{range.label}</span>
                  <div className="flex items-center gap-2">
                    <Progress value={(range.max / 100) * 100} className="w-16 h-2" />
                    {selectedRatingRange?.min === range.min && selectedRatingRange?.max === range.max && (
                      <Check className="h-4 w-4" />
                    )}
                  </div>
                </div>
              ))}
              <DropdownMenuSeparator />
              <DropdownMenuItem
                onClick={clearRatingRange}
                className="flex items-center justify-between cursor-pointer"
              >
                <span>Limpiar filtro</span>
                {!selectedRatingRange && <Check className="h-4 w-4" />}
              </DropdownMenuItem>
            </div>
          </DropdownMenuContent>
        </DropdownMenu>

        {/* Sort options */}
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="outline">
              Ordenar
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent>
            <DropdownMenuItem onClick={() => setSortBy('createdAt')}>
              Más recientes {sortBy === 'createdAt' && <Check className="h-4 w-4 ml-auto" />}
            </DropdownMenuItem>
            <DropdownMenuItem onClick={() => setSortBy('createdAt_asc')}>
              Más antiguos {sortBy === 'createdAt_asc' && <Check className="h-4 w-4 ml-auto" />}
            </DropdownMenuItem>
            <DropdownMenuItem onClick={() => setSortBy('title')}>
              Título A-Z {sortBy === 'title' && <Check className="h-4 w-4 ml-auto" />}
            </DropdownMenuItem>
            <DropdownMenuItem onClick={() => setSortBy('title_desc')}>
              Título Z-A {sortBy === 'title_desc' && <Check className="h-4 w-4 ml-auto" />}
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>

        {/* Add movie button */}
        <Button onClick={() => {
          if (groupId) {
            router.push(`/dashboard/grupos/${groupId}/agregar-pelicula`)
          } else {
            router.push('/dashboard/grupos/agregar-pelicula')
          }
        }} className="flex items-center gap-2">
          <Plus className="w-4 h-4" />
          Agregar Película
        </Button>

        {/* Clear all button */}
        {(selectedGenres.length > 0 || selectedRatingRange || searchTerm || sortBy !== 'createdAt') && (
          <Button variant="outline" onClick={clearAllFilters}>
            Limpiar todo
          </Button>
        )}
      </div>

      {/* Selected filters badges */}
      {(selectedGenres.length > 0 || selectedRatingRange) && (
        <div className="flex flex-wrap gap-2">
          {selectedGenres.map((genre) => (
            <Badge
              key={genre}
              variant="secondary"
              className="flex items-center gap-1 cursor-pointer hover:bg-destructive/20"
              onClick={() => removeGenre(genre)}
            >
              {genre}
              <X className="h-3 w-3 hover:text-red-500" />
            </Badge>
          ))}

          {selectedRatingRange && (
            <Badge
              variant="secondary"
              className="flex items-center gap-1 cursor-pointer hover:bg-destructive/20"
              onClick={clearRatingRange}
            >
              ⭐ {selectedRatingRange.min} estrella{selectedRatingRange.min !== 1 ? 's' : ''}
              <X className="h-3 w-3 hover:text-red-500" />
            </Badge>
          )}
        </div>
      )}
    </div>
  )
}
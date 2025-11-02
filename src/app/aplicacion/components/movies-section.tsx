"use client"

import { MovieCard } from "@/components/card-pelis/card-pelis"
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel"

interface MovieComment {
  id: string
  content: string
  author: {
    id: string
    name?: string
  }
  createdAt: string
}

interface MovieRating {
  rating: number
  userId: string
}

interface MovieItem {
  id: string
  title: string
  description?: string
  year?: number
  imageUrl?: string
  publisherId: string
  ratings?: MovieRating[]
  _count?: {
    comments: number
    ratings: number
    votes: number
  }
  comments?: MovieComment[]
  createdAt?: string
  votes?: { type: "LIKE" | "DISLIKE" }[]
  voteCounts?: { likes: number; dislikes: number }
  group: {
    id: string
    name: string
  }
}

interface MoviesSectionProps {
  movies: MovieItem[]
  userId: string
}

export const MoviesSection = ({ movies, userId }: MoviesSectionProps) => {
  return (
    <section className="mb-12">
      <h2 className="text-2xl font-semibold mb-6 text-secondary-foreground">Películas Más Comentadas</h2>
      {movies.length > 0 ? (
        <Carousel
          opts={{
            align: "start",
          }}
          className="w-full"
        >
          <CarouselContent>
            {movies.map((movie) => (
              <CarouselItem key={movie.id} className="sm:basis-1/2 lg:basis-1/3 basis-1/1">
                <div className="p-6">
                  <MovieCard
                    movie={movie}
                    groupId={movie.group.id}
                    userId={userId}
                  />
                </div>
              </CarouselItem>
            ))}
          </CarouselContent>
          <CarouselPrevious className="left-2" />
          <CarouselNext className="right-2" />
        </Carousel>
      ) : (
        <div className="text-center py-12">
          <p className="text-muted-foreground">
            No hay películas comentadas en tus grupos aún.
          </p>
        </div>
      )}
    </section>
  )
}
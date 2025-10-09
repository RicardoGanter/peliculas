'use client'

import { CommentCard } from '@/components/card-pelis/comment-card'
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from '@/components/ui/carousel'

interface CommentAuthor {
  id: string
  name?: string
  image?: string
}
interface CommentMovieGroup {
  id: string
  name: string
}
interface CommentMovie {
  id: string
  title: string
  group: CommentMovieGroup
}
interface CommentItem {
  id: string
  content: string
  likes: number
  dislikes: number
  createdAt: string
  author: CommentAuthor
  movie: CommentMovie
  votes?: { type: 'LIKE' | 'DISLIKE' }[]
  voteCounts?: { likes: number; dislikes: number }
}

interface WorstCommentsSectionProps {
  comments: CommentItem[]
  userId: string
}

export const WorstCommentsSection = ({ comments, userId }: WorstCommentsSectionProps) => {
  return (
    <section className="mb-12">
      <h2 className="text-2xl font-semibold mb-6 text-secondary-foreground">Peores Comentarios de la Semana</h2>
      {comments.length > 0 ? (
        <Carousel
          opts={{
            align: 'start',
          }}
          className="w-full"
        >
          <CarouselContent>
            {comments.map((comment) => (
              <CarouselItem key={comment.id} className="basis-[60%] sm:basis-1/2 md:basis-1/3 lg:basis-1/4 xl:basis-1/5">
                <div className="p-1">
                  <CommentCard
                    comment={comment}
                    groupId={comment.movie.group.id}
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
            No hay comentarios con dislikes esta semana.
          </p>
        </div>
      )}
    </section>
  )
}
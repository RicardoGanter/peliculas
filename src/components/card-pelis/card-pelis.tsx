'use client'

import { useState, useTransition, useEffect } from 'react'
import { Star, Film, ChevronUp } from 'lucide-react'
import { ThumbsUp, ThumbsDown  } from 'lucide-react'
import { toast } from 'sonner'

import { Card, CardContent } from '@/components/ui/card'
import { rateMovieAction } from '@/server/pelis/rate-movie'
import { voteMovieAction } from '@/server/pelis/vote-movie'
import { getTopCommentAction } from '@/server/pelis/get-comments'

import { renderWatchButton } from './dropdown-pelis'
import { Comments } from './comment-pelis'
import { Descripción } from './description-pelis'
import { UserPelis } from './user-pelis'
import { Button } from '../ui/button'

interface Comment {
  id: string;
  content: string;
  author: {
    id: string;
    name?: string;
  };
  createdAt: string;
}

interface Rating {
  rating: number;
  userId: string;
}

interface Movie {
  id: string;
  title: string;
  description?: string;
  year?: number;
  imageUrl?: string;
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

export const MovieCard = ({ movie, groupId, userId }: { movie: Movie; groupId?: string; userId?: string }) => {
  const [isExpanded, setIsExpanded] = useState(false)
  const [commentsOpen, setCommentsOpen] = useState(false)
  const [ratingHovered, setRatingHovered] = useState(false)
  const [userRating, setUserRating] = useState<number | null>(null)
  const [hoveredStar, setHoveredStar] = useState<number | null>(null)
  const [isRatingLoading, setIsRatingLoading] = useState(false)
  const [userVote, setUserVote] = useState<'LIKE' | 'DISLIKE' | null>(null)
  const [voteCounts, setVoteCounts] = useState({ likes: 0, dislikes: 0 })
  const [isVoteLoading, setIsVoteLoading] = useState(false)
  const [topComment, setTopComment] = useState<Comment | null>(null)
  const [isPending, startTransition] = useTransition()
  const toggle = () => setIsExpanded(!isExpanded)

  // TODO: Cargar top comment cuando se implemente correctamente
  // Por ahora, no cargar dinámicamente para evitar errores de contexto
  // useEffect(() => {
  //   const loadTopComment = async () => {
  //     if (movie._count?.comments && movie._count.comments > 0 && groupId) {
  //       try {
  //         const result = await getTopCommentAction({
  //           movieId: movie.id,
  //           groupId
  //         })
  //         if (result.data?.topComment) {
  //           setTopComment(result.data.topComment)
  //         }
  //       } catch (error) {
  //         console.error('Error loading top comment:', error)
  //       }
  //     }
  //   }

  //   loadTopComment()
  // }, [movie.id, movie._count?.comments, groupId])

  const handleRateMovie = async (rating: number) => {
    if (!groupId) {return}

    setIsRatingLoading(true)
    try {
      const result = await rateMovieAction({
        movieId: movie.id,
        groupId,
        rating
      })

      if (result.data?.success) {
        if (result.data.action === 'removed') {
          setUserRating(null)
          // Actualizar localmente el array de ratings removiendo la calificación del usuario
          if (movie.ratings) {
            const updatedRatings = movie.ratings.filter((r: Rating) => r.userId !== userId)
            movie.ratings = updatedRatings
          }
          toast.success('Calificación eliminada')
        } else if (result.data.rating) {
          setUserRating(result.data.rating)
          // Nota: En una implementación completa, aquí se refrescarían los datos desde el servidor
          // Por ahora, la UI se actualiza correctamente con setUserRating
          toast.success('Calificación guardada exitosamente')
        }
      } else {
        toast.error('Error al guardar la calificación')
      }
    } catch (error) {
      console.error('Error rating movie:', error)
      toast.error('Error al guardar la calificación')
    } finally {
      setIsRatingLoading(false)
    }
  }

  // Calcular calificación promedio y estado del usuario
  useEffect(() => {
    if (movie.ratings && userId) {
      // Filtrar la calificación del usuario actual
      const userRatingObj = movie.ratings.find((r: Rating) => r.userId === userId)
      if (userRatingObj) {
        setUserRating(userRatingObj.rating)
      } else {
        setUserRating(null)
      }
    } else {
      setUserRating(null)
    }
  }, [movie.ratings, userId])

  const currentRating = movie.ratings && movie.ratings.length > 0
    ? (movie.ratings.reduce((sum: number, r: Rating) => sum + r.rating, 0) / movie.ratings.length)
    : 0

  const displayRating = userRating || currentRating

  // Calcular conteos iniciales de votos y estado del usuario
  useEffect(() => {
    if (movie.votes) {
      // Los votos ya están filtrados para el usuario actual en el backend
      const userVote = movie.votes.length > 0 ? movie.votes[0].type : null
      setUserVote(userVote)
    }

    if (movie.voteCounts) {
      // Usar los conteos calculados del backend
      setVoteCounts(movie.voteCounts)
    }
  }, [movie.votes, movie.voteCounts])

  const handleVoteMovie = async (voteType: 'LIKE' | 'DISLIKE') => {
    if (!groupId) {return}

    setIsVoteLoading(true)
    try {
      const result = await voteMovieAction({
        movieId: movie.id,
        groupId,
        voteType
      })

      if (result.data?.success) {
        setVoteCounts(result.data.counts)
        setUserVote(result.data.userVote)
        toast.success(
          result.data.result.action === 'created' ? 'Voto registrado' :
            result.data.result.action === 'removed' ? 'Voto eliminado' :
              'Voto cambiado'
        )
      } else {
        toast.error('Error al registrar el voto')
      }
    } catch (error) {
      console.error('Error voting movie:', error)
      toast.error('Error al registrar el voto')
    } finally {
      setIsVoteLoading(false)
    }
  }

  return (
    <div className="relative max-w-80 mx-auto"><Card className="overflow-hidden  pt-0 gap-3 h-[480px]">

      {/* HEADER */}
      <div
        className={`relative w-full overflow-hidden rounded-t-lg
            transition-[height] duration-600 ease-in-out
            ${isExpanded ? 'h-20' : 'h-90'}`}
      >
        {movie.imageUrl ? (
          <img
            src={movie.imageUrl}
            alt={movie.title}
            className="w-full h-full object-cover opacity-80 blur-[1px]"
          />
        ) : (
          <div className="w-full h-full bg-secondary flex items-center justify-center">
            <Film className="w-16 h-16 text-primary" />
          </div>
        )}
        <div
          className="absolute top-2 right-3 bg-black/70 backdrop-blur-sm px-3 py-1.5 rounded-lg h-7 flex items-center"
          onMouseEnter={() => setRatingHovered(true)}
          onMouseLeave={() => setRatingHovered(false)}
        >
          {ratingHovered ? (
            <div className="flex items-center gap-1">
              {[1, 2, 3, 4, 5].map((star) => (
                <button
                  key={star}
                  className={`transition-all duration-200 cursor-pointer ${
                    userRating && star <= userRating ? 'scale-105' : ''
                  }`}
                  onMouseEnter={() => setHoveredStar(star)}
                  onMouseLeave={() => setHoveredStar(null)}
                  onClick={(e) => {
                    e.stopPropagation()
                    handleRateMovie(star)
                    setRatingHovered(false)
                    setHoveredStar(null)
                  }}
                  disabled={isRatingLoading}
                >
                  <Star
                    className={`w-4 h-4 transition-colors ${
                      star <= (hoveredStar || userRating || 0)
                        ? 'fill-yellow-400 text-yellow-400'
                        : 'text-gray-300'
                    }`}
                  />
                </button>
              ))}
            </div>
          ) : (
            <div className="flex items-center gap-1 cursor-pointer">
              <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
              <span className="text-white font-medium text-sm">
                {displayRating > 0 ? displayRating.toFixed(1) : 'N/A'}
              </span>
            </div>
          )}
        </div>
        {/* TÍTULO + PUBLISHER + LIKE/DISLIKE */}
        <div className="absolute bottom-0 left-0 right-0">
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/50 to-transparent" />
          <div className="relative z-10 p-4 flex justify-between items-start">
            <div>
              <h3 className="text-lg font-bold text-white leading-tight">
                {movie.title}
              </h3>
              <div className="flex items-center gap-3 text-sm text-gray-200 mt-1">
                <span>Usuario</span>
                {/* eslint-disable-next-line @typescript-eslint/no-misused-promises */}
                <button
                  className={`p-1 hover:bg-white/20 rounded transition-colors ${
                    userVote === 'LIKE' ? 'text-primary' : 'text-white hover:text-primary'
                  }`}
                  onClick={() => handleVoteMovie('LIKE')}
                  disabled={isVoteLoading}
                >
                  <ThumbsUp className="w-5 h-5" />
                </button>
                <span className="text-xs">({voteCounts.likes})</span>
                {/* eslint-disable-next-line @typescript-eslint/no-misused-promises */}
                <button
                  className={`p-1 hover:bg-white/20 rounded transition-colors ${
                    userVote === 'DISLIKE' ? 'text-destructive' : 'text-white hover:text-destructive'
                  }`}
                  onClick={() => handleVoteMovie('DISLIKE')}
                  disabled={isVoteLoading}
                >
                  <ThumbsDown className="w-5 h-5" />
                </button>
                <span className="text-xs">({voteCounts.dislikes})</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* CHEVRON siempre abajo */}
      <div
        className="absolute left-1/2 bottom-0 transform -translate-x-1/2 z-20 cursor-pointer transition-transform duration-400"
        onClick={toggle}
      >
        <ChevronUp
          className={`w-6 h-6 text-primary transition-transform ${
            isExpanded ? 'rotate-180' : 'rotate-0'
          }`}
        />
      </div>
      <CardContent className="flex-1 flex flex-col">
        <div className="space-y-2 mb-3">
          {movie.createdAt && (
            <div className="text-sm text-muted-foreground">
              <span className="font-medium text-primary">Publicado:</span> {new Date(movie.createdAt).toLocaleDateString('es-ES', {
                year: 'numeric',
                month: 'short',
                day: 'numeric'
              })}
            </div>
          )}
          {movie.year && (
            <div className="text-sm text-muted-foreground">
              <span className="font-medium text-primary">Año:</span> {movie.year}
            </div>
          )}
            
        </div>
        <div
          className={`flex-1 overflow-hidden transition-all duration-500 ease-in-out
              ${isExpanded ? 'max-h-[500px] opacity-100' : 'max-h-0 opacity-0'}`}
        >
          <div className="pt-2 pb-4 space-y-4">
            <div className="flex flex-col gap-3">
              <div className="flex items-center gap-2 text-xs font-semibold text-muted-foreground">
                <span>Comentarios</span>
                <span className="text-primary">({movie._count?.comments ?? movie.comments?.length ?? 0})</span>
              </div>
              {((movie._count?.comments ?? movie.comments?.length ?? 0) === 0) ? (
                <div className="flex justify-center w-full text-center p-4 bg-secondary rounded-lg">
                  <p className="text-sm ">
                  Aún no hay comentarios. ¡Sé el primero en dar tu opinión!
                  </p>
                </div>
              ) : (
                <div className="max-h-[200px] overflow-y-auto space-y-3">
                  {/* TODO: Mostrar preview del top comment cuando se implemente correctamente */}
                  <div className="text-center text-xs text-muted-foreground py-4">
                    Haz click en `&lsquo;`Comentar`&lsquo;` para ver todos los comentarios
                  </div>
                </div>
              )}
              <Button
                onClick={() => {
                  setCommentsOpen(true)
                  setIsExpanded(true)
                }}
              >
              Comentar
              </Button>
            </div>
            <Comments
              movieData={movie}
              open={commentsOpen}
              onOpenChange={setCommentsOpen}
              movieId={movie.id}
              groupId={groupId}
              userId={userId}
            />
            <Descripción movieData={movie} />
            {renderWatchButton({ movieData: movie })}
          </div>
        </div>
      </CardContent>
    </Card>
    </div>
  )
}
"use client"

import { useState, useTransition, useEffect, useMemo } from "react"
import { useRouter } from "next/navigation"
import Image from "next/image"
import { Star, Film, ChevronUp, X, MessageCircle, Crown, Settings } from "lucide-react"
import { toast } from "sonner"

import { Card, CardContent } from "@/components/ui/card"
import { AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle, AlertDialogTrigger } from "@/components/ui/alert-dialog"
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogFooter } from "@/components/ui/dialog"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { ExternalLink, Play } from "lucide-react"
import { rateMovieAction } from "@/server/pelis/rate-movie"
import { deleteMovieAction } from "@/server/pelis/delete-movie"
import { updateMovieAction } from "@/server/pelis/create-movie"
import { renderWatchButton } from "./dropdown-pelis"
import { Comments } from "./comment-pelis"
import { Descripción } from "./description-pelis"
import { Button } from "../ui/button"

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
  links?: string[];
  trailerUrl?: string | null;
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
}

export const MovieCard = ({ movie, groupId, userId }: { movie: Movie; groupId?: string; userId?: string }) => {
  console.log("🎭 MovieCard render for:", movie.title, "trailerUrl:", movie.trailerUrl)
  const router = useRouter()
  const [isExpanded, setIsExpanded] = useState(false)
  const [commentsOpen, setCommentsOpen] = useState(false)
  const [hasOpenedComments, setHasOpenedComments] = useState(false)
  const [ratingHovered, setRatingHovered] = useState(false)
  const [userRating, setUserRating] = useState<number | null>(null)
  const [hoveredStar, setHoveredStar] = useState<number | null>(null)
  const [isRatingLoading, setIsRatingLoading] = useState(false)
  const [topComment, setTopComment] = useState<Comment | null>(null)
  const [isPending, startTransition] = useTransition()
  const [deleteDialogOpen, setDeleteDialogOpen] = useState(false)
  const [deleteConfirmation, setDeleteConfirmation] = useState("")
  const [isDeleting, setIsDeleting] = useState(false)
  const [editDialogOpen, setEditDialogOpen] = useState(false)
  const [editTitle, setEditTitle] = useState(movie.title)
  const [editDescription, setEditDescription] = useState(movie.description || "")
  const [editYear, setEditYear] = useState(movie.year?.toString() || "")
  const [editImageUrl, setEditImageUrl] = useState(movie.imageUrl || "")
  const [editLinks, setEditLinks] = useState<string[]>(movie.links || [])
  const [isUpdating, setIsUpdating] = useState(false)
  const [imageLoaded, setImageLoaded] = useState(false)
  const [trailerDialogOpen, setTrailerDialogOpen] = useState(false)

  const toggle = () => {
    startTransition(() => {
      setIsExpanded(!isExpanded)
    })
  }

  const handleRateMovie = async (rating: number) => {
    if (!groupId) {
      return
    }

    setIsRatingLoading(true)
    try {
      const result = await rateMovieAction({
        movieId: movie.id,
        groupId,
        rating
      })

      if (result.data?.success) {
        if (result.data.action === "removed") {
          setUserRating(null)
          if (movie.ratings) {
            const updatedRatings = movie.ratings.filter((r: Rating) => r.userId !== userId)
            movie.ratings = updatedRatings
          }
          toast.success("Calificación eliminada")
        } else if (result.data.rating) {
          setUserRating(result.data.rating)
          if (movie.ratings) {
            const existingIndex = movie.ratings.findIndex((r: Rating) => r.userId === userId)
            if (existingIndex >= 0) {
              movie.ratings[existingIndex].rating = result.data.rating
            } else {
              movie.ratings.push({ userId: userId!, rating: result.data.rating })
            }
          }
          toast.success("Calificación guardada exitosamente")
        }
      } else {
        toast.error("Error al guardar la calificación")
      }
    } catch (error) {
      console.error("Error rating movie:", error)
      toast.error("Error al guardar la calificación")
    } finally {
      setIsRatingLoading(false)
    }
  }

  useEffect(() => {
    if (movie.ratings && userId) {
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

  const displayRating = currentRating

  const handleDeleteMovie = async () => {
    if (deleteConfirmation !== movie.title) {
      toast.error("El título no coincide")
      return
    }

    setIsDeleting(true)
    try {
      await deleteMovieAction({
        movieId: movie.id,
        title: movie.title
      })
      toast.success("Película eliminada exitosamente")
      setDeleteDialogOpen(false)
      setDeleteConfirmation("")
      window.location.reload()
    } catch (error) {
      console.error("Error deleting movie:", error)
      toast.error("Error al eliminar la película")
    } finally {
      setIsDeleting(false)
    }
  }

  const handleUpdateMovie = async () => {
    setIsUpdating(true)
    try {
      const formData = new FormData()
      formData.append("movieId", movie.id)
      formData.append("title", editTitle)
      if (editDescription) {
        formData.append("description", editDescription)
      }
      if (editYear) {
        formData.append("year", editYear)
      }
      if (editImageUrl) {
        formData.append("imageUrl", editImageUrl)
      }
      editLinks.forEach((link) => formData.append("links", link))

      await updateMovieAction(formData)
      toast.success("Película actualizada exitosamente")
      setEditDialogOpen(false)
      window.location.reload()
    } catch (error) {
      console.error("Error updating movie:", error)
      toast.error("Error al actualizar la película")
    } finally {
      setIsUpdating(false)
    }
  }

  const addEditLink = () => {
    setEditLinks([...editLinks, ""])
  }

  const removeEditLink = (index: number) => {
    setEditLinks(editLinks.filter((_, i) => i !== index))
  }

  const updateEditLink = (index: number, value: string) => {
    const newLinks = [...editLinks]
    newLinks[index] = value
    setEditLinks(newLinks)
  }

  // Memoizar el componente Comments para evitar re-renders innecesarios
  const MemoizedComments = useMemo(
    () => (
      <Comments
        movieData={movie}
        open={commentsOpen}
        onOpenChange={setCommentsOpen}
        movieId={movie.id}
        groupId={groupId}
        userId={userId}
      />
    ),
    [commentsOpen, movie.id, groupId, userId]
  )

  return (
    <div className="relative w-full max-w-60 2xl:max-w-68">
      <Card className="overflow-hidden pt-0 gap-3 h-[352px] 2xl:h-[400px] min-w-[240px] 2xl:min-w-[280px]">
        {/* HEADER */}
        <div
          className={`relative w-full overflow-hidden rounded-t-lg transition-all duration-500 ease-in-out bg-black
            ${isExpanded ? "h-24" : "h-90"}`}
        >
          {movie.imageUrl ? (
            <>
              {!imageLoaded && (
                <div className="absolute inset-0 bg-secondary/50 animate-pulse" />
              )}
              <Image
                src={movie.imageUrl}
                alt={movie.title}
                fill
                sizes="320px"
                className={`object-cover blur-[1px] transition-opacity duration-300 ${
                  imageLoaded ? "opacity-80" : "opacity-0"
                }`}
                priority
                quality={70}
                onLoad={() => setImageLoaded(true)}
              />
            </>
          ) : (
            <div className="w-full h-full bg-background flex items-center justify-center">
              <Film className="w-16 h-16 text-primary" />
            </div>
          )}
          {userId === movie.publisherId && (
            <div className={`absolute top-2 left-3 flex gap-2 z-10 transition-opacity duration-500 ${isExpanded ? "opacity-0 pointer-events-none" : "opacity-100"}`}>
              <AlertDialog open={deleteDialogOpen} onOpenChange={setDeleteDialogOpen}>
                <AlertDialogTrigger asChild>
                  <Button variant={"destructive"} size={"sm"} className="bg-black/70 backdrop-blur-sm">
                    <X className="w-4 h-4" />
                  </Button>
                </AlertDialogTrigger>
                <AlertDialogContent>
                  <AlertDialogHeader>
                    <AlertDialogTitle>Eliminar Película</AlertDialogTitle>
                    <AlertDialogDescription>
                      ¿Estás seguro que quieres eliminar <span className="text-primary">{movie.title}</span>? Esta acción no se puede deshacer y eliminará todos los comentarios, calificaciones y votos asociados.
                    </AlertDialogDescription>
                  </AlertDialogHeader>
                  <div className="py-4">
                    <label className="text-sm font-medium text-primary">
                      Escribe el título de la película para confirmar:
                    </label>
                    <Input
                      value={deleteConfirmation}
                      onChange={(e) => setDeleteConfirmation(e.target.value)}
                      placeholder={movie.title}
                      className="mt-2"
                    />
                  </div>
                  <AlertDialogFooter>
                    <AlertDialogCancel disabled={isDeleting}>Cancelar</AlertDialogCancel>
                    <AlertDialogAction
                      onClick={handleDeleteMovie}
                      disabled={isDeleting || deleteConfirmation !== movie.title}
                      className="bg-destructive hover:bg-destructive/90"
                    >
                      {isDeleting ? "Eliminando..." : "Eliminar"}
                    </AlertDialogAction>
                  </AlertDialogFooter>
                </AlertDialogContent>
              </AlertDialog>
              <Button variant={"outline"} size={"sm"} onClick={() => setEditDialogOpen(true)} className="bg-black/70 backdrop-blur-sm">
                <Settings className="w-4 h-4" />
              </Button>
            </div>
          )}

          {/* Edit Dialog */}
          <Dialog open={editDialogOpen} onOpenChange={setEditDialogOpen}>
            <DialogContent className="max-w-md">
              <DialogHeader>
                <DialogTitle>Editar Película</DialogTitle>
                <DialogDescription>
                  Modifica los detalles de la película.
                </DialogDescription>
              </DialogHeader>
              <div className="space-y-4">
                <div>
                  <Label>Título</Label>
                  <Input
                    value={editTitle}
                    onChange={(e) => setEditTitle(e.target.value)}
                  />
                </div>
                <div>
                  <Label>Descripción</Label>
                  <Textarea
                    value={editDescription}
                    onChange={(e) => setEditDescription(e.target.value)}
                    rows={3}
                  />
                </div>
                <div>
                  <Label>Año</Label>
                  <Input
                    type="number"
                    value={editYear}
                    onChange={(e) => setEditYear(e.target.value)}
                  />
                </div>
                <div>
                  <Label>URL de Imagen</Label>
                  <Input
                    value={editImageUrl}
                    onChange={(e) => setEditImageUrl(e.target.value)}
                  />
                </div>
                <div>
                  <Label>Enlaces</Label>
                  {editLinks.map((link, index) => (
                    <div key={index} className="flex gap-2 mb-2">
                      <Input
                        placeholder="https://..."
                        value={link}
                        onChange={(e) => updateEditLink(index, e.target.value)}
                      />
                      <Button
                        type="button"
                        variant="outline"
                        size="sm"
                        onClick={() => removeEditLink(index)}
                      >
                        <X className="w-4 h-4" />
                      </Button>
                    </div>
                  ))}
                  <Button type="button" variant="outline" onClick={addEditLink}>
                    Agregar Enlace
                  </Button>
                </div>
              </div>
              <DialogFooter>
                <Button variant="outline" onClick={() => setEditDialogOpen(false)}>
                  Cancelar
                </Button>
                <Button onClick={handleUpdateMovie} disabled={isUpdating}>
                  {isUpdating ? "Actualizando..." : "Actualizar"}
                </Button>
              </DialogFooter>
            </DialogContent>
          </Dialog>
          <div className={`absolute top-2 right-3 z-10 transition-opacity duration-500 ${isExpanded ? "opacity-0 pointer-events-none" : "opacity-100"}`}>
            <div
              className="bg-black/70 backdrop-blur-sm px-3 py-1.5 rounded-lg h-7 flex items-center"
              onMouseEnter={() => setRatingHovered(true)}
              onMouseLeave={() => setRatingHovered(false)}
            >
              {ratingHovered ? (
                <div className="flex items-center gap-1">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <button
                      key={star}
                      className={`transition-all duration-200 cursor-pointer ${
                        userRating && star <= userRating ? "scale-105" : ""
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
                      aria-label={`Calificar con ${star} estrella${star !== 1 ? "s" : ""}`}
                    >
                      <Star
                        className={`w-4 h-4 transition-colors ${
                          star <= (hoveredStar || userRating || 0)
                            ? "fill-yellow-400 text-yellow-400"
                            : "text-gray-300"
                        }`}
                      />
                    </button>
                  ))}
                </div>
              ) : (
                <div className="flex items-center gap-1 cursor-pointer">
                  {userRating && <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />}
                  <span className="text-white font-medium text-sm">
                    {displayRating > 0 ? displayRating.toFixed(1) : "N/A"}
                  </span>
                </div>
              )}
            </div>
          </div>
          {/* TÍTULO + PUBLISHER + LIKE/DISLIKE */}
          <div className={`absolute bottom-0 left-0 right-0 z-10 transition-all duration-500 ${isExpanded ? "bottom-0  top-0 " : "bottom-0"}`}>
            <div className={`absolute inset-0 bg-gradient-to-t ${isExpanded ? "from-black/70 via-black to-black/30" : "from-black/70 via-black to-black/50"} transition-all duration-500`} />
            <div className="relative z-10 p-4 flex justify-between items-start">
              <div>
                <h3 className="text-base font-bold text-white leading-tight">
                  {movie.title}
                </h3>
                <div className="flex items-center gap-3 text-sm text-gray-200 mt-1">
                  {movie.publisherId === userId ? (
                    <div className="flex items-center gap-1">
                      <Crown className="w-4 h-4 text-yellow-400" />
                      <span>Tú</span>
                    </div>
                  ) : (
                    <span>{movie.publisher?.name || "Usuario"}</span>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* CHEVRON siempre abajo */}
        <div
          className="absolute left-1/2 bottom-0 transform -translate-x-1/2 z-20 cursor-pointer transition-transform duration-300"
          onClick={toggle}
        >
          <ChevronUp
            className={`w-6 h-6 text-primary transition-transform duration-300 ${
              isExpanded ? "rotate-180" : "rotate-0"
            }`}
          />
        </div>
        <CardContent className="flex-1 flex flex-col">
          {!isExpanded && (
            <div className="space-y-2 mb-3">
              {movie.createdAt && (
                <div className="text-sm text-muted-foreground">
                  <span className="font-medium text-primary">Publicado:</span> {new Date(movie.createdAt).toLocaleDateString("es-ES", {
                    year: "numeric",
                    month: "short",
                    day: "numeric"
                  })}
                </div>
              )}
              {movie.year && (
                <div className="text-sm text-muted-foreground">
                  <span className="font-medium text-primary">Año:</span> {movie.year}
                </div>
              )}
            </div>
          )}
          <div
            className={`flex-1 overflow-hidden transition-all duration-500 ease-in-out ${
              isExpanded 
                ? "max-h-[500px] opacity-100" 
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
              <Descripción movieData={movie} />
              <div className="pt-2 pb-4 space-y-4">
                <div className="flex flex-col gap-3">
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => {
                      setCommentsOpen(true)
                      setHasOpenedComments(true)
                      setIsExpanded(true)
                    }}
                  >
                    <MessageCircle className="w-3 h-3 mr-1" />
                    Ver comentarios ({movie._count?.comments ?? movie.comments?.length ?? 0})
                  </Button>
                </div>
                
                {renderWatchButton({ movieData: movie })}
                <div className="flex gap-2">
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => setTrailerDialogOpen(true)}
                    className="flex-1"
                  >
                    <Play className="w-3 h-3 mr-1" />
                    Ver Trailer
                  </Button>
                  {movie.links && movie.links.length > 0 && (
                    <Select onValueChange={(value) => window.open(value, "_blank")}>
                      <SelectTrigger className="flex-1 h-8">
                        <ExternalLink className="w-3 h-3" />
                      </SelectTrigger>
                      <SelectContent>
                        {movie.links.map((link, index) => (
                          <SelectItem key={index} value={link}>
                            Enlace {index + 1}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  )}
                </div>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
      {/* Trailer Dialog */}
      <Dialog open={trailerDialogOpen} onOpenChange={setTrailerDialogOpen}>
        <DialogContent className="max-w-4xl max-h-[80vh]">
          <DialogHeader className=" pr-10">
            <DialogTitle>Trailer de {movie.title}</DialogTitle>
            <DialogDescription>
              {movie.year && `Año: ${movie.year}`}
            </DialogDescription>
          </DialogHeader>
          <div className="w-full aspect-video">
            {getTrailerUrl(movie).includes("youtube.com") ? (
              <iframe
                src={getTrailerUrl(movie)}
                title={`Trailer de ${movie.title}`}
                className="w-full h-full rounded-lg"
                allowFullScreen
              />
            ) : getTrailerUrl(movie).includes("imdb-video.media-imdb.com") || getTrailerUrl(movie).includes(".mp4") ? (
              <video
                src={getTrailerUrl(movie)}
                title={`Trailer de ${movie.title}`}
                className="w-full h-full rounded-lg"
                controls
                preload="metadata"
              />
            ) : (
              <div className="w-full h-full bg-muted rounded-lg flex items-center justify-center">
                <div className="text-center p-4">
                  <Play className="w-12 h-12 mx-auto mb-4 text-muted-foreground" />
                  <p className="text-sm text-muted-foreground mb-2">
                    {movie.trailerUrl === "NO_TRAILER_FOUND" ? "Trailer no disponible en IMDB" :
                      movie.trailerUrl === "EXTRACTION_ERROR" ? "Error al extraer trailer" :
                        "Trailer no disponible en este formato"}
                  </p>
                  {movie.links && movie.links.find((link) => link.includes("imdb.com/title/")) && (
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => window.open(movie.links!.find((link) => link.includes("imdb.com/title/")), "_blank")}
                    >
                      Ver en IMDB
                    </Button>
                  )}
                </div>
              </div>
            )}
          </div>
        </DialogContent>
      </Dialog>

      {/* Renderizar Comments solo cuando se ha abierto al menos una vez */}
      {hasOpenedComments && MemoizedComments}
    </div>
  )
}

// Helper function to get trailer URL from IMDB or fallback to YouTube search
function getTrailerUrl(movie: Movie): string {
  console.log("🎬 getTrailerUrl called for movie:", movie.title)
  console.log("🎬 Movie trailerUrl:", movie.trailerUrl)
  console.log("🎬 Movie links:", movie.links)

  // If movie has a direct trailer URL from IMDB extraction, use it
  if (movie.trailerUrl && movie.trailerUrl.startsWith("http") && !movie.trailerUrl.includes("NO_TRAILER_FOUND") && !movie.trailerUrl.includes("EXTRACTION_ERROR")) {
    console.log("✅ Using direct trailer URL:", movie.trailerUrl)
    return movie.trailerUrl
  }

  // If movie has IMDB ID in links, redirect to IMDB page (can"t embed videos)
  if (movie.links) {
    const imdbLink = movie.links?.find((link) => link.includes("imdb.com/title/"))
    if (imdbLink) {
      console.log("📺 Using IMDB page URL:", imdbLink)
      return imdbLink // Return the IMDB page URL for external opening
    }
  }

  // Fallback: YouTube search for movie trailer (can be embedded)
  const searchQuery = `${movie.title} ${movie.year || ""} official trailer`
  console.log("🎥 Using YouTube fallback:", searchQuery)
  return `https://www.youtube.com/embed?listType=search&list=${encodeURIComponent(searchQuery)}`
}

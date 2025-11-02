"use client"

import { useState, useEffect, useCallback } from "react"
import { ThumbsUp, ThumbsDown, Reply, MessageCircle, Send, ChevronDown, ChevronUp } from "lucide-react"
import { toast } from "sonner"
import { useTransition } from "react"

import { createCommentAction } from "@/server/pelis/create-comment"
import { createReplyAction } from "@/server/pelis/create-reply"
import { voteCommentAction } from "@/server/pelis/vote-comment"
import { getCommentsAction } from "@/server/pelis/get-comments"

import { Avatar, AvatarFallback, AvatarImage } from "../ui/avatar"
import { Card, CardContent, CardHeader } from "../ui/card"
import { Textarea } from "../ui/textarea"
import { Button } from "../ui/button"
import { Sheet, SheetContent, SheetHeader, SheetTitle } from "../ui/sheet"

interface Comment {
    id?: string | number
    user: string
    text: string
    avatarUrl?: string
    createdAt?: string
    likes?: number
    dislikes?: number
    voteCounts?: { likes: number; dislikes: number }
    replies?: Comment[]
    userVote?: "like" | "dislike" | null
}

interface CommentItemProps {
   comment: Comment
   onReply: (commentId: string | number, content: string) => void
   onVote: (commentId: string | number, voteType: "like" | "dislike") => void
   level?: number
}

interface MovieData {
  title: string
}

interface CommentsProps {
  movieData: MovieData
  open: boolean
  onOpenChange: (open: boolean) => void
  movieId: string
  groupId?: string
  userId?: string
}

interface ApiComment {
  id: string
  author: { name: string | null; image: string | null }
  content: string
  createdAt: Date
  voteCounts: { likes: number; dislikes: number }
  userVote: "LIKE" | "DISLIKE"
  replies: ApiReply[]
  likes: number
}

interface ApiReply {
  id: string
  author: { name: string | null; image: string | null }
  content: string
  createdAt: Date
  voteCounts: { likes: number; dislikes: number }
  userVote: "LIKE" | "DISLIKE"
  likes: number
}

function CommentItem({ comment, onReply, onVote, level = 0 }: CommentItemProps) {
  const [showReplyForm, setShowReplyForm] = useState(false)
  const [replyContent, setReplyContent] = useState("")
  const [showReplies, setShowReplies] = useState(false)

  const handleReply = () => {
    if (replyContent.trim() && comment.id) {
      onReply(comment.id, replyContent)
      setReplyContent("")
      setShowReplyForm(false)
    }
  }

  const formatDate = (dateString?: string) => {
    if (!dateString) {return "Ahora"}
    const date = new Date(dateString)
    return date.toLocaleDateString("es-ES", {
      year: "numeric",
      month: "short",
      day: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    })
  }

  return (
    <div className={`${level > 0 ? "ml-4 border-l-2 border-purple-500/30 pl-3" : ""}`}>
      <Card className="mb-2 bg-gradient-to-br from-gray-800 to-gray-900 border-gray-700 hover:border-purple-500/50 transition-colors">
        <CardHeader className="pb-2 px-3 pt-1">
          <div className="flex items-start gap-2">
            <Avatar className="w-8 h-8 ring-1 ring-purple-500/30">
              <AvatarImage src={comment.avatarUrl || "/placeholder.svg"} alt={comment.user} />
              <AvatarFallback className="bg-purple-900/50 text-purple-200 text-xs">
                {comment.user.charAt(0)}
              </AvatarFallback>
            </Avatar>
            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-2 mb-0.5">
                <span className="font-semibold text-sm text-purple-300 truncate">{comment.user}</span>
                <span className="text-xs text-gray-500 flex-shrink-0">{formatDate(comment.createdAt)}</span>
                {comment.userVote && (
                  <span className={`text-xs px-2 py-0.5 rounded-full flex-shrink-0 ${
                    comment.userVote === "like"
                      ? "bg-green-900/30 text-green-400"
                      : "bg-red-900/30 text-red-400"
                  }`}>
                    {comment.userVote === "like" ? "Te gusta" : "No te gusta"}
                  </span>
                )}
              </div>
              <p className="text-gray-200 leading-relaxed text-sm break-words">{comment.text}</p>
            </div>
          </div>
        </CardHeader>
        <CardContent className="pt-0 px-3 pb-2">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-1">
              <Button
                variant="ghost"
                size="sm"
                onClick={() => comment.id && onVote(comment.id, "like")}
                className={`flex items-center gap-1 px-2 py-1 h-8 hover:bg-green-900/30 ${
                  comment.userVote === "like" ? "text-green-400 bg-green-900/20" : "text-gray-400 hover:text-green-400"
                }`}
              >
                <ThumbsUp className="w-3 h-3" />
                <span className="text-xs">{comment.voteCounts?.likes || comment.likes || 0}</span>
              </Button>
              <Button
                variant="ghost"
                size="sm"
                onClick={() => comment.id && onVote(comment.id, "dislike")}
                className={`flex items-center gap-1 px-2 py-1 h-8 hover:bg-red-900/30 ${
                  comment.userVote === "dislike" ? "text-red-400 bg-red-900/20" : "text-gray-400 hover:text-red-400"
                }`}
              >
                <ThumbsDown className="w-3 h-3" />
                <span className="text-xs">{comment.voteCounts?.dislikes || comment.dislikes || 0}</span>
              </Button>
              {level === 0 && comment.replies && comment.replies.length > 0 && (
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => {
                    const newShow = !showReplies
                    setShowReplies(newShow)
                    if (newShow) {
                      setShowReplyForm(true)
                    } else {
                      setShowReplyForm(false)
                    }
                  }}
                  className="flex items-center gap-1 px-2 py-1 h-8 text-gray-400 hover:text-gray-300 hover:bg-gray-900/20"
                >
                  {showReplies ? <ChevronUp className="w-3 h-3" /> : <ChevronDown className="w-3 h-3" />}
                  <span className="text-xs">{showReplies ? `Ocultar respuestas ${comment.replies?.length || 0}` : `Ver respuestas ${comment.replies?.length || 0}`}</span>
                </Button>
              )}
            </div>
            {level === 0 && (
              <Button
                variant="ghost"
                size="sm"
                onClick={() => setShowReplyForm(!showReplyForm)}
                className="flex items-center px-2 py-1 h-8 text-purple-400 hover:text-purple-300 hover:bg-purple-900/20"
              >
                <Reply className="w-3 h-3" />
              </Button>
            )}
          </div>

        </CardContent>
      </Card>

      {/* Render replies */}
      {showReplies && comment.replies &&
        comment.replies.map((reply, index) => (
          <CommentItem
            key={reply.id || index}
            comment={reply}
            onReply={onReply}
            onVote={onVote}
            level={level + 1}
          />
        ))}

      {showReplyForm && (
        <div className="mt-2 ml-4 space-y-2">
          <Textarea
            placeholder={`Responde a ${comment.user}...`}
            value={replyContent}
            onChange={(e) => setReplyContent(e.target.value)}
            maxLength={500}
            className="min-h-[60px] max-h-32 bg-gray-700 border-gray-600 text-white placeholder:text-gray-400 focus:border-purple-500 text-sm resize-none overflow-y-auto"
          />
          <div className="flex justify-between items-center">
            <div className="text-xs text-gray-400">
              {replyContent.length}/500
            </div>
            <Button
              onClick={handleReply}
              variant="ghost"
              size="sm"
              disabled={!replyContent.trim()}
            >
              <Send className="w-3 h-3" />
            </Button>
          </div>
        </div>
      )}
    </div>
  )
}

export const Comments = ({ movieData, open, onOpenChange, movieId, groupId, userId }: CommentsProps) => {
  const [comments, setComments] = useState<Comment[]>([])
  const [loading, setLoading] = useState(false)

  const loadComments = useCallback(async () => {
    if (!movieId || !groupId || !userId) {return}

    setLoading(true)
    try {
      const result = await getCommentsAction({
        movieId,
        groupId,
        userId,
        page: 1,
        limit: 50
      })

      if (result.comments) {
        const formattedComments = result.comments.map((comment: ApiComment) => ({
          id: comment.id,
          user: comment.author.name || "Usuario",
          text: comment.content,
          avatarUrl: comment.author.image || undefined,
          createdAt: comment.createdAt.toISOString(),
          likes: comment.likes,
          dislikes: comment.voteCounts.dislikes,
          voteCounts: comment.voteCounts,
          userVote: comment.userVote === "LIKE" ? "like" as const : comment.userVote === "DISLIKE" ? "dislike" as const : null,
          replies: comment.replies.map((reply: ApiReply) => ({
            id: reply.id,
            user: reply.author.name || "Usuario",
            text: reply.content,
            avatarUrl: reply.author.image || undefined,
            createdAt: reply.createdAt.toISOString(),
            likes: reply.likes,
            dislikes: reply.voteCounts.dislikes,
            voteCounts: reply.voteCounts,
            userVote: reply.userVote === "LIKE" ? "like" as const : reply.userVote === "DISLIKE" ? "dislike" as const : null,
            replies: []
          }))
        }))
        setComments(formattedComments as Comment[])
      }
    } catch (error) {
      toast.error("Error al cargar comentarios")
    } finally {
      setLoading(false)
    }
  }, [movieId, groupId, userId])

  // Cargar comentarios cuando se abre el sheet
  useEffect(() => {
    if (open && movieId && groupId && userId) {
      loadComments()
    }
  }, [open, movieId, groupId, userId, loadComments])

  const [newComment, setNewComment] = useState("")
  const [isPending, startTransition] = useTransition()

  const handleAddComment = async () => {
    if (!newComment.trim() || !movieId || !groupId || !userId) {return}
    startTransition(async () => {
      try {
        const result = await createCommentAction({
          movieId,
          groupId,
          userId,
          content: newComment.trim()
        })
        if (result.success) {
          // Recargar todos los comentarios después de crear uno nuevo
          await loadComments()
          setNewComment("")
          toast.success("Comentario agregado")
        }
      } catch (error) {
        toast.error("Error al agregar comentario")
      }
    })
  }

  const handleReply = async (commentId: string | number, content: string) => {
    if (!movieId || !groupId || !userId) {return}

    startTransition(async () => {
      try {
        const result = await createReplyAction({
          commentId: String(commentId),
          movieId,
          groupId,
          userId,
          content: content.trim()
        })

        if (result.success) {
          const newReply: Comment = {
            id: result.reply.id,
            user: result.reply.author?.name || "Usuario",
            text: result.reply.content, // content is already mapped to text
            avatarUrl: undefined,
            createdAt: result.reply.createdAt,
            likes: 0,
            dislikes: 0,
            voteCounts: { likes: 0, dislikes: 0 },
            userVote: null,
            replies: []
          }

          setComments(
            comments.map((comment) => {
              if (comment.id === commentId) {
                return {
                  ...comment,
                  replies: [...(comment.replies || []), newReply],
                }
              }
              return comment
            })
          )
          toast.success("Respuesta agregada")
        }
      } catch (error) {
        toast.error("Error al agregar respuesta")
      }
    })
  }

  const handleVote = async (commentId: string | number, voteType: "like" | "dislike") => {
    if (!movieId || !groupId || !userId) {return}

    startTransition(async () => {
      try {
        const result = await voteCommentAction({
          commentId: String(commentId),
          movieId,
          groupId,
          userId,
          voteType: voteType === "like" ? "LIKE" : "DISLIKE"
        })

        if (result.success) {
          // Actualizar el comentario con los nuevos conteos
          setComments(
            comments.map((comment) => {
              const updateComment = (c: Comment): Comment => {
                if (c.id === commentId) {
                  return {
                    ...c,
                    likes: result.counts.likes,
                    dislikes: result.counts.dislikes,
                    voteCounts: result.counts,
                    userVote: result.userVote === "LIKE" ? "like" :
                      result.userVote === "DISLIKE" ? "dislike" : null,
                  }
                }
                return {
                  ...c,
                  replies: c.replies?.map(updateComment),
                }
              }
              return updateComment(comment)
            })
          )

          toast.success(
            result.action === "created" ? "Voto registrado" :
              result.action === "removed" ? "Voto eliminado" :
                "Voto cambiado"
          )
        }
      } catch (error) {
        toast.error("Error al registrar el voto")
      }
    })
  }

  return (
    <Sheet open={open} onOpenChange={onOpenChange}>
      <SheetContent side="right" >
        <SheetHeader className="px-6 py-4 border-b border-primary">
          <SheetTitle className="text-purple-300">{movieData.title}</SheetTitle>
        </SheetHeader>

        {/* Comments area with visible scrollbar and better space usage */}
        <div className="flex-1 overflow-y-auto px-4 py-3 pb-24 scrollbar-thin scrollbar-thumb-purple-600 scrollbar-track-gray-800">
          {loading ? (
            <div className="flex justify-center items-center h-full">
              <div className="animate-spin rounded-full h-8 w-8 border-2 border-purple-500 border-t-transparent"></div>
            </div>
          ) : comments.length > 0 ? (
            <div className="space-y-2">
              {comments.map((comment) => (
                <CommentItem
                  key={comment.id}
                  comment={comment}
                  onReply={handleReply}
                  onVote={handleVote}
                />
              ))}
            </div>
          ) : (
            <div className="flex flex-col items-center justify-center h-full text-center px-4">
              <MessageCircle className="w-12 h-12 text-purple-400 mb-4" />
              <h3 className="text-lg font-semibold text-gray-200 mb-2">Sé el primero en comentar</h3>
              <p className="text-gray-400 text-sm max-w-sm">
                ¡Comparte tu opinión sobre esta película! Tu comentario puede ayudar a otros usuarios a decidir qué ver.
              </p>
            </div>
          )}
        </div>

        {/* Fixed textarea at bottom - compact design */}
        <div className="border-t border-primary bg-gray-900 p-3">
          <Textarea
            placeholder="¡Comparte tu opinión! 🎬"
            value={newComment}
            onChange={(e) => setNewComment(e.target.value)}
            maxLength={500}
            className="min-h-[80px] max-h-32 mb-2 text-sm resize-none border-primary overflow-y-auto"
          />
          <div className="flex justify-between items-center">
            <div className="text-xs text-gray-400">
              {newComment.length}/500
            </div>
            <Button
              variant="ghost"
              size="sm"
              onClick={handleAddComment}
              disabled={!newComment.trim() || isPending}
            >
              <Send className="w-3 h-3" />
            </Button>
          </div>
        </div>
      </SheetContent>
    </Sheet>
  )
}
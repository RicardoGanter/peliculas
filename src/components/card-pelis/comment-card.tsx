"use client"

import { useState, useEffect } from "react"
import { ThumbsUp, ThumbsDown } from "lucide-react"
import { toast } from "sonner"

import { Card, CardContent, CardHeader } from "@/components/ui/card"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import { voteCommentAction } from "@/server/pelis/vote-comment"

interface Comment {
  id: string
  content: string
  likes: number
  dislikes: number
  createdAt: string
  author: {
    id: string
    name?: string
    image?: string
  }
  movie: {
    id: string
    title: string
    group: {
      id: string
      name: string
    }
  }
  votes?: { type: "LIKE" | "DISLIKE" }[]
  voteCounts?: { likes: number; dislikes: number }
}

export const CommentCard = ({ comment, groupId, userId }: { comment: Comment; groupId?: string; userId?: string }) => {
  const [userVote, setUserVote] = useState<"LIKE" | "DISLIKE" | null>(null)
  const [voteCounts, setVoteCounts] = useState({ likes: 0, dislikes: 0 })
  const [isVoteLoading, setIsVoteLoading] = useState(false)

  const authorInitials = comment.author.name
    ? comment.author.name.split(" ").map((n) => n[0]).join("").toUpperCase()
    : "U"

  // Calcular estado inicial de votos
  useEffect(() => {
    if (comment.votes) {
      const userVote = comment.votes.length > 0 ? comment.votes[0].type : null
      setUserVote(userVote)
    }

    if (comment.voteCounts) {
      setVoteCounts(comment.voteCounts)
    }
  }, [comment.votes, comment.voteCounts])

  const handleVoteComment = async (voteType: "LIKE" | "DISLIKE") => {
    if (!groupId || !userId) {
      return
    }

    setIsVoteLoading(true)
    try {
      const result = await voteCommentAction({
        commentId: comment.id,
        movieId: comment.movie.id,
        groupId,
        userId,
        voteType
      })

      if (result.success) {
        setVoteCounts(result.counts)
        setUserVote(result.userVote)
        toast.success(
          result.action === "created" ? "Voto registrado" :
            result.action === "removed" ? "Voto eliminado" :
              "Voto cambiado"
        )
      } else {
        toast.error("Error al registrar el voto")
      }
    } catch (error) {
      console.error("Error voting comment:", error)
      toast.error("Error al registrar el voto")
    } finally {
      setIsVoteLoading(false)
    }
  }

  return (
    <Card className="hover:shadow-md transition-shadow h-full overflow-hidden w-fit mx-auto">
      <CardHeader className="pb-3">
        <Badge variant="secondary" className="text-xs mb-2 block w-fit">
          {comment.movie.group.name}
        </Badge>
        <div className="flex items-center gap-3">
          <Avatar className="w-10 h-10">
            <AvatarImage src={comment.author.image || undefined} />
            <AvatarFallback>{authorInitials}</AvatarFallback>
          </Avatar>
          <div className="flex-1 min-w-0">
            <span className="font-semibold text-sm truncate block">
              {comment.author.name || "Usuario"}
            </span>
            <p className="text-xs text-muted-foreground truncate">
              Película: {comment.movie.title}
            </p>
          </div>
        </div>
      </CardHeader>
      <CardContent className="pt-0 flex-1 flex flex-col">
        <p className="text-sm leading-relaxed mb-3 line-clamp-3 flex-1">
          {comment.content}
        </p>
        <div className="flex items-center justify-between text-xs text-muted-foreground mt-auto">
          <span>
            {new Date(comment.createdAt).toLocaleDateString("es-ES", {
              month: "short",
              day: "numeric"
            })}
          </span>
          <div className="flex items-center gap-2">
            <button
              className={`p-1 hover:bg-white/20 rounded transition-colors ${
                userVote === "LIKE" ? "text-primary" : "text-white hover:text-primary"
              }`}
              onClick={() => handleVoteComment("LIKE")}
              disabled={isVoteLoading}
            >
              <ThumbsUp className="w-4 h-4" />
            </button>
            <span className="text-xs">({voteCounts.likes})</span>
            <button
              className={`p-1 hover:bg-white/20 rounded transition-colors ${
                userVote === "DISLIKE" ? "text-destructive" : "text-white hover:text-destructive"
              }`}
              onClick={() => handleVoteComment("DISLIKE")}
              disabled={isVoteLoading}
            >
              <ThumbsDown className="w-4 h-4" />
            </button>
            <span className="text-xs">({voteCounts.dislikes})</span>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
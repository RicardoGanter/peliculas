import { useState } from "react"
import { Sheet, SheetContent, SheetTrigger, SheetHeader, SheetTitle } from "../ui/sheet"
import { Button } from "../ui/button"
import { Textarea } from "../ui/textarea"
import { Card, CardContent, CardHeader } from "../ui/card"
import { Avatar, AvatarFallback, AvatarImage } from "../ui/avatar"
import { ThumbsUp, ThumbsDown, Reply, MessageCircle, Send } from "lucide-react"

interface Comment {
  id?: number
  user: string
  text: string
  avatarUrl?: string
  createdAt?: string
  likes?: number
  dislikes?: number
  replies?: Comment[]
  userVote?: "like" | "dislike" | null
}

interface CommentItemProps {
  comment: Comment
  onReply: (commentId: number, content: string) => void
  onVote: (commentId: number, voteType: "like" | "dislike") => void
  level?: number
}

function CommentItem({ comment, onReply, onVote, level = 0 }: CommentItemProps) {
  const [showReplyForm, setShowReplyForm] = useState(false)
  const [replyContent, setReplyContent] = useState("")

  const handleReply = () => {
    if (replyContent.trim() && comment.id) {
      onReply(comment.id, replyContent)
      setReplyContent("")
      setShowReplyForm(false)
    }
  }

  const formatDate = (dateString?: string) => {
    if (!dateString) return "Ahora"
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
    <div className={`${level > 0 ? "ml-6 border-l-2 border-purple-500/30 pl-4" : ""}`}>
      <Card className="mb-4 bg-gradient-to-br  from-gray-800 to-gray-900 border-gray-700 hover:border-purple-500/50 transition-colors">
        <CardHeader className="pb-3">
          <div className="flex items-start gap-3">
            <Avatar className="w-10 h-10 ring-2 ring-purple-500/30">
              <AvatarImage src={comment.avatarUrl || "/placeholder.svg"} alt={comment.user} />
              <AvatarFallback className="bg-purple-900/50 text-purple-200">
                {comment.author.name.charAt(0)}
              </AvatarFallback>
            </Avatar>
            <div className="flex-1">
              <div className="flex items-center gap-2 mb-2">
                <span className="font-semibold text-sm text-purple-300">{comment.user}</span>
                <span className="text-xs text-gray-500">{formatDate(comment.createdAt)}</span>
              </div>
              <p className="text-gray-200 leading-relaxed">{comment.text}</p>
            </div>
          </div>
        </CardHeader>
        <CardContent className="pt-0">
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-2">
              <Button
                variant="ghost"
                size="sm"
                onClick={() => comment.id && onVote(comment.id, "like")}
                className={`flex items-center gap-1 hover:bg-green-900/30 ${
                  comment.userVote === "like" ? "text-green-400 bg-green-900/20" : "text-gray-400 hover:text-green-400"
                }`}
              >
                <ThumbsUp className="w-4 h-4" />
                {comment.likes || 0}
              </Button>
              <Button
                variant="ghost"
                size="sm"
                onClick={() => comment.id && onVote(comment.id, "dislike")}
                className={`flex items-center gap-1 hover:bg-red-900/30 ${
                  comment.userVote === "dislike" ? "text-red-400 bg-red-900/20" : "text-gray-400 hover:text-red-400"
                }`}
              >
                <ThumbsDown className="w-4 h-4" />
                {comment.dislikes || 0}
              </Button>
            </div>
            {level < 2 && (
              <Button
                variant="ghost"
                size="sm"
                onClick={() => setShowReplyForm(!showReplyForm)}
                className="flex items-center gap-1 text-purple-400 hover:text-purple-300 hover:bg-purple-900/20"
              >
                <Reply className="w-4 h-4" />
                Responder
              </Button>
            )}
          </div>

          {showReplyForm && (
            <div className="mt-4 space-y-3">
              <Textarea
                placeholder="Escribe tu respuesta..."
                value={replyContent}
                onChange={(e) => setReplyContent(e.target.value)}
                className="min-h-[80px] bg-gray-700 border-gray-600 text-white placeholder:text-gray-400 focus:border-purple-500"
              />
              <div className="flex gap-2">
                <Button
                  onClick={handleReply}
                  size="sm"
                  className="bg-purple-600 hover:bg-purple-700"
                  disabled={!replyContent.trim()}
                >
                  <Send className="w-4 h-4 mr-1" />
                  Responder
                </Button>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => {
                    setShowReplyForm(false)
                    setReplyContent("")
                  }}
                  className="border-gray-600 text-gray-300 hover:bg-gray-700"
                >
                  Cancelar
                </Button>
              </div>
            </div>
          )}
        </CardContent>
      </Card>

      {/* Render replies */}
      {comment.replies &&
        comment.replies.map((reply, index) => (
          <CommentItem
            key={reply.id || index}
            comment={reply}
            onReply={onReply}
            onVote={onVote}
            level={level + 1}
          />
        ))}
    </div>
  )
}

export const Comments = ({ movieData }: any) => {
  const [comments, setComments] = useState<Comment[]>(
    movieData.comments.map((comment: Comment, index: number) => ({
      ...comment,
      id: comment.id || index + 1,
      likes: comment.likes || 0,
      dislikes: comment.dislikes || 0,
      userVote: null,
      replies: comment.replies || []
    }))
  )
  const [newComment, setNewComment] = useState("")

  const handleAddComment = () => {
    if (!newComment.trim()) return

    const comment: Comment = {
      id: Date.now(),
      user: "Usuario Actual",
      text: newComment,
      avatarUrl: undefined,
      createdAt: new Date().toISOString(),
      likes: 0,
      dislikes: 0,
      userVote: null,
      replies: []
    }

    setComments([comment, ...comments])
    setNewComment("")
  }

  const handleReply = (commentId: number, content: string) => {
    const reply: Comment = {
      id: Date.now(),
      user: "Usuario Actual",
      text: content,
      avatarUrl: undefined,
      createdAt: new Date().toISOString(),
      likes: 0,
      dislikes: 0,
      userVote: null,
      replies: []
    }

    setComments(
      comments.map((comment) => {
        if (comment.id === commentId) {
          return {
            ...comment,
            replies: [...(comment.replies || []), reply],
          }
        }
        return comment
      })
    )
  }

  const handleVote = (commentId: number, voteType: "like" | "dislike") => {
    setComments(
      comments.map((comment) => {
        const updateComment = (c: Comment): Comment => {
          if (c.id === commentId) {
            const currentVote = c.userVote
            let newLikes = c.likes || 0
            let newDislikes = c.dislikes || 0
            let newUserVote: "like" | "dislike" | null = voteType

            // Remove previous vote
            if (currentVote === "like") newLikes--
            if (currentVote === "dislike") newDislikes--

            // Add new vote or remove if same
            if (currentVote === voteType) {
              newUserVote = null
            } else {
              if (voteType === "like") newLikes++
              if (voteType === "dislike") newDislikes++
            }

            return {
              ...c,
              likes: newLikes,
              dislikes: newDislikes,
              userVote: newUserVote,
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
  }

  return (
    <Sheet>
      <SheetTrigger asChild>
        <Button variant="outline" className="w-full hover:bg-primary hover:text-primary-foreground">
          <MessageCircle className="w-4 h-4 mr-2" />
          Ver comentarios ({comments.length})
        </Button>
      </SheetTrigger>
      <SheetContent side="right" className="h-full w-full max-w-2xl flex flex-col bg-gray-900 p-0">
        <SheetHeader className="px-6 py-4 border-b border-gray-700">
          <SheetTitle className="text-purple-300">{movieData.title}</SheetTitle>
        </SheetHeader>
        
        {/* Comments area with padding bottom for fixed textarea */}
        <div className="flex-1 overflow-y-auto px-6 py-4 pb-32">
          {comments.length > 0 ? (
            <div className="space-y-4">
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
            <Card className="bg-gradient-to-br from-gray-800 to-gray-900 border-gray-700">
              <CardContent className="pt-6 text-center">
                <MessageCircle className="w-12 h-12 mx-auto text-purple-400 mb-4" />
                <p className="text-gray-300 mb-2">¡Aún no hay comentarios!</p>
                <p className="text-sm text-gray-500">¡Sé el primero en compartir tu opinión! 🚀</p>
              </CardContent>
            </Card>
          )}
        </div>

        {/* Fixed textarea at bottom */} 
          <div className="space-y-3 m-2">
            <Textarea
              placeholder="¡Comparte tu opinión sobre esta película! 🎬✨"
              value={newComment}
              onChange={(e) => setNewComment(e.target.value)}
              className="min-h-[100px]"
            /> 
              <Button
                variant="default" 
                className=""
                onClick={handleAddComment}
                // disabled={!newComment.trim()} 
              >
                <MessageCircle className="w-4 h-4 mr-2" />
                Comentar
              </Button> 
          </div> 
      </SheetContent>
    </Sheet>
  )
}
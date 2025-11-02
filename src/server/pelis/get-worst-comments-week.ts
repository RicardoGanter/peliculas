import z from "zod"

import { actionClient } from "@/lib/safe-actions"
import { prisma } from "@/lib/prisma"
import { auth } from "@/lib/auth"

export const getWorstCommentsWeekSchema = z.object({
  userId: z.string().min(1, "User ID es requerido"),
  limit: z.number().int().min(1).max(10).default(10)
})

export const getWorstCommentsWeekAction = actionClient
  .inputSchema(getWorstCommentsWeekSchema)
  .action(async ({ parsedInput }) => {
    const session = await auth()
    if (!session?.user?.id) {
      throw new Error("No autorizado")
    }

    const { userId, limit } = parsedInput

    // Verificar que el userId coincida con el de la sesión
    if (userId !== session.user.id) {
      throw new Error("Usuario no autorizado")
    }

    // Obtener IDs de grupos del usuario
    const userGroups = await prisma.groupMember.findMany({
      where: { userId },
      select: { groupId: true }
    })

    if (userGroups.length === 0) {
      return { comments: [] }
    }

    const groupIds = userGroups.map((g) => g.groupId)

    // Fecha de una semana atrás
    const oneWeekAgo = new Date(Date.now() - 7 * 24 * 60 * 60 * 1000)

    // Obtener todos los comentarios de la semana
    const allComments = await prisma.comment.findMany({
      where: {
        movie: {
          groupId: { in: groupIds }
        },
        createdAt: { gte: oneWeekAgo }
      },
      include: {
        author: { select: { id: true, name: true, image: true } },
        movie: {
          select: {
            id: true,
            title: true,
            group: { select: { id: true, name: true } }
          }
        },
        votes: {
          where: { userId: session.user.id },
          select: { type: true }
        },
        _count: {
          select: { votes: true }
        }
      }
    })

    if (allComments.length === 0) {
      return { comments: [] }
    }

    // Obtener conteos de votos por comentario
    const voteCountsByComment = await prisma.commentVote.groupBy({
      by: ["commentId", "type"],
      where: {
        commentId: { in: allComments.map((c) => c.id) }
      },
      _count: {
        type: true
      }
    })

    // Crear mapa de conteos de votos
    const voteCountsMap: { [key: string]: { likes: number; dislikes: number } } = {}
    allComments.forEach((comment) => {
      const likes = voteCountsByComment.find((v) => v.commentId === comment.id && v.type === "LIKE")?._count.type || 0
      const dislikes = voteCountsByComment.find((v) => v.commentId === comment.id && v.type === "DISLIKE")?._count.type || 0
      voteCountsMap[comment.id] = { likes, dislikes }
    })

    // Agregar conteos, filtrar solo con dislikes > 0 y ordenar por dislikes descendente
    const commentsWithVoteCounts = allComments
      .map((comment) => ({
        ...comment,
        voteCounts: voteCountsMap[comment.id] || { likes: 0, dislikes: 0 }
      }))
      .filter((comment) => comment.voteCounts.dislikes > 0)
      .sort((a, b) => b.voteCounts.dislikes - a.voteCounts.dislikes)
      .slice(0, limit)

    return { comments: commentsWithVoteCounts }
  })
import z from "zod"

import { actionClient } from "@/lib/safe-actions"
import { prisma } from "@/lib/prisma"
import { auth } from "@/lib/auth"

export const getTopGroupsSchema = z.object({
  limit: z.number().int().min(1).max(10).default(5)
})

export const getTopGroupsAction = actionClient
  .inputSchema(getTopGroupsSchema)
  .action(async ({ parsedInput }) => {
    const { limit } = parsedInput

    // Obtener todos los grupos públicos
    const groups = await prisma.group.findMany({
      where: { isPrivate: false },
      include: {
        _count: {
          select: { movies: true, members: true }
        }
      }
    })

    // Para cada grupo, calcular score de actividad
    const groupsWithScores = await Promise.all(
      groups.map(async (group) => {
        // Contar comentarios y likes en las películas del grupo
        const movies = await prisma.movie.findMany({
          where: { groupId: group.id },
          select: { id: true }
        })

        const movieIds = movies.map((m) => m.id)

        if (movieIds.length === 0) {
          return {
            ...group,
            activityScore: 0
          }
        }

        // Contar comentarios
        const commentsCount = await prisma.comment.count({
          where: { movieId: { in: movieIds } }
        })

        // Contar likes
        const likesCount = await prisma.commentVote.count({
          where: {
            comment: { movieId: { in: movieIds } },
            type: "LIKE"
          }
        })

        const activityScore = group._count.movies + commentsCount + likesCount

        return {
          ...group,
          activityScore
        }
      })
    )

    // Ordenar por score descendente y tomar top limit
    const topGroups = groupsWithScores
      .sort((a, b) => b.activityScore - a.activityScore)
      .slice(0, limit)

    return { groups: topGroups }
  })
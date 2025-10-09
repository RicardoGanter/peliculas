import z from 'zod'

import { actionClient } from '@/lib/safe-actions'
import { prisma } from '@/lib/prisma'
import { auth } from '@/lib/auth'

export const getMostCommentedMoviesSchema = z.object({
  userId: z.string().min(1, 'User ID es requerido'),
  limit: z.number().int().min(1).max(10).default(10)
})

export const getMostCommentedMoviesAction = actionClient
  .inputSchema(getMostCommentedMoviesSchema)
  .action(async ({ parsedInput }) => {
    const session = await auth()
    if (!session?.user?.id) {
      throw new Error('No autorizado')
    }

    const { userId, limit } = parsedInput

    // Verificar que el userId coincida con el de la sesión
    if (userId !== session.user.id) {
      throw new Error('Usuario no autorizado')
    }

    // Obtener IDs de grupos del usuario
    const userGroups = await prisma.groupMember.findMany({
      where: { userId },
      select: { groupId: true }
    })

    if (userGroups.length === 0) {
      return { movies: [] }
    }

    const groupIds = userGroups.map((g) => g.groupId)

    // Obtener IDs de películas primero
    const movieIds = await prisma.movie.findMany({
      where: { groupId: { in: groupIds } },
      select: { id: true },
      orderBy: {
        comments: {
          _count: 'desc'
        }
      },
      take: limit
    })

    const ids = movieIds.map((m) => m.id)

    if (ids.length === 0) {
      return { movies: [] }
    }

    // Obtener conteos de votos por película
    const voteCountsByMovie = await prisma.movieVote.groupBy({
      by: ['movieId', 'type'],
      where: {
        movieId: { in: ids }
      },
      _count: {
        type: true
      }
    })

    // Crear mapa de conteos de votos
    const voteCountsMap: { [key: string]: { likes: number; dislikes: number } } = {}
    ids.forEach((id) => {
      const likes = voteCountsByMovie.find((v) => v.movieId === id && v.type === 'LIKE')?._count.type || 0
      const dislikes = voteCountsByMovie.find((v) => v.movieId === id && v.type === 'DISLIKE')?._count.type || 0
      voteCountsMap[id] = { likes, dislikes }
    })

    // Obtener películas con datos completos
    const movies = await prisma.movie.findMany({
      where: { id: { in: ids } },
      select: {
        id: true,
        title: true,
        description: true,
        year: true,
        imageUrl: true,
        publisherId: true,
        publisher: {
          select: {
            name: true
          }
        },
        createdAt: true,
        group: {
          select: {
            id: true,
            name: true
          }
        },
        ratings: true,
        votes: {
          where: { userId: session.user.id },
          select: { type: true }
        },
        _count: {
          select: { comments: true, ratings: true, votes: true }
        }
      },
      orderBy: {
        comments: {
          _count: 'desc'
        }
      }
    })

    // Agregar conteos de votos a cada película
    const moviesWithVoteCounts = movies.map((movie) => ({
      ...movie,
      voteCounts: voteCountsMap[movie.id] || { likes: 0, dislikes: 0 }
    }))

    return { movies: moviesWithVoteCounts }
  })
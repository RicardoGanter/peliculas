'use server'

import { z } from 'zod'

import { actionClient } from '@/lib/safe-actions'
import { prisma } from '@/lib/prisma'
import { auth } from '@/lib/auth'

const voteMovieSchema = z.object({
  movieId: z.string(),
  groupId: z.string(),
  voteType: z.enum(['LIKE', 'DISLIKE'])
})

type VoteType = 'LIKE' | 'DISLIKE'
type VoteCount = {
  type: VoteType
  _count: {
    type: number
  }
}

export const voteMovieAction = actionClient
  .inputSchema(voteMovieSchema)
  .action(async ({ parsedInput }) => {
    const session = await auth()
    if (!session?.user?.id) {
      throw new Error('No autorizado')
    }

    const { movieId, groupId, voteType } = parsedInput

    // Verificar que el usuario sea miembro del grupo
    const membership = await prisma.groupMember.findUnique({
      where: {
        userId_groupId: {
          userId: session.user.id,
          groupId
        }
      }
    })

    if (!membership) {
      throw new Error('No eres miembro de este grupo')
    }

    // Verificar que la película pertenezca al grupo
    const movie = await prisma.movie.findUnique({
      where: { id: movieId },
      select: { groupId: true }
    })

    if (!movie || movie.groupId !== groupId) {
      throw new Error('Película no encontrada en este grupo')
    }

    // Verificar si ya existe un voto del usuario para esta película
    const existingVote = await prisma.movieVote.findUnique({
      where: {
        userId_movieId: {
          userId: session.user.id,
          movieId
        }
      }
    })

    let result

    if (existingVote) {
      if (existingVote.type === voteType) {
        // Si es el mismo tipo de voto, quitar el voto (unlike/undislike)
        await prisma.movieVote.delete({
          where: {
            userId_movieId: {
              userId: session.user.id,
              movieId
            }
          }
        })
        result = { action: 'removed', type: voteType }
      } else {
        // Si es diferente tipo, cambiar el voto
        await prisma.movieVote.update({
          where: {
            userId_movieId: {
              userId: session.user.id,
              movieId
            }
          },
          data: {
            type: voteType
          }
        })
        result = { action: 'changed', from: existingVote.type, to: voteType }
      }
    } else {
      // Crear nuevo voto
      await prisma.movieVote.create({
        data: {
          userId: session.user.id,
          movieId,
          type: voteType
        }
      })
      result = { action: 'created', type: voteType }
    }

    // Obtener conteos actualizados
    const voteCounts = await prisma.movieVote.groupBy({
      by: ['type'],
      where: { movieId },
      _count: {
        type: true
      }
    })

    const likes = voteCounts.find((v: VoteCount) => v.type === 'LIKE')?._count.type || 0
    const dislikes = voteCounts.find((v: VoteCount) => v.type === 'DISLIKE')?._count.type || 0

    return {
      success: true,
      result,
      counts: { likes, dislikes },
      userVote: result.action === 'removed' ? null : voteType
    }
  })
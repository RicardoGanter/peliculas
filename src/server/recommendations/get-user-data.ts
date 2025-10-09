import z from 'zod'

import { actionClient } from '@/lib/safe-actions'
import { PrismaClient } from '@/generated/prisma'

const prisma = new PrismaClient()
import { auth } from '@/lib/auth'

export const getUserDataSchema = z.object({
  userId: z.string().min(1, 'User ID es requerido'),
})

export const getUserDataAction = actionClient
  .inputSchema(getUserDataSchema)
  .action(async ({ parsedInput }) => {
    const session = await auth()
    if (!session?.user?.id) {
      throw new Error('No autorizado')
    }

    const { userId } = parsedInput

    // Verificar que el userId coincida con el de la sesión
    if (userId !== session.user.id) {
      throw new Error('Usuario no autorizado')
    }

    // Obtener últimos 30 títulos de películas posteadas por el usuario
    const userMovies = await prisma.movie.findMany({
      where: { publisherId: userId },
      select: { title: true },
      orderBy: { createdAt: 'desc' },
      take: 30
    })

    const movieTitles = userMovies.map((m) => m.title)

    // Obtener ratings dados por el usuario
    const userRatings = await prisma.movieRating.findMany({
      where: { userId },
      include: {
        movie: {
          select: { title: true }
        }
      }
    })

    const ratings = userRatings.map((r) => ({
      title: r.movie.title,
      rating: r.rating
    }))

    // Obtener hasta 50 comentarios del usuario
    const userComments = await prisma.comment.findMany({
      where: { authorId: userId },
      select: { content: true },
      orderBy: { createdAt: 'desc' },
      take: 50
    })

    const comments = userComments.map((c) => c.content)

    return {
      movieTitles,
      ratings,
      comments
    }
  })
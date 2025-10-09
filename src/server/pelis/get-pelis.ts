// import { Prisma } from "@/generated/prisma";

import z from 'zod'

import { actionClient } from '@/lib/safe-actions'
import { prisma } from '@/lib/prisma'
import { auth } from '@/lib/auth'



// async function getMovies(searchParams: { search?: string; genre?: string }, userId?: string) {
//   try {
//     const where: any = {}

//     // Solo mostrar películas de grupos públicos o donde el usuario es miembro
//     if (userId) {
//       const userGroups = await Prisma.groupMember.findMany({
//         where: { userId },
//         select: { groupId: true },
//       })

//       const accessibleGroupIds = userGroups.map((g) => g.groupId)

//       where.OR = [{ group: { isPrivate: false } }, { groupId: { in: accessibleGroupIds } }]
//     } else {
//       where.group = { isPrivate: false }
//     }

//     if (searchParams.search) {
//       where.title = {
//         contains: searchParams.search,
//         mode: "insensitive",
//       }
//     }

//     if (searchParams.genre) {
//       where.genre = {
//         has: searchParams.genre,
//       }
//     }

//     const movies = await prisma.movie.findMany({
//       where,
//       include: {
//         publishedBy: {
//           select: {
//             id: true,
//             name: true,
//             avatar: true,
//           },
//         },
//         group: {
//           select: {
//             id: true,
//             name: true,
//             isPrivate: true,
//           },
//         },
//         ratings: {
//           select: {
//             rating: true,
//           },
//         },
//         _count: {
//           select: {
//             comments: true,
//             ratings: true,
//           },
//         },
//       },
//       orderBy: {
//         createdAt: "desc",
//       },
//     })

//     return movies
//   } catch (error) {
//     console.error("Error fetching movies:", error)
//     return []
//   }
// }


// En tu archivo schema/schema-group.ts o donde tengas los schemas
// En tu archivo schema/schema-group.ts o donde tengas los schemas

export const movieSearchSchema = z.object({
  groupId: z.string().min(1, 'Group ID es requerido'),
  userId: z.string().min(1, 'User ID es requerido'),
  page: z.number().int().min(1).default(1),
  limit: z.number().int().min(1).max(50).default(10),
  search: z.string().optional(), // Para buscar por título
  sortBy: z.enum(['createdAt', 'title', 'year']).default('createdAt'),
  sortOrder: z.enum(['asc', 'desc']).default('desc')
})

export const getMoviesAction = actionClient
  .inputSchema(movieSearchSchema)
  .action(async ({ parsedInput }) => {
    const session = await auth()
    if (!session?.user?.id) {
      throw new Error('No autorizado')
    }

    const { groupId, userId, page = 1, limit = 10 } = parsedInput

    // Verificar que el userId coincida con el de la sesión
    if (userId !== session.user.id) {
      throw new Error('Usuario no autorizado')
    }

    // Verificar membresía
    const membership = await prisma.groupMember.findUnique({
      where: {
        userId_groupId: {
          userId,
          groupId
        }
      }
    })

    if (!membership) {
      throw new Error('No eres miembro de este grupo')
    }
    
    // Obtener IDs de películas primero
    const movieIds = await prisma.movie.findMany({
      where: { groupId },
      select: { id: true },
      skip: (page - 1) * limit,
      take: limit,
      orderBy: { createdAt: 'desc' }
    })

    const ids = movieIds.map((m) => m.id)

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

    // Crear mapa de conteos de votos de películas
    const voteCountsMap: { [key: string]: { likes: number; dislikes: number } } = {}
    ids.forEach((id) => {
      const likes = voteCountsByMovie.find((v) => v.movieId === id && v.type === 'LIKE')?._count.type || 0
      const dislikes = voteCountsByMovie.find((v) => v.movieId === id && v.type === 'DISLIKE')?._count.type || 0
      voteCountsMap[id] = { likes, dislikes }
    })


    // Traer películas sin comentarios (para mejor rendimiento)
    const movies = await prisma.movie.findMany({
      where: { groupId },
      select: {
        id: true,
        title: true,
        description: true,
        year: true,
        imageUrl: true,
        links: true,
        publisherId: true,
        publisher: {
          select: {
            name: true
          }
        },
        createdAt: true,
        ratings: {
          select: {
            rating: true,
            userId: true
          }
        },
        votes: {
          where: { userId: session.user.id },
          select: { type: true }
        },
        _count: {
          select: { comments: true, ratings: true, votes: true }
        }
      },
      skip: (page - 1) * limit,
      take: limit,
      orderBy: { createdAt: 'desc' }
    })

    // Agregar conteos de votos a cada película
    const moviesWithVoteCounts = movies.map((movie) => ({
      ...movie,
      voteCounts: voteCountsMap[movie.id] || { likes: 0, dislikes: 0 }
    }))
    
    return { movies: moviesWithVoteCounts, page, limit }
  })
// import { Prisma } from "@/generated/prisma";

"use server"


import { actionClient } from "@/lib/safe-actions"
import z from "zod"
import { prisma } from "@/lib/prisma"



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
  groupId: z.string().min(1, "Group ID es requerido"),
  userId: z.string().min(1, "User ID es requerido"),
  page: z.number().int().min(1).default(1),
  limit: z.number().int().min(1).max(50).default(10),
  search: z.string().optional(), // Para buscar por título
  sortBy: z.enum(['createdAt', 'title', 'year']).default('createdAt'),
  sortOrder: z.enum(['asc', 'desc']).default('desc')
})

export const getMoviesAction = actionClient
  .inputSchema(movieSearchSchema)
  .action(async ({ parsedInput }) => {
    const { groupId, userId, page = 1, limit = 10 } = parsedInput
    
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
      throw new Error("No eres miembro de este grupo")
    }
    
    // Traer películas con primer comentario
    const movies = await prisma.movie.findMany({
      where: { groupId },
      include: {
        comments: {
          take: 1,
          orderBy: { createdAt: 'asc' },
          include: {
            author: {
              select: { id: true, name: true }
            }
          }
        },
        ratings: true,
        _count: {
          select: { comments: true, ratings: true }
        }
      },
      skip: (page - 1) * limit,
      take: limit,
      orderBy: { createdAt: 'desc' }
    })
    
    return { movies, page, limit }
  })
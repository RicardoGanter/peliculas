// import { Prisma } from "@/generated/prisma";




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
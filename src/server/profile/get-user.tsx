"use server"

import { prisma } from "@/lib/prisma"
import { actionClient } from "@/lib/safe-actions"
import { auth } from "@/lib/auth"

export const getUserProfile = actionClient
  .action(async () => {
    const session = await auth()
    if (!session?.user?.id) {
      throw new Error("Usuario no autenticado")
    }
    const userId = session.user.id
    try {
      const user = await prisma.user.findUnique({
        where: { id: userId },
        select: {
          id: true,
          name: true,
          email: true,
          image: true,
          createdAt: true,
          role: true,
          _count: {
            select: {
              comments: true,
              movieRatings: true,
              createdGroups: true,
              givenUserRatings: true,
            },
          },
          movieRatings: {
            orderBy: { createdAt: "desc" },
            take: 5,
            select: {
              id: true,
              rating: true,
              createdAt: true,
            },
          },
          comments: {
            orderBy: { createdAt: "desc" },
            take: 3,
            select: {
              id: true,
              createdAt: true,
            },
          },
          createdGroups: {
            orderBy: { createdAt: "desc" },
            take: 3,
            select: {
              id: true,
              name: true,
              createdAt: true,
            },
          },
        },
      })
      if (!user) {
        throw new Error("Usuario no encontrado")
      }

      // Calculate received likes and dislikes from all user"s comments
      const receivedLikesResult = await prisma.comment.aggregate({
        where: { authorId: userId },
        _sum: { likes: true, dislikes: true }
      })
      const receivedLikes = receivedLikesResult._sum.likes || 0
      const receivedDislikes = receivedLikesResult._sum.dislikes || 0

      const ratings = await prisma.movieRating.findMany({
        where: { userId },
        select: { rating: true },
      })
      const averageRating = ratings.length > 0
        ? ratings.reduce((sum, r) => sum + r.rating, 0) / ratings.length
        : 0
      const favoriteGenres = ["Drama", "Thriller", "Sci-Fi"]
      // Get movie details separately to avoid Prisma null issues
      const recentMovies = await Promise.all(
        user.movieRatings.map(async (mr) => {
          try {
            // Since we can"t access movieId directly, we need to get it from the movieRating
            const movieRating = await prisma.movieRating.findUnique({
              where: { id: mr.id },
              select: { movieId: true }
            })
            if (!movieRating) {
              return {
                id: mr.id,
                title: `Película ${mr.id}`,
                rating: mr.rating,
                ratedAt: mr.createdAt,
                totalRatings: 0,
              }
            }
            const movie = await prisma.movie.findUnique({
              where: { id: movieRating.movieId },
              select: {
                title: true,
                _count: {
                  select: {
                    ratings: true,
                  },
                },
              },
            })
            return {
              id: mr.id,
              title: movie?.title || `Película ${mr.id}`,
              rating: mr.rating,
              ratedAt: mr.createdAt,
              totalRatings: movie?._count.ratings || 0,
            }
          } catch {
            return {
              id: mr.id,
              title: `Película ${mr.id}`,
              rating: mr.rating,
              ratedAt: mr.createdAt,
              totalRatings: 0,
            }
          }
        })
      )
      const recentActivity = [
        ...user.movieRatings.slice(0, 2).map((mr) => ({
          id: `rating-${mr.id}`,
          type: "rating" as const,
          description: `Calificó una película con ${mr.rating} estrellas`,
          date: mr.createdAt,
        })),
        ...user.comments.slice(0, 2).map((comment) => ({
          id: `comment-${comment.id}`,
          type: "comment" as const,
          description: "Hizo un comentario",
          date: comment.createdAt,
        })),
        ...user.createdGroups.slice(0, 1).map((group) => ({
          id: `group-${group.id}`,
          type: "group" as const,
          description: `Creó el grupo "${group.name}"`,
          date: group.createdAt,
        })),
      ].sort((a, b) => b.date.getTime() - a.date.getTime()).slice(0, 5)

      return {
        ...user,
        averageRating,
        favoriteGenres,
        recentMovies,
        recentActivity,
        receivedLikes,
        receivedDislikes,
      }
    } catch (error) {
      console.error("Error fetching user profile:", error)
      throw new Error("Error al obtener el perfil del usuario")
    }
  })
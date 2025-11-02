"use server"

import { z } from "zod"

import { actionClient } from "@/lib/safe-actions"
import { prisma } from "@/lib/prisma"
import { auth } from "@/lib/auth"

const rateMovieSchema = z.object({
  movieId: z.string(),
  groupId: z.string(),
  rating: z.number().int().min(1).max(5)
})

export const rateMovieAction = actionClient
  .inputSchema(rateMovieSchema)
  .action(async ({ parsedInput }) => {
    const session = await auth()
    if (!session?.user?.id) {
      throw new Error("No autorizado")
    }

    const { movieId, groupId, rating } = parsedInput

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
      throw new Error("No eres miembro de este grupo")
    }

    // Verificar que la película pertenezca al grupo
    const movie = await prisma.movie.findUnique({
      where: { id: movieId },
      select: { groupId: true }
    })

    if (!movie || movie.groupId !== groupId) {
      throw new Error("Película no encontrada en este grupo")
    }

    // Verificar si el usuario ya tiene una calificación para esta película
    const existingRating = await prisma.movieRating.findUnique({
      where: {
        userId_movieId: {
          userId: session.user.id,
          movieId
        }
      }
    })

    let result
    let action: "created" | "updated" | "removed" = "created"

    if (existingRating) {
      if (existingRating.rating === rating) {
        // Si la calificación es la misma, eliminarla
        await prisma.movieRating.delete({
          where: {
            userId_movieId: {
              userId: session.user.id,
              movieId
            }
          }
        })
        result = { rating: null }
        action = "removed"
      } else {
        // Si es diferente, actualizarla
        const updatedRating = await prisma.movieRating.update({
          where: {
            userId_movieId: {
              userId: session.user.id,
              movieId
            }
          },
          data: { rating }
        })
        result = { rating: updatedRating.rating }
        action = "updated"
      }
    } else {
      // Si no existe, crearla
      const newRating = await prisma.movieRating.create({
        data: {
          userId: session.user.id,
          movieId,
          rating
        }
      })
      result = { rating: newRating.rating }
      action = "created"
    }

    return {
      success: true,
      ...result,
      action
    }
  })
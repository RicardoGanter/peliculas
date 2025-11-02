"use server"

import { z } from "zod"
import { revalidatePath } from "next/cache"

import { actionClient } from "@/lib/safe-actions"
import { prisma } from "@/lib/prisma"
import { auth } from "@/lib/auth"
import { deleteImageAction } from "../images/upload-image"

const deleteMovieSchema = z.object({
  movieId: z.string(),
  title: z.string().min(1)
})

export const deleteMovieAction = actionClient
  .inputSchema(deleteMovieSchema)
  .action(async ({ parsedInput }) => {
    const session = await auth()
    if (!session?.user?.id) {throw new Error("No autorizado")}

    const { movieId, title } = parsedInput

    const movie = await prisma.movie.findUnique({
      where: { id: movieId },
      include: { group: true }
    })

    if (!movie) {throw new Error("Película no encontrada")}

    if (movie.publisherId !== session.user.id) {throw new Error("No autorizado - solo el creador puede eliminar")}

    if (movie.title !== title) {throw new Error("Título no coincide")}

    // Delete image from ImageKit if it exists
    if (movie.imageFileId) {
      try {
        console.log("Deleting movie image from ImageKit:", movie.imageFileId)
        await deleteImageAction({ fileId: movie.imageFileId })
        console.log("Movie image deleted successfully from ImageKit")
      } catch (error) {
        console.error("Error deleting movie image from ImageKit:", error)
        // Don"t throw error here, continue with movie deletion
        // The image might already be deleted or there might be a temporary issue
      }
    }

    // Delete all related data for the movie to avoid relation issues
    // First, delete comment votes
    await prisma.commentVote.deleteMany({
      where: {
        comment: { movieId }
      }
    })

    // Then, delete comments (set parentId to null first to avoid self-relation issues)
    await prisma.comment.updateMany({
      where: { movieId },
      data: { parentId: null }
    })

    await prisma.comment.deleteMany({ where: { movieId } })

    // Delete movie ratings and votes
    await prisma.movieRating.deleteMany({ where: { movieId } })
    await prisma.movieVote.deleteMany({ where: { movieId } })

    await prisma.movie.delete({ where: { id: movieId } })

    revalidatePath(`/aplicacion/grupos/${movie.groupId}`)
    revalidatePath("/aplicacion")
  })